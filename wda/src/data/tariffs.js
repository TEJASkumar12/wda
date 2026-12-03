export const CITY_TARIFFS = {
  Jaipur: {
    auto: { label: "Auto Rickshaw", base: 25, perKm: 14 },
    cab: { label: "City Cab", base: 45, perKm: 20 },
    erickshaw: { label: "E-Rickshaw", base: 15, perKm: 10 }
  },
  "South Goa": {
    auto: { label: "Auto Rickshaw", base: 35, perKm: 18 },
    cab: { label: "Tourist Cab", base: 60, perKm: 24 },
    erickshaw: { label: "Shuttle / Bike", base: 20, perKm: 11 }
  },
  Manali: {
    auto: { label: "Auto Rickshaw", base: 40, perKm: 18 },
    cab: { label: "Hill Cab", base: 70, perKm: 26 },
    erickshaw: { label: "Shared Jeep", base: 25, perKm: 12 }
  },
  Rishikesh: {
    auto: { label: "Auto Rickshaw", base: 25, perKm: 13 },
    cab: { label: "City Cab", base: 45, perKm: 19 },
    erickshaw: { label: "Vikram Tempo", base: 15, perKm: 9 }
  },
  Udaipur: {
    auto: { label: "Auto Rickshaw", base: 25, perKm: 14 },
    cab: { label: "City Cab", base: 45, perKm: 20 },
    erickshaw: { label: "E-Rickshaw", base: 15, perKm: 10 }
  },
  Varanasi: {
    auto: { label: "Auto Rickshaw", base: 20, perKm: 12 },
    cab: { label: "City Cab", base: 40, perKm: 18 },
    erickshaw: { label: "E-Rickshaw", base: 10, perKm: 8 }
  },
  Munnar: {
    auto: { label: "Hill Auto", base: 30, perKm: 16 },
    cab: { label: "Tourist Cab", base: 60, perKm: 22 },
    erickshaw: { label: "KSRTC Feeder", base: 18, perKm: 10 }
  },
  Darjeeling: {
    auto: { label: "Shared Taxi", base: 30, perKm: 15 },
    cab: { label: "Hill Cab", base: 65, perKm: 24 },
    erickshaw: { label: "Sumo Syndicate", base: 25, perKm: 12 }
  },
  Mumbai: {
    auto: { label: "Kaali-Peeli / Auto", base: 23, perKm: 15 },
    cab: { label: "City AC Cab", base: 50, perKm: 22 },
    erickshaw: { label: "BEST Feeder Bus", base: 10, perKm: 5 }
  },
  "New Delhi": {
    auto: { label: "Metered Auto", base: 30, perKm: 11 },
    cab: { label: "City Cab", base: 45, perKm: 20 },
    erickshaw: { label: "E-Rickshaw", base: 10, perKm: 8 }
  },
  Bengaluru: {
    auto: { label: "Metered Auto", base: 30, perKm: 15 },
    cab: { label: "City Cab", base: 55, perKm: 22 },
    erickshaw: { label: "BMTC Feeder", base: 15, perKm: 7 }
  },
  Kolkata: {
    auto: { label: "Yellow Taxi / Auto", base: 25, perKm: 14 },
    cab: { label: "App Cab", base: 45, perKm: 19 },
    erickshaw: { label: "Tram / E-Rickshaw", base: 10, perKm: 7 }
  },
  Chennai: {
    auto: { label: "City Auto", base: 35, perKm: 18 },
    cab: { label: "City Cab", base: 50, perKm: 21 },
    erickshaw: { label: "MTC Shuttle", base: 12, perKm: 6 }
  },
  Hyderabad: {
    auto: { label: "City Auto", base: 25, perKm: 14 },
    cab: { label: "City Cab", base: 45, perKm: 20 },
    erickshaw: { label: "Metro Feeder", base: 12, perKm: 7 }
  },
  Pune: {
    auto: { label: "Metered Auto", base: 25, perKm: 15 },
    cab: { label: "City Cab", base: 45, perKm: 20 },
    erickshaw: { label: "PMPML Shuttle", base: 12, perKm: 6 }
  },
  Agra: {
    auto: { label: "City Auto", base: 25, perKm: 14 },
    cab: { label: "Tourist Cab", base: 50, perKm: 21 },
    erickshaw: { label: "E-Rickshaw", base: 15, perKm: 9 }
  },
  Kochi: {
    auto: { label: "Metered Auto", base: 30, perKm: 15 },
    cab: { label: "Harbor Cab", base: 50, perKm: 21 },
    erickshaw: { label: "Water Metro", base: 20, perKm: 6 }
  },
  Vadodara: {
    auto: { label: "Metered Auto", base: 20, perKm: 12 },
    cab: { label: "City Cab", base: 40, perKm: 18 },
    erickshaw: { label: "Shared Auto", base: 12, perKm: 8 }
  },
  Nanded: {
    auto: { label: "City Auto", base: 20, perKm: 12 },
    cab: { label: "City Cab", base: 40, perKm: 18 },
    erickshaw: { label: "Shared Auto", base: 10, perKm: 7 }
  }
};

export const SCAM_ADVISORIES = {
  Jaipur: [
    "Drivers claiming Amber Fort is closed and redirecting tourists to commission gem shops.",
    "Unmetered autos outside Sindhi Camp quoting flat ₹300 for 3 km."
  ],
  "South Goa": [
    "Always record a 360-degree walkaround video before taking rental scooters.",
    "Watch for inflated flat taxi quotes outside beach exits after 9 PM."
  ],
  Manali: [
    "Avoid overpriced roadside snow-suit bundles before Solang barrier.",
    "Verify official Atal Tunnel / Rohtang permit fees before paying agents."
  ],
  Rishikesh: [
    "Confirm rafting photo/GoPro package pricing in writing before launch.",
    "Shared Vikram tempos charge ₹20 flat between Tapovan and Ram Jhula."
  ],
  Udaipur: [
    "Purchase City Palace & Lake Pichola boat tickets only at official counters.",
    "Verify parking receipts near Fateh Sagar promenade."
  ],
  Varanasi: [
    "Confirm boat ride duration and return drop-off point before stepping aboard.",
    "Use shared e-rickshaws from Cantt Station to Godowlia Chowk for ₹20 per seat."
  ],
  Munnar: [
    "Confirm full-day tea estate cab sightseeing routes upfront before departure.",
    "Check official Eravikulam National Park bus entry tickets directly at the counter."
  ],
  Darjeeling: [
    "Check fixed point-to-point syndicate tariff boards near Chowk Bazaar stand.",
    "Book Darjeeling Himalayan Railway Joy Ride tickets only through official IRCTC portals."
  ],
  Mumbai: [
    "Insist on the official electronic meter in suburban autos and South Mumbai kaali-peeli cabs.",
    "Board suburban rail with UTS QR tickets to skip ticket counter queues."
  ],
  "New Delhi": [
    "Use Delhi Metro or prepaid airport/railway booths instead of unmetered station touts.",
    "Avoid unofficial travel 'information offices' near Connaught Place outer circle."
  ],
  Bengaluru: [
    "Book Namma Yatri or metered autos during rain/peak hours instead of flat-rate quotes.",
    "Verify BMTC Vayu Vajra bus bay timings directly inside official kiosks."
  ],
  Kolkata: [
    "Prefer yellow metered cabs or app cabs and check no-baggage surcharge clarity beforehand.",
    "Verify official Hooghly ferry counter rates at Prinsep/Babughat jetties."
  ],
  Chennai: [
    "Confirm metered rates or official app fares before boarding at Egmore/Central gates.",
    "Avoid unofficial temple 'VIP darshan' agents near Mylapore entrances."
  ],
  Hyderabad: [
    "Ask auto drivers around Charminar to confirm total group fare before boarding.",
    "Use official Telangana Tourism counters at Golconda Fort for audio guides."
  ],
  Pune: [
    "Insist on the auto meter tariff chart across Deccan, FC Road, and Swargate.",
    "Confirm Sinhagad plateau ghat jeep sharing rates before departing the base stand."
  ],
  Agra: [
    "Buy Taj Mahal and Agra Fort tickets only via official ASI portals or East/West gates.",
    "Skip unlicensed marble-shop guides claiming shortened Monument hours."
  ],
  Kochi: [
    "Negotiate tuk-tuk half-day heritage loop rates upfront or ride the Kochi Water Metro.",
    "Confirm Kathakali center official box office prices prior to showtime."
  ],
  Vadodara: [
    "Use metered autos or Vitcos buses from Sayajigunj/Alkapuri stands.",
    "Check official Laxmi Vilas Palace audio-tour inclusion fees at the gate."
  ],
  Nanded: [
    "Board shared autos near Hazur Sahib Gate at standard ₹15-₹30 per-seat rates.",
    "Verify official Darshan/Langar timings directly inside the Takht Sachkhand complex."
  ]
};

export const CITY_BUS_STOPS = {
  Jaipur: [
    { id: "jpr-1", name: "Badi Chaupar Metro & Bus Stand", lat: 26.9219, lon: 75.8266 },
    { id: "jpr-2", name: "Hawa Mahal JCTSL Bus Stop", lat: 26.9239, lon: 75.8267 },
    { id: "jpr-3", name: "Sindhi Camp Central Terminal", lat: 26.9225, lon: 75.7997 },
    { id: "jpr-4", name: "Ajmeri Gate City Bus Shelter", lat: 26.9154, lon: 75.8184 },
    { id: "jpr-5", name: "M.I. Road Panch Batti Stop", lat: 26.9158, lon: 75.8068 }
  ],
  Manali: [
    { id: "mnl-1", name: "Manali Mall Road HRTC Stand", lat: 32.2432, lon: 77.1892 },
    { id: "mnl-2", name: "Model Town Local Shuttle Stop", lat: 32.2414, lon: 77.1869 },
    { id: "mnl-3", name: "Aleo Bridge Himachal Bus Point", lat: 32.2335, lon: 77.1905 }
  ],
  Udaipur: [
    { id: "udp-1", name: "Udiapol RSRTC Main Bus Stand", lat: 24.5761, lon: 73.6946 },
    { id: "udp-2", name: "Surajpole City Bus Junction", lat: 24.5812, lon: 73.6929 },
    { id: "udp-3", name: "Hathipole Heritage Transit Point", lat: 24.5872, lon: 73.6865 }
  ],
  "South Goa": [
    { id: "goa-1", name: "Palolem Beach KTCL Bus Stop", lat: 15.01, lon: 74.0235 },
    { id: "goa-2", name: "Canacona Kadamba Stand", lat: 15.0168, lon: 74.0419 },
    { id: "goa-3", name: "Chaudi Bazaar Transit Point", lat: 15.0183, lon: 74.0456 }
  ],
  Varanasi: [
    { id: "vns-1", name: "Godowlia E-Rickshaw & Bus Stand", lat: 25.3095, lon: 83.0081 },
    { id: "vns-2", name: "Maidagin City Transit Stop", lat: 25.3186, lon: 83.0056 },
    { id: "vns-3", name: "Varanasi Cantt Shuttle Stand", lat: 25.3264, lon: 82.9863 }
  ],
  Rishikesh: [
    { id: "rsk-1", name: "Rishikesh GMOU Bus Stand", lat: 30.1033, lon: 78.2948 },
    { id: "rsk-2", name: "Triveni Ghat Shared Vikram Point", lat: 30.1036, lon: 78.2981 },
    { id: "rsk-3", name: "Tapovan Badrinath Road Stop", lat: 30.1292, lon: 78.3214 }
  ],
  Munnar: [
    { id: "mnr-1", name: "Munnar Town KSRTC Depot", lat: 10.0889, lon: 77.0595 },
    { id: "mnr-2", name: "Old Munnar Market Bus Point", lat: 10.0862, lon: 77.0625 }
  ],
  Darjeeling: [
    { id: "djg-1", name: "Darjeeling Chowk Bazaar Stand", lat: 27.041, lon: 88.2663 },
    { id: "djg-2", name: "Ghoom Toy Train Bus Point", lat: 27.0112, lon: 88.2484 }
  ],
  "Havelock Island": [
    { id: "hvl-1", name: "Havelock Jetty STS Island Stand", lat: 12.0338, lon: 92.9862 }
  ],
  "Spiti Valley": [],
  Mumbai: [
    { id: "mum-1", name: "Colaba Electric Bus Depot", lat: 18.9182, lon: 72.8304 },
    { id: "mum-2", name: "Churchgate Station BEST Stand", lat: 18.9322, lon: 72.8264 },
    { id: "mum-3", name: "CSMT Heritage Transit Plaza", lat: 18.9398, lon: 72.8355 }
  ],
  "New Delhi": [
    { id: "del-1", name: "Connaught Place Rajiv Chowk Stop", lat: 28.6328, lon: 77.2197 },
    { id: "del-2", name: "India Gate Central DTC Stand", lat: 28.6129, lon: 77.2295 },
    { id: "del-3", name: "Mandi House Metro Bus Point", lat: 28.6256, lon: 77.2342 }
  ],
  Bengaluru: [
    { id: "blr-1", name: "Majestic BMTC Central Bay", lat: 12.9767, lon: 77.5713 },
    { id: "blr-2", name: "MG Road Metro Feeder Stand", lat: 12.9756, lon: 77.6066 },
    { id: "blr-3", name: "Cubbon Park Bus Shelter", lat: 12.9763, lon: 77.5929 }
  ],
  Kolkata: [
    { id: "ccu-1", name: "Esplanade Tram & Bus Terminus", lat: 22.5651, lon: 88.3522 },
    { id: "ccu-2", name: "Park Street Metro Transit Stop", lat: 22.5549, lon: 88.3502 }
  ],
  Chennai: [
    { id: "maa-1", name: "Marina Beach MTC Stop", lat: 13.05, lon: 80.2824 },
    { id: "maa-2", name: "Mylapore Tank Transit Stand", lat: 13.0336, lon: 80.2693 }
  ],
  Hyderabad: [
    { id: "hyd-1", name: "Charminar TSRTC Bus Stop", lat: 17.3616, lon: 78.4747 },
    { id: "hyd-2", name: "Tank Bund Secretariat Stand", lat: 17.4106, lon: 78.4773 }
  ],
  Pune: [
    { id: "pnq-1", name: "Shaniwar Wada PMPML Stop", lat: 18.5196, lon: 73.8553 },
    { id: "pnq-2", name: "Deccan Gymkhana Bus Depot", lat: 18.5158, lon: 73.8414 }
  ],
  Agra: [
    { id: "agr-1", name: "Taj East Gate Electric Shuttle", lat: 27.1684, lon: 78.0507 },
    { id: "agr-2", name: "Agra Cantt Tourist Bus Stand", lat: 27.1578, lon: 77.9895 }
  ],
  Kochi: [
    { id: "cok-1", name: "Fort Kochi Water Metro Terminal", lat: 9.9679, lon: 76.2442 },
    { id: "cok-2", name: "Ernakulam Boat Jetty Stand", lat: 9.9746, lon: 76.2797 }
  ],
  Vadodara: [
    { id: "bdq-1", name: "Sayajigunj Central Bus Stand", lat: 22.3106, lon: 73.1802 },
    { id: "bdq-2", name: "Mandvi Heritage City Stop", lat: 22.2994, lon: 73.2041 }
  ],
  Nanded: [
    { id: "ned-1", name: "Hazur Sahib Gate Shuttle Stand", lat: 19.1528, lon: 77.3176 },
    { id: "ned-2", name: "Vazirabad Central Bus Stand", lat: 19.1665, lon: 77.3112 }
  ]
};

export const CITY_PICKUP_POINTS = {
  Mumbai: {
    autoStand: { name: "CSMT / Churchgate Auto & Taxi Stand", distance: "0.6 km away" },
    busStop: { name: "Hutatma Chowk / CST BEST Bus Depot", distance: "0.4 km away" }
  },
  Jaipur: {
    autoStand: { name: "Sindhi Camp / MI Road Auto Stand", distance: "0.5 km away" },
    busStop: { name: "Badi Chaupar JCTSL Metro & Bus Depot", distance: "0.4 km away" }
  },
  Manali: {
    autoStand: { name: "Mall Road Union Auto & Cab Stand", distance: "0.4 km away" },
    busStop: { name: "Manali HRTC Main Bus Terminal", distance: "0.3 km away" }
  },
  "South Goa": {
    autoStand: { name: "Palolem Beach Junction Auto & Cab Point", distance: "0.5 km away" },
    busStop: { name: "Canacona Kadamba KTCL Bus Depot", distance: "0.7 km away" }
  },
  "New Delhi": {
    autoStand: { name: "Connaught Place Outer Circle Auto Stand", distance: "0.5 km away" },
    busStop: { name: "Rajiv Chowk / DTC Central Bus Terminal", distance: "0.3 km away" }
  },
  Bengaluru: {
    autoStand: { name: "MG Road Metro Feeder Auto Stand", distance: "0.4 km away" },
    busStop: { name: "Kempegowda (Majestic) BMTC Bus Terminus", distance: "0.6 km away" }
  },
  Udaipur: {
    autoStand: { name: "Hathipole Gate Auto & Heritage Shuttle Point", distance: "0.5 km away" },
    busStop: { name: "Udiapol RSRTC Main City Bus Depot", distance: "0.4 km away" }
  },
  Agra: {
    autoStand: { name: "Shilpgram East Gate Auto & EV Stand", distance: "0.6 km away" },
    busStop: { name: "Idgah / Agra Cantt Tourist Bus Stop", distance: "0.5 km away" }
  },
  Varanasi: {
    autoStand: { name: "Godowlia Chowk E-Rickshaw & Auto Stand", distance: "0.4 km away" },
    busStop: { name: "Varanasi Cantt City Shuttle Bus Depot", distance: "0.6 km away" }
  },
  Rishikesh: {
    autoStand: { name: "Tapovan Badrinath Road Auto Stand", distance: "0.5 km away" },
    busStop: { name: "Rishikesh GMOU Main Bus Stand", distance: "0.4 km away" }
  },
  Munnar: {
    autoStand: { name: "Old Munnar Market Auto & Jeep Stand", distance: "0.5 km away" },
    busStop: { name: "Munnar Town KSRTC Bus Depot", distance: "0.3 km away" }
  },
  Darjeeling: {
    autoStand: { name: "Chowk Bazaar Syndicate Taxi & Auto Stand", distance: "0.5 km away" },
    busStop: { name: "Darjeeling NBSTC Hill Bus Stand", distance: "0.4 km away" }
  },
  Kolkata: {
    autoStand: { name: "Esplanade / Park Street Auto & Taxi Stand", distance: "0.4 km away" },
    busStop: { name: "Esplanade WBTC Central Bus Terminus", distance: "0.3 km away" }
  },
  Chennai: {
    autoStand: { name: "Mylapore Kapaleeshwarar Tank Auto Stand", distance: "0.5 km away" },
    busStop: { name: "Broadway / Marina MTC Bus Stand", distance: "0.4 km away" }
  },
  Hyderabad: {
    autoStand: { name: "Charminar / Laad Bazaar Auto Stand", distance: "0.5 km away" },
    busStop: { name: "MGBS / Tank Bund TSRTC Bus Stop", distance: "0.6 km away" }
  },
  Pune: {
    autoStand: { name: "Deccan Gymkhana / FC Road Auto Stand", distance: "0.4 km away" },
    busStop: { name: "Shaniwar Wada PMPML City Bus Stop", distance: "0.3 km away" }
  },
  Kochi: {
    autoStand: { name: "Fort Kochi Princess Street Auto Stand", distance: "0.4 km away" },
    busStop: { name: "Ernakulam Jetty & Water Metro Terminal", distance: "0.5 km away" }
  },
  "Havelock Island": {
    autoStand: { name: "Havelock Bazaar Auto & Cab Point", distance: "0.6 km away" },
    busStop: { name: "Havelock Jetty STS Island Bus Stand", distance: "0.4 km away" }
  },
  "Spiti Valley": {
    autoStand: { name: "Kaza Main Market Shared Cab Stand", distance: "0.5 km away" },
    busStop: { name: "Kaza HRTC Mountain Bus Terminal", distance: "0.4 km away" }
  },
  Vadodara: {
    autoStand: { name: "Sayajigunj Station Circle Auto Stand", distance: "0.5 km away" },
    busStop: { name: "Alkapuri / Vitcos Central Bus Stop", distance: "0.4 km away" }
  },
  Nanded: {
    autoStand: { name: "Hazur Sahib Gate Auto Stand", distance: "0.4 km away" },
    busStop: { name: "Vazirabad / Nanded MSRTC Bus Stand", distance: "0.5 km away" }
  }
};

