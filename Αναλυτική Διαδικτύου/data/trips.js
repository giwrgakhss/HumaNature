"use strict";

// HumaNature - illustrative experiences in Greece.
// Durations, terrain and skill levels are mockup classifications,
// not verified route specifications.

window.HUMANATURE_TRIPS = [

  {
    id: "schinias",
    title: "Schinias Wetland Discovery",
    location: "Schinias, Attica",
    region: "Attica",
    category: "Wildlife watching",
    activities: ["Wildlife watching", "Nature photography"],
    environments: ["Beaches & sea", "Open landscapes"],
    discoveries: ["Birds", "Wild animals", "Wildflowers", "Butterflies & insects"],
    moods: ["Peace & relaxation", "Curiosity & adventure"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "Under 2 hours",
    summary: "Explore coastal wetlands and discover the natural environment of Schinias.",
    highlights: [
      "Birdwatching",
      "Coastal wetlands",
      "Nature photography",
      "Seasonal flora"
    ],
    safety: "Respect protected habitats and check seasonal access conditions."
  },

  {
    id: "sounio",
    title: "Sounio Coastal Escape",
    location: "Sounio, Attica",
    region: "Attica",
    category: "Hiking",
    activities: ["Hiking", "Nature photography"],
    environments: ["Beaches & sea", "Open landscapes"],
    discoveries: ["Hidden viewpoints", "Geological formations", "Wildflowers"],
    moods: ["Inspiration", "Peace & relaxation"],
    level: "Beginner",
    uphill: "gentle",
    durationGroup: "Under 2 hours",
    summary: "Discover coastal landscapes, beautiful sea views and Mediterranean nature.",
    highlights: [
      "Sea views",
      "Photography",
      "Coastal scenery",
      "Wildflowers"
    ],
    safety: "Check access and terrain. Avoid exposed cliff edges."
  },

  {
    id: "kerkini",
    title: "Lake Kerkini Birdwatching",
    location: "Lake Kerkini, Serres",
    region: "Macedonia",
    category: "Wildlife watching",
    activities: ["Wildlife watching", "Nature photography"],
    environments: ["Lakes & rivers", "Open landscapes"],
    discoveries: ["Birds", "Wild animals", "Wildflowers", "Butterflies & insects"],
    moods: ["Peace & relaxation", "Curiosity & adventure"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "2-4 hours",
    summary: "Experience one of Greece's fascinating wetland ecosystems through nature observation.",
    highlights: [
      "Bird observation",
      "Wetland scenery",
      "Nature photography",
      "Seasonal wildlife"
    ],
    safety: "Follow protected-area rules. Wildlife sightings are not guaranteed."
  },

  {
    id: "doxa",
    title: "Lake Doxa Nature Escape",
    location: "Feneos, Corinthia",
    region: "Peloponnese",
    category: "Hiking",
    activities: ["Hiking", "Nature photography"],
    environments: ["Forests", "Lakes & rivers", "Mountains"],
    discoveries: ["Birds", "Rare plants", "Hidden viewpoints", "Wildflowers", "Butterflies & insects"],
    moods: ["Peace & relaxation", "Reconnection with nature"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "2-4 hours",
    summary: "Enjoy a peaceful nature experience surrounded by lake and forest scenery.",
    highlights: [
      "Lake landscapes",
      "Forest views",
      "Nature photography",
      "Seasonal flowers"
    ],
    safety: "This is an illustrative activity, not a verified flat walking route."
  },

  {
    id: "paros",
    title: "Paros Sea Kayaking",
    location: "Paros, Cyclades",
    region: "Aegean Islands",
    category: "Sea adventures",
    activities: ["Sea adventures", "Nature photography"],
    environments: ["Beaches & sea"],
    discoveries: ["Marine Life", "Hidden viewpoints", "Geological formations"],
    moods: ["Excitement & energy", "Curiosity & adventure"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "2-4 hours",
    summary: "Explore the coastline of Paros from the water and discover its natural scenery.",
    highlights: [
      "Sea exploration",
      "Coastal scenery",
      "Marine environment"
    ],
    safety: "Sea kayaking requires suitable weather, equipment and supervision."
  },

  {
    id: "pelion",
    title: "Pelion Forest Discovery",
    location: "Pelion, Thessaly",
    region: "Thessaly",
    category: "Hiking",
    activities: ["Hiking", "Nature photography"],
    environments: ["Forests", "Mountains"],
    discoveries: ["Mushrooms", "Rare plants", "Hidden viewpoints", "Ancient trees", "Wildflowers", "Natural springs"],
    moods: ["Reconnection with nature", "Curiosity & adventure"],
    level: "Beginner",
    uphill: "gentle",
    durationGroup: "4-6 hours",
    summary: "Discover forest landscapes, fungi and natural beauty in Pelion.",
    highlights: [
      "Forest scenery",
      "Fungi observation",
      "Woodland vegetation",
      "Natural springs"
    ],
    safety: "Never consume mushrooms based on an app suggestion. Verify route difficulty."
  },

  {
    id: "prespa",
    title: "Prespa Lakes Nature Day",
    location: "Prespa, Western Macedonia",
    region: "Macedonia",
    category: "Wildlife watching",
    activities: ["Wildlife watching", "Nature photography"],
    environments: ["Lakes & rivers", "Open landscapes"],
    discoveries: ["Birds", "Wild animals", "Rare plants", "Wildflowers", "Butterflies & insects"],
    moods: ["Peace & relaxation", "Reconnection with nature"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "4-6 hours",
    summary: "Spend time observing wildlife and peaceful wetland scenery around the Prespa Lakes.",
    highlights: [
      "Birdwatching",
      "Wetland ecology",
      "Nature observation",
      "Plant diversity"
    ],
    safety: "Respect protected habitats and any seasonal restrictions."
  },

  {
    id: "neda",
    title: "Neda Waterfalls Adventure",
    location: "Neda, Messinia",
    region: "Peloponnese",
    category: "Hiking",
    activities: ["Hiking", "Nature photography"],
    environments: ["Forests", "Lakes & rivers", "Caves & canyons"],
    discoveries: ["Waterfalls", "Geological formations", "Natural springs", "Wildflowers"],
    moods: ["Excitement & energy", "Curiosity & adventure"],
    level: "Intermediate",
    uphill: "moderate",
    durationGroup: "4-6 hours",
    summary: "Explore a natural landscape known for waterfalls and river scenery.",
    highlights: [
      "Waterfalls",
      "River landscapes",
      "Forest environments",
      "Rock formations"
    ],
    safety: "River crossings and slippery surfaces can be dangerous. Use verified routes."
  },

  {
    id: "meteora",
    title: "Meteora Rock Climbing",
    location: "Meteora, Thessaly",
    region: "Thessaly",
    category: "Climbing",
    activities: ["Climbing"],
    environments: ["Mountains", "Open landscapes"],
    discoveries: ["Geological formations", "Hidden viewpoints", "Wildflowers"],
    moods: ["Excitement & energy", "Curiosity & adventure"],
    level: "Intermediate",
    uphill: "moderate",
    durationGroup: "4-6 hours",
    summary: "Discover the distinctive rock formations of Meteora through a climbing experience.",
    highlights: [
      "Rock climbing",
      "Geology",
      "Panoramic views"
    ],
    safety: "Only climb with suitable training, professional guidance and equipment."
  },

  {
    id: "olympus",
    title: "Olympus Mountain Discovery",
    location: "Mount Olympus, Pieria",
    region: "Macedonia",
    category: "Hiking",
    activities: ["Hiking", "Nature photography"],
    environments: ["Mountains", "Forests"],
    discoveries: ["Rare plants", "Geological formations", "Hidden viewpoints", "Wildflowers", "Natural springs"],
    moods: ["Inspiration", "Curiosity & adventure"],
    level: "Intermediate",
    uphill: "moderate",
    durationGroup: "Full day",
    summary: "Explore the mountain scenery and natural diversity of Olympus.",
    highlights: [
      "Mountain landscapes",
      "Alpine plants",
      "Viewpoints",
      "Mountain geology"
    ],
    safety: "Mountain terrain and weather require proper preparation and route verification."
  },

  {
    id: "alonissos",
    title: "Alonissos Marine Nature Day",
    location: "Alonissos, Sporades",
    region: "Aegean Islands",
    category: "Sea adventures",
    activities: ["Sea adventures", "Wildlife watching"],
    environments: ["Beaches & sea"],
    discoveries: ["Marine Life", "Birds", "Dolphins"],
    moods: ["Curiosity & adventure", "Reconnection with nature"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "Full day",
    summary: "A guided marine nature experience around Alonissos.",
    highlights: [
      "Marine ecosystems",
      "Coastal views",
      "Wildlife observation"
    ],
    practicalInfo: [
      { label: "Getting there", value: "Alonissos is accessible by ferry from Volos, Mantoudi, Skiathos and Skopelos. Most organized boat trips depart from Patitiri, the island's main port." },
      { label: "Car needed", value: "No. The experience takes place entirely by boat." },
      { label: "Best time to visit", value: "May–September, with June and September offering fewer crowds." },
      { label: "Duration", value: "Approximately 6–8 hours." },
      { label: "Estimated cost", value: "€60–70 per person for an organized full-day boat trip. Ferry tickets to the island and accommodation are not included." },
      { label: "Booking required", value: "Advance booking is recommended, especially during July and August." },
      { label: "Facilities", value: "Food, drinks, toilets and snorkeling equipment may be available on board, depending on the operator." },
      { label: "What to bring", value: "Swimsuit, towel, sunscreen, hat, water and binoculars." },
      { label: "Recommended tour operators", value: "Alonissos Holidays and Kalypso Boat Trips." }
    ],
    safety: "Check weather and sea conditions before departure. A marine park entrance ticket is required for Zone A, so check whether it is included in your tour price. Respect protected areas, keep a safe distance from wildlife and remember that animal sightings are not guaranteed."
  },

  {
    id: "arcadia",
    title: "Arcadia Forest Camping Weekend",
    location: "Mainalo, Arcadia",
    region: "Peloponnese",
    category: "Camping",
    activities: ["Camping", "Hiking", "Nature photography"],
    environments: ["Forests", "Mountains"],
    discoveries: ["Birds", "Rare plants", "Ancient trees", "Starry skies", "Wildflowers"],
    moods: ["Reconnection with nature", "Peace & relaxation"],
    level: "Beginner",
    uphill: "gentle",
    durationGroup: "Multiple days",
    summary: "A weekend experience focused on forest exploration, peaceful nights and nature.",
    highlights: [
      "Forest exploration",
      "Nature photography",
      "Stargazing opportunities"
    ],
    practicalInfo: [
      { label: "Getting there", value: "Approximately 2.5–3 hours by car from Athens. Public bus connections to Vytina are also available." },
      { label: "Best time to visit", value: "April–June and September–October, when temperatures are generally pleasant for outdoor activities." },
      { label: "Estimated cost", value: "Hiking is free. Additional costs include transportation, food and accommodation." },
      { label: "Facilities", value: "Restaurants, cafés and shops are available in nearby villages." },
      { label: "What to bring", value: "Comfortable hiking shoes, warm clothing, water, snacks and a flashlight." }
    ],
    safety: "Check weather conditions before departure. Camp only in legally authorised areas and follow local fire prevention regulations."
  },

  {
    id: "messolonghi",
    title: "Messolonghi Lagoon Discovery",
    location: "Messolonghi, Aetolia-Acarnania",
    region: "Central Greece",
    category: "Wildlife watching",
    activities: ["Wildlife watching", "Nature photography", "Cycling"],
    environments: ["Lakes & rivers", "Open landscapes"],
    discoveries: ["Birds", "Wild animals", "Wildflowers", "Butterflies & insects"],
    moods: ["Peace & relaxation", "Curiosity & adventure"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "2-4 hours",
    summary: "Explore lagoon landscapes and discover the natural environment of Messolonghi.",
    highlights: [
      "Bird observation",
      "Lagoon landscapes",
      "Nature photography"
    ],
    safety: "Check accessible routes and respect protected wetland habitats."
  },

  {
    id: "ioannina",
    title: "Lake Pamvotida Nature Walk",
    location: "Ioannina, Epirus",
    region: "Epirus",
    category: "Hiking",
    activities: ["Hiking", "Nature photography", "Wildlife watching"],
    environments: ["Lakes & rivers", "Open landscapes"],
    discoveries: ["Birds", "Hidden viewpoints", "Wildflowers", "Butterflies & insects"],
    moods: ["Peace & relaxation", "Inspiration"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "Under 2 hours",
    summary: "Enjoy a gentle lakeside nature experience in Ioannina.",
    highlights: [
      "Lake scenery",
      "Birdlife",
      "Nature photography"
    ],
    safety: "Use designated pathways and check current local conditions."
  },

  {
    id: "dadia",
    title: "Dadia Forest Wildlife Experience",
    location: "Dadia, Evros",
    region: "Thrace",
    category: "Wildlife watching",
    activities: ["Wildlife watching", "Nature photography"],
    environments: ["Forests", "Mountains"],
    discoveries: ["Birds", "Wild animals", "Rare plants", "Ancient trees"],
    moods: ["Curiosity & adventure", "Reconnection with nature"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "2-4 hours",
    summary: "Learn about the forest ecosystem and wildlife of the Dadia region.",
    highlights: [
      "Bird observation",
      "Forest ecology",
      "Wildlife education"
    ],
    practicalInfo: [
      { label: "Getting there", value: "Approximately 1 hour by car from Alexandroupoli. Start your visit at the Dadia Forest Information Centre." },
      { label: "Car needed", value: "Recommended, as public transportation options are limited." },
      { label: "Best time to visit", value: "April–June and September–October, when temperatures are milder and conditions are generally suitable for birdwatching." },
      { label: "Duration", value: "2–4 hours, including the Information Centre, birdwatching and short nature walks." },
      { label: "Estimated cost", value: "Free admission to the Information Centre. Free organized minibus tours to the bird observatory have also been announced for 2026." },
      { label: "Booking required", value: "Advance booking is recommended due to limited minibus capacity." },
      { label: "Opening hours", value: "Daily, 08:00–16:00, except selected public holidays." },
      { label: "Minibus departures", value: "08:30, 10:00, 11:30 and 13:00." },
      { label: "Facilities", value: "Information Centre, educational exhibitions, souvenir shop and birdwatching observatory with telescopes." },
      { label: "What to bring", value: "Binoculars, camera, comfortable walking shoes, water and sunscreen." },
      { label: "Official website", value: "Dadia National Park." }
    ],
    safety: "Check current access restrictions and weather conditions. Parts of the forest are still recovering from the 2023 wildfires. Stay within permitted observation areas, avoid disturbing wildlife and remember that bird sightings are not guaranteed."
  },

  {
    id: "corfu",
    title: "Corfu Coastal Nature Escape",
    location: "Corfu, Ionian Islands",
    region: "Ionian Islands",
    category: "Sea adventures",
    activities: ["Sea adventures", "Nature photography"],
    environments: ["Beaches & sea", "Open landscapes"],
    discoveries: ["Marine Life", "Hidden viewpoints", "Geological formations"],
    moods: ["Peace & relaxation", "Inspiration"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "Under 2 hours",
    summary: "Discover the coastal scenery and natural beauty of Corfu.",
    highlights: [
      "Sea landscapes",
      "Photography",
      "Coastal nature"
    ],
    practicalInfo: [
      { label: "Getting there", value: "Approximately 40–50 minutes by car from Corfu Town. Alternatively, take the A9 Green Bus directly to Paleokastritsa." },
      { label: "Car needed", value: "No. The area is accessible by public transportation." },
      { label: "Best time to visit", value: "May–September, with June and September offering pleasant temperatures and fewer crowds." },
      { label: "Duration", value: "1–2 hours, including coastal exploration and an optional 40–45-minute boat trip." },
      { label: "Estimated cost", value: "Free beach access. Approximately €15 per person for a short sea cave boat tour. Transportation and food are not included." },
      { label: "Booking required", value: "No reservation is needed for beach visits. Advance booking is recommended for boat trips during peak season." },
      { label: "Facilities", value: "Restaurants, cafés, shops, parking and boat rental services are available nearby." },
      { label: "What to bring", value: "Swimsuit, towel, sunscreen, water, sunglasses" },
      { label: "Public transportation", value: "Corfu Green Buses." }
    ],
    safety: "Check weather and sea conditions before booking a boat trip. Some beaches are rocky or pebbly, and certain sea caves are only accessible by boat. Avoid entering sea caves independently."
  },

  {
    id: "crete",
    title: "Lake Kournas Nature Experience",
    location: "Lake Kournas, Crete",
    region: "Crete",
    category: "Wildlife watching",
    activities: ["Wildlife watching", "Nature photography"],
    environments: ["Lakes & rivers", "Mountains"],
    discoveries: ["Birds", "Wild animals", "Wildflowers", "Butterflies & insects"],
    moods: ["Peace & relaxation", "Reconnection with nature"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "2-4 hours",
    summary: "Enjoy a relaxing nature experience beside Lake Kournas.",
    highlights: [
      "Lake scenery",
      "Nature observation",
      "Photography"
    ],
    safety: "Use safe access points and verify permitted activities."
  },

  {
    id: "rodopi",
    title: "Rhodope Forest Discovery",
    location: "Rhodope Mountains, Thrace",
    region: "Thrace",
    category: "Hiking",
    activities: ["Hiking", "Nature photography"],
    environments: ["Forests", "Mountains"],
    discoveries: ["Mushrooms", "Rare plants", "Birds", "Ancient trees", "Wildflowers", "Natural springs"],
    moods: ["Reconnection with nature", "Curiosity & adventure"],
    level: "Intermediate",
    uphill: "moderate",
    durationGroup: "4-6 hours",
    summary: "Explore forest landscapes and natural diversity in the Rhodope region.",
    highlights: [
      "Forest environments",
      "Fungi",
      "Plant observation"
    ],
    safety: "Check trail conditions, navigation requirements and local restrictions."
  },

  /* New destinations */

  {
    id: "parnitha",
    title: "Parnitha Forest Escape",
    location: "Mount Parnitha, Attica",
    region: "Attica",
    category: "Hiking",
    activities: ["Hiking", "Nature photography", "Wildlife watching"],
    environments: ["Forests", "Mountains"],
    discoveries: ["Birds", "Wild animals", "Natural springs", "Hidden viewpoints"],
    moods: ["Reconnection with nature", "Peace & relaxation"],
    level: "Intermediate",
    uphill: "moderate",
    durationGroup: "2-4 hours",
    summary: "Explore mountain woodland and scenic paths near Athens.",
    highlights: [
      "Fir forest",
      "Mountain views",
      "Wildlife observation"
    ],
    safety: "Choose a verified trail, check park access and fire restrictions, and keep a safe distance from wildlife."
  },

  {
    id: "hymettus",
    title: "Hymettus Nature Walk",
    location: "Kaisariani, Attica",
    region: "Attica",
    category: "Hiking",
    activities: ["Hiking", "Nature photography"],
    environments: ["Forests", "Mountains"],
    discoveries: ["Birds", "Wildflowers", "Hidden viewpoints"],
    moods: ["Peace & relaxation", "Reconnection with nature"],
    level: "Beginner",
    uphill: "gentle",
    durationGroup: "Under 2 hours",
    summary: "Take a short woodland walk on the lower slopes of Hymettus.",
    highlights: [
      "Woodland scenery",
      "Seasonal flowers",
      "Views of Athens"
    ],
    safety: "Choose a short easy marked route and check local access and fire risk."
  },

  {
    id: "tatoi",
    title: "Tatoi Forest Cycling",
    location: "Tatoi, Attica",
    region: "Attica",
    category: "Cycling",
    activities: ["Cycling", "Nature photography"],
    environments: ["Forests", "Open landscapes"],
    discoveries: ["Birds", "Wildflowers", "Hidden viewpoints"],
    moods: ["Excitement & energy", "Reconnection with nature"],
    level: "Beginner",
    uphill: "gentle",
    durationGroup: "2-4 hours",
    summary: "Explore the wider Tatoi area by bicycle on a suitable permitted route.",
    highlights: [
      "Woodland paths",
      "Historic estate surroundings",
      "Cycling in nature"
    ],
    safety: "Check restoration works and access restrictions; select a beginner-friendly permitted route and wear a helmet."
  },

  {
    id: "vravrona",
    title: "Vravrona Wetland Discovery",
    location: "Vravrona, Attica",
    region: "Attica",
    category: "Wildlife watching",
    activities: ["Wildlife watching", "Nature photography"],
    environments: ["Beaches & sea", "Open landscapes", "Lakes & rivers"],
    discoveries: ["Birds", "Wild animals", "Butterflies & insects"],
    moods: ["Peace & relaxation", "Curiosity & adventure"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "Under 2 hours",
    summary: "Observe the rich birdlife of the Erasinos estuary and coastal wetland.",
    highlights: [
      "Wetland habitats",
      "Migratory birds",
      "Coastal scenery"
    ],
    safety: "Stay on permitted paths, avoid nesting areas and do not disturb wildlife."
  },

  {
    id: "fyli",
    title: "Fyli Rock Climbing",
    location: "Fyli, Attica",
    region: "Attica",
    category: "Climbing",
    activities: ["Climbing"],
    environments: ["Mountains", "Open landscapes"],
    discoveries: ["Geological formations", "Hidden viewpoints"],
    moods: ["Excitement & energy", "Curiosity & adventure"],
    level: "Intermediate",
    uphill: "moderate",
    durationGroup: "2-4 hours",
    summary: "Discover rocky landscapes in a guided climbing session in the Fyli area.",
    highlights: [
      "Rock faces",
      "Climbing techniques",
      "Mountain scenery"
    ],
    safety: "Use a qualified guide, helmet and appropriate equipment; check route grade, access and weather."
  },

  {
    id: "leonidio",
    title: "Leonidio Rock Climbing",
    location: "Leonidio, Arcadia",
    region: "Peloponnese",
    category: "Climbing",
    activities: ["Climbing"],
    environments: ["Mountains", "Open landscapes"],
    discoveries: ["Geological formations", "Hidden viewpoints"],
    moods: ["Excitement & energy", "Curiosity & adventure"],
    level: "Intermediate",
    uphill: "moderate",
    durationGroup: "4-6 hours",
    summary: "Experience the dramatic red and grey cliffs of Leonidio through guided rock climbing.",
    highlights: [
      "Red cliffs",
      "Limestone formations",
      "Panoramic scenery"
    ],
    safety: "Climb only with appropriate instruction and equipment; check rockfall risk and route conditions."
  },

  {
    id: "elafonisos",
    title: "Elafonisos Beach Camping",
    location: "Simos, Elafonisos",
    region: "Peloponnese",
    category: "Camping",
    activities: ["Camping", "Nature photography"],
    environments: ["Beaches & sea", "Open landscapes"],
    discoveries: ["Starry skies", "Wildflowers", "Marine Life"],
    moods: ["Peace & relaxation", "Reconnection with nature"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "Multiple days",
    summary: "Spend a weekend at an organized campsite near the sandy shores of Simos.",
    highlights: [
      "Sand dunes",
      "Coastal landscapes",
      "Night skies"
    ],
    practicalInfo: [
      { label: "Getting there", value: "Approximately 4.5–5 hours by car from Athens to Pounta, followed by a short 10-minute ferry ride to Elafonisos. Alternatively, take a KTEL bus to Neapoli and continue to Pounta." },
      { label: "Car needed", value: "Recommended but not essential. The campsite is approximately 4 km from the island's port." },
      { label: "Best time to visit", value: "June and September are ideal for fewer crowds and more peaceful camping." },
      { label: "Estimated cost", value: "Approximately €15–20 per person per night when two adults share a tent pitch. Transportation, parking and food are charged separately." },
      { label: "Booking required", value: "Advance booking is strongly recommended, especially during July and August." },
      { label: "Facilities", value: "Toilets, showers, electricity, restaurant, mini-market and parking." },
      { label: "Equipment rental", value: "Camping equipment is available for rent." },
      { label: "What to bring", value: "Tent, sleeping bag, sunscreen, swimsuit, beach towel and insect repellent." }
    ],
    safety: "Check campsite opening dates and ferry schedules before departure. Bring adequate sun protection and secure your tent against strong coastal winds. Respect protected sand dunes and turtle nesting areas, and follow local fire prevention regulations."
  },

  {
    id: "plastira",
    title: "Lake Plastira Cycling",
    location: "Lake Plastira, Karditsa",
    region: "Thessaly",
    category: "Cycling",
    activities: ["Cycling", "Nature photography"],
    environments: ["Lakes & rivers", "Forests", "Mountains"],
    discoveries: ["Birds", "Hidden viewpoints", "Wildflowers"],
    moods: ["Excitement & energy", "Reconnection with nature"],
    level: "Intermediate",
    uphill: "moderate",
    durationGroup: "2-4 hours",
    summary: "Ride a selected section of the lakeside landscape beneath the Agrafa mountains.",
    highlights: [
      "Lake panoramas",
      "Woodland scenery",
      "Lakeside cycling"
    ],
    safety: "Choose a verified section matching your ability, wear a helmet and check traffic and road conditions."
  },

  {
    id: "vikos",
    title: "Vikos Gorge Adventure",
    location: "Zagori, Epirus",
    region: "Epirus",
    category: "Hiking",
    activities: ["Hiking", "Nature photography"],
    environments: ["Caves & canyons", "Forests", "Mountains", "Lakes & rivers"],
    discoveries: ["Geological formations", "Rare plants", "Natural springs", "Hidden viewpoints"],
    moods: ["Curiosity & adventure", "Inspiration"],
    level: "Advanced",
    uphill: "steep",
    durationGroup: "Full day",
    summary: "Explore the dramatic limestone gorge on a demanding guided hiking experience.",
    highlights: [
      "Limestone cliffs",
      "Gorge scenery",
      "Rich vegetation"
    ],
    safety: "Use an experienced local guide; check weather, trail access, fitness requirements and transport arrangements."
  },

  {
    id: "nestos",
    title: "Nestos Riverside Hiking",
    location: "Galani, Xanthi",
    region: "Thrace",
    category: "Hiking",
    activities: ["Hiking", "Nature photography", "Wildlife watching"],
    environments: ["Lakes & rivers", "Forests", "Caves & canyons"],
    discoveries: ["Birds", "Geological formations", "Hidden viewpoints"],
    moods: ["Peace & relaxation", "Curiosity & adventure"],
    level: "Intermediate",
    uphill: "moderate",
    durationGroup: "2-4 hours",
    summary: "Discover the meandering Nestos River and its surrounding rocky slopes on a selected trail.",
    highlights: [
      "River bends",
      "Riverside vegetation",
      "Scenic rock formations"
    ],
    safety: "Verify the trail is open and suitable; avoid river crossings and exposed edges."
  },

  {
    id: "evros",
    title: "Evros Delta Birdwatching",
    location: "Evros Delta, Thrace",
    region: "Thrace",
    category: "Wildlife watching",
    activities: ["Wildlife watching", "Nature photography"],
    environments: ["Lakes & rivers", "Open landscapes", "Beaches & sea"],
    discoveries: ["Birds", "Wild animals"],
    moods: ["Curiosity & adventure", "Peace & relaxation"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "4-6 hours",
    summary: "Explore wetland habitats and watch for migratory birds in the Evros Delta.",
    highlights: [
      "Wetland landscapes",
      "Seasonal waterbirds",
      "Nature observation"
    ],
    safety: "Use authorized routes or a local guide; some areas require special permission. Sightings are not guaranteed."
  },

  {
    id: "sithonia",
    title: "Sithonia Coastal Camping",
    location: "Sithonia, Halkidiki",
    region: "Macedonia",
    category: "Camping",
    activities: ["Camping", "Nature photography"],
    environments: ["Beaches & sea", "Forests"],
    discoveries: ["Starry skies", "Birds", "Marine Life"],
    moods: ["Peace & relaxation", "Reconnection with nature"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "Multiple days",
    summary: "Enjoy a multi-day stay at an organized campsite near the pine-lined coastline.",
    highlights: [
      "Pine trees",
      "Coastal scenery",
      "Night skies"
    ],
    practicalInfo: [
      { label: "Getting there", value: "Approximately 2 hours by car from Thessaloniki. Alternatively, KTEL Halkidikis operates bus routes to Sithonia." },
      { label: "Car needed", value: "Recommended for exploring nearby beaches and villages, but not essential if staying at one campsite." },
      { label: "Best time to visit", value: "June and September are ideal for fewer crowds and milder temperatures." },
      { label: "Estimated cost", value: "Around €20–22 per person per night in high season, based on two adults sharing a camping pitch with a vehicle and electricity. Food and transportation are not included." },
      { label: "Booking required", value: "Advance booking is strongly recommended, especially during July and August. Some campsites require a minimum stay for reservations." },
      { label: "Facilities", value: "Toilets, showers, electricity, parking, restaurants and supermarkets are available at larger organized campsites." },
      { label: "Equipment rental", value: "Ready-to-use tents, caravans and glamping accommodation are available at selected campsites." },
      { label: "Recommended campsites", value: "Armenistis Camping and Thalatta Kalamitsi Village Camp." },
      { label: "What to bring", value: "Tent, sleeping bag, sunscreen, swimsuit, flashlight and insect repellent." }
    ],
    safety: "Check campsite opening dates, availability and booking requirements. Camp only at authorized sites, avoid lighting fires near forest areas and keep beaches clean."
  },

  {
    id: "dimosari",
    title: "Dimosari Gorge Discovery",
    location: "Mount Ochi, Evia",
    region: "Central Greece",
    category: "Hiking",
    activities: ["Hiking", "Nature photography"],
    environments: ["Caves & canyons", "Forests", "Mountains", "Lakes & rivers"],
    discoveries: ["Natural springs", "Geological formations", "Wildflowers"],
    moods: ["Curiosity & adventure", "Reconnection with nature"],
    level: "Intermediate",
    uphill: "moderate",
    durationGroup: "4-6 hours",
    summary: "Follow a verified section of the gorge through rocky terrain and streamside vegetation.",
    highlights: [
      "Gorge landscapes",
      "Freshwater scenery",
      "Woodland paths"
    ],
    safety: "Check trail conditions and weather, use suitable footwear and avoid the gorge during heavy rain."
  },

  {
    id: "lichadonisia",
    title: "Lichadonisia Sea Escape",
    location: "Lichadonisia, Evia",
    region: "Central Greece",
    category: "Sea adventures",
    activities: ["Sea adventures", "Nature photography"],
    environments: ["Beaches & sea", "Open landscapes"],
    discoveries: ["Marine Life", "Hidden viewpoints"],
    moods: ["Peace & relaxation", "Curiosity & adventure"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "2-4 hours",
    summary: "Discover the small island group through a suitable organized boat excursion.",
    highlights: [
      "Turquoise waters",
      "Small islands",
      "Coastal photography"
    ],
    safety: "Use an authorized operator, check sea conditions and respect wildlife; swimming is optional and subject to safety conditions."
  },

  {
    id: "kalymnos",
    title: "Kalymnos Rock Climbing",
    location: "Kalymnos, Dodecanese",
    region: "Aegean Islands",
    category: "Climbing",
    activities: ["Climbing"],
    environments: ["Mountains", "Open landscapes", "Beaches & sea"],
    discoveries: ["Geological formations", "Hidden viewpoints"],
    moods: ["Excitement & energy", "Curiosity & adventure"],
    level: "Advanced",
    uphill: "steep",
    durationGroup: "4-6 hours",
    summary: "Experience a challenging guided climbing session among the island's limestone crags.",
    highlights: [
      "Limestone cliffs",
      "Aegean views",
      "Rock climbing"
    ],
    safety: "Select a route appropriate to your climbing grade with a qualified guide, suitable equipment and weather checks."
  },

  {
    id: "naxos",
    title: "Naxos Cycling Adventure",
    location: "Naxos, Cyclades",
    region: "Aegean Islands",
    category: "Cycling",
    activities: ["Cycling", "Nature photography"],
    environments: ["Mountains", "Open landscapes", "Beaches & sea"],
    discoveries: ["Hidden viewpoints", "Wildflowers"],
    moods: ["Excitement & energy", "Inspiration"],
    level: "Intermediate",
    uphill: "moderate",
    durationGroup: "4-6 hours",
    summary: "Discover the varied inland and coastal landscapes of Naxos on a selected cycling route.",
    highlights: [
      "Island hills",
      "Village scenery",
      "Aegean panoramas"
    ],
    safety: "Check road conditions, traffic, wind and elevation; choose a route matching your ability and wear a helmet."
  },

  {
    id: "andros",
    title: "Andros Green Trails",
    location: "Apoikia, Andros",
    region: "Aegean Islands",
    category: "Hiking",
    activities: ["Hiking", "Nature photography"],
    environments: ["Forests", "Lakes & rivers", "Mountains"],
    discoveries: ["Natural springs", "Waterfalls", "Wildflowers"],
    moods: ["Peace & relaxation", "Reconnection with nature"],
    level: "Beginner",
    uphill: "gentle",
    durationGroup: "2-4 hours",
    summary: "Explore the greener side of Andros on selected easy paths around Apoikia.",
    highlights: [
      "Green valleys",
      "Stone paths",
      "Freshwater scenery"
    ],
    practicalInfo: [
      { label: "Getting there", value: "Approximately 2 hours by ferry from Rafina to Gavrio, followed by a 45–60-minute drive to Apoikia." },
      { label: "Car needed", value: "Recommended for reaching the village and exploring nearby trails. A taxi from Chora is also an option." },
      { label: "Best time to visit", value: "March–June and September–November. Spring is particularly beautiful due to the rich vegetation and greater water flow." },
      { label: "Duration", value: "2–4 hours, including village exploration, short walks and photography stops." },
      { label: "Recommended trail", value: "Route 2a – Apoikia to Pithara Waterfalls. Approximately 1 km each way." },
      { label: "Estimated cost", value: "Free access to the hiking trails and waterfalls. Ferry tickets, local transportation and food are not included." },
      { label: "Booking required", value: "No reservation is needed for independent hiking." },
      { label: "Guide needed", value: "Not required for the short, marked trail." },
      { label: "What to bring", value: "Comfortable hiking shoes with good grip, water, snacks and sunscreen." },
      { label: "Official hiking guide", value: "Andros Routes." }
    ],
    safety: "Check weather and trail conditions before departure. Stone paths can become slippery after rainfall, and waterfalls may have reduced water flow during summer. Follow marked trails and avoid climbing on wet rocks."
  },

  {
    id: "zakynthos",
    title: "Zakynthos Marine Wildlife",
    location: "Laganas Bay, Zakynthos",
    region: "Ionian Islands",
    category: "Wildlife watching",
    activities: ["Wildlife watching", "Sea adventures", "Nature photography"],
    environments: ["Beaches & sea"],
    discoveries: ["Sea turtles", "Marine Life"],
    moods: ["Curiosity & adventure", "Reconnection with nature"],
    level: "Beginner",
    uphill: "flat",
    durationGroup: "2-4 hours",
    summary: "Learn about marine habitats and look for sea turtles on a responsible guided excursion.",
    highlights: [
      "Marine park",
      "Loggerhead turtle habitat",
      "Coastal scenery"
    ],
    safety: "Follow marine park restrictions; use a responsible operator, do not chase or touch turtles, and expect no guaranteed sightings."
  },

  {
    id: "melissani",
    title: "Melissani Cave Discovery",
    location: "Karavomylos, Kefalonia",
    region: "Ionian Islands",
    category: "Nature photography",
    activities: ["Nature photography"],
    environments: ["Caves & canyons", "Lakes & rivers"],
    discoveries: ["Caves", "Geological formations"],
    moods: ["Inspiration", "Curiosity & adventure"],
    level: "Beginner",
    uphill: "gentle",
    durationGroup: "Under 2 hours",
    summary: "Discover the underground lake and dramatic rock formations of Melissani during an authorized visit.",
    highlights: [
      "Underground lake",
      "Cave formations",
      "Natural light"
    ],
    safety: "Check opening times and accessibility; follow operator instructions and photography rules."
  },

  {
    id: "samaria",
    title: "Samaria Gorge Expedition",
    location: "Samaria, Chania, Crete",
    region: "Crete",
    category: "Hiking",
    activities: ["Hiking", "Nature photography"],
    environments: ["Caves & canyons", "Forests", "Mountains"],
    discoveries: ["Geological formations", "Rare plants", "Wild animals", "Natural springs"],
    moods: ["Curiosity & adventure", "Excitement & energy"],
    level: "Advanced",
    uphill: "moderate",
    durationGroup: "Full day",
    summary: "Experience the rugged scenery of Samaria Gorge on a demanding full-day trek.",
    highlights: [
      "Towering cliffs",
      "Mountain vegetation",
      "Rocky gorge paths"
    ],
    safety: "Check official opening and weather; the long rocky descent is strenuous. Carry water, suitable footwear and arrange onward transport."
  }

];