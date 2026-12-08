export const DEFAULT_CHARTER = {
  origin: "Lucknow",
  destination: "New Delhi",
  originCode: "LKO",
  destCode: "DEL",
  originLat: 26.8467,
  originLng: 80.9462,
  destLat: 28.6139,
  destLng: 77.209,
  startDate: "Aug 1",
  endDate: "Aug 15",
  travelers: 4,
  totalBudget: 60000
};

export const INDIA_CITY_META = {
  lucknow: { name: "Lucknow", state: "Uttar Pradesh", lat: 26.8467, lng: 80.9462, code: "LKO" },
  "new delhi": { name: "New Delhi", state: "Delhi NCR", lat: 28.6139, lng: 77.209, code: "DEL" },
  delhi: { name: "New Delhi", state: "Delhi NCR", lat: 28.6139, lng: 77.209, code: "DEL" },
  jaipur: { name: "Jaipur", state: "Rajasthan", lat: 26.9124, lng: 75.7873, code: "JAI" },
  mumbai: { name: "Mumbai", state: "Maharashtra", lat: 19.076, lng: 72.8777, code: "BOM" },
  goa: { name: "Goa", state: "Goa", lat: 15.2993, lng: 74.124, code: "GOI" },
  manali: { name: "Manali", state: "Himachal Pradesh", lat: 32.2396, lng: 77.1887, code: "KUU" },
  vadodara: { name: "Vadodara", state: "Gujarat", lat: 22.3072, lng: 73.1812, code: "BDQ" },
  bengaluru: { name: "Bengaluru", state: "Karnataka", lat: 12.9716, lng: 77.5946, code: "BLR" },
  bangalore: { name: "Bengaluru", state: "Karnataka", lat: 12.9716, lng: 77.5946, code: "BLR" },
  kolkata: { name: "Kolkata", state: "West Bengal", lat: 22.5726, lng: 88.3639, code: "CCU" },
  chennai: { name: "Chennai", state: "Tamil Nadu", lat: 13.0827, lng: 80.2707, code: "MAA" },
  hyderabad: { name: "Hyderabad", state: "Telangana", lat: 17.385, lng: 78.4867, code: "HYD" },
  pune: { name: "Pune", state: "Maharashtra", lat: 18.5204, lng: 73.8567, code: "PNQ" },
  udaipur: { name: "Udaipur", state: "Rajasthan", lat: 24.5854, lng: 73.7125, code: "UDR" },
  varanasi: { name: "Varanasi", state: "Uttar Pradesh", lat: 25.3176, lng: 82.9739, code: "VNS" },
  agra: { name: "Agra", state: "Uttar Pradesh", lat: 27.1767, lng: 78.0081, code: "AGR" },
  kochi: { name: "Kochi", state: "Kerala", lat: 9.9312, lng: 76.2673, code: "COK" },
  munnar: { name: "Munnar", state: "Kerala", lat: 10.0889, lng: 77.0595, code: "COK" },
  rishikesh: { name: "Rishikesh", state: "Uttarakhand", lat: 30.0869, lng: 78.2676, code: "DED" },
  nanded: { name: "Nanded", state: "Maharashtra", lat: 19.1663, lng: 77.3104, code: "NDC" }
};

export const HOTEL_FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
];

export const ATTRACTION_FALLBACK_IMAGES = {
  Outdoor: [
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80"
  ],
  Indoor: [
    "https://images.unsplash.com/photo-1554907984-15263bfd63bd?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80"
  ]
};

export const DEFAULT_WBS = [
  { id: "wbs-1", phase: "pre", title: "Book onward (Aug 1) & return (Aug 15) inter-city tickets", owner: "Logistics Lead", done: true },
  { id: "wbs-2", phase: "pre", title: "Confirm 14-night hotel booking near central public transit", owner: "Stay Lead", done: true },
  { id: "wbs-3", phase: "pre", title: "Pack umbrellas, waterproof shoe covers & light monsoon gear", owner: "All Travelers", done: false },
  { id: "wbs-4", phase: "pre", title: "Configure transit smart cards & digital UPI payment backup", owner: "Transit Lead", done: false },
  { id: "wbs-5", phase: "exec", title: "Day 1 (Aug 1): Arrival, hotel check-in & evening landmark walk", owner: "Group", done: false },
  { id: "wbs-6", phase: "exec", title: "Days 2–5: Core heritage monuments & local neighborhood markets", owner: "Group", done: false },
  { id: "wbs-7", phase: "exec", title: "Days 6–10: Swap rainy outdoor stops to indoor museums & galleries", owner: "Risk Lead", done: false },
  { id: "wbs-8", phase: "exec", title: "Day 8 Mid-Trip Finance Audit: Review 15% contingency reserve", owner: "Finance Lead", done: false },
  { id: "wbs-9", phase: "exec", title: "Day 14 (Aug 14): Pack luggage & verify Aug 15 transit buffer", owner: "Logistics Lead", done: false },
  { id: "wbs-10", phase: "close", title: "Aug 15 Morning: Avoid Independence Day restricted parade zones", owner: "Safety Lead", done: false },
  { id: "wbs-11", phase: "close", title: "Aug 15 Afternoon: Final expense split settlement via UPI / Razorpay", owner: "Finance Lead", done: false },
  { id: "wbs-12", phase: "close", title: "Aug 15 Evening: Board return transport with +2.5 hr security buffer", owner: "Group", done: false }
];

export const DEFAULT_RISKS = [
  {
    id: "R-01",
    title: "August Monsoon Downpour & Urban Waterlogging",
    impact: "High",
    mitigation: "Monitor daily rain probability; click 'Auto-Swap Rainy Outdoor Days' to switch outdoor visits to indoor museums.",
    status: "Monitored"
  },
  {
    id: "R-02",
    title: "August 15 Independence Day Security & Road Closures",
    impact: "High",
    mitigation: "Avoid central parade corridors before 12:30 PM on Aug 15; allow +2.5 hr buffer to railway stations or airports.",
    status: "Critical Active"
  },
  {
    id: "R-03",
    title: "App Cab Surge & Unplanned Meal Cost Overrun",
    impact: "Medium",
    mitigation: "Prefer Metro/public buses over surge cabs; lock 15% Contingency Reserve inside the Project Charter.",
    status: "Mitigated"
  },
  {
    id: "R-04",
    title: "Inter-City Weather Delay Along Origin–Destination Corridor",
    impact: "Medium",
    mitigation: "Choose morning Shatabdi/Tejas trains or non-stop flights with afternoon check-in buffer on Aug 1.",
    status: "Monitored"
  }
];

export const TRANSIT_OPTIONS = {
  train: {
    onward: [
      { id: "tr-on-1", name: "82501 Tejas Express", route: "LJN → NDLS", dep: "06:10 AM", arr: "12:25 PM", duration: "6h 15m", cls: "AC Chair Car", pricePerPerson: 1680 },
      { id: "tr-on-2", name: "12003 Swarna Shatabdi", route: "LKO → NDLS", dep: "03:30 PM", arr: "10:25 PM", duration: "6h 55m", cls: "AC Chair Car", pricePerPerson: 1245 },
      { id: "tr-on-3", name: "12229 Lucknow Mail (Overnight)", route: "LKO → NDLS", dep: "10:00 PM", arr: "06:55 AM", duration: "8h 55m", cls: "3A AC", pricePerPerson: 960 },
      { id: "tr-on-4", name: "12429 AC Superfast Express", route: "LKO → NDLS", dep: "11:25 PM", arr: "07:30 AM", duration: "8h 05m", cls: "3A AC", pricePerPerson: 985 }
    ],
    return: [
      { id: "tr-ret-1", name: "82502 Tejas Express", route: "NDLS → LJN", dep: "03:40 PM", arr: "10:05 PM", duration: "6h 25m", cls: "AC Chair Car", pricePerPerson: 1680 },
      { id: "tr-ret-2", name: "12004 Swarna Shatabdi", route: "NDLS → LKO", dep: "06:10 AM", arr: "12:55 PM", duration: "6h 45m", cls: "AC Chair Car", pricePerPerson: 1245 },
      { id: "tr-ret-3", name: "12230 Lucknow Mail (Night)", route: "NDLS → LKO", dep: "10:00 PM", arr: "06:45 AM", duration: "8h 45m", cls: "3A AC", pricePerPerson: 960 },
      { id: "tr-ret-4", name: "12558 Sapt Kranti SF", route: "ANVT → LKO", dep: "02:35 PM", arr: "10:15 PM", duration: "7h 40m", cls: "3A AC", pricePerPerson: 910 }
    ]
  },
  flight: {
    onward: [
      { id: "fl-on-1", name: "IndiGo 6E-2104", route: "LKO → DEL", dep: "07:45 AM", arr: "09:05 AM", duration: "1h 20m", cls: "Saver Non-Stop", pricePerPerson: 3450 },
      { id: "fl-on-2", name: "Air India AI-412", route: "LKO → DEL", dep: "01:15 PM", arr: "02:35 PM", duration: "1h 20m", cls: "Economy 20kg", pricePerPerson: 4120 },
      { id: "fl-on-3", name: "Akasa Air QP-1522", route: "LKO → DEL", dep: "06:50 PM", arr: "08:05 PM", duration: "1h 15m", cls: "Flexi Saver", pricePerPerson: 3290 }
    ],
    return: [
      { id: "fl-ret-1", name: "IndiGo 6E-2197", route: "DEL → LKO", dep: "04:10 PM", arr: "05:30 PM", duration: "1h 20m", cls: "Saver Non-Stop", pricePerPerson: 3580 },
      { id: "fl-ret-2", name: "Air India AI-431", route: "DEL → LKO", dep: "06:45 PM", arr: "08:00 PM", duration: "1h 15m", cls: "Economy 20kg", pricePerPerson: 4250 },
      { id: "fl-ret-3", name: "Akasa Air QP-1529", route: "DEL → LKO", dep: "08:35 PM", arr: "09:50 PM", duration: "1h 15m", cls: "Flexi Saver", pricePerPerson: 3390 }
    ]
  },
  bus: {
    onward: [
      { id: "bs-on-1", name: "State Volvo AC GoldLine", route: "ISBT → Terminus", dep: "09:00 PM", arr: "06:00 AM", duration: "9h 00m", cls: "2x2 Volvo Seater", pricePerPerson: 1180 },
      { id: "bs-on-2", name: "IntrCity SmartBus AC Sleeper", route: "Central → ISBT", dep: "10:15 PM", arr: "06:45 AM", duration: "8h 30m", cls: "AC Sleeper", pricePerPerson: 1350 },
      { id: "bs-on-3", name: "Zingbus Express AC Seater", route: "City Hub → Terminus", dep: "07:30 AM", arr: "04:00 PM", duration: "8h 30m", cls: "Pushback AC", pricePerPerson: 990 }
    ],
    return: [
      { id: "bs-ret-1", name: "State Volvo AC GoldLine", route: "Terminus → ISBT", dep: "09:30 PM", arr: "06:15 AM", duration: "8h 45m", cls: "2x2 Volvo Seater", pricePerPerson: 1180 },
      { id: "bs-ret-2", name: "IntrCity SmartBus AC Sleeper", route: "ISBT → City Hub", dep: "10:00 PM", arr: "06:30 AM", duration: "8h 30m", cls: "AC Sleeper", pricePerPerson: 1350 }
    ]
  }
};

export const DELHI_HOTELS = [
  {
    id: "ht-cp-regent",
    name: "Hotel Connaught Mews",
    area: "Connaught Place",
    address: "Janpath Lane, Connaught Place, New Delhi",
    lat: 28.6289,
    lng: 77.2185,
    metro: "Rajiv Chowk Metro (350 m)",
    rating: 4.7,
    image: HOTEL_FALLBACK_IMAGES[0],
    amenities: ["Breakfast", "Wi-Fi", "Metro Hub"],
    offers: [
      { site: "Goibibo", perNight: 2150, url: "https://www.goibibo.com/hotels/?q=Hotel%20Connaught%20Mews%20New%20Delhi" },
      { site: "Agoda", perNight: 1980, url: "https://www.agoda.com/search?text=Connaught%20Place%20New%20Delhi" },
      { site: "MakeMyTrip", perNight: 2290, url: "https://www.makemytrip.com/hotels/hotel-listing/?searchText=Connaught%20Place%20Delhi" }
    ]
  },
  {
    id: "ht-karol-bagh",
    name: "Karol Bagh Heritage Residency",
    area: "Karol Bagh",
    address: "Pusa Road, Karol Bagh, New Delhi",
    lat: 28.6458,
    lng: 77.1892,
    metro: "Karol Bagh Blue Line (250 m)",
    rating: 4.5,
    image: HOTEL_FALLBACK_IMAGES[1],
    amenities: ["Breakfast", "Free Cancel", "AC"],
    offers: [
      { site: "MakeMyTrip", perNight: 1580, url: "https://www.makemytrip.com/hotels/hotel-listing/?searchText=Karol%20Bagh%20Delhi" },
      { site: "Goibibo", perNight: 1490, url: "https://www.goibibo.com/hotels/?q=Karol%20Bagh%20New%20Delhi" },
      { site: "Agoda", perNight: 1650, url: "https://www.agoda.com/search?text=Karol%20Bagh%20New%20Delhi" }
    ]
  },
  {
    id: "ht-paharganj-stay",
    name: "Zostel & Metro Grand Inn",
    area: "Paharganj",
    address: "Chuna Mandi, Opposite NDLS Gate, New Delhi",
    lat: 28.642,
    lng: 77.2135,
    metro: "New Delhi Railway Metro (400 m)",
    rating: 4.4,
    image: HOTEL_FALLBACK_IMAGES[2],
    amenities: ["NDLS Walk", "Lockers", "Wi-Fi"],
    offers: [
      { site: "Agoda", perNight: 1180, url: "https://www.agoda.com/search?text=New%20Delhi%20Railway%20Station" },
      { site: "Goibibo", perNight: 1290, url: "https://www.goibibo.com/hotels/?q=Paharganj%20New%20Delhi" },
      { site: "MakeMyTrip", perNight: 1360, url: "https://www.makemytrip.com/hotels/hotel-listing/?searchText=Paharganj%20New%20Delhi" }
    ]
  },
  {
    id: "ht-hauz-khas",
    name: "Green Park & Hauz Khas Boutique",
    area: "Hauz Khas",
    address: "Safdarjung Enclave, Hauz Khas, New Delhi",
    lat: 28.5535,
    lng: 77.2066,
    metro: "Hauz Khas Yellow/Magenta (500 m)",
    rating: 4.8,
    image: HOTEL_FALLBACK_IMAGES[3],
    amenities: ["Cafe Terrace", "Breakfast", "Safe Locality"],
    offers: [
      { site: "Agoda", perNight: 2290, url: "https://www.agoda.com/search?text=Hauz%20Khas%20New%20Delhi" },
      { site: "Goibibo", perNight: 2410, url: "https://www.goibibo.com/hotels/?q=Hauz%20Khas%20New%20Delhi" },
      { site: "MakeMyTrip", perNight: 2520, url: "https://www.makemytrip.com/hotels/hotel-listing/?searchText=Hauz%20Khas%20Delhi" }
    ]
  },
  {
    id: "ht-aerocity-express",
    name: "Aerocity Plaza Transit Suites",
    area: "Aerocity",
    address: "Hospitality District, IGI Aerocity, New Delhi",
    lat: 28.5504,
    lng: 77.1205,
    metro: "Delhi Aerocity Airport Express (200 m)",
    rating: 4.8,
    image: HOTEL_FALLBACK_IMAGES[4],
    amenities: ["Airport Shuttle", "Breakfast", "Pool"],
    offers: [
      { site: "MakeMyTrip", perNight: 3150, url: "https://www.makemytrip.com/hotels/hotel-listing/?searchText=Aerocity%20Delhi" },
      { site: "Agoda", perNight: 2890, url: "https://www.agoda.com/search?text=Aerocity%20New%20Delhi" },
      { site: "Goibibo", perNight: 3050, url: "https://www.goibibo.com/hotels/?q=Aerocity%20New%20Delhi" }
    ]
  }
];

export const DELHI_ATTRACTIONS = [
  {
    id: "del-india-gate",
    name: "India Gate & Kartavya Path",
    type: "Outdoor",
    lat: 28.6129,
    lng: 77.2295,
    metroStation: "Central Secretariat / Khan Market",
    metroLine: "Yellow / Violet Line",
    metroFare: 30,
    autoFare: 70,
    cabFare: 145,
    rapidoFare: 55,
    commuteTime: "20 min by Metro",
    aug15Restricted: true,
    image: ATTRACTION_FALLBACK_IMAGES.Outdoor[3],
    notes: "Grand ceremonial lawns; avoid before 1:00 PM on Aug 15 due to security cordons."
  },
  {
    id: "del-red-fort",
    name: "Red Fort (Lal Qila) & Chandni Chowk",
    type: "Outdoor",
    lat: 28.6562,
    lng: 77.241,
    metroStation: "Lal Qila Metro Station",
    metroLine: "Violet Line",
    metroFare: 30,
    autoFare: 80,
    cabFare: 160,
    rapidoFare: 60,
    commuteTime: "18 min by Metro",
    aug15Restricted: true,
    image: ATTRACTION_FALLBACK_IMAGES.Outdoor[0],
    notes: "Closed to public Aug 13–15 for Independence Day ceremony preparations."
  },
  {
    id: "del-national-museum",
    name: "National Museum (Janpath)",
    type: "Indoor",
    lat: 28.6118,
    lng: 77.2193,
    metroStation: "Udyog Bhawan / Janpath",
    metroLine: "Yellow / Violet Line",
    metroFare: 30,
    autoFare: 65,
    cabFare: 130,
    rapidoFare: 50,
    commuteTime: "15 min by Metro",
    aug15Restricted: false,
    image: ATTRACTION_FALLBACK_IMAGES.Indoor[0],
    notes: "Rain-proof indoor galleries covering Indus Valley, Chola bronzes & manuscripts."
  },
  {
    id: "del-humayun-tomb",
    name: "Humayun's Tomb & Sunder Nursery",
    type: "Outdoor",
    lat: 28.5933,
    lng: 77.2507,
    metroStation: "JLN Stadium / Hazrat Nizamuddin",
    metroLine: "Violet / Pink Line",
    metroFare: 30,
    autoFare: 60,
    cabFare: 140,
    rapidoFare: 55,
    commuteTime: "22 min by Metro + Auto",
    aug15Restricted: false,
    image: ATTRACTION_FALLBACK_IMAGES.Outdoor[1],
    notes: "UNESCO Charbagh garden architecture; best visited on dry mornings."
  },
  {
    id: "del-qutub-minar",
    name: "Qutub Minar Complex",
    type: "Outdoor",
    lat: 28.5245,
    lng: 77.1855,
    metroStation: "Qutab Minar Metro Station",
    metroLine: "Yellow Line",
    metroFare: 40,
    autoFare: 70,
    cabFare: 155,
    rapidoFare: 55,
    commuteTime: "30 min by Yellow Line",
    aug15Restricted: false,
    image: ATTRACTION_FALLBACK_IMAGES.Outdoor[2],
    notes: "Historic 73m sandstone tower & Iron Pillar in Mehrauli."
  },
  {
    id: "del-lotus-temple",
    name: "Lotus Temple (Bahá'í House)",
    type: "Indoor",
    lat: 28.5535,
    lng: 77.2588,
    metroStation: "Kalkaji Mandir",
    metroLine: "Violet / Magenta Line",
    metroFare: 40,
    autoFare: 60,
    cabFare: 135,
    rapidoFare: 50,
    commuteTime: "28 min by Metro",
    aug15Restricted: false,
    image: ATTRACTION_FALLBACK_IMAGES.Indoor[1],
    notes: "Covered serene marble prayer hall suitable for light rain showers."
  },
  {
    id: "del-rail-museum",
    name: "National Rail Museum (Chanakyapuri)",
    type: "Indoor",
    lat: 28.5855,
    lng: 77.1803,
    metroStation: "Durgabai Deshmukh South Campus",
    metroLine: "Pink Line",
    metroFare: 30,
    autoFare: 65,
    cabFare: 140,
    rapidoFare: 55,
    commuteTime: "24 min by Metro",
    aug15Restricted: false,
    image: ATTRACTION_FALLBACK_IMAGES.Indoor[2],
    notes: "Interactive indoor simulator gallery + heritage steam locomotives."
  },
  {
    id: "del-crafts-museum",
    name: "National Crafts Museum & Hastkala Academy",
    type: "Indoor",
    lat: 28.6132,
    lng: 77.2414,
    metroStation: "Supreme Court (Pragati Maidan)",
    metroLine: "Blue Line",
    metroFare: 30,
    autoFare: 60,
    cabFare: 130,
    rapidoFare: 45,
    commuteTime: "16 min by Blue Line",
    aug15Restricted: false,
    image: ATTRACTION_FALLBACK_IMAGES.Indoor[3],
    notes: "Covered textile, woodcarving & folk art pavilions + Cafe Lota."
  },
  {
    id: "del-hauz-khas",
    name: "Hauz Khas Fort, Lake & Village",
    type: "Outdoor",
    lat: 28.5535,
    lng: 77.1942,
    metroStation: "Hauz Khas / Green Park",
    metroLine: "Yellow / Magenta Line",
    metroFare: 40,
    autoFare: 60,
    cabFare: 130,
    rapidoFare: 50,
    commuteTime: "25 min by Yellow Line",
    aug15Restricted: false,
    image: ATTRACTION_FALLBACK_IMAGES.Outdoor[4],
    notes: "14th-century lakeside ruins paired with shaded artisan cafes."
  },
  {
    id: "del-select-citywalk",
    name: "Select Citywalk & DLF Avenue (Saket)",
    type: "Indoor",
    lat: 28.5286,
    lng: 77.2193,
    metroStation: "Malviya Nagar Metro Station",
    metroLine: "Yellow Line",
    metroFare: 40,
    autoFare: 65,
    cabFare: 140,
    rapidoFare: 50,
    commuteTime: "30 min by Yellow Line",
    aug15Restricted: false,
    image: ATTRACTION_FALLBACK_IMAGES.Indoor[1],
    notes: "Fully indoor monsoon backup for dining, cinema, shopping, and Aug 15 morning safety."
  }
];

export const AUG_MONSOON_FORECAST = [
  { day: 1, date: "Aug 1", tempHigh: 33, tempLow: 27, rainProb: 30, condition: "Partly Cloudy", icon: "⛅" },
  { day: 2, date: "Aug 2", tempHigh: 32, tempLow: 26, rainProb: 35, condition: "Humid Breeze", icon: "🌤️" },
  { day: 3, date: "Aug 3", tempHigh: 29, tempLow: 25, rainProb: 75, condition: "Monsoon Showers", icon: "🌧️" },
  { day: 4, date: "Aug 4", tempHigh: 31, tempLow: 26, rainProb: 40, condition: "Light Clouds", icon: "⛅" },
  { day: 5, date: "Aug 5", tempHigh: 30, tempLow: 25, rainProb: 65, condition: "Afternoon Rain", icon: "🌦️" },
  { day: 6, date: "Aug 6", tempHigh: 28, tempLow: 24, rainProb: 85, condition: "Heavy Rain", icon: "⛈️" },
  { day: 7, date: "Aug 7", tempHigh: 32, tempLow: 26, rainProb: 35, condition: "Clearing Skies", icon: "🌤️" },
  { day: 8, date: "Aug 8", tempHigh: 33, tempLow: 27, rainProb: 25, condition: "Sunny Intervals", icon: "☀️" },
  { day: 9, date: "Aug 9", tempHigh: 29, tempLow: 25, rainProb: 70, condition: "Passing Squall", icon: "🌧️" },
  { day: 10, date: "Aug 10", tempHigh: 31, tempLow: 26, rainProb: 45, condition: "Warm & Humid", icon: "⛅" },
  { day: 11, date: "Aug 11", tempHigh: 28, tempLow: 25, rainProb: 80, condition: "Thunderstorms", icon: "⛈️" },
  { day: 12, date: "Aug 12", tempHigh: 32, tempLow: 26, rainProb: 30, condition: "Bright & Mild", icon: "🌤️" },
  { day: 13, date: "Aug 13", tempHigh: 33, tempLow: 27, rainProb: 25, condition: "Clear", icon: "☀️" },
  { day: 14, date: "Aug 14", tempHigh: 31, tempLow: 26, rainProb: 45, condition: "Evening Drizzle", icon: "🌦️" },
  { day: 15, date: "Aug 15", tempHigh: 30, tempLow: 25, rainProb: 55, condition: "Monsoon + Security", icon: "🇮🇳" }
];

export const DEFAULT_EXPENSES = [
  { id: "exp-1", desc: "Local Metro & Bus Smart Cards (x4)", payer: "Harsh", category: "Local Commute", amount: 800 },
  { id: "exp-2", desc: "Old Town Street Food & Dinner", payer: "Aarav", category: "Food", amount: 1400 },
  { id: "exp-3", desc: "Monument & Museum Entry Passes", payer: "Priya", category: "Tickets", amount: 640 },
  { id: "exp-4", desc: "City Center Group Lunch", payer: "Neha", category: "Food", amount: 2200 }
];
