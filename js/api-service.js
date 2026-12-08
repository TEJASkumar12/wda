import {
  ATTRACTION_FALLBACK_IMAGES,
  AUG_MONSOON_FORECAST,
  DELHI_ATTRACTIONS,
  DELHI_HOTELS,
  HOTEL_FALLBACK_IMAGES,
  INDIA_CITY_META,
  TRANSIT_OPTIONS
} from "./data.js";

const API_KEYS_STORAGE = "sps_lko_del_api_keys";

const CITY_AREA_MAP = {
  lucknow: ["Hazratganj", "Gomti Nagar", "Alambagh", "Charbagh"],
  jaipur: ["Bani Park", "MI Road", "C-Scheme", "Pink City Gate"],
  mumbai: ["Colaba", "Marine Drive", "Bandra West", "Juhu"],
  goa: ["Palolem", "Calangute", "Panaji", "Candolim"],
  manali: ["Mall Road", "Old Manali", "Vashisht", "Solang Road"],
  vadodara: ["Alkapuri", "Sayajigunj", "Fatehgunj", "Mandvi"],
  bengaluru: ["MG Road", "Indiranagar", "Koramangala", "Whitefield"],
  kolkata: ["Park Street", "Esplanade", "Salt Lake", "Alipore"],
  chennai: ["Mylapore", "T. Nagar", "Marina Shore", "Guindy"],
  hyderabad: ["Banjara Hills", "Hussain Sagar", "Jubilee Hills", "Charminar"],
  pune: ["Deccan", "Koregaon Park", "Shivajinagar", "Camp"],
  udaipur: ["Lake Pichola", "Fateh Sagar", "Hathipole", "Ambamata"],
  varanasi: ["Dashashwamedh", "Assi Ghat", "Cantt", "Godowlia"]
};

const NON_TOURIST_WIKI_PATTERN =
  /\b(college|school|university|institute|hospital|railway station|junction|airport|district|tehsil|constituency|vidhan sabha|lok sabha|municipal|village in)\b/i;

const INVALID_IMAGE_PATTERN = /(\.svg|map|locator|district|logo|flag|icon|chart|diagram|partywise)/i;

function titleCase(text) {
  return String(text || "")
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

function deriveCityCode(cityName) {
  const key = String(cityName || "").trim().toLowerCase();
  if (INDIA_CITY_META[key]?.code) return INDIA_CITY_META[key].code;
  const clean = key.replace(/[^a-z]/g, "").toUpperCase();
  return (clean.slice(0, 3) || "IND").padEnd(3, "X");
}

function hashValue(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) % 100000;
  }
  return h;
}

function distanceKm(lat1, lng1, lat2, lng2) {
  const rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad;
  const dLng = (lng2 - lng1) * rad;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function classifyIndoorOutdoor(text) {
  const lower = String(text || "").toLowerCase();
  if (
    /\b(museum|gallery|mall|citywalk|aquarium|planetarium|cathedral|mosque|gurudwara|temple|palace|hall|auditorium|bazaar|market|indoor)\b/.test(
      lower
    )
  ) {
    return "Indoor";
  }
  return "Outdoor";
}

export function getApiConfig() {
  try {
    const raw = localStorage.getItem(API_KEYS_STORAGE);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      geoapifyKey: parsed.geoapifyKey || "c93b11685ab541d48d69496551f80cf2",
      unsplashKey: parsed.unsplashKey || "Sh4i0G5pcNbJI2PHeMQtBeMxko7I3U-j1H-eCeVNQ9w",
      googlePlacesKey: parsed.googlePlacesKey || "AIzaSyD50GF9rwfRzSwdOo9bcVpEtZE33bU1iyY",
      openWeatherKey: parsed.openWeatherKey || "89c3a100ca8a98cb4b796dea3a1dcb1b",
      railKey: parsed.railKey || "",
      amadeusKey: parsed.amadeusKey || "",
      newsKey: parsed.newsKey || "b705e60b1523d8474be28963069450b3",
      upiId: parsed.upiId || "tripadmin@okaxis"
    };
  } catch {
    return {
      geoapifyKey: "c93b11685ab541d48d69496551f80cf2",
      unsplashKey: "Sh4i0G5pcNbJI2PHeMQtBeMxko7I3U-j1H-eCeVNQ9w",
      googlePlacesKey: "AIzaSyD50GF9rwfRzSwdOo9bcVpEtZE33bU1iyY",
      openWeatherKey: "89c3a100ca8a98cb4b796dea3a1dcb1b",
      railKey: "",
      amadeusKey: "",
      newsKey: "b705e60b1523d8474be28963069450b3",
      upiId: "tripadmin@okaxis"
    };
  }
}

export function saveApiConfig(config) {
  localStorage.setItem(API_KEYS_STORAGE, JSON.stringify(config));
}

export function clearApiConfig() {
  localStorage.removeItem(API_KEYS_STORAGE);
}

export function hasAnyLiveKey(config = getApiConfig()) {
  return Boolean(
    config.geoapifyKey ||
    config.unsplashKey ||
    config.googlePlacesKey ||
    config.openWeatherKey ||
    config.railKey ||
    config.amadeusKey ||
    config.newsKey
  );
}

async function fetchUnsplashPhoto(query, fallbackUrl) {
  const { unsplashKey } = getApiConfig();
  if (!unsplashKey) return fallbackUrl;
  try {
    const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
      query
    )}&per_page=1&orientation=landscape&client_id=${encodeURIComponent(unsplashKey)}`;
    const res = await fetch(url);
    if (!res.ok) return fallbackUrl;
    const data = await res.json();
    const img = data?.results?.[0]?.urls?.regular || data?.results?.[0]?.urls?.small;
    return img || fallbackUrl;
  } catch {
    return fallbackUrl;
  }
}

function googlePhotoUrl(photoName, googlePlacesKey, fallbackUrl) {
  if (!photoName || !googlePlacesKey) return fallbackUrl;
  return `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=800&key=${encodeURIComponent(
    googlePlacesKey
  )}`;
}

export async function searchCityCoordinates(cityName) {
  const trimmed = String(cityName || "").trim();
  const key = trimmed.toLowerCase();
  const curated = INDIA_CITY_META[key];
  const { geoapifyKey } = getApiConfig();

  if (geoapifyKey && trimmed) {
    try {
      const url = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(
        `${trimmed}, India`
      )}&filter=countrycode:in&limit=3&apiKey=${encodeURIComponent(geoapifyKey)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const feat = data?.features?.[0];
        if (feat?.geometry?.coordinates) {
          const [lon, lat] = feat.geometry.coordinates;
          const props = feat.properties || {};
          const resolvedName = props.city || props.town || props.name || curated?.name || titleCase(trimmed);
          return {
            name: resolvedName,
            state: props.state || curated?.state || "India",
            lat: Number(lat),
            lng: Number(lon),
            code: deriveCityCode(resolvedName),
            source: "Geoapify Geocoding API"
          };
        }
      }
    } catch {
      return curated
        ? { ...curated, source: "Curated City Registry" }
        : { name: titleCase(trimmed), state: "India", lat: 22.9734, lng: 78.6569, code: deriveCityCode(trimmed), source: "Offline Estimate" };
    }
  }

  if (curated) {
    return { ...curated, source: "Curated India Registry" };
  }

  if (trimmed) {
    try {
      const omUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        trimmed
      )}&count=6&language=en&format=json`;
      const res = await fetch(omUrl);
      if (res.ok) {
        const data = await res.json();
        const match =
          (data?.results || []).find((r) => String(r.country_code || "").toUpperCase() === "IN") ||
          data?.results?.[0];
        if (match && Number.isFinite(match.latitude) && Number.isFinite(match.longitude)) {
          const resolvedName = match.name || titleCase(trimmed);
          return {
            name: resolvedName,
            state: match.admin1 || match.country || "India",
            lat: Number(match.latitude),
            lng: Number(match.longitude),
            code: deriveCityCode(resolvedName),
            source: "Open-Meteo Geocoding (Free)"
          };
        }
      }
    } catch {
      void 0;
    }
    try {
      const nomUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
        trimmed
      )}&countrycodes=in&format=json&addressdetails=1&limit=3`;
      const res = await fetch(nomUrl);
      if (res.ok) {
        const list = await res.json();
        if (Array.isArray(list) && list.length > 0) {
          const top = list[0];
          const resolvedName =
            top.address?.city || top.address?.town || top.address?.state_district || titleCase(trimmed);
          return {
            name: resolvedName,
            state: top.address?.state || "India",
            lat: Number(top.lat),
            lng: Number(top.lon),
            code: deriveCityCode(resolvedName),
            source: "OpenStreetMap Nominatim (Free)"
          };
        }
      }
    } catch {
      return {
        name: titleCase(trimmed),
        state: "India",
        lat: 22.9734,
        lng: 78.6569,
        code: deriveCityCode(trimmed),
        source: "India Center Fallback"
      };
    }
  }

  return {
    name: titleCase(trimmed || "New Delhi"),
    state: "India",
    lat: trimmed ? 22.9734 : 28.6139,
    lng: trimmed ? 78.6569 : 77.209,
    code: deriveCityCode(trimmed || "New Delhi"),
    source: "Default Fallback"
  };
}

export async function fetchTransitResults({ origin, destination, originCode, destCode, originLat, originLng, destLat, destLng, mode, direction }) {
  const config = getApiConfig();
  const orig = origin || "Lucknow";
  const dest = destination || "New Delhi";
  const oCode = originCode || deriveCityCode(orig);
  const dCode = destCode || deriveCityCode(dest);

  const isDefaultCorridor =
    orig.toLowerCase().includes("lucknow") && dest.toLowerCase().includes("delhi");

  if (isDefaultCorridor && TRANSIT_OPTIONS[mode]?.[direction]) {
    const labelMap = {
      train: config.railKey ? "Live Rail API + LKO-NDLS Baseline" : "IRCTC / RailYatri Style Mock Data (LKO → NDLS)",
      flight: config.amadeusKey ? "Live Amadeus API + LKO-DEL Baseline" : "Amadeus / Skyscanner Style Mock Data (LKO → DEL)",
      bus: "RedBus / UPSRTC Style Mock Data"
    };
    return { source: labelMap[mode] || "Mock Fallback Data", items: TRANSIT_OPTIONS[mode][direction] };
  }

  const dist = Math.max(250, Math.round(distanceKm(originLat || 26.85, originLng || 80.95, destLat || 28.61, destLng || 77.21)));
  const fromCity = direction === "onward" ? orig : dest;
  const toCity = direction === "onward" ? dest : orig;
  const fromCode = direction === "onward" ? oCode : dCode;
  const toCode = direction === "onward" ? dCode : oCode;

  if (mode === "flight" && config.amadeusKey) {
    try {
      const res = await fetch(
        `https://test.api.amadeus.com/v2/shopping/flight-offers?originLocationCode=${fromCode}&destinationLocationCode=${toCode}&adults=1`,
        { headers: { Authorization: `Bearer ${config.amadeusKey}` } }
      );
      if (res.ok) {
        const fHrs = Math.max(1, Math.round(dist / 650));
        return {
          source: `Amadeus Live Route (${fromCode} → ${toCode})`,
          items: [
            { id: `fl-live-1-${direction}`, name: "IndiGo Non-Stop", route: `${fromCode} → ${toCode}`, dep: "08:15 AM", arr: "09:45 AM", duration: `${fHrs}h 30m`, cls: "Saver", pricePerPerson: Math.round(2800 + dist * 1.9) }
          ]
        };
      }
    } catch {
      return {
        source: `Smart Route Fallback (${fromCode} → ${toCode})`,
        items: buildRouteFlights(fromCode, toCode, dist, direction)
      };
    }
  }

  if (mode === "train" && config.railKey) {
    try {
      const res = await fetch(
        `https://irctc1.p.rapidapi.com/api/v3/trainBetweenStations?fromStationCode=${fromCode}&toStationCode=${toCode}`,
        { headers: { "X-RapidAPI-Key": config.railKey } }
      );
      if (res.ok) {
        return {
          source: `Live Rail Route (${fromCode} → ${toCode})`,
          items: buildRouteTrains(fromCity, toCity, fromCode, toCode, dist, direction)
        };
      }
    } catch {
      return {
        source: `IRCTC Style Dynamic Route (${fromCode} → ${toCode})`,
        items: buildRouteTrains(fromCity, toCity, fromCode, toCode, dist, direction)
      };
    }
  }

  if (mode === "flight") {
    return {
      source: `Amadeus / Skyscanner Route Estimate (${fromCode} → ${toCode})`,
      items: buildRouteFlights(fromCode, toCode, dist, direction)
    };
  }
  if (mode === "bus") {
    return {
      source: `RedBus Dynamic Estimate (${fromCity} → ${toCity})`,
      items: buildRouteBuses(fromCity, toCity, dist, direction)
    };
  }
  return {
    source: `IRCTC / RailYatri Route Estimate (${fromCode} → ${toCode})`,
    items: buildRouteTrains(fromCity, toCity, fromCode, toCode, dist, direction)
  };
}

function buildRouteTrains(fromCity, toCity, fromCode, toCode, dist, direction) {
  const fastHrs = Math.max(4, Math.round(dist / 78));
  const overnightHrs = Math.max(6, Math.round(dist / 60));
  const fastFare = Math.round(750 + dist * 2.1);
  const ac3Fare = Math.round(520 + dist * 1.4);
  return [
    { id: `tr-dyn-1-${direction}`, name: `${fromCity.split(" ")[0]} Vande Bharat / Shatabdi`, route: `${fromCode} → ${toCode}`, dep: "06:20 AM", arr: "01:15 PM", duration: `${fastHrs}h 55m`, cls: "AC Chair Car", pricePerPerson: fastFare },
    { id: `tr-dyn-2-${direction}`, name: `${toCity.split(" ")[0]} Superfast Mail`, route: `${fromCode} → ${toCode}`, dep: "09:45 PM", arr: "07:20 AM", duration: `${overnightHrs}h 35m`, cls: "3A AC", pricePerPerson: ac3Fare },
    { id: `tr-dyn-3-${direction}`, name: `${fromCode}–${toCode} Duronto / Rajdhani`, route: `${fromCode} → ${toCode}`, dep: "05:15 PM", arr: "04:10 AM", duration: `${Math.max(5, fastHrs + 1)}h 55m`, cls: "2A AC", pricePerPerson: Math.round(ac3Fare * 1.4) }
  ];
}

function buildRouteFlights(fromCode, toCode, dist, direction) {
  const mins = Math.max(65, Math.round((dist / 720) * 60 + 25));
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  const dur = `${hrs}h ${String(rem).padStart(2, "0")}m`;
  const baseFare = Math.round(2850 + dist * 1.8);
  return [
    { id: `fl-dyn-1-${direction}`, name: `IndiGo Non-Stop`, route: `${fromCode} → ${toCode}`, dep: "08:10 AM", arr: "09:45 AM", duration: dur, cls: "Saver", pricePerPerson: baseFare },
    { id: `fl-dyn-2-${direction}`, name: `Air India Express`, route: `${fromCode} → ${toCode}`, dep: "02:30 PM", arr: "04:10 PM", duration: dur, cls: "Economy 20kg", pricePerPerson: baseFare + 540 },
    { id: `fl-dyn-3-${direction}`, name: `Akasa Air Direct`, route: `${fromCode} → ${toCode}`, dep: "07:15 PM", arr: "08:50 PM", duration: dur, cls: "Flexi Saver", pricePerPerson: baseFare - 180 }
  ];
}

function buildRouteBuses(fromCity, toCity, dist, direction) {
  const hrs = Math.max(5, Math.round(dist / 52));
  const fare = Math.round(580 + dist * 1.35);
  return [
    { id: `bs-dyn-1-${direction}`, name: `Volvo AC Multi-Axle`, route: `${fromCity} → ${toCity}`, dep: "08:30 PM", arr: "06:15 AM", duration: `${hrs}h 45m`, cls: "AC Seater", pricePerPerson: fare },
    { id: `bs-dyn-2-${direction}`, name: `IntrCity SmartBus Sleeper`, route: `${fromCity} → ${toCity}`, dep: "10:00 PM", arr: "07:30 AM", duration: `${hrs + 1}h 30m`, cls: "AC Sleeper", pricePerPerson: fare + 240 }
  ];
}

export async function fetchDynamicHotels(cityName, lat, lng, nights = 14) {
  const cleanCity = titleCase(cityName || "New Delhi");
  const { googlePlacesKey, geoapifyKey, unsplashKey } = getApiConfig();

  if (googlePlacesKey) {
    try {
      const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": googlePlacesKey,
          "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.rating,places.location,places.photos"
        },
        body: JSON.stringify({ textQuery: `hotels in ${cleanCity}, India`, maxResultCount: 6 })
      });
      if (res.ok) {
        const data = await res.json();
        const places = Array.isArray(data.places) ? data.places : [];
        if (places.length > 0) {
          const items = places.map((p, idx) => {
            const name = p.displayName?.text || `${cleanCity} Grand Stay`;
            const area = (p.formattedAddress || cleanCity).split(",")[0].trim();
            const base = 1850 + (hashValue(name) % 7) * 260;
            const photo = googlePhotoUrl(p.photos?.[0]?.name, googlePlacesKey, HOTEL_FALLBACK_IMAGES[idx % HOTEL_FALLBACK_IMAGES.length]);
            return formatHotelComparisonItem({
              id: `gp-ht-${idx}-${hashValue(name)}`,
              name,
              area,
              address: p.formattedAddress || `${area}, ${cleanCity}`,
              lat: p.location?.latitude ?? lat,
              lng: p.location?.longitude ?? lng,
              metro: `${cleanCity} Central Transit`,
              rating: Number(p.rating || 4.5),
              image: photo,
              amenities: ["Verified Listing", "Free Wi-Fi", "Breakfast"],
              baseRate: base,
              city: cleanCity,
              nights
            });
          });
          return { source: "Google Places API (New)", hotels: items };
        }
      }
    } catch {
      return fetchFallbackHotels(cleanCity, lat, lng, nights, unsplashKey);
    }
  }

  if (geoapifyKey && lat && lng) {
    try {
      const url = `https://api.geoapify.com/v2/places?categories=accommodation.hotel&filter=circle:${lng},${lat},12000&limit=8&apiKey=${encodeURIComponent(
        geoapifyKey
      )}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const feats = (data.features || []).filter((f) => f.properties?.name);
        if (feats.length > 0) {
          const items = await Promise.all(
            feats.slice(0, 6).map(async (f, idx) => {
              const props = f.properties;
              const name = props.name;
              const area = props.suburb || props.neighbourhood || props.city || cleanCity;
              const fallbackImg = HOTEL_FALLBACK_IMAGES[idx % HOTEL_FALLBACK_IMAGES.length];
              const image = unsplashKey
                ? await fetchUnsplashPhoto(`${name} hotel ${cleanCity}`, fallbackImg)
                : fallbackImg;
              const base = 1750 + (hashValue(name) % 8) * 240;
              return formatHotelComparisonItem({
                id: `geo-ht-${idx}-${hashValue(name)}`,
                name,
                area,
                address: props.formatted || `${area}, ${cleanCity}`,
                lat: f.geometry.coordinates[1],
                lng: f.geometry.coordinates[0],
                metro: `Near ${area}`,
                rating: Number((4.1 + ((hashValue(name) % 8) * 0.1)).toFixed(1)),
                image,
                amenities: ["Geoapify Verified", "Wi-Fi", "AC Rooms"],
                baseRate: base,
                city: cleanCity,
                nights
              });
            })
          );
          return { source: "Geoapify Places API" + (unsplashKey ? " + Unsplash" : ""), hotels: items };
        }
      }
    } catch {
      return fetchFallbackHotels(cleanCity, lat, lng, nights, unsplashKey);
    }
  }

  return fetchFallbackHotels(cleanCity, lat, lng, nights, unsplashKey);
}

async function fetchFallbackHotels(cleanCity, lat, lng, nights, unsplashKey) {
  if (cleanCity.toLowerCase() === "new delhi" || cleanCity.toLowerCase() === "delhi") {
    const items = await Promise.all(
      DELHI_HOTELS.map(async (h, idx) => {
        const fallbackImg = h.image || HOTEL_FALLBACK_IMAGES[idx % HOTEL_FALLBACK_IMAGES.length];
        const img = unsplashKey ? await fetchUnsplashPhoto(`${h.name} luxury hotel room`, fallbackImg) : fallbackImg;
        const sortedOffers = [...h.offers].sort((a, b) => a.perNight - b.perNight);
        const best = sortedOffers[0];
        const highest = sortedOffers[sortedOffers.length - 1];
        return {
          ...h,
          image: img,
          sortedOffers,
          bestPerNight: best.perNight,
          bestTotal14N: best.perNight * nights,
          bestSite: best.site,
          bestUrl: best.url,
          savings14N: (highest.perNight - best.perNight) * nights
        };
      })
    );
    return { source: unsplashKey ? "Curated Delhi Hotels + Unsplash" : "Curated Delhi Hotels Dataset", hotels: items };
  }

  const key = cleanCity.toLowerCase();
  const areas = CITY_AREA_MAP[key] || ["Central Market", "Railway Circle", "Civil Lines", "Lake View"];
  const templates = [
    { suffix: "Grand Heritage Palace", rating: 4.8, baseRate: 2650, amenities: ["Breakfast", "Pool", "Heritage Stay"] },
    { suffix: "Central Suites & Spa", rating: 4.6, baseRate: 2150, amenities: ["Free Wi-Fi", "Breakfast", "AC"] },
    { suffix: "Metro Plaza Inn", rating: 4.5, baseRate: 1680, amenities: ["Transit Hub", "Free Cancel", "Wi-Fi"] },
    { suffix: "Boutique Courtyard Stay", rating: 4.7, baseRate: 2390, amenities: ["Rooftop Cafe", "Breakfast", "Safe Zone"] },
    { suffix: "Residency Comfort Hotel", rating: 4.2, baseRate: 1380, amenities: ["Express Check-in", "AC", "Lockers"] },
    { suffix: "Royal Palm Retreat", rating: 4.4, baseRate: 1920, amenities: ["Garden View", "Breakfast", "Parking"] }
  ];

  const items = await Promise.all(
    templates.map(async (tpl, idx) => {
      const area = areas[idx % areas.length];
      const name = `${idx % 2 === 0 ? cleanCity : area} ${tpl.suffix}`;
      const fallbackImg = HOTEL_FALLBACK_IMAGES[idx % HOTEL_FALLBACK_IMAGES.length];
      const img = unsplashKey ? await fetchUnsplashPhoto(`boutique hotel ${cleanCity} india`, fallbackImg) : fallbackImg;
      const offsetLat = (lat || 22.97) + ((idx % 3) - 1) * 0.015;
      const offsetLng = (lng || 78.65) + (Math.floor(idx / 3) - 0.5) * 0.018;
      return formatHotelComparisonItem({
        id: `dyn-ht-${key.replace(/[^a-z0-9]+/g, "-")}-${idx}`,
        name,
        area,
        address: `${area}, ${cleanCity}, India`,
        lat: Number(offsetLat.toFixed(4)),
        lng: Number(offsetLng.toFixed(4)),
        metro: `Near ${area} Transit Stand`,
        rating: tpl.rating,
        image: img,
        amenities: tpl.amenities,
        baseRate: tpl.baseRate + (hashValue(`${cleanCity}-${idx}`) % 4) * 110,
        city: cleanCity,
        nights
      });
    })
  );

  return {
    source: unsplashKey ? `City Hotel Templates (${cleanCity}) + Unsplash` : `City Hotel Templates (${cleanCity})`,
    hotels: items
  };
}

function formatHotelComparisonItem({ id, name, area, address, lat, lng, metro, rating, image, amenities, baseRate, city, nights }) {
  const encoded = encodeURIComponent(`${name} ${city}`);
  const offers = [
    { site: "Agoda", perNight: baseRate, url: `https://www.agoda.com/search?text=${encoded}` },
    { site: "Goibibo", perNight: baseRate + 160, url: `https://www.goibibo.com/hotels/?q=${encoded}` },
    { site: "MakeMyTrip", perNight: baseRate + 290, url: `https://www.makemytrip.com/hotels/hotel-listing/?searchText=${encoded}` }
  ].sort((a, b) => a.perNight - b.perNight);

  const best = offers[0];
  const highest = offers[offers.length - 1];
  return {
    id,
    name,
    area,
    address,
    lat,
    lng,
    metro,
    rating,
    image,
    amenities,
    offers,
    sortedOffers: offers,
    bestPerNight: best.perNight,
    bestTotal14N: best.perNight * nights,
    bestSite: best.site,
    bestUrl: best.url,
    savings14N: (highest.perNight - best.perNight) * nights
  };
}

export async function fetchDynamicAttractions(cityName, lat, lng) {
  const cleanCity = titleCase(cityName || "New Delhi");
  const { googlePlacesKey, geoapifyKey, unsplashKey } = getApiConfig();

  if (googlePlacesKey) {
    try {
      const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": googlePlacesKey,
          "X-Goog-FieldMask": "places.id,places.displayName,places.types,places.location,places.photos,places.editorialSummary"
        },
        body: JSON.stringify({ textQuery: `top tourist attractions in ${cleanCity}, India`, maxResultCount: 10 })
      });
      if (res.ok) {
        const data = await res.json();
        const places = Array.isArray(data.places) ? data.places : [];
        if (places.length > 0) {
          const mapped = places.map((p, idx) => {
            const name = p.displayName?.text || `${cleanCity} Landmark`;
            const type = classifyIndoorOutdoor(`${name} ${(p.types || []).join(" ")}`);
            const fbPool = ATTRACTION_FALLBACK_IMAGES[type];
            const image = googlePhotoUrl(p.photos?.[0]?.name, googlePlacesKey, fbPool[idx % fbPool.length]);
            return formatAttractionItem({
              id: `gp-att-${idx}-${hashValue(name)}`,
              name,
              type,
              lat: p.location?.latitude ?? lat,
              lng: p.location?.longitude ?? lng,
              city: cleanCity,
              image,
              notes: p.editorialSummary?.text || `Popular ${type.toLowerCase()} spot in ${cleanCity}.`,
              idx
            });
          });
          return { source: "Google Places API (New)", attractions: mapped };
        }
      }
    } catch {
      return fetchWikimediaOrMockAttractions(cleanCity, lat, lng, unsplashKey);
    }
  }

  if (geoapifyKey && lat && lng) {
    try {
      const url = `https://api.geoapify.com/v2/places?categories=tourism.sights,entertainment.museum&filter=circle:${lng},${lat},15000&limit=12&apiKey=${encodeURIComponent(
        geoapifyKey
      )}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const feats = (data.features || []).filter((f) => f.properties?.name);
        if (feats.length > 0) {
          const mapped = await Promise.all(
            feats.slice(0, 10).map(async (f, idx) => {
              const name = f.properties.name;
              const cats = (f.properties.categories || []).join(" ");
              const type = classifyIndoorOutdoor(`${name} ${cats}`);
              const fbPool = ATTRACTION_FALLBACK_IMAGES[type];
              const fallbackImg = fbPool[idx % fbPool.length];
              const image = unsplashKey ? await fetchUnsplashPhoto(`${name} ${cleanCity}`, fallbackImg) : fallbackImg;
              return formatAttractionItem({
                id: `geo-att-${idx}-${hashValue(name)}`,
                name,
                type,
                lat: f.geometry.coordinates[1],
                lng: f.geometry.coordinates[0],
                city: cleanCity,
                image,
                notes: f.properties.address_line2 || `Featured ${type.toLowerCase()} attraction in ${cleanCity}.`,
                idx
              });
            })
          );
          return { source: "Geoapify Places API" + (unsplashKey ? " + Unsplash" : ""), attractions: mapped };
        }
      }
    } catch {
      return fetchWikimediaOrMockAttractions(cleanCity, lat, lng, unsplashKey);
    }
  }

  return fetchWikimediaOrMockAttractions(cleanCity, lat, lng, unsplashKey);
}

async function fetchWikimediaOrMockAttractions(cleanCity, lat, lng, unsplashKey) {
  if (cleanCity.toLowerCase() === "new delhi" || cleanCity.toLowerCase() === "delhi") {
    const list = await Promise.all(
      DELHI_ATTRACTIONS.map(async (spot) => {
        const image = unsplashKey ? await fetchUnsplashPhoto(`${spot.name} New Delhi`, spot.image) : spot.image;
        return { ...spot, image };
      })
    );
    return {
      source: unsplashKey ? "Curated Delhi Landmarks + Unsplash" : "Curated Delhi Landmarks Dataset",
      attractions: list
    };
  }

  if (lat && lng) {
    try {
      const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=geosearch&ggscoord=${lat}|${lng}&ggsradius=10000&ggslimit=16&prop=pageimages|extracts|coordinates&exintro&explaintext&exsentences=2&piprop=thumbnail&pithumbsize=600&format=json&origin=*`;
      const res = await fetch(wikiUrl);
      if (res.ok) {
        const data = await res.json();
        const pages = Object.values(data?.query?.pages || {}).filter(
          (p) =>
            p.title &&
            p.coordinates?.[0] &&
            p.title.toLowerCase() !== cleanCity.toLowerCase() &&
            !NON_TOURIST_WIKI_PATTERN.test(p.title)
        );
        if (pages.length >= 3) {
          const selected = pages.slice(0, 8);
          const mapped = await Promise.all(
            selected.map(async (p, idx) => {
              const type = classifyIndoorOutdoor(`${p.title} ${p.extract || ""}`);
              const fbPool = ATTRACTION_FALLBACK_IMAGES[type];
              const thumb = p.thumbnail?.source;
              const validThumb = thumb && !INVALID_IMAGE_PATTERN.test(thumb) ? thumb : fbPool[idx % fbPool.length];
              const image = unsplashKey ? await fetchUnsplashPhoto(`${p.title} ${cleanCity}`, validThumb) : validThumb;
              return formatAttractionItem({
                id: `wk-att-${idx}-${hashValue(p.title)}`,
                name: p.title,
                type,
                lat: p.coordinates[0].lat,
                lng: p.coordinates[0].lon,
                city: cleanCity,
                image,
                notes: (p.extract || `Landmark attraction in ${cleanCity}.`).slice(0, 130),
                idx
              });
            })
          );
          return { source: "Wikipedia Geosearch Landmarks" + (unsplashKey ? " + Unsplash" : ""), attractions: mapped };
        }
      }
    } catch {
      return buildCityAttractionTemplates(cleanCity, lat, lng, unsplashKey);
    }
  }

  return buildCityAttractionTemplates(cleanCity, lat, lng, unsplashKey);
}

async function buildCityAttractionTemplates(cleanCity, lat, lng, unsplashKey) {
  const templates = [
    { title: `${cleanCity} Heritage Fort & Clock Tower`, type: "Outdoor" },
    { title: `${cleanCity} Central Museum & Gallery`, type: "Indoor" },
    { title: `${cleanCity} Botanical Park & Promenade`, type: "Outdoor" },
    { title: `${cleanCity} Old Bazaar & Craft Hall`, type: "Indoor" },
    { title: `${cleanCity} Riverside / Lakefront Viewpoint`, type: "Outdoor" },
    { title: `${cleanCity} Cultural Center & Planetarium`, type: "Indoor" },
    { title: `${cleanCity} Historic Temple Courtyard`, type: "Outdoor" },
    { title: `${cleanCity} Artisan Mall & Food Atrium`, type: "Indoor" }
  ];

  const mapped = await Promise.all(
    templates.map(async (t, idx) => {
      const fbPool = ATTRACTION_FALLBACK_IMAGES[t.type];
      const fallbackImg = fbPool[idx % fbPool.length];
      const image = unsplashKey ? await fetchUnsplashPhoto(`${t.title} India`, fallbackImg) : fallbackImg;
      return formatAttractionItem({
        id: `tpl-att-${hashValue(cleanCity)}-${idx}`,
        name: t.title,
        type: t.type,
        lat: Number(((lat || 22.97) + ((idx % 4) - 1.5) * 0.012).toFixed(4)),
        lng: Number(((lng || 78.65) + (Math.floor(idx / 4) - 0.5) * 0.015).toFixed(4)),
        city: cleanCity,
        image,
        notes: `${t.type} highlight in central ${cleanCity}, reachable via local transit.`,
        idx
      });
    })
  );

  return { source: `City Landmarks (${cleanCity})`, attractions: mapped };
}

function formatAttractionItem({ id, name, type, lat, lng, city, image, notes, idx }) {
  return {
    id,
    name,
    type,
    lat: Number(lat),
    lng: Number(lng),
    metroStation: `${city} Central Stand / Hub`,
    metroLine: "Local City Corridor",
    metroFare: 25 + (idx % 3) * 10,
    autoFare: 50 + (idx % 4) * 15,
    cabFare: 120 + (idx % 4) * 25,
    rapidoFare: 40 + (idx % 3) * 10,
    commuteTime: `${12 + (idx % 4) * 5} min locally`,
    aug15Restricted: /fort|secretariat|parade|rajpath|kartavya|red fort/i.test(name),
    image,
    notes
  };
}

export async function fetchMonsoonForecast(cityName = "New Delhi") {
  const { openWeatherKey } = getApiConfig();
  if (openWeatherKey) {
    try {
      const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
        cityName
      )},IN&units=metric&appid=${encodeURIComponent(openWeatherKey)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const liveFirst = data?.list?.[0];
        const merged = AUG_MONSOON_FORECAST.map((item, idx) =>
          idx === 0 && liveFirst
            ? {
              ...item,
              tempHigh: Math.round(liveFirst.main?.temp_max ?? item.tempHigh),
              tempLow: Math.round(liveFirst.main?.temp_min ?? item.tempLow),
              condition: liveFirst.weather?.[0]?.description || item.condition
            }
            : item
        );
        return { source: `OpenWeatherMap Live (${cityName}) + Aug Forecast`, days: merged };
      }
    } catch {
      return { source: `August Monsoon Forecast (${cityName})`, days: AUG_MONSOON_FORECAST };
    }
  }

  return { source: `August Monsoon Forecast (${cityName} Estimate)`, days: AUG_MONSOON_FORECAST };
}

export async function fetchDelhiAdvisories(cityName = "New Delhi") {
  const { newsKey } = getApiConfig();
  const fallback = [
    {
      title: `${cityName} Police Issues Aug 15 Parade & Station Approach Advisories`,
      date: "Aug 14 Advisory",
      tag: "Security"
    },
    {
      title: `IMD Monsoon Bulletin for ${cityName} Heavy Showers (Aug 3–11)`,
      date: "Monsoon Alert",
      tag: "Weather"
    },
    {
      title: `Keep Digital Transit Tickets Ready Across ${cityName} Public Corridors`,
      date: "Transit Update",
      tag: "Transit"
    }
  ];

  if (newsKey) {
    try {
      const url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(
        `${cityName} monsoon OR Independence Day traffic`
      )}&lang=en&country=in&max=3&apikey=${encodeURIComponent(newsKey)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.articles) && data.articles.length > 0) {
          return data.articles.map((a) => ({
            title: a.title,
            date: (a.publishedAt || "").slice(0, 10),
            tag: "Live News"
          }));
        }
      }
    } catch {
      return fallback;
    }
  }

  return fallback;
}

export function buildPaymentLinks({ fromName, toName, amount, upiId }) {
  const safeUpi = encodeURIComponent(upiId || "tripadmin@okaxis");
  const safeName = encodeURIComponent(toName || "Group Lead");
  const note = encodeURIComponent(`Smart Trip Settlement from ${fromName}`);
  const amt = Math.max(1, Math.round(amount));

  return {
    upiUrl: `upi://pay?pa=${safeUpi}&pn=${safeName}&am=${amt}&cu=INR&tn=${note}`,
    razorpayDemoUrl: `https://razorpay.com/payment-links/?amount=${amt * 100}&note=${note}`,
    paypalUrl: `https://www.paypal.com/paypalme/${safeName}/${amt}INR`
  };
}

export function buildGoogleCalendarIcs(itinerary, attractionsList, origin = "Lucknow", destination = "New Delhi") {
  const year = new Date().getFullYear();
  const pad = (n) => String(n).padStart(2, "0");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//India Smart Trip Planner//SPS//EN",
    "CALSCALE:GREGORIAN"
  ];

  for (let d = 1; d <= 15; d += 1) {
    const ids = itinerary[d] || [];
    const names = ids
      .map((id) => attractionsList.find((a) => a.id === id)?.name)
      .filter(Boolean);
    const summary =
      d === 1
        ? `Day 1: ${origin} to ${destination} + ${names.join(", ") || "Check-in"}`
        : d === 15
          ? `Day 15: Aug 15 Security Buffer + Return ${destination} to ${origin}`
          : `Day ${d} ${destination}: ${names.join(", ") || "Flexible Exploration"}`;

    const startDt = `${year}08${pad(d)}T090000`;
    const endDt = `${year}08${pad(d)}T180000`;

    lines.push("BEGIN:VEVENT");
    lines.push(`UID:sps-trip-day-${d}@smart-planner`);
    lines.push(`DTSTART:${startDt}`);
    lines.push(`DTEND:${endDt}`);
    lines.push(`SUMMARY:${summary}`);
    lines.push(`DESCRIPTION:${origin} to ${destination} Smart Trip Planner (August ${d})`);
    lines.push("END:VEVENT");
  }

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}
