const BAD_IMAGE_PATTERN =
  /(\.svg|\.pdf|\.tif|logo|icon|map|locator|flag|coat_of_arms|diagram|chart|emblem|portrait|station_icon|metro_line)/i;

const NON_LANDMARK_TITLE_PATTERN =
  /\b(metro station|railway station|bus stand|constituency|vidhan sabha|lok sabha|tehsil|taluk|airport)\b/i;

const resolvedUrlByPlaceId = new Map();
const inFlightByPlaceId = new Map();

const MAX_CONCURRENT_FETCHES = 4;
let activeFetchCount = 0;
const fetchQueue = [];

function runWithConcurrency(taskFn, signal) {
  return new Promise((resolve, reject) => {
    const start = () => {
      if (signal?.aborted) {
        reject(new DOMException("Aborted", "AbortError"));
        return;
      }
      activeFetchCount += 1;
      Promise.resolve()
        .then(taskFn)
        .then(resolve, reject)
        .finally(() => {
          activeFetchCount = Math.max(0, activeFetchCount - 1);
          const next = fetchQueue.shift();
          if (next) next();
        });
    };

    if (activeFetchCount < MAX_CONCURRENT_FETCHES) {
      start();
    } else {
      fetchQueue.push(start);
    }
  });
}

function escapeXml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function getCleanLandmarkFallback(place) {
  const title = escapeXml((place?.name || "Indian Landmark").slice(0, 34));
  const subtitle = escapeXml(
    [place?.city, place?.category].filter(Boolean).join(" • ").slice(0, 42) || "Explore India"
  );

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0b3b36"/>
        <stop offset="55%" stop-color="#0f5c52"/>
        <stop offset="100%" stop-color="#134e6f"/>
      </linearGradient>
    </defs>
    <rect width="800" height="450" fill="url(#bg)"/>
    <circle cx="660" cy="95" r="52" fill="#f59e0b" opacity="0.24"/>
    <path d="M0 355 Q190 295 410 340 T800 320 L800 450 L0 450 Z" fill="#072724" opacity="0.55"/>
    <path d="M295 315 L295 250 L330 220 L365 250 L365 315 Z M375 315 L375 210 L400 180 L425 210 L425 315 Z M435 315 L435 245 L470 218 L505 245 L505 315 Z" fill="#9ad6be" opacity="0.28"/>
    <text x="400" y="378" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" fill="#ffffff">${title}</text>
    <text x="400" y="410" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="500" fill="#9ad6be">${subtitle}</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function buildLandmarkSearchQueries(place) {
  const name = String(place?.name || "").trim();
  const city = String(place?.city || "").trim();
  const queries = [];

  if (name || city) {
    queries.push(`${name} ${city}`.trim());
  }

  const strippedParens = name.replace(/\([^)]*\)/g, "").trim();
  const primaryPart = strippedParens.split("&")[0].trim();

  if (primaryPart && primaryPart !== name) {
    queries.push(`${primaryPart} ${city}`.trim());
  }

  return [...new Set(queries.filter(Boolean))];
}

function scoreTitleMatch(pageTitle, placeName) {
  const titleLower = String(pageTitle || "").toLowerCase();
  if (NON_LANDMARK_TITLE_PATTERN.test(titleLower)) return -10;

  const stopWords = new Set(["and", "the", "of", "in", "at", "near"]);
  const tokens = String(placeName || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 3 && !stopWords.has(t));

  let score = 0;
  tokens.forEach((tok) => {
    if (titleLower.includes(tok)) score += 2;
  });
  return score;
}

async function fetchWikipediaPageImage(query, placeName, signal) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
    query
  )}&gsrlimit=6&prop=pageimages&piprop=thumbnail&pithumbsize=900&format=json&origin=*`;

  const res = await fetch(url, { signal });
  if (!res.ok) {
    return { status: res.status, url: null };
  }

  const data = await res.json();
  const pages = Object.values(data?.query?.pages || {})
    .filter((p) => p.thumbnail?.source && !BAD_IMAGE_PATTERN.test(p.thumbnail.source))
    .sort((a, b) => (a.index ?? 99) - (b.index ?? 99));

  if (pages.length === 0) {
    return { status: 200, url: null };
  }

  const ranked = [...pages].sort(
    (a, b) => scoreTitleMatch(b.title, placeName) - scoreTitleMatch(a.title, placeName)
  );
  const chosen = ranked[0];
  if (scoreTitleMatch(chosen.title, placeName) < 0 && pages.length > 1) {
    const cleanFallbackPage = pages.find((p) => !NON_LANDMARK_TITLE_PATTERN.test(p.title));
    if (cleanFallbackPage) {
      return { status: 200, url: cleanFallbackPage.thumbnail.source };
    }
  }

  return { status: 200, url: chosen.thumbnail.source };
}

async function fetchWikimediaCommonsImage(query, signal) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
    query
  )}&gsrlimit=6&prop=pageimages|imageinfo&piprop=thumbnail&pithumbsize=900&iiprop=url|mime&iiurlwidth=900&format=json&origin=*`;

  const res = await fetch(url, { signal });
  if (!res.ok) {
    return { status: res.status, url: null };
  }

  const data = await res.json();
  const pages = Object.values(data?.query?.pages || {}).sort((a, b) => (a.index ?? 99) - (b.index ?? 99));

  for (const page of pages) {
    const info = page.imageinfo?.[0];
    const mime = info?.mime || "";
    const src = page.thumbnail?.source || info?.thumburl || info?.url;
    if (src && (!mime || mime.startsWith("image/")) && !BAD_IMAGE_PATTERN.test(src)) {
      return { status: 200, url: src };
    }
  }

  return { status: 200, url: null };
}

export function getCachedLandmarkImage(placeId) {
  return resolvedUrlByPlaceId.get(placeId) || null;
}

export async function fetchLandmarkImage(place, signal) {
  const placeId = place?.id;
  if (!placeId) return getCleanLandmarkFallback(place);

  if (resolvedUrlByPlaceId.has(placeId)) {
    return resolvedUrlByPlaceId.get(placeId);
  }

  if (inFlightByPlaceId.has(placeId)) {
    return inFlightByPlaceId.get(placeId);
  }

  const job = runWithConcurrency(async () => {
    const queries = buildLandmarkSearchQueries(place);
    let hitRateLimited = false;

    for (const q of queries) {
      if (signal?.aborted) {
        throw new DOMException("Aborted", "AbortError");
      }

      try {
        const wpResult = await fetchWikipediaPageImage(q, place.name, signal);
        if (wpResult.url) {
          resolvedUrlByPlaceId.set(placeId, wpResult.url);
          return wpResult.url;
        }
        if (wpResult.status === 429) hitRateLimited = true;

        const cmResult = await fetchWikimediaCommonsImage(q, signal);
        if (cmResult.url) {
          resolvedUrlByPlaceId.set(placeId, cmResult.url);
          return cmResult.url;
        }
        if (cmResult.status === 429) hitRateLimited = true;
      } catch (err) {
        if (err?.name === "AbortError") throw err;
      }
    }

    const fallbackUrl = getCleanLandmarkFallback(place);
    if (!hitRateLimited) {
      resolvedUrlByPlaceId.set(placeId, fallbackUrl);
    }
    return fallbackUrl;
  }, signal).finally(() => {
    inFlightByPlaceId.delete(placeId);
  });

  inFlightByPlaceId.set(placeId, job);
  return job;
}
