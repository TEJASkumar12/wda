export const WMO_WEATHER_MAP = {
  0: { label: "Clear Sky", icon: "☀️" },
  1: { label: "Mainly Clear", icon: "🌤️" },
  2: { label: "Partly Cloudy", icon: "⛅" },
  3: { label: "Overcast", icon: "☁️" },
  45: { label: "Foggy", icon: "🌫️" },
  48: { label: "Rime Fog", icon: "🌫️" },
  51: { label: "Light Drizzle", icon: "🌦️" },
  61: { label: "Light Rain", icon: "🌧️" },
  63: { label: "Moderate Rain", icon: "🌧️" },
  65: { label: "Heavy Rain", icon: "⛈️" },
  71: { label: "Light Snow", icon: "❄️" },
  80: { label: "Rain Showers", icon: "🌦️" },
  95: { label: "Thunderstorm", icon: "⛈️" }
};

const SEARCH_ALIASES = {
  delhi: "new delhi",
  bangalore: "bengaluru",
  bombay: "mumbai",
  calcutta: "kolkata",
  madras: "chennai",
  cochin: "kochi",
  baroda: "vadodara",
  goa: "south goa"
};

export function normalizeCityLookup(rawQuery) {
  const cleaned = String(rawQuery || "").trim().toLowerCase();
  return SEARCH_ALIASES[cleaned] || cleaned;
}

export function findCityByQuery(cities, rawQuery) {
  const normalized = normalizeCityLookup(rawQuery);
  if (!normalized) return null;

  const exact = cities.find(
    (c) => c.name.toLowerCase() === normalized || c.city.toLowerCase() === normalized
  );
  if (exact) return exact;

  return (
    cities.find(
      (c) =>
        c.name.toLowerCase().includes(normalized) ||
        (c.state || c.region || "").toLowerCase().includes(normalized)
    ) || null
  );
}

export function filterAndSortDestinations(places, { searchText = "", category = "All", maxBudget = Infinity }) {
  const query = normalizeCityLookup(searchText);
  const filtered = places.filter((place) => {
    const stateText = (place.state || place.region || "").toLowerCase();
    const descText = (place.description || place.tagline || "").toLowerCase();
    const matchesSearch =
      !query ||
      place.name.toLowerCase().includes(query) ||
      (place.city || "").toLowerCase().includes(query) ||
      stateText.includes(query) ||
      place.category.toLowerCase().includes(query) ||
      descText.includes(query);

    const matchesCategory = category === "All" || place.category === category;
    const matchesBudget = place.price <= Number(maxBudget);
    return matchesSearch && matchesCategory && matchesBudget;
  });

  return [...filtered].sort((a, b) => b.rating - a.rating);
}

export function getItineraryDaysList(itinerary) {
  const daySet = new Set([1, 2, 3]);
  itinerary.forEach((item) => {
    const d = Number(item.day);
    if (d >= 1) daySet.add(d);
  });
  return Array.from(daySet).sort((a, b) => a - b);
}

export function calculateHaversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function estimateWalkingMinutes(distanceKm) {
  return Math.max(1, Math.ceil((distanceKm * 1000) / 80));
}

export function calculateFallbackFares(distanceKm, cityTariff = null) {
  const km = Math.max(0.5, Number(distanceKm) || 1);
  const autoBase = cityTariff?.auto?.base ?? 25;
  const autoPerKm = cityTariff?.auto?.perKm ?? 14;
  const cabBase = cityTariff?.cab?.base ?? 45;
  const cabPerKm = cityTariff?.cab?.perKm ?? 20;

  return {
    autoBase,
    autoPerKm,
    cabBase,
    cabPerKm,
    auto: Math.round(autoBase + km * autoPerKm),
    cab: Math.round(cabBase + km * cabPerKm)
  };
}

export function evaluateScamGuard({ tariff, distance, quotedPrice, isNight = false }) {
  const d = Number(distance);
  const q = Number(quotedPrice);
  if (Number.isNaN(d) || d <= 0 || Number.isNaN(q) || q <= 0 || !tariff) {
    return {
      valid: false,
      error: "Please enter a valid positive distance (min 0.5 km) and quoted price."
    };
  }

  const rawBase = tariff.base + d * tariff.perKm;
  const adjustedBase = Math.round(rawBase * (isNight ? 1.25 : 1));
  const fairMax = Math.round(rawBase * (isNight ? 1.25 : 1) * 1.15);
  const markupPct = Math.round(((q - fairMax) / fairMax) * 100);
  const extraAmount = Math.max(0, Math.round(q - fairMax));

  let status = "fair";
  let alertClass = "alert-success";
  let title = "Fair Price";

  if (q > fairMax * 1.25) {
    status = "overpriced";
    alertClass = "alert-danger";
    title = "Overpriced Quote";
  } else if (q > fairMax) {
    status = "moderate";
    alertClass = "alert-warning";
    title = "Moderate Markup";
  }

  return {
    valid: true,
    status,
    alertClass,
    title,
    baseFare: adjustedBase,
    fairMax,
    quotedPrice: q,
    markupPct,
    extraAmount
  };
}

export function computeDayMetrics(itinerary, activeDay) {
  const totalTripCost = itinerary.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  const dayItems = itinerary.filter((item) => item.day === activeDay);
  const dayCost = dayItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  const fatigueScore = dayItems.reduce((sum, item) => sum + (Number(item.fatiguePoints) || 0), 0);

  return {
    dayItems,
    dayCost,
    fatigueScore,
    totalTripCost,
    progressPercent: Math.min(fatigueScore, 100),
    isHighFatigue: fatigueScore > 80,
    isGreenZone: fatigueScore >= 30 && fatigueScore <= 75
  };
}

export function getLightRecommendations(places) {
  return places.filter((place) => place.fatiguePoints <= 20);
}

export function analyzeHotelOffers(hotel) {
  const validOffers = (hotel.offers || []).filter(
    (offer) => offer && typeof offer.price === "number" && offer.price > 0 && offer.url
  );

  if (validOffers.length === 0) {
    return {
      offers: [],
      lowestPrice: null,
      highestPrice: null,
      savings: 0,
      hasComparison: false,
      winningOffer: null
    };
  }

  const prices = validOffers.map((offer) => offer.price);
  const lowestPrice = Math.min(...prices);
  const highestPrice = Math.max(...prices);
  const hasComparison = validOffers.length >= 2;
  const savings = hasComparison ? highestPrice - lowestPrice : 0;
  const winningOffer = validOffers.find((offer) => offer.price === lowestPrice) || validOffers[0];

  return {
    offers: validOffers,
    lowestPrice,
    highestPrice,
    savings,
    hasComparison,
    winningOffer
  };
}

const CITY_NEIGHBORHOODS = {
  mumbai: ["Colaba Causeway", "Marine Drive", "Bandra West", "Juhu Beachfront", "Lower Parel", "Fort Heritage", "Powai Lake"],
  jaipur: ["Bani Park", "MI Road", "C-Scheme", "Amer Foothills", "Malviya Nagar", "Pink City Gate", "Jawahar Circle"],
  manali: ["Old Manali", "Mall Road", "Vashisht Village", "Log Huts Area", "Solang Road", "Aleo Valley", "Hadimba Ridge"],
  "south goa": ["Palolem Bay", "Agonda Cliffs", "Benaulim Shore", "Cavelossim Dunes", "Colva Coast", "Varca Palms", "Majorda"],
  "new delhi": ["Connaught Place", "Hauz Khas", "Aerocity", "Karol Bagh", "Chanakyapuri", "Lodi Colony", "Paharganj"],
  bengaluru: ["Indiranagar", "MG Road", "Koramangala", "Jayanagar", "Ulsoor Lake", "Whitefield", "Lavelle Road"],
  udaipur: ["Lake Pichola", "Fateh Sagar", "Ambrai Ghat", "Hathipole", "Saheli Marg", "City Palace Gate", "Sajjangarh"],
  agra: ["Taj East Gate", "Fatehabad Road", "Sadar Bazaar", "Civil Lines", "Mehtab Bagh", "Sikandra", "Taj Ganj"],
  varanasi: ["Dashashwamedh", "Assi Ghat", "Cantt Road", "Godowlia", "Sigra", "Nadesar", "Shivala"],
  rishikesh: ["Tapovan", "Lakshman Jhula", "Ram Jhula", "Shivpuri", "Triveni Ghat", "Muni Ki Reti", "Ganga Vihar"],
  munnar: ["Chithirapuram", "Devikulam", "Old Munnar", "Pallivasal", "Mattupetty Road", "Anachal", "Lockhart Gap"],
  darjeeling: ["Mall Road", "Chowrasta", "Ghoom Ridge", "Observatory Hill", "Jalapahar", "Lebong", "Happy Valley"],
  kolkata: ["Park Street", "Esplanade", "Salt Lake", "Ballygunge", "Alipore", "Howrah Riverfront", "New Town"],
  chennai: ["Mylapore", "Marina Promenade", "Besant Nagar", "T. Nagar", "Nungambakkam", "Guindy", "Adyar"],
  hyderabad: ["Banjara Hills", "Jubilee Hills", "Hussain Sagar", "Charminar Bazaar", "Gachibowli", "Somajiguda", "Begumpet"],
  pune: ["Deccan Gymkhana", "Koregaon Park", "Shivajinagar", "Camp", "Viman Nagar", "Kothrud", "Baner"],
  kochi: ["Fort Kochi", "Mattancherry", "Marine Drive", "Willingdon Island", "Bolgatty", "Edappally", "Vypin Coast"],
  "havelock island": ["Govind Nagar", "Vijay Nagar", "Radhanagar", "Kalapathar", "Swaraj Jetty", "Shyam Nagar", "Dolphin Point"],
  "spiti valley": ["Kaza Market", "Key Foothills", "Rangrik", "Langza", "Tabo", "Kibber", "Hikkim"],
  vadodara: ["Alkapuri", "Sayajigunj", "Fatehgunj", "Mandvi", "Akota", "Gotri", "Karelibaug"],
  nanded: ["Vazirabad", "Hazur Sahib Gate", "Shivaji Nagar", "CIDCO", "Taroda Naka", "Godavari Bank", "Station Road"]
};

const HOTEL_STYLES = [
  { prefix: "Grand", suffix: "Palace", rating: 4.9, baseRate: 5200, amenities: ["Free Breakfast", "Pool", "Spa"] },
  { prefix: "", suffix: "Heritage Suites", rating: 4.7, baseRate: 4100, amenities: ["Free Breakfast", "Free Wi-Fi", "Heritage Tours"] },
  { prefix: "The", suffix: "Boutique Stay", rating: 4.6, baseRate: 3600, amenities: ["Free Wi-Fi", "Rooftop Dining"] },
  { prefix: "", suffix: "Residency Inn", rating: 4.4, baseRate: 2850, amenities: ["Free Breakfast", "24/7 Front Desk"] },
  { prefix: "Royal", suffix: "Skyline Grand", rating: 4.5, baseRate: 4600, amenities: ["Pool Access", "Gym", "Free Wi-Fi"] },
  { prefix: "", suffix: "Courtyard Retreat", rating: 4.2, baseRate: 2400, amenities: ["Free Parking", "Free Wi-Fi"] },
  { prefix: "Hotel", suffix: "Central Comfort", rating: 3.9, baseRate: 1850, amenities: ["Express Check-in", "Free Wi-Fi"] }
];

function deterministicHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) % 100000;
  }
  return h;
}

function titleCaseCity(text) {
  return String(text || "")
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

export function generateHotelsForCity(cityQuery, curatedHotels = []) {
  const normalized = normalizeCityLookup(cityQuery);
  const enrichHotel = (h) => {
    const hash = deterministicHash(h.id || h.name);
    return {
      ...h,
      reviewCount: h.reviewCount || 240 + (hash % 980),
      amenities: h.amenities || ["Free Breakfast", "Free Wi-Fi", "24/7 Support"]
    };
  };

  if (!normalized || normalized.length < 2) {
    return curatedHotels.map(enrichHotel);
  }

  const displayCity = titleCaseCity(normalized);
  const matchingExisting = curatedHotels
    .filter(
      (h) =>
        h.city.toLowerCase().includes(normalized) ||
        h.name.toLowerCase().includes(normalized)
    )
    .map(enrichHotel);

  const neighborhoods = CITY_NEIGHBORHOODS[normalized] || [
    "Central Bazaar",
    "Heritage Square",
    "Park View",
    "Lakefront",
    "Civil Lines",
    "Station Road",
    "Old Town"
  ];

  const results = [...matchingExisting];
  const usedNames = new Set(results.map((h) => h.name.toLowerCase()));
  const slug = normalized.replace(/[^a-z0-9]+/g, "-");

  for (let i = 0; i < HOTEL_STYLES.length && results.length < 7; i += 1) {
    const style = HOTEL_STYLES[i];
    const neighborhood = neighborhoods[i % neighborhoods.length];
    const cleanNeighborhood = neighborhood.split(" ")[0];
    const rawName = style.prefix
      ? `${style.prefix} ${i % 2 === 0 ? displayCity : cleanNeighborhood} ${style.suffix}`
      : `${neighborhood} ${style.suffix}`;
    const name = rawName.replace(/\s+/g, " ").trim();
    if (usedNames.has(name.toLowerCase())) continue;
    usedNames.add(name.toLowerCase());

    const seed = deterministicHash(`${normalized}-${name}`);
    const mmtPrice = style.baseRate + (seed % 7) * 140 + 180;
    const agodaPrice = style.baseRate + (seed % 5) * 120;
    const goibiboPrice = style.baseRate + (seed % 6) * 130 + 90;
    const encodedSearch = encodeURIComponent(`${name} ${displayCity}`);

    const allOffers = [
      {
        site: "MakeMyTrip",
        price: mmtPrice,
        freeBreakfast: style.rating >= 4.2,
        freeCancellation: true,
        url: `https://www.makemytrip.com/hotels/hotel-listing/?searchText=${encodedSearch}&ref=gotrip_partner`
      },
      {
        site: "Agoda",
        price: agodaPrice,
        freeBreakfast: true,
        freeCancellation: style.rating >= 4.0,
        url: `https://www.agoda.com/search?text=${encodedSearch}&utm_source=gotrip`
      },
      {
        site: "Goibibo",
        price: goibiboPrice,
        freeBreakfast: i % 2 === 0,
        freeCancellation: true,
        url: `https://www.goibibo.com/hotels/?q=${encodedSearch}&ref=gotrip_partner`
      }
    ];

    results.push({
      id: `gen-${slug}-${i}`,
      name,
      city: `${neighborhood}, ${displayCity}`,
      rating: style.rating,
      reviewCount: 190 + (seed % 1180),
      amenities: style.amenities,
      offers: i === 6 ? allOffers.slice(1, 3) : allOffers
    });
  }

  return results;
}

export function sortAndFilterHotels(hotels, { sortBy = "rating-desc", minRating = 0 } = {}) {
  const minVal = Number(minRating) || 0;
  const filtered = hotels.filter((h) => Number(h.rating) >= minVal);

  return [...filtered].sort((a, b) => {
    const aStats = analyzeHotelOffers(a);
    const bStats = analyzeHotelOffers(b);
    const aPrice = aStats.lowestPrice ?? Infinity;
    const bPrice = bStats.lowestPrice ?? Infinity;

    if (sortBy === "price-asc") return aPrice - bPrice;
    if (sortBy === "price-desc") return bPrice - aPrice;
    if (sortBy === "savings-desc") return (bStats.savings || 0) - (aStats.savings || 0);
    return (b.rating || 0) - (a.rating || 0) || aPrice - bPrice;
  });
}
