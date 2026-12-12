
import tower3GalleryCover from "./assets/rooms/T3-1202/5.jpg";
import tower4_2026GalleryCover from "./assets/rooms/T4-2026/716650146_873980449090905_6768272533617339145_n.jpg";
import tower4_929GalleryCover from "./assets/rooms/T4-929/655285819_809909662164651_7437518971527968986_n.jpg";

export const MESSENGER = "https://www.facebook.com/KwatroCincoStaycation";

export const suites = [
  {
    id: "tower3",
    name: "Tower 3 – 12th Floor",
    brand: "DimpzDhel Staycation",
    tower: "SMDC Wind Residences",
    theme: "City & Amenity View",
    floor: "12th Floor",
    imageFolder: "T3-1202",
    galleryCover: tower3GalleryCover,
    description:
      "A fully furnished staycation unit with a balcony overlooking the city and condominium amenities. Enjoy a relaxing 22-hour stay with comfortable furnishings and entertainment for family and friends.",
    size: null,
    maxGuests: null,
    beds: "Bed with clean linens and pillows",
    checkin: "1:00 PM – 2:00 PM",
    checkout: "11:00 AM – 12:00 NN",
    stayDuration: "22-hour stay",
    weekdayPrice: 1999,
    weekendPrice: 2199,
    airbnb: "https://www.airbnb.com/h/hirayasuitestagaytay",
    features: [
      "12th-floor unit",
      "Balcony with city and amenity views",
      "PLDT Fiber Wi-Fi",
      "Smart TV with Netflix",
      "Air conditioning",
      "Sofa / sofa bed",
      "Karaoke",
      "Game console",
      "Board games and card games",
      "Balcony table and chairs"
    ],
    bedroom: [
      "Bed with clean linens",
      "Pillows"
    ],
    bathroom: [
      "Hot and cold shower",
      "Bidet",
      "2 towels",
      "Free toiletries"
    ],
    kitchen: [
      "Induction cooker",
      "Refrigerator",
      "Microwave",
      "Rice cooker",
      "Electric kettle",
      "Complete dinnerware and kitchen tools",
      "Dining table and chairs"
    ],
    rules: [
      "Light cooking only",
      "Cooking food with a strong smell is not allowed",
      "Smoking inside the unit is strictly prohibited"
    ]
  },
  {
    id: "tower4-20",
    name: "Tower 4 – 20th Floor",
    brand: "Kwatro Cinco Staycation",
    tower: "SMDC Wind Residences",
    theme: "Nordic Theme",
    floor: "20th Floor",
    imageFolder: "T4-2026",
    galleryCover: tower4_2026GalleryCover,
    description:
      "A cozy Nordic-inspired unit with Taal Lake and city views. Enjoy a comfortable 22-hour stay with entertainment, extra sleeping arrangements, and an Instagrammable backdrop.",
    size: null,
    maxGuests: null,
    beds: "Bed with clean linens and extra mattresses for additional guests",
    checkin: "2:00 PM",
    checkout: "12:00 NN",
    stayDuration: "22-hour stay",
    weekdayPrice: 1999,
    weekendPrice: 2199,
    airbnb: "https://www.airbnb.com/h/hirayasuitestagaytaylowerpenthouse",
    features: [
      "20th-floor unit",
      "Nordic-inspired interior",
      "Taal Lake and city views",
      "PLDT Fiber Wi-Fi",
      "Smart TV with Netflix",
      "Game console",
      "Air conditioning",
      "Sofa / sofa bed",
      "Karaoke",
      "Board games and card games",
      "Window-side balcony with high chairs",
      "Instagrammable logo backdrop",
      "Tripod"
    ],
    bedroom: [
      "Bed with clean linens",
      "Pillows",
      "Extra mattresses for additional guests"
    ],
    bathroom: [
      "Hot and cold shower",
      "Bidet",
      "2 towels",
      "Free hygiene kit"
    ],
    kitchen: [
      "Induction cooker",
      "Refrigerator",
      "Microwave",
      "Rice cooker",
      "Electric kettle",
      "Free coffee",
      "Complete dinnerware",
      "Dining table and chairs"
    ],
    rules: [
      "Light cooking only",
      "Cooking food with a strong smell is not allowed"
    ]
  },
  {
    id: "tower4-9",
    name: "Tower 4 – 9th Floor",
    brand: "Kwatro Cinco Staycation",
    tower: "SMDC Wind Residences",
    theme: "Modern Theme",
    floor: "9th Floor",
    imageFolder: "T4-929",
    galleryCover: tower4_929GalleryCover,
    description:
      "A modern-themed unit with Taal Lake and city views. It offers a comfortable space for guests, complete with kitchen essentials and entertainment facilities for a relaxing Tagaytay getaway.",
    size: null,
    maxGuests: null,
    beds: "Bed with clean linens and pillows",
    checkin: "2:00 PM",
    checkout: "12:00 NN",
    stayDuration: "22-hour stay",
    weekdayPrice: 1999,
    weekendPrice: 2199,
    airbnb: "https://www.airbnb.com/h/hirayasuitestagaytaytower4",
    features: [
      "9th-floor unit",
      "Modern interior design",
      "Taal Lake and city views",
      "Wi-Fi",
      "Smart TV with Netflix",
      "Game console",
      "Air conditioning",
      "Sofa / sofa bed",
      "Karaoke",
      "Board games and card games",
      "Single sofa / chair and table"
    ],
    bedroom: [
      "Bed with clean linens",
      "Pillows"
    ],
    bathroom: [
      "Hot and cold shower",
      "Bidet",
      "Clean towels",
      "Free hygiene kit"
    ],
    kitchen: [
      "Induction cooker",
      "Refrigerator",
      "Microwave",
      "Rice cooker",
      "Electric kettle",
      "Free coffee",
      "Complete dinnerware",
      "Dining table and chairs"
    ],
    rules: [
      "Light cooking only",
      "Cooking food with a strong smell is not allowed"
    ]
  }
];

export const sharedFacilities = {
  pool: {
    hours: "7:00 AM – 10:00 PM",
    access: "Same-day access",
    regularFee: 150,
    holidayFee: 300,
    maintenance: [
      { day: "Monday", pool: "Indoor Pool" },
      { day: "Tuesday", pool: "Kiddie Pool" },
      { day: "Wednesday", pool: "Lap Pool" },
      { day: "Thursday", pool: "Adult Pool" }
    ]
  },

  recreation: [
    { name: "Billiards", price: 200, unit: "per hour" },
    { name: "Badminton", price: 200, unit: "per hour" },
    { name: "Basketball", price: 80, unit: "per head (daytime)" },
    { name: "Tennis", price: 200, unit: "per hour" },
    { name: "Children's Playground", price: 0, unit: "Free" },
    { name: "Sky Lounge", price: 0, unit: "Free on weekends and holidays" },
    { name: "Picnic Garden", price: 0, unit: "Free" }
  ],

  parking: [
    {
      name: "Advance Basement Parking",
      price: 500,
      unit: "per overnight stay",
      note: "Subject to availability"
    },
    {
      name: "Clubhouse Parking – Car",
      price: 420,
      unit: "per night",
      note: "₱30 additional re-entry fee"
    },
    {
      name: "Clubhouse Parking – Motorcycle",
      price: 240,
      unit: "per night",
      note: "₱20 additional re-entry fee"
    },
    {
      name: "Commercial Parking",
      price: 0,
      unit: "Free for 2–3 hours"
    }
  ]
};

export const amenities = [
  "Fast Wi-Fi",
  "Smart TV with Netflix",
  "Air conditioning",
  "Indoor and outdoor swimming pools",
  "Self check-in",
  "24/7 security",
  "Honesty store",
  "Paid parking",
  "Karaoke",
  "Game console",
  "Board games and card games"
];

export const nearbyPlaces = [
  "Sky Ranch",
  "Alta Ridge Bar and Papa Doms",
  "Starbucks Hiraya",
  "Hotel 8",
  "Summit Ridge",
  "Bag of Beans",
  "Leslie's Restaurant",
  "Balay Dako",
  "Robinsons Mall",
  "Primark",
  "Ayala Malls Serin",
  "Mahogany Beef Market",
  "Our Lady of Lourdes Parish",
  "Nearby convenience stores"
];

export const packages = [
  {
    name: "Classic Package",
    price: 1200,
    description: "A simple room decoration setup for a special occasion."
  },
  {
    name: "Special Package",
    price: 1800,
    description: "An upgraded decoration setup for celebrations and surprises."
  }
];

export const reviews = [
  {
    name: "Tracy",
    unit: "Tower 3",
    message: "A comfortable and relaxing place to stay in Tagaytay."
  },
  {
    name: "KP & JD",
    unit: "Tower 3",
    message: "We enjoyed our stay. The unit was comfortable and convenient."
  },
  {
    name: "S & J",
    unit: "Tower 4",
    message: "A lovely place for a relaxing getaway."
  },
  {
    name: "J & L",
    unit: "Tower 4",
    message: "We had a great stay and enjoyed the amenities."
  }
];

export const faqs = [
  {
    question: "How much is the rate per night?",
    answer:
      "Room rates depend on your selected dates and the number of nights. Please use our booking calculator to view your estimated total, then message us to confirm your reservation."
  },
  {
    question: "What are the check-in and check-out times?",
    answer:
      "Tower 3 has a 22-hour stay with check-in around 1:00 PM–2:00 PM and check-out around 11:00 AM–12:00 NN. The Tower 4 units have a 2:00 PM check-in and 12:00 NN check-out."
  },
  {
    question: "How much is the swimming pool fee?",
    answer:
      "The pool fee is ₱150 per head on regular days and ₱300 per head during holidays. Pool access is subject to condominium rules and schedules."
  },
  {
    question: "Is parking available?",
    answer:
      "Parking options include advance basement parking, clubhouse parking, and commercial parking. Fees and availability vary by parking area."
  },
  {
    question: "Can we cook inside the unit?",
    answer:
      "Light cooking is allowed. Cooking food with a strong smell is not permitted."
  },
  {
    question: "Are same-day bookings allowed?",
    answer:
      "Same-day bookings are subject to unit availability. Please message us to confirm before making a reservation."
  },
  {
    question: "Are surprise decorations available?",
    answer:
      "Yes. Classic and Special decoration packages are available. Please message us for arrangements."
  }
];
