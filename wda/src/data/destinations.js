export const CATEGORY_FALLBACK_IMAGES = {
  Heritage:
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
  Architecture:
    "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
  Beach:
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
  Adventure:
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80",
  Himalayan:
    "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80"
};

export const INDIAN_FALLBACK_PHOTOS = [
  "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1544634076-a90160ddf44c?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80"
];

export function getCityAwareFallbackImage(category, regionOrCity = "", index = 0) {
  const text = regionOrCity.toLowerCase();
  const isHimalayan =
    text.includes("himachal") ||
    text.includes("uttarakhand") ||
    text.includes("ladakh") ||
    text.includes("kashmir") ||
    text.includes("sikkim") ||
    text.includes("manali") ||
    text.includes("spiti") ||
    text.includes("leh") ||
    text.includes("darjeeling") ||
    text.includes("shimla");

  if (category === "Beach") return CATEGORY_FALLBACK_IMAGES.Beach;
  if (category === "Adventure" && isHimalayan) return CATEGORY_FALLBACK_IMAGES.Himalayan;
  const pool = isHimalayan
    ? INDIAN_FALLBACK_PHOTOS
    : INDIAN_FALLBACK_PHOTOS.filter((u) => u !== CATEGORY_FALLBACK_IMAGES.Himalayan);
  return pool[index % pool.length];
}

export const CITIES = [
  {
    id: "mumbai",
    name: "Mumbai",
    city: "Mumbai",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Heritage",
    rating: 4.8,
    lat: 19.076,
    lng: 72.8777,
    tagline: "Coastal metropolis of Victorian Gothic architecture, Marine Drive sunsets, and ferry escapes.",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Ride BEST electric buses or Western/Harbour suburban locals instead of peak-hour cabs.",
    remoteTransit: false
  },
  {
    id: "jaipur",
    name: "Jaipur",
    city: "Jaipur",
    state: "Rajasthan, India",
    region: "Rajasthan, India",
    category: "Heritage",
    rating: 4.8,
    lat: 26.9124,
    lng: 75.7873,
    tagline: "Pink City hill forts, honeycomb palaces, astronomical marvels, and craft bazaars.",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Take Jaipur Metro Pink Line between Badi Chaupar & Sindhi Camp to skip walled-city traffic.",
    remoteTransit: false
  },
  {
    id: "manali",
    name: "Manali",
    city: "Manali",
    state: "Himachal Pradesh, India",
    region: "Himachal Pradesh, India",
    category: "Adventure",
    rating: 4.9,
    lat: 32.2396,
    lng: 77.1887,
    tagline: "Snowy Himalayan passes, cedar temple walks, Solang ropeways, and riverside cafes.",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Board HRTC local buses from Mall Road stand to Solang for ₹40 instead of ₹1,800 private cabs.",
    remoteTransit: false
  },
  {
    id: "south-goa",
    name: "South Goa",
    city: "South Goa",
    state: "Goa, India",
    region: "Goa, India",
    category: "Beach",
    rating: 4.7,
    lat: 15.01,
    lng: 74.023,
    tagline: "Crescent palm beaches, Portuguese headland forts, quiet lagoons, and sunset shacks.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Catch Kadamba KTCL shuttles from Margao station rather than unmetered station taxis.",
    remoteTransit: false
  },
  {
    id: "new-delhi",
    name: "New Delhi",
    city: "New Delhi",
    state: "Delhi NCR, India",
    region: "Delhi NCR, India",
    category: "Heritage",
    rating: 4.7,
    lat: 28.6139,
    lng: 77.209,
    tagline: "Mughal red sandstone citadels, Lutyens boulevards, UNESCO tombs, and spice markets.",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Use Delhi Metro Yellow & Violet lines for direct AC access between Old and Central Delhi.",
    remoteTransit: false
  },
  {
    id: "udaipur",
    name: "Udaipur",
    city: "Udaipur",
    state: "Rajasthan, India",
    region: "Rajasthan, India",
    category: "Heritage",
    rating: 4.8,
    lat: 24.5854,
    lng: 73.7125,
    tagline: "Marble lakes, hillside palaces, heritage havelis, and evening fountain gardens.",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Walk across the Daiji footbridge to Ambrai Ghat to avoid narrow-lane cab surcharges.",
    remoteTransit: false
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    city: "Bengaluru",
    state: "Karnataka, India",
    region: "Karnataka, India",
    category: "Adventure",
    rating: 4.6,
    lat: 12.9716,
    lng: 77.5946,
    tagline: "Glasshouse botanical gardens, heritage canopy parks, palaces, and mist-clad hilltops.",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Take Namma Metro Purple/Green lines + BMTC feeders to bypass Silk Board jams.",
    remoteTransit: false
  },
  {
    id: "kolkata",
    name: "Kolkata",
    city: "Kolkata",
    state: "West Bengal, India",
    region: "West Bengal, India",
    category: "Heritage",
    rating: 4.7,
    lat: 22.5726,
    lng: 88.3639,
    tagline: "Marble memorials, iconic cantilever steel bridges, riverside ghats, and vintage trams.",
    image: "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Cross the Hooghly by public ferry from Babughat for ₹10 instead of congested bridge cabs.",
    remoteTransit: false
  },
  {
    id: "chennai",
    name: "Chennai",
    city: "Chennai",
    state: "Tamil Nadu, India",
    region: "Tamil Nadu, India",
    category: "Beach",
    rating: 4.6,
    lat: 13.0827,
    lng: 80.2707,
    tagline: "Sweeping Coromandel beaches, sculpted Dravidian temple towers, and colonial forts.",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Use Chennai Metro & MRTS coastal rail between Central, Mylapore, and Thiruvanmiyur.",
    remoteTransit: false
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    city: "Hyderabad",
    state: "Telangana, India",
    region: "Telangana, India",
    category: "Heritage",
    rating: 4.7,
    lat: 17.385,
    lng: 78.4867,
    tagline: "Granite citadel forts, iconic Charminar minarets, Nizam palaces, and lakeside walks.",
    image: "https://images.unsplash.com/photo-1572445271230-a78b5944a659?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Ride Hyderabad Metro to MGBS/Charminar feeder zones instead of flat-fare autos.",
    remoteTransit: false
  },
  {
    id: "pune",
    name: "Pune",
    city: "Pune",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Heritage",
    rating: 4.6,
    lat: 18.5204,
    lng: 73.8567,
    tagline: "Maratha fortifications, Sahyadri hilltop treks, and serene riverfront memorials.",
    image: "https://images.unsplash.com/photo-1625401586060-f12be3d7cc57?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Use Pune Metro Aqua Line and PMPML shuttles across Deccan and Swargate.",
    remoteTransit: false
  },
  {
    id: "agra",
    name: "Agra",
    city: "Agra",
    state: "Uttar Pradesh, India",
    region: "Uttar Pradesh, India",
    category: "Heritage",
    rating: 4.8,
    lat: 27.1767,
    lng: 78.0081,
    tagline: "Marble wonders, Yamuna riverside gardens, and imperial sandstone forts.",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Board electric golf carts from Shilpgram Gate rather than private tout tuk-tuks.",
    remoteTransit: false
  },
  {
    id: "varanasi",
    name: "Varanasi",
    city: "Varanasi",
    state: "Uttar Pradesh, India",
    region: "Uttar Pradesh, India",
    category: "Heritage",
    rating: 4.7,
    lat: 25.3176,
    lng: 82.9739,
    tagline: "Sacred Ganga ghats, sunrise river boats, evening Aarti ceremonies, and Buddhist stupas.",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Take shared e-rickshaws from Cantt Station to Godowlia Chowk for ₹20 per seat.",
    remoteTransit: false
  },
  {
    id: "rishikesh",
    name: "Rishikesh",
    city: "Rishikesh",
    state: "Uttarakhand, India",
    region: "Uttarakhand, India",
    category: "Adventure",
    rating: 4.6,
    lat: 30.0869,
    lng: 78.2676,
    tagline: "Himalayan white-water rapids, iconic suspension bridges, waterfalls, and evening ghat lamps.",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Ride shared Vikram tempos along Badrinath Road between Tapovan and Triveni Ghat for ₹20.",
    remoteTransit: false
  },
  {
    id: "munnar",
    name: "Munnar",
    city: "Munnar",
    state: "Kerala, India",
    region: "Kerala, India",
    category: "Adventure",
    rating: 4.6,
    lat: 10.0889,
    lng: 77.0595,
    tagline: "Emerald tea slopes, misty shola peaks, reservoirs, and Western Ghats wildlife parks.",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Board morning KSRTC buses from Munnar Town toward Mattupetty Dam for ₹25.",
    remoteTransit: false
  },
  {
    id: "darjeeling",
    name: "Darjeeling",
    city: "Darjeeling",
    state: "West Bengal, India",
    region: "West Bengal, India",
    category: "Heritage",
    rating: 4.5,
    lat: 27.041,
    lng: 88.2663,
    tagline: "Kanchenjunga dawn ridges, UNESCO Toy Train loops, and heritage Darjeeling tea gardens.",
    image: "https://images.unsplash.com/photo-1544634076-a90160ddf44c?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Use shared Sumo jeeps from Chowk Bazaar Syndicate instead of chartered mall cabs.",
    remoteTransit: false
  },
  {
    id: "kochi",
    name: "Kochi",
    city: "Kochi",
    state: "Kerala, India",
    region: "Kerala, India",
    category: "Beach",
    rating: 4.7,
    lat: 9.9312,
    lng: 76.2673,
    tagline: "Historic Chinese fishing nets, spice warehouses, Dutch palaces, and electric ferry rides.",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Take the Kochi Water Metro electric ferry between Vypin, High Court, and Fort Kochi.",
    remoteTransit: false
  },
  {
    id: "andaman",
    name: "Havelock Island",
    city: "Havelock Island",
    state: "Andaman & Nicobar, India",
    region: "Andaman & Nicobar, India",
    category: "Beach",
    rating: 4.8,
    lat: 11.9761,
    lng: 92.9876,
    tagline: "Silky white coral coves, glowing bioluminescent lagoons, and crystal reef snorkeling.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Book government STS island buses from Havelock Jetty to Radhanagar Beach for ₹25.",
    remoteTransit: false
  },
  {
    id: "spiti",
    name: "Spiti Valley",
    city: "Spiti Valley",
    state: "Himachal Pradesh, India",
    region: "Himachal Pradesh, India",
    category: "Adventure",
    rating: 4.7,
    lat: 32.2461,
    lng: 78.0349,
    tagline: "Millennium-old cliff monasteries, crescent glacial lakes, and high-altitude fossil villages.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Limited public buses run once daily; confirm shared Sumo dispatch early at Kaza stand.",
    remoteTransit: true
  },
  {
    id: "vadodara",
    name: "Vadodara",
    city: "Vadodara",
    state: "Gujarat, India",
    region: "Gujarat, India",
    category: "Heritage",
    rating: 4.6,
    lat: 22.3072,
    lng: 73.1812,
    tagline: "Gaekwad Indo-Saracenic palaces, botanical museum parks, and illuminated temple architecture.",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Board Vitcos city buses near Alkapuri & Sayajigunj to avoid auto detours.",
    remoteTransit: false
  },
  {
    id: "nanded",
    name: "Nanded",
    city: "Nanded",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Heritage",
    rating: 4.6,
    lat: 19.1663,
    lng: 77.3104,
    tagline: "Sacred Takht Sachkhand Hazur Sahib, Godavari riverfront fort walls, and cascading waterfalls.",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
    commuteHack: "Use Nanded municipal shuttle autos around Vazirabad and Hazur Sahib Gate.",
    remoteTransit: false
  }
];

export const DESTINATIONS = [
  // MUMBAI (5 Landmarks)
  {
    id: "mumbai-gateway-of-india",
    name: "Gateway of India",
    city: "Mumbai",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Heritage",
    rating: 4.8,
    price: 500,
    bestTime: "Open 24 Hours • Best 6:00 AM – 8:30 AM",
    fatiguePoints: 18,
    lat: 18.922,
    lng: 72.8347,
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=900&q=80",
    description:
      "Mumbai's iconic basalt triumphal arch overlooks the Arabian Sea harbor in Colaba. Built in 1924, the plaza hums with ferry boats and street photographers. Arrive early morning for cool sea breeze and uncrowded frames."
  },
  {
    id: "mumbai-marine-drive",
    name: "Marine Drive",
    city: "Mumbai",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Beach",
    rating: 4.8,
    price: 500,
    bestTime: "Open 24 Hours • Best 5:30 PM – 9:00 PM",
    fatiguePoints: 15,
    lat: 18.9432,
    lng: 72.8235,
    image: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=900&q=80",
    description:
      "A sweeping 3.6 km Art Deco promenade curving along Back Bay known as the Queen's Necklace at dusk. Ideal for relaxed seaside strolls, tetrapod views, and coastal kulfi stops. Walk south toward Nariman Point at sunset."
  },
  {
    id: "mumbai-elephanta-caves",
    name: "Elephanta Caves",
    city: "Mumbai",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Heritage",
    rating: 4.7,
    price: 1200,
    bestTime: "9:00 AM – 5:30 PM (Closed Mondays) • Ferry every 30 mins",
    fatiguePoints: 35,
    lat: 18.9633,
    lng: 72.9315,
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80",
    description:
      "A UNESCO World Heritage island complex housing monumental 6th-century basalt rock-cut Shiva shrines. Reached by a scenic one-hour ferry from Gateway of India. Carry water for the 120-step shaded hill climb."
  },
  {
    id: "mumbai-csmt",
    name: "Chhatrapati Shivaji Terminus (CSMT)",
    city: "Mumbai",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Heritage",
    rating: 4.7,
    price: 500,
    bestTime: "6:00 AM – 10:00 PM • Illuminated after 7:00 PM",
    fatiguePoints: 16,
    lat: 18.9398,
    lng: 72.8355,
    image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=900&q=80",
    description:
      "A UNESCO-listed Victorian Gothic Revival railway landmark adorned with stone domes, pointed arches, and carved turrets. View the main facade from the pedestrian subway plaza across DN Road. Join an evening heritage walk to see it lit in vibrant colors."
  },
  {
    id: "mumbai-juhu-beach",
    name: "Juhu Beach",
    city: "Mumbai",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Beach",
    rating: 4.5,
    price: 800,
    bestTime: "5:00 AM – 10:00 PM • Best at Sunset",
    fatiguePoints: 15,
    lat: 19.0988,
    lng: 72.8264,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
    description:
      "One of Mumbai's widest sandy shorelines famous for golden sunsets and lively chaat food stalls. Families gather near the northern stretch for pav bhaji, bhelpuri, and fresh coconut water. Visit on weekday afternoons for a quieter walk."
  },

  // JAIPUR (5 Landmarks)
  {
    id: "jaipur-amber-fort",
    name: "Amber Fort",
    city: "Jaipur",
    state: "Rajasthan, India",
    region: "Rajasthan, India",
    category: "Heritage",
    rating: 4.9,
    price: 1500,
    bestTime: "8:00 AM – 5:30 PM • Best before 10:00 AM",
    fatiguePoints: 34,
    lat: 26.9855,
    lng: 75.8513,
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
    description:
      "A hilltop Rajput citadel overlooking Maota Lake featuring the dazzling Sheesh Mahal mirror palace and grand courtyards. Carved marble arches blend Mughal and Rajput artistry seamlessly. Wear grippy shoes for cobble ramps and step gardens."
  },
  {
    id: "jaipur-hawa-mahal",
    name: "Hawa Mahal",
    city: "Jaipur",
    state: "Rajasthan, India",
    region: "Rajasthan, India",
    category: "Heritage",
    rating: 4.8,
    price: 800,
    bestTime: "9:00 AM – 5:00 PM • Morning glow at 8:00 AM",
    fatiguePoints: 18,
    lat: 26.9239,
    lng: 75.8267,
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
    description:
      "Built in 1799 with 953 sculpted sandstone jharokha lattice windows designed to channel cool desert breezes. Its terracotta facade glows bright coral at sunrise from the rooftop cafes across the street. Enter from the rear courtyard gate to explore upper terraces."
  },
  {
    id: "jaipur-city-palace",
    name: "City Palace Jaipur",
    city: "Jaipur",
    state: "Rajasthan, India",
    region: "Rajasthan, India",
    category: "Heritage",
    rating: 4.8,
    price: 1400,
    bestTime: "9:30 AM – 5:00 PM • Audio guide recommended",
    fatiguePoints: 22,
    lat: 26.9258,
    lng: 75.8237,
    image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=900&q=80",
    description:
      "The royal residence in the heart of Jaipur showcasing the four seasonal gates of Pritam Niwas Chowk. Its museums display centuries-old royal textiles, armory, and giant silver vessels. Combine your walk with nearby Jantar Mantar next door."
  },
  {
    id: "jaipur-nahargarh-fort",
    name: "Nahargarh Fort",
    city: "Jaipur",
    state: "Rajasthan, India",
    region: "Rajasthan, India",
    category: "Adventure",
    rating: 4.7,
    price: 900,
    bestTime: "10:00 AM – 10:00 PM • Best at Sunset",
    fatiguePoints: 30,
    lat: 26.9372,
    lng: 75.8155,
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80",
    description:
      "Perched high on the Aravalli ridge, Nahargarh commands panoramic vistas over Jaipur's symmetrical pink grid. Its interconnected Madhavendra Bhawan suites offer shaded verandas and cool hill winds. Arrive 45 minutes before sunset for open parapet views."
  },
  {
    id: "jaipur-jal-mahal",
    name: "Jal Mahal Promenade",
    city: "Jaipur",
    state: "Rajasthan, India",
    region: "Rajasthan, India",
    category: "Heritage",
    rating: 4.6,
    price: 500,
    bestTime: "Open 24 Hours • Best at Sunrise & Dusk",
    fatiguePoints: 14,
    lat: 26.953,
    lng: 75.8461,
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
    description:
      "An architectural water palace rising smoothly from the center of Man Sagar Lake framed by the Aravalli hills. Four submerged lower floors keep the top pavilion mirrored in calm waters. Ideal for a brisk lakeside stroll on the way to Amber Fort."
  },

  // MANALI (4 Landmarks)
  {
    id: "manali-solang-valley",
    name: "Solang Valley",
    city: "Manali",
    state: "Himachal Pradesh, India",
    region: "Himachal Pradesh, India",
    category: "Adventure",
    rating: 4.9,
    price: 2500,
    bestTime: "8:30 AM – 4:30 PM • Snow & Ropeway open daily",
    fatiguePoints: 40,
    lat: 32.3168,
    lng: 77.1571,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
    description:
      "A broad alpine amphitheater ringed by glaciers, popular for gondola cable rides, paragliding, and winter snow tubing. Emerald meadows in summer turn into crisp powder slopes from December to March. Leave Manali before 8:30 AM to beat valley road traffic."
  },
  {
    id: "manali-hidimba-temple",
    name: "Hidimba Devi Temple",
    city: "Manali",
    state: "Himachal Pradesh, India",
    region: "Himachal Pradesh, India",
    category: "Heritage",
    rating: 4.8,
    price: 500,
    bestTime: "8:00 AM – 6:00 PM • Calm forest ambience",
    fatiguePoints: 18,
    lat: 32.2484,
    lng: 77.1806,
    image: "https://images.unsplash.com/photo-1544634076-a90160ddf44c?auto=format&fit=crop&w=900&q=80",
    description:
      "A 1553 pagoda-style wooden shrine shaded beneath towering ancient deodar cedars in Dhungri forest. Intricately carved timber doors depict folk deities and mountain wildlife. Combine the visit with a peaceful walk down toward Old Manali."
  },
  {
    id: "manali-old-manali",
    name: "Old Manali & Manu Temple",
    city: "Manali",
    state: "Himachal Pradesh, India",
    region: "Himachal Pradesh, India",
    category: "Adventure",
    rating: 4.7,
    price: 900,
    bestTime: "7:00 AM – 9:00 PM • Cafe & village walks",
    fatiguePoints: 20,
    lat: 32.2564,
    lng: 77.1824,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80",
    description:
      "A relaxed hillside quarter across the Manalsu River known for stone cottages, apple orchards, and riverside bakeries. Walk uphill past wood-carved homes to reach the tranquil Manu Temple courtyard. Enjoy fresh Himachali trout along the river trail."
  },
  {
    id: "manali-atal-tunnel",
    name: "Atal Tunnel & Sissu Lake",
    city: "Manali",
    state: "Himachal Pradesh, India",
    region: "Himachal Pradesh, India",
    category: "Adventure",
    rating: 4.8,
    price: 2200,
    bestTime: "8:00 AM – 4:00 PM • Dramatic Lahaul vistas",
    fatiguePoints: 32,
    lat: 32.4781,
    lng: 77.1292,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80",
    description:
      "Emerge from the world's longest highway tunnel above 10,000 ft directly into Lahaul's dramatic snowy peaks and Sissu waterfall. The crisp turquoise lake reflects soaring mountain walls just past the north portal. Carry warm windproof jackets year-round."
  },

  // SOUTH GOA (4 Landmarks)
  {
    id: "south-goa-palolem",
    name: "Palolem Beach",
    city: "South Goa",
    state: "Goa, India",
    region: "Goa, India",
    category: "Beach",
    rating: 4.8,
    price: 1200,
    bestTime: "6:00 AM – 9:00 PM • Calm Crescent Swim Zone",
    fatiguePoints: 15,
    lat: 15.01,
    lng: 74.0232,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
    description:
      "A sheltered horseshoe cove framed by leaning coconut palms and gentle turquoise water ideal for beginner kayaking. Wooden beachfront huts line the warm sand with fresh grilled seafood at sunset. Paddle out to Monkey Island on low tide."
  },
  {
    id: "south-goa-agonda",
    name: "Agonda Beach",
    city: "South Goa",
    state: "Goa, India",
    region: "Goa, India",
    category: "Beach",
    rating: 4.8,
    price: 1000,
    bestTime: "6:00 AM – 7:30 PM • Turtle Nesting Zone",
    fatiguePoints: 14,
    lat: 15.0439,
    lng: 73.9882,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    description:
      "A quiet, uncrowded three-kilometer stretch of clean sand backed by casuarina trees and Olive Ridley turtle conservation zones. Free of noisy water scooters, Agonda rewards morning walkers and sunset readers. Stay toward the south cliffs for calm coves."
  },
  {
    id: "south-goa-cabo-de-rama",
    name: "Cabo de Rama Fort",
    city: "South Goa",
    state: "Goa, India",
    region: "Goa, India",
    category: "Heritage",
    rating: 4.7,
    price: 700,
    bestTime: "9:00 AM – 5:30 PM • Sea-Cliff Sunset Views",
    fatiguePoints: 24,
    lat: 15.0882,
    lng: 73.9212,
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=900&q=80",
    description:
      "An ancient laterite fortress perched above sheer coastal cliffs overlooking Colva and Agonda bays. Inside its crumbling ramparts sits a quiet whitewashed chapel surrounded by emerald monsoon grass. Bring binoculars to spot dolphins off the western headland."
  },
  {
    id: "south-goa-cola-lagoon",
    name: "Cola Beach Lagoon",
    city: "South Goa",
    state: "Goa, India",
    region: "Goa, India",
    category: "Adventure",
    rating: 4.6,
    price: 1400,
    bestTime: "8:00 AM – 6:00 PM • Freshwater Kayak Spot",
    fatiguePoints: 26,
    lat: 15.0695,
    lng: 73.9498,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    description:
      "Tucked behind red Konkan hills, a tranquil emerald freshwater lagoon meets a hidden sea cove separated by soft golden sand. Rent a single kayak to glide underneath jungle canopies before dipping into ocean waves. Wear sturdy sandals for the short downhill trail."
  },

  // NEW DELHI (5 Landmarks)
  {
    id: "new-delhi-india-gate",
    name: "India Gate & Kartavya Path",
    city: "New Delhi",
    state: "Delhi NCR, India",
    region: "Delhi NCR, India",
    category: "Heritage",
    rating: 4.8,
    price: 500,
    bestTime: "Open 24 Hours • Best Evening 6:00 PM – 9:30 PM",
    fatiguePoints: 16,
    lat: 28.6129,
    lng: 77.2295,
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80",
    description:
      "A 42-meter sandstone war memorial arch anchoring New Delhi's grand tree-lined ceremonial boulevard. Beautifully lit at night with reflecting canals and manicured picnic lawns. Walk west toward Rashtrapati Bhavan for symmetrical dusk photos."
  },
  {
    id: "new-delhi-humayun-tomb",
    name: "Humayun's Tomb",
    city: "New Delhi",
    state: "Delhi NCR, India",
    region: "Delhi NCR, India",
    category: "Heritage",
    rating: 4.8,
    price: 800,
    bestTime: "6:00 AM – 6:00 PM • Best 7:00 AM – 9:30 AM",
    fatiguePoints: 24,
    lat: 28.5933,
    lng: 77.2507,
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80",
    description:
      "India's first grand Mughal garden-tomb completed in 1570, famous for symmetrical Persian Charbagh water channels and marble double domes. Its peaceful red sandstone walkways predate and inspired Agra's later architecture. Visit Sunder Nursery directly across the road afterward."
  },
  {
    id: "new-delhi-qutub-minar",
    name: "Qutub Minar Complex",
    city: "New Delhi",
    state: "Delhi NCR, India",
    region: "Delhi NCR, India",
    category: "Heritage",
    rating: 4.8,
    price: 800,
    bestTime: "7:00 AM – 9:00 PM • Illuminated Night Access",
    fatiguePoints: 25,
    lat: 28.5245,
    lng: 77.1855,
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
    description:
      "A 73-meter fluted red sandstone and marble victory tower built in 1193 surrounded by carved stone cloisters and the rust-proof Gupta Iron Pillar. The lawns offer clear upward sightlines of the tower's intricate calligraphy bands. Take Yellow Line Metro directly to Qutab Minar station."
  },
  {
    id: "new-delhi-red-fort",
    name: "Red Fort (Lal Qila)",
    city: "New Delhi",
    state: "Delhi NCR, India",
    region: "Delhi NCR, India",
    category: "Heritage",
    rating: 4.7,
    price: 900,
    bestTime: "9:30 AM – 4:30 PM (Closed Mondays) • Evening Sound Show",
    fatiguePoints: 30,
    lat: 28.6562,
    lng: 77.241,
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
    description:
      "Emperor Shah Jahan's fortified sandstone citadel anchoring Old Delhi with massive ramparts, Diwan-i-Aam marble halls, and covered Chhatta Chowk bazaars. Inside, museum pavilions chronicle Delhi's imperial and independence history. Pair with a short rickshaw ride into Chandni Chowk."
  },
  {
    id: "new-delhi-lodhi-garden",
    name: "Lodhi Gardens",
    city: "New Delhi",
    state: "Delhi NCR, India",
    region: "Delhi NCR, India",
    category: "Adventure",
    rating: 4.8,
    price: 500,
    bestTime: "6:00 AM – 8:00 PM • Ideal Morning Walk",
    fatiguePoints: 15,
    lat: 28.5931,
    lng: 77.2197,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    description:
      "Ninety acres of botanical trees, duck ponds, and 15th-century Sayyid and Lodhi stone tombs linked by paved jogging trails. Loved by birdwatchers, photographers, and casual walkers seeking calm green shade. Visit at 7:00 AM when parakeets fill the arches."
  },

  // BENGALURU (4 Landmarks)
  {
    id: "bengaluru-lalbagh",
    name: "Lalbagh Botanical Garden",
    city: "Bengaluru",
    state: "Karnataka, India",
    region: "Karnataka, India",
    category: "Adventure",
    rating: 4.7,
    price: 500,
    bestTime: "6:00 AM – 7:00 PM • Glasshouse & Lake Walks",
    fatiguePoints: 18,
    lat: 12.9507,
    lng: 77.5848,
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=900&q=80",
    description:
      "A 240-acre historic botanical reserve boasting a Victorian steel-and-glass conservatory and a 3-billion-year-old Peninsular Gneiss rock hillock. Shaded bamboo groves and lotus lakes make it Bengaluru's classic morning walk. Reach easily via Lalbagh Green Line Metro."
  },
  {
    id: "bengaluru-cubbon-park",
    name: "Cubbon Park",
    city: "Bengaluru",
    state: "Karnataka, India",
    region: "Karnataka, India",
    category: "Adventure",
    rating: 4.7,
    price: 500,
    bestTime: "6:00 AM – 6:00 PM • Traffic-free Sunday mornings",
    fatiguePoints: 16,
    lat: 12.9763,
    lng: 77.5929,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    description:
      "Lush 300-acre central green lung dotted with crimson Attara Kacheri heritage columns and rain-tree cycling avenues. Locals gather for sketching, running clubs, and book reading under giant bamboo clusters. Rent a public bicycle near Queen's Statue gate."
  },
  {
    id: "bengaluru-palace",
    name: "Bangalore Palace",
    city: "Bengaluru",
    state: "Karnataka, India",
    region: "Karnataka, India",
    category: "Heritage",
    rating: 4.6,
    price: 1200,
    bestTime: "10:00 AM – 5:30 PM • Guided Audio Tour included",
    fatiguePoints: 20,
    lat: 12.9988,
    lng: 77.5921,
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=900&q=80",
    description:
      "Built in 1887 by the Wadiyar dynasty, this Tudor-revival residence blends fortified stone battlements with hand-painted wood interiors. Inside, Durbar Hall and spiral staircases showcase vintage art collections. Best visited in the morning before afternoon heat."
  },
  {
    id: "bengaluru-nandi-hills",
    name: "Nandi Hills Sunrise Viewpoint",
    city: "Bengaluru",
    state: "Karnataka, India",
    region: "Karnataka, India",
    category: "Adventure",
    rating: 4.8,
    price: 1800,
    bestTime: "5:30 AM – 6:00 PM • Cloud Carpet at Dawn",
    fatiguePoints: 34,
    lat: 13.3702,
    lng: 77.6835,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80",
    description:
      "A 1,478-meter granite hill fortress north of Bengaluru famous for watching drifting clouds glow gold at sunrise. Tipu's Drop cliff balcony and ancient Bhoga Nandeeshwara steps line the summit plateau. Start by 5:00 AM on weekends."
  },

  // UDAIPUR (4 Landmarks)
  {
    id: "udaipur-lake-pichola",
    name: "Lake Pichola",
    city: "Udaipur",
    state: "Rajasthan, India",
    region: "Rajasthan, India",
    category: "Heritage",
    rating: 4.9,
    price: 1400,
    bestTime: "9:00 AM – 6:00 PM • Sunset Boat Cruise at 5:00 PM",
    fatiguePoints: 15,
    lat: 24.5719,
    lng: 73.679,
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
    description:
      "Created in 1362, Udaipur's shimmering freshwater heart mirrors white marble island palaces against the Aravalli hills. Shared sunset boats depart from Rameshwar Ghat past Jag Mandir pavilion. Dine overlooking the water from Ambrai Ghat afterward."
  },
  {
    id: "udaipur-city-palace",
    name: "City Palace Udaipur",
    city: "Udaipur",
    state: "Rajasthan, India",
    region: "Rajasthan, India",
    category: "Heritage",
    rating: 4.8,
    price: 1500,
    bestTime: "9:30 AM – 5:30 PM • Allow 2.5 Hours",
    fatiguePoints: 26,
    lat: 24.5764,
    lng: 73.6835,
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
    description:
      "Rajasthan's largest lakeside palace complex rises from granite hills with inlaid peacock mosaics in Mor Chowk and stained-glass balconies. Each terrace reveals wide angles over Jag Niwas island. Wear light cotton clothing for sunlit courtyards."
  },
  {
    id: "udaipur-fateh-sagar",
    name: "Fateh Sagar Lake",
    city: "Udaipur",
    state: "Rajasthan, India",
    region: "Rajasthan, India",
    category: "Adventure",
    rating: 4.7,
    price: 700,
    bestTime: "6:00 AM – 9:00 PM • Evening Promenade",
    fatiguePoints: 16,
    lat: 24.6019,
    lng: 73.674,
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
    description:
      "A picturesque artificial lake bordered by winding lakeside drives, boat-accessible Nehru Park, and distant Sajjangarh slopes. Locals stroll the Pal promenade every evening for kulhad coffee and corn. Visit Monsoon Palace uphill nearby for dusk city views."
  },
  {
    id: "udaipur-saheliyon-ki-bari",
    name: "Saheliyon-ki-Bari",
    city: "Udaipur",
    state: "Rajasthan, India",
    region: "Rajasthan, India",
    category: "Heritage",
    rating: 4.6,
    price: 500,
    bestTime: "9:00 AM – 7:00 PM • Shaded Marble Fountains",
    fatiguePoints: 14,
    lat: 24.6029,
    lng: 73.6852,
    image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=900&q=80",
    description:
      "An 18th-century Garden of the Maidens designed with lotus pools, marble elephant spouts, and gravity-fed rain fountains. Thick bougainvillea arbors offer cool shade even on sunny Rajasthan afternoons. Pair easily with Fateh Sagar five minutes away."
  },

  // AGRA (4 Landmarks)
  {
    id: "agra-taj-mahal",
    name: "Taj Mahal",
    city: "Agra",
    state: "Uttar Pradesh, India",
    region: "Uttar Pradesh, India",
    category: "Heritage",
    rating: 4.9,
    price: 1500,
    bestTime: "Sunrise to Sunset (Closed Fridays) • Best at 6:00 AM",
    fatiguePoints: 24,
    lat: 27.1751,
    lng: 78.0421,
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80",
    description:
      "A UNESCO marble mausoleum inlaid with semi-precious pietra dura floral motifs along the southern bank of the Yamuna. Soft dawn light turns the white Makrana marble warm pink and gold. Enter via East Gate for shorter morning queues."
  },
  {
    id: "agra-fort",
    name: "Agra Fort",
    city: "Agra",
    state: "Uttar Pradesh, India",
    region: "Uttar Pradesh, India",
    category: "Heritage",
    rating: 4.8,
    price: 1100,
    bestTime: "6:00 AM – 6:00 PM • Best 9:00 AM – 11:30 AM",
    fatiguePoints: 28,
    lat: 27.1795,
    lng: 78.0211,
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
    description:
      "Emperor Akbar's red sandstone fortress-city showcasing the Jahangir Mahal, Khas Mahal marble pavilions, and Musamman Burj tower. From its octagonal riverside terrace, visitors enjoy a direct framed view across the Yamuna to the Taj. Allow two hours to explore comfortably."
  },
  {
    id: "agra-mehtab-bagh",
    name: "Mehtab Bagh Sunset Garden",
    city: "Agra",
    state: "Uttar Pradesh, India",
    region: "Uttar Pradesh, India",
    category: "Adventure",
    rating: 4.7,
    price: 600,
    bestTime: "6:00 AM – 6:30 PM • Uncrowded Sunset Views",
    fatiguePoints: 14,
    lat: 27.1801,
    lng: 78.042,
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80",
    description:
      "A peaceful Mughal riverside garden aligned perfectly across the Yamuna River facing the rear marble silhouette of the Taj Mahal. With far fewer crowds than the main complex, its reflecting ponds glow orange at sunset. Ideal for relaxed late-afternoon photography."
  },
  {
    id: "agra-itimad-ud-daulah",
    name: "Tomb of Itimad-ud-Daulah",
    city: "Agra",
    state: "Uttar Pradesh, India",
    region: "Uttar Pradesh, India",
    category: "Heritage",
    rating: 4.7,
    price: 700,
    bestTime: "6:00 AM – 6:00 PM • Intricate Marble Screens",
    fatiguePoints: 16,
    lat: 27.1929,
    lng: 78.031,
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80",
    description:
      "Often nicknamed the Jewel Box, this 1628 mausoleum pioneered delicate inlaid semi-precious stonework across white marble in Agra. Lush river gardens surround its lacy stone lattice jaali windows. Visit en route to Mehtab Bagh for a serene heritage morning."
  },

  // VARANASI (4 Landmarks)
  {
    id: "varanasi-dashashwamedh",
    name: "Dashashwamedh Ghat",
    city: "Varanasi",
    state: "Uttar Pradesh, India",
    region: "Uttar Pradesh, India",
    category: "Heritage",
    rating: 4.9,
    price: 700,
    bestTime: "5:00 AM – 9:30 PM • Evening Ganga Aarti at Dusk",
    fatiguePoints: 22,
    lat: 25.3065,
    lng: 83.0104,
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
    description:
      "Varanasi's oldest and liveliest riverfront steps where synchronized brass lamps illuminate the sacred Ganga every evening. Sunrise rowboats launch right here for peaceful mist-covered ghat views. Arrive by 5:45 PM or watch from a docked boat."
  },
  {
    id: "varanasi-assi-ghat",
    name: "Assi Ghat",
    city: "Varanasi",
    state: "Uttar Pradesh, India",
    region: "Uttar Pradesh, India",
    category: "Adventure",
    rating: 4.7,
    price: 600,
    bestTime: "5:00 AM – 9:00 PM • Subah-e-Banaras Sunrise",
    fatiguePoints: 16,
    lat: 25.2889,
    lng: 83.0067,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80",
    description:
      "The broad southernmost ghat cherished by morning walkers, classical musicians, and travelers enjoying Subah-e-Banaras sunrise chants. Wider lanes and cozy heritage cafes make it easy to explore on foot. Begin your multi-ghat morning boat trip right from here."
  },
  {
    id: "varanasi-kashi-vishwanath",
    name: "Kashi Vishwanath Corridor",
    city: "Varanasi",
    state: "Uttar Pradesh, India",
    region: "Uttar Pradesh, India",
    category: "Heritage",
    rating: 4.8,
    price: 800,
    bestTime: "4:00 AM – 11:00 PM • Riverfront Corridor Access",
    fatiguePoints: 26,
    lat: 25.3109,
    lng: 83.0107,
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=900&q=80",
    description:
      "Connecting the golden-spired shrine directly to the Ganga ghats through sandstone courtyards, libraries, and viewing decks. Pilgrims stroll cleanly from Lalita Ghat to the sacred inner courtyard. Store phones and bags at official lockers before entering."
  },
  {
    id: "varanasi-sarnath",
    name: "Sarnath Dhamek Stupa",
    city: "Varanasi",
    state: "Uttar Pradesh, India",
    region: "Uttar Pradesh, India",
    category: "Heritage",
    rating: 4.7,
    price: 900,
    bestTime: "6:00 AM – 6:00 PM • Tranquil Archaeological Park",
    fatiguePoints: 18,
    lat: 25.3811,
    lng: 83.0228,
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
    description:
      "Located 10 km northeast of Varanasi where Gautam Buddha delivered his first sermon in Deer Park. The soaring cylindrical Dhamek Stupa stands amid serene lawns and Ashokan ruins. Visit the adjacent museum to see the original Lion Capital sculpture."
  },

  // RISHIKESH (4 Landmarks)
  {
    id: "rishikesh-rafting",
    name: "Shivpuri Ganga White-Water Rafting",
    city: "Rishikesh",
    state: "Uttarakhand, India",
    region: "Uttarakhand, India",
    category: "Adventure",
    rating: 4.8,
    price: 1600,
    bestTime: "8:00 AM – 3:30 PM (Sep – Jun) • 16 km Rapids",
    fatiguePoints: 42,
    lat: 30.1369,
    lng: 78.3879,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80",
    description:
      "A thrilling emerald river run from Shivpuri down to Nim Beach featuring Grade III rapids like Roller Coaster and Golf Course. Certified river guides equip life jackets and helmets for safe splashes. Book morning 9:00 AM slots to skip midday wait."
  },
  {
    id: "rishikesh-triveni-ghat",
    name: "Triveni Ghat",
    city: "Rishikesh",
    state: "Uttarakhand, India",
    region: "Uttarakhand, India",
    category: "Heritage",
    rating: 4.7,
    price: 500,
    bestTime: "5:30 AM – 8:30 PM • Evening Maha Aarti at Dusk",
    fatiguePoints: 15,
    lat: 30.1036,
    lng: 78.2981,
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
    description:
      "A serene confluence promenade where devotional bhajans and floating leaf diyas light the clear Himalayan Ganga at twilight. Calm steps make it easy for families to sit comfortably by the water. Try local aloo-poori stalls near the main market gate."
  },
  {
    id: "rishikesh-beatles-ashram",
    name: "Beatles Ashram (Chaurasi Kutia)",
    city: "Rishikesh",
    state: "Uttarakhand, India",
    region: "Uttarakhand, India",
    category: "Heritage",
    rating: 4.6,
    price: 800,
    bestTime: "9:00 AM – 4:30 PM • Forest & Mural Walk",
    fatiguePoints: 20,
    lat: 30.1112,
    lng: 78.3164,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    description:
      "Nestled inside Rajaji forest borders, these quiet stone meditation domes became famous after The Beatles stayed here in 1968. Vibrant art murals cover the abandoned halls amidst quiet birdsong and woodland trails. Carry comfortable walking shoes and water."
  },
  {
    id: "rishikesh-neer-garh",
    name: "Neer Garh Waterfall Trek",
    city: "Rishikesh",
    state: "Uttarakhand, India",
    region: "Uttarakhand, India",
    category: "Adventure",
    rating: 4.6,
    price: 700,
    bestTime: "8:00 AM – 5:00 PM • Short Rocky Trail",
    fatiguePoints: 28,
    lat: 30.145,
    lng: 78.3346,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80",
    description:
      "A multi-tiered forest cascade hidden three kilometers past Tapovan with icy emerald rock pools and wooden bridges. An easy 25-minute uphill walk leads to the scenic upper pool viewpoint. Avoid slippery flip-flops on wet mossy steps."
  },

  // MUNNAR (4 Landmarks)
  {
    id: "munnar-eravikulam",
    name: "Eravikulam National Park",
    city: "Munnar",
    state: "Kerala, India",
    region: "Kerala, India",
    category: "Adventure",
    rating: 4.8,
    price: 1200,
    bestTime: "7:30 AM – 4:00 PM • Spot Nilgiri Tahr",
    fatiguePoints: 26,
    lat: 10.1977,
    lng: 77.0518,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    description:
      "High-altitude shola grasslands and misty slopes above Anamudi Peak that serve as the protected home of the endangered Nilgiri Tahr. Park mini-buses carry visitors up winding ridges bathed in crisp mountain air. Pre-book morning slots online during holiday weekends."
  },
  {
    id: "munnar-mattupetty",
    name: "Mattupetty Dam & Reservoir",
    city: "Munnar",
    state: "Kerala, India",
    region: "Kerala, India",
    category: "Adventure",
    rating: 4.6,
    price: 900,
    bestTime: "9:30 AM – 5:00 PM • Calm Mountain Lake",
    fatiguePoints: 16,
    lat: 10.1066,
    lng: 77.1237,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80",
    description:
      "A shimmering concrete reservoir encircled by emerald tea estates, spice forests, and cool Western Ghats breezes. Enjoy gentle pedal boating along the lake shoreline or relax at Echo Point nearby. Visit around 10:00 AM before afternoon valley mist."
  },
  {
    id: "munnar-tea-museum",
    name: "Tata Tea Museum (Nallathanni)",
    city: "Munnar",
    state: "Kerala, India",
    region: "Kerala, India",
    category: "Heritage",
    rating: 4.6,
    price: 600,
    bestTime: "9:00 AM – 4:00 PM (Closed Mondays) • Live Leaf Processing",
    fatiguePoints: 14,
    lat: 10.0956,
    lng: 77.0537,
    image: "https://images.unsplash.com/photo-1544634076-a90160ddf44c?auto=format&fit=crop&w=900&q=80",
    description:
      "Explore century-old tea rollers, colonial plantation photographs, and fragrant fresh-leaf withering demos inside an active high-range estate. Visitors sample crisp Orthodox and white hill teas inside the tasting gallery. Ideal indoor stop during brief mountain drizzle."
  },
  {
    id: "munnar-top-station",
    name: "Top Station Viewpoint",
    city: "Munnar",
    state: "Kerala, India",
    region: "Kerala, India",
    category: "Adventure",
    rating: 4.7,
    price: 1100,
    bestTime: "6:00 AM – 5:00 PM • Cloud Valley Horizon",
    fatiguePoints: 22,
    lat: 10.1257,
    lng: 77.2455,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80",
    description:
      "Located 32 km from Munnar at 1,880 meters along the Kerala–Tamil Nadu border overlooking steep cloud-filled gorges. Formerly the upper ropeway station for historic tea transport. Arrive early morning before mid-day clouds roll in."
  },

  // DARJEELING (4 Landmarks)
  {
    id: "darjeeling-tiger-hill",
    name: "Tiger Hill Sunrise Point",
    city: "Darjeeling",
    state: "West Bengal, India",
    region: "West Bengal, India",
    category: "Adventure",
    rating: 4.8,
    price: 1200,
    bestTime: "4:30 AM – 7:30 AM • Kanchenjunga First Rays",
    fatiguePoints: 28,
    lat: 26.9935,
    lng: 88.2916,
    image: "https://images.unsplash.com/photo-1544634076-a90160ddf44c?auto=format&fit=crop&w=900&q=80",
    description:
      "Standing at 2,590 meters above Ghoom, Tiger Hill offers unobstructed dawn light kissing Kanchenjunga's colossal snowy twin summits. On crystal-clear mornings even distant peaks along the Himalayan range glow gold. Dress in heavy winter layers before dawn."
  },
  {
    id: "darjeeling-batasia-loop",
    name: "Batasia Loop & War Memorial",
    city: "Darjeeling",
    state: "West Bengal, India",
    region: "West Bengal, India",
    category: "Heritage",
    rating: 4.7,
    price: 900,
    bestTime: "6:00 AM – 7:00 PM • UNESCO Toy Train Curve",
    fatiguePoints: 15,
    lat: 27.0168,
    lng: 88.2484,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
    description:
      "An engineering spiral railway garden where the miniature Darjeeling Himalayan Railway curves 360 degrees around lush blooms. Enjoy sweeping views across Darjeeling town toward snow ranges from the Gorkha War Memorial terrace. Watch the steam Toy Train puff past mid-morning."
  },
  {
    id: "darjeeling-happy-valley",
    name: "Happy Valley Tea Estate",
    city: "Darjeeling",
    state: "West Bengal, India",
    region: "West Bengal, India",
    category: "Heritage",
    rating: 4.6,
    price: 800,
    bestTime: "8:30 AM – 4:00 PM (Tue – Sat) • First Flush Tasting",
    fatiguePoints: 18,
    lat: 27.0537,
    lng: 88.2571,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    description:
      "Founded in 1854 just below Chowrasta, this organic high-elevation estate grows aromatic Muscatel First Flush teas along terraced slopes. Short guided factory tours explain orthodox rolling and drying steps. Walk down from Mall Road in 20 scenic minutes."
  },
  {
    id: "darjeeling-peace-pagoda",
    name: "Japanese Peace Pagoda",
    city: "Darjeeling",
    state: "West Bengal, India",
    region: "West Bengal, India",
    category: "Heritage",
    rating: 4.6,
    price: 500,
    bestTime: "4:30 AM – 7:00 PM • Hillside Prayer Drum",
    fatiguePoints: 20,
    lat: 27.032,
    lng: 88.268,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80",
    description:
      "A bright white stupa tucked inside pine woods on Jalapahar hillside showcasing four golden carved reliefs of Buddha. Visitors hear peaceful evening prayer drums echoing over the valley fog. Great spot for a quiet afternoon climb above Chowrasta."
  },

  // KOLKATA (4 Landmarks)
  {
    id: "kolkata-victoria-memorial",
    name: "Victoria Memorial",
    city: "Kolkata",
    state: "West Bengal, India",
    region: "West Bengal, India",
    category: "Heritage",
    rating: 4.8,
    price: 800,
    bestTime: "10:00 AM – 6:00 PM (Closed Mondays) • Illuminated Gardens",
    fatiguePoints: 20,
    lat: 22.5448,
    lng: 88.3426,
    image: "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=900&q=80",
    description:
      "Built of gleaming white Makrana marble amidst 64 acres of lush Maidan gardens, this grand dome houses Kolkata's royal and freedom heritage galleries. Reflecting ponds capture crisp architectural symmetry at sunset. Walk south from Maidan Metro station in 10 minutes."
  },
  {
    id: "kolkata-howrah-bridge",
    name: "Howrah Bridge & Mullick Ghat",
    city: "Kolkata",
    state: "West Bengal, India",
    region: "West Bengal, India",
    category: "Heritage",
    rating: 4.7,
    price: 500,
    bestTime: "Open 24 Hours • Flower Market 5:30 AM – 9:00 AM",
    fatiguePoints: 22,
    lat: 22.5851,
    lng: 88.3468,
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=900&q=80",
    description:
      "An iconic balanced steel cantilever span carrying trains of commuters and yellow taxis over the Hooghly River. Beneath its eastern pillars lies Mullick Ghat, Asia's vibrant riverside marigold market glowing orange at sunrise. Take a ₹10 ferry across for sweeping steel-span views."
  },
  {
    id: "kolkata-prinsep-ghat",
    name: "Prinsep Ghat",
    city: "Kolkata",
    state: "West Bengal, India",
    region: "West Bengal, India",
    category: "Adventure",
    rating: 4.7,
    price: 600,
    bestTime: "6:00 AM – 9:30 PM • Sunset River Boat Rides",
    fatiguePoints: 15,
    lat: 22.5572,
    lng: 88.3315,
    image: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=900&q=80",
    description:
      "A serene neoclassical colonnade framed along the Hooghly riverbank facing Vidyasagar Setu cable bridge. Locals gather for evening river breezes, street phuchkas, and wooden country-boat rides at golden hour. Easy circular rail stop nearby."
  },
  {
    id: "kolkata-dakshineswar",
    name: "Dakshineswar Kali Temple",
    city: "Kolkata",
    state: "West Bengal, India",
    region: "West Bengal, India",
    category: "Heritage",
    rating: 4.8,
    price: 500,
    bestTime: "6:00 AM – 8:30 PM • Nine-Spire Navaratna Architecture",
    fatiguePoints: 20,
    lat: 22.6548,
    lng: 88.3575,
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
    description:
      "Set gracefully beside the eastern Hooghly bank, this 1855 crimson-and-ivory temple features iconic nine-spired Bengali Navaratna domes and twelve riverside Shiva shrines. Cross via boat directly to Belur Math opposite. Take the Blue Line Metro straight to Dakshineswar terminal."
  },

  // CHENNAI (4 Landmarks)
  {
    id: "chennai-marina-beach",
    name: "Marina Beach",
    city: "Chennai",
    state: "Tamil Nadu, India",
    region: "Tamil Nadu, India",
    category: "Beach",
    rating: 4.6,
    price: 500,
    bestTime: "5:00 AM – 9:30 PM • Vibrant Sunrise & Evening Walks",
    fatiguePoints: 16,
    lat: 13.05,
    lng: 80.2824,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
    description:
      "India's longest urban sandy coastline stretches past heritage lighthouse views along the Bay of Bengal. Locals walk briskly at sunrise while evening brings kite flyers and fresh sundal snack carts. Climb the Marina Lighthouse after 3:00 PM for aerial ocean views."
  },
  {
    id: "chennai-kapaleeshwarar",
    name: "Kapaleeshwarar Temple",
    city: "Chennai",
    state: "Tamil Nadu, India",
    region: "Tamil Nadu, India",
    category: "Heritage",
    rating: 4.8,
    price: 500,
    bestTime: "6:00 AM – 12:00 PM, 4:00 PM – 9:00 PM • Mylapore Heart",
    fatiguePoints: 16,
    lat: 13.0336,
    lng: 80.2693,
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=900&q=80",
    description:
      "Rising 37 meters above historic Mylapore, this Dravidian temple's colorful sculpted gopuram and stepped temple tank showcase timeless South Indian stone artistry. Walk past fragrant jasmine stalls along Mada streets afterward. Dress modestly with shoulders and knees covered."
  },
  {
    id: "chennai-fort-st-george",
    name: "Fort St. George Museum",
    city: "Chennai",
    state: "Tamil Nadu, India",
    region: "Tamil Nadu, India",
    category: "Heritage",
    rating: 4.5,
    price: 600,
    bestTime: "9:00 AM – 5:00 PM (Closed Fridays) • Colonial Archives",
    fatiguePoints: 18,
    lat: 13.0796,
    lng: 80.2873,
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=900&q=80",
    description:
      "Built in 1644 along Madras harbor, the fort contains St. Mary's Church—the oldest surviving British-era sanctuary in India—and a curated historic museum. View vintage coins, porcelain, and civic records inside cool arched galleries. Carry valid photo ID for entry clearance."
  },
  {
    id: "chennai-besant-nagar",
    name: "Elliot's Beach (Besant Nagar)",
    city: "Chennai",
    state: "Tamil Nadu, India",
    region: "Tamil Nadu, India",
    category: "Beach",
    rating: 4.7,
    price: 700,
    bestTime: "5:30 AM – 10:00 PM • Breezy Coastal Cafes",
    fatiguePoints: 14,
    lat: 13.0002,
    lng: 80.2722,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    description:
      "Known locally as Bessie, this clean neighborhood cove sits around the classic Karl Schmidt white brick memorial at the southern end. Lined with coastal eateries, filter coffee kiosks, and calm walking paths. Visit early morning for peaceful waves."
  },

  // HYDERABAD (4 Landmarks)
  {
    id: "hyderabad-charminar",
    name: "Charminar & Laad Bazaar",
    city: "Hyderabad",
    state: "Telangana, India",
    region: "Telangana, India",
    category: "Heritage",
    rating: 4.8,
    price: 600,
    bestTime: "9:30 AM – 5:30 PM • Markets open till 10:00 PM",
    fatiguePoints: 22,
    lat: 17.3616,
    lng: 78.4747,
    image: "https://images.unsplash.com/photo-1572445271230-a78b5944a659?auto=format&fit=crop&w=900&q=80",
    description:
      "Hyderabad's four-minaret granite monument built in 1591 rises proudly above lacquer bangle lanes and Irani chai houses. Climb the upper gallery balcony for wide market views and stone stucco work. Sip Irani chai beside Nimrah Cafe early morning."
  },
  {
    id: "hyderabad-golconda-fort",
    name: "Golconda Fort",
    city: "Hyderabad",
    state: "Telangana, India",
    region: "Telangana, India",
    category: "Adventure",
    rating: 4.8,
    price: 900,
    bestTime: "9:00 AM – 5:30 PM • Acoustic Gate Claps & Summit Climb",
    fatiguePoints: 36,
    lat: 17.3833,
    lng: 78.4011,
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
    description:
      "An ancient Deccan granite hilltop citadel engineered with remarkable sound acoustics where handclaps at Fateh Darwaza echo straight to the 120-meter summit pavilion. Explore ruined royal palaces, stepped granaries, and defensive bastions. Carry water and sun caps for the summit climb."
  },
  {
    id: "hyderabad-chowmahalla",
    name: "Chowmahalla Palace",
    city: "Hyderabad",
    state: "Telangana, India",
    region: "Telangana, India",
    category: "Heritage",
    rating: 4.7,
    price: 800,
    bestTime: "10:00 AM – 5:00 PM (Closed Fridays) • Crystal Chandeliers",
    fatiguePoints: 18,
    lat: 17.3578,
    lng: 78.4717,
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
    description:
      "The official seat of the Asaf Jahi Nizams showcases Khilwat Mubarak Hall lined with grand Belgian chandeliers and vintage royal carriages. Lush tranquil courtyards offer quiet shelter just blocks from bustling Charminar. Ideal mid-day heritage museum visit."
  },
  {
    id: "hyderabad-hussain-sagar",
    name: "Hussain Sagar & Necklace Road",
    city: "Hyderabad",
    state: "Telangana, India",
    region: "Telangana, India",
    category: "Adventure",
    rating: 4.6,
    price: 700,
    bestTime: "8:00 AM – 9:30 PM • Ferry to Monolithic Buddha Statue",
    fatiguePoints: 15,
    lat: 17.4239,
    lng: 78.4738,
    image: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=900&q=80",
    description:
      "A heart-shaped 1563 reservoir separating Hyderabad and Secunderabad anchored by a towering 18-meter white granite Buddha on Gibraltar Rock. Ferries glide across from Lumbini Park past breezy waterside promenades. Evening Tank Bund walks offer shimmering city skyline lights."
  },

  // PUNE (4 Landmarks)
  {
    id: "pune-shaniwar-wada",
    name: "Shaniwar Wada",
    city: "Pune",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Heritage",
    rating: 4.6,
    price: 500,
    bestTime: "9:30 AM – 5:30 PM • Massive Dilli Darwaza Gates",
    fatiguePoints: 18,
    lat: 18.5196,
    lng: 73.8553,
    image: "https://images.unsplash.com/photo-1625401586060-f12be3d7cc57?auto=format&fit=crop&w=900&q=80",
    description:
      "Built in 1732 as the ceremonial seat of the Maratha Peshwas, the spiked teak gates and sixteen-petal Hazari Karanje stone fountain base anchor Old Pune. Informational boards trace Maratha architecture across expansive lawns. Walk five minutes south to Tulsi Baug market afterward."
  },
  {
    id: "pune-aga-khan-palace",
    name: "Aga Khan Palace",
    city: "Pune",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Heritage",
    rating: 4.7,
    price: 600,
    bestTime: "9:00 AM – 5:30 PM • Shaded Heritage Lawns",
    fatiguePoints: 15,
    lat: 18.5525,
    lng: 73.9015,
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80",
    description:
      "Set across 19 acres of peaceful gardens in Yerwada, this Italian-arched monument holds deep significance in India's independence history and Gandhi heritage galleries. Visitors stroll broad marble corridors surrounded by mango trees. Peaceful location near Ramwadi Metro stop."
  },
  {
    id: "pune-sinhagad-fort",
    name: "Sinhagad Fort Ridge",
    city: "Pune",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Adventure",
    rating: 4.8,
    price: 1100,
    bestTime: "6:00 AM – 6:00 PM • Iconic Sahyadri Sunrise Trek",
    fatiguePoints: 38,
    lat: 18.3663,
    lng: 73.7559,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80",
    description:
      "Perched 1,312 meters atop steep Sahyadri basalt cliffs southwest of Pune, Sinhagad offers sweeping valley vistas and historic Tanaji Malusare gates. Enjoy famous earthen-pot pithla-bhakri and spiced buttermilk along the fortress ridge. Start uphill before 7:00 AM for misty breeze."
  },
  {
    id: "pune-dagdusheth",
    name: "Dagdusheth Halwai Ganpati",
    city: "Pune",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Heritage",
    rating: 4.8,
    price: 500,
    bestTime: "6:00 AM – 10:30 PM • Intricate Budhwar Peth Shrine",
    fatiguePoints: 14,
    lat: 18.5165,
    lng: 73.8561,
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
    description:
      "Pune's revered heritage shrine welcoming thousands daily with glowing chandeliers, sandstone pillars, and soulful evening aarti chants. An architectural gem embedded right in the historic old-city bazaar district. Early weekday mornings have quick 10-minute darshan."
  },

  // KOCHI (4 Landmarks)
  {
    id: "kochi-fishing-nets",
    name: "Fort Kochi Chinese Fishing Nets",
    city: "Kochi",
    state: "Kerala, India",
    region: "Kerala, India",
    category: "Beach",
    rating: 4.7,
    price: 600,
    bestTime: "6:00 AM – 7:30 PM • Sunset Silhouettes at Harbour",
    fatiguePoints: 15,
    lat: 9.9687,
    lng: 76.2448,
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=900&q=80",
    description:
      "Giant cantilevered teakwood shore-nets dipping smoothly into the Arabian Sea harbor mouth since the 14th century. Watch fishermen haul evening catches weighted by rope-tied boulders along Vasco da Gama Square. Sample grilled harbour catch nearby at dusk."
  },
  {
    id: "kochi-mattancherry",
    name: "Mattancherry Dutch Palace",
    city: "Kochi",
    state: "Kerala, India",
    region: "Kerala, India",
    category: "Heritage",
    rating: 4.6,
    price: 500,
    bestTime: "9:45 AM – 4:45 PM (Closed Fridays) • Epic Murals",
    fatiguePoints: 16,
    lat: 9.958,
    lng: 76.2594,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    description:
      "Built by the Portuguese in 1555 and renovated by the Dutch, this traditional Kerala Nalukettu courtyard palace houses vibrant mineral-pigment mythological wall murals. Walk out onto aromatic Jew Town spice alleys afterward. Modest non-flash museum rules apply inside."
  },
  {
    id: "kochi-cherai-beach",
    name: "Cherai Beach & Backwaters",
    city: "Kochi",
    state: "Kerala, India",
    region: "Kerala, India",
    category: "Beach",
    rating: 4.7,
    price: 900,
    bestTime: "6:00 AM – 7:00 PM • Golden Sand & Lagoon Meets Sea",
    fatiguePoints: 14,
    lat: 10.1416,
    lng: 76.1783,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
    description:
      "A 10 km stretch along Vypin Island where golden Arabian Sea waves sit mere steps from calm palm-shaded paddy backwaters. Morning walkers often spot playful coastal dolphins past the shallow surf bar. Reach smoothly by Vypin Water Metro plus coastal shuttle."
  },
  {
    id: "kochi-marine-drive",
    name: "Ernakulam Marine Drive Walkway",
    city: "Kochi",
    state: "Kerala, India",
    region: "Kerala, India",
    category: "Adventure",
    rating: 4.5,
    price: 500,
    bestTime: "5:00 PM – 9:30 PM • Illuminated Harbour Ferry Cruises",
    fatiguePoints: 14,
    lat: 9.9772,
    lng: 76.2752,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    description:
      "A breezy three-kilometer pedestrian waterfront overlooking Kochi's bustling backwater shipping channel and the Rainbow Arch suspension bridge. Evening sunset ferry boats loop past Bolgatty Palace and Willingdon Island. Ideal relaxed stroll after shopping along Broadway."
  },

  // HAVELOCK ISLAND (4 Landmarks)
  {
    id: "andaman-radhanagar",
    name: "Radhanagar Beach",
    city: "Havelock Island",
    state: "Andaman & Nicobar, India",
    region: "Andaman & Nicobar, India",
    category: "Beach",
    rating: 4.9,
    price: 1800,
    bestTime: "6:00 AM – 5:30 PM • Rated Asia's Finest Sunset Cove",
    fatiguePoints: 16,
    lat: 11.9844,
    lng: 92.951,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    description:
      "Famous worldwide for powder-fine white silica sand framed by towering emerald rainforest trees and gentle turquoise rollers. Clean shower lockers and shaded forest boardwalks line the main entrance. Stay through 5:15 PM for glowing crimson Andaman sunsets."
  },
  {
    id: "andaman-elephant-beach",
    name: "Elephant Beach Coral Reef",
    city: "Havelock Island",
    state: "Andaman & Nicobar, India",
    region: "Andaman & Nicobar, India",
    category: "Adventure",
    rating: 4.8,
    price: 2500,
    bestTime: "8:00 AM – 3:30 PM • Live Shallow Coral Snorkeling",
    fatiguePoints: 26,
    lat: 11.9912,
    lng: 92.9442,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
    description:
      "Crystal-clear turquoise shallows bursting with staghorn coral reefs, parrotfish, and clownfish right off the white shoreline. Accessible via short speedboat from Havelock Jetty or a scenic 40-minute guided mangrove trail. Choose calm morning slots for highest underwater visibility."
  },
  {
    id: "andaman-kalapathar",
    name: "Kalapathar Beach",
    city: "Havelock Island",
    state: "Andaman & Nicobar, India",
    region: "Andaman & Nicobar, India",
    category: "Beach",
    rating: 4.8,
    price: 800,
    bestTime: "5:30 AM – 5:30 PM • Dramatic Sunrise Over Emerald Water",
    fatiguePoints: 14,
    lat: 11.9762,
    lng: 93.0149,
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=900&q=80",
    description:
      "Named after gleaming volcanic black rock clusters dotting glowing silver sand along Havelock's serene eastern coast. Uncrowded picnic benches sit under wild sea-almond foliage facing the sunrise horizon. Ride a scooter early morning along the palm coastline."
  },
  {
    id: "andaman-govind-nagar",
    name: "Govind Nagar Lagoon & Scuba Cove",
    city: "Havelock Island",
    state: "Andaman & Nicobar, India",
    region: "Andaman & Nicobar, India",
    category: "Adventure",
    rating: 4.7,
    price: 3500,
    bestTime: "6:00 AM – 4:30 PM • Beginner Scuba Training Bay",
    fatiguePoints: 24,
    lat: 12.0235,
    lng: 92.9998,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80",
    description:
      "A calm sheltered lagoon reef on Havelock's eastern edge where certified PADI centers conduct safe shore-entry beginner dives. Drift over seagrass gardens frequented by rays and butterflyfish. Book morning low-current dive briefings one day in advance."
  },

  // SPITI VALLEY (4 Landmarks)
  {
    id: "spiti-key-monastery",
    name: "Key Gompa Monastery",
    city: "Spiti Valley",
    state: "Himachal Pradesh, India",
    region: "Himachal Pradesh, India",
    category: "Heritage",
    rating: 4.9,
    price: 900,
    bestTime: "6:00 AM – 6:00 PM (May – Oct) • 4,166m Ridge",
    fatiguePoints: 30,
    lat: 32.2979,
    lng: 78.012,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80",
    description:
      "A thousand-year-old Gelugpa Tibetan monastery cascading down a rocky conical ridge above the braided Spiti River. Explore whitewashed prayer rooms lined with ancient thangkas and enjoy warm butter tea with resident monks. Climb slowly to acclimatize to the thin mountain air."
  },
  {
    id: "spiti-chandratal",
    name: "Chandratal Moon Lake",
    city: "Spiti Valley",
    state: "Himachal Pradesh, India",
    region: "Himachal Pradesh, India",
    category: "Adventure",
    rating: 4.9,
    price: 2200,
    bestTime: "7:00 AM – 4:00 PM (Jun – Sep) • High Altitude Lake",
    fatiguePoints: 42,
    lat: 32.4826,
    lng: 77.6169,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
    description:
      "A surreal crescent glacial lake perched at 4,250 meters shifting shades from deep cobalt blue to mirror-bright emerald under passing clouds. Surrounded by silent snow peaks and alpine meadows off Kunzum Pass. Stay in eco-camps 2 km prior to keep shorelines untouched."
  },
  {
    id: "spiti-langza",
    name: "Langza Giant Buddha & Fossil Ridge",
    city: "Spiti Valley",
    state: "Himachal Pradesh, India",
    region: "Himachal Pradesh, India",
    category: "Adventure",
    rating: 4.8,
    price: 1100,
    bestTime: "7:00 AM – 5:30 PM • 4,400m Golden Statue Viewpoint",
    fatiguePoints: 32,
    lat: 32.275,
    lng: 78.074,
    image: "https://images.unsplash.com/photo-1544634076-a90160ddf44c?auto=format&fit=crop&w=900&q=80",
    description:
      "A quiet mud-brick Himalayan hamlet watched over by a massive golden Buddha statue facing Chau Chau Kang Nilda peak. Millions of years ago this valley lay under the Tethys Sea, leaving prehistoric ammonite fossils in nearby trails. Leave natural fossils undisturbed for village preservation."
  },
  {
    id: "spiti-chicham-bridge",
    name: "Chicham Bridge & Kibber Sanctuary",
    city: "Spiti Valley",
    state: "Himachal Pradesh, India",
    region: "Himachal Pradesh, India",
    category: "Adventure",
    rating: 4.7,
    price: 1000,
    bestTime: "8:00 AM – 5:00 PM • Highest Asian Suspension Span",
    fatiguePoints: 28,
    lat: 32.3458,
    lng: 78.0063,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80",
    description:
      "Spanning a dizzying 1,000-foot limestone gorge at 4,145 meters, Chicham links Kibber wildlife sanctuary seamlessly across sheer cliffs. Watch golden Himalayan griffons soar effortlessly beneath the suspension deck. Wear windbreakers against crisp cross-canyon gusts."
  },

  // VADODARA (4 Landmarks)
  {
    id: "vadodara-laxmi-vilas",
    name: "Laxmi Vilas Palace",
    city: "Vadodara",
    state: "Gujarat, India",
    region: "Gujarat, India",
    category: "Heritage",
    rating: 4.8,
    price: 900,
    bestTime: "9:30 AM – 5:00 PM (Closed Mondays) • Durbar Hall",
    fatiguePoints: 20,
    lat: 22.2936,
    lng: 73.1922,
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
    description:
      "Built in 1890 for Maharaja Sayajirao Gaekwad III, this Indo-Saracenic masterpiece spans four times the floor size of Buckingham Palace. Stained Venetian glass windows, Belgian mosaics, and Raja Ravi Varma paintings adorn its soaring Darbar Hall. Audio tours included cleanly with admission."
  },
  {
    id: "vadodara-sayaji-baug",
    name: "Sayaji Baug (Kamati Baug)",
    city: "Vadodara",
    state: "Gujarat, India",
    region: "Gujarat, India",
    category: "Adventure",
    rating: 4.6,
    price: 500,
    bestTime: "5:00 AM – 10:00 PM • 113-Acre Garden & Baroda Museum",
    fatiguePoints: 16,
    lat: 22.3119,
    lng: 73.1895,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    description:
      "Gifted along the Vishwamitri River in 1879, this sprawling botanical park blends rare flowering avenues with the historic Baroda Museum and Planetarium. Locals flock for brisk shaded walks and colorful floral clock gardens. Visit the Museum wing between 10:30 AM and 4:30 PM."
  },
  {
    id: "vadodara-eme-temple",
    name: "EME Dakshinamurthy Temple",
    city: "Vadodara",
    state: "Gujarat, India",
    region: "Gujarat, India",
    category: "Heritage",
    rating: 4.7,
    price: 500,
    bestTime: "6:30 AM – 8:30 PM • Geodesic Aluminium Dome",
    fatiguePoints: 14,
    lat: 22.3274,
    lng: 73.1844,
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=900&q=80",
    description:
      "A unique secular architectural marvel covered in sleek aluminium sheets inside serene landscaped cantonment gardens. Its design honors major faiths harmoniously using modern geodesic proportions and quiet reflection pools. Carry valid government ID at the Fatehgunj security gate."
  },
  {
    id: "vadodara-sur-sagar",
    name: "Sur Sagar Lake",
    city: "Vadodara",
    state: "Gujarat, India",
    region: "Gujarat, India",
    category: "Heritage",
    rating: 4.6,
    price: 500,
    bestTime: "Open 24 Hours • Best Evening Promenade at 7:00 PM",
    fatiguePoints: 14,
    lat: 22.3005,
    lng: 73.2041,
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
    description:
      "An 18th-century stone-embanked reservoir anchoring Old Vadodara crowned by a towering 111-foot gilded Sarveshwar Mahadev statue. Illuminated walkways circle historic Leheripura and Mandvi bazaar streets each evening. Enjoy street locho and tea along the lakeside railings."
  },

  // NANDED (4 Landmarks)
  {
    id: "nanded-hazur-sahib",
    name: "Takht Sachkhand Hazur Sahib",
    city: "Nanded",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Heritage",
    rating: 4.9,
    price: 500,
    bestTime: "4:00 AM – 10:00 PM • Sacred Golden Gurdwara Complex",
    fatiguePoints: 16,
    lat: 19.1525,
    lng: 77.3175,
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
    description:
      "One of the five revered Sikh Takhts located gracefully beside the Godavari River, gleaming with a two-story gilded marble dome. Built between 1832 and 1837, its peaceful courtyard welcomes visitors from across the world for soulful kirtan and community langar. Cover your head politely inside the sacred premises."
  },
  {
    id: "nanded-fort",
    name: "Nanded Fort & Godavari Banks",
    city: "Nanded",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Heritage",
    rating: 4.6,
    price: 500,
    bestTime: "7:00 AM – 6:00 PM • 14th-Century Bastion Walls",
    fatiguePoints: 20,
    lat: 19.1462,
    lng: 77.3264,
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
    description:
      "Commanding a bend along the broad Godavari River, the fort's towering stone ramparts once guarded key Marathwada trade routes. Quiet shaded gardens inside overlook flowing river waters and historic stone watchtowers. Visit in the late afternoon for cool breeze across the battlements."
  },
  {
    id: "nanded-gobind-bagh",
    name: "Gobind Bagh Riverfront & Museum",
    city: "Nanded",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Adventure",
    rating: 4.6,
    price: 500,
    bestTime: "6:00 AM – 9:00 PM • Laser Show & Musical Fountains",
    fatiguePoints: 14,
    lat: 19.156,
    lng: 77.322,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    description:
      "A manicured riverside cultural park beside Hazur Sahib featuring heritage audio-visual galleries, blooming lotus walkways, and evening musical fountains. Families stroll leisurely along the paved promenade watching dusk settle over the Godavari. Great spot right after evening prayers."
  },
  {
    id: "nanded-kaleshwar-temple",
    name: "Kaleshwar & Sahastrakund Falls Excursion",
    city: "Nanded",
    state: "Maharashtra, India",
    region: "Maharashtra, India",
    category: "Adventure",
    rating: 4.7,
    price: 1200,
    bestTime: "6:30 AM – 6:00 PM • Basalt River Rapids & Ancient Shrine",
    fatiguePoints: 26,
    lat: 19.1705,
    lng: 77.319,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80",
    description:
      "Combine Nanded's ancient riverside Shiva sanctuary near Vishnupuri barrage with scenic basalt waterfall viewpoints along the Penganga corridor. Calm green riverside boulders shimmer dramatically after monsoon rains. Morning departures provide cool sunlight along river lookouts."
  }
];
