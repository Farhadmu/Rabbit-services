import type { ServiceCategory, ServiceItem } from "@/types/booking";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    "id": "home-repair-care",
    "code": "01",
    "image": "/images/categories/cat-repair.svg",
    "iconName": "Wrench",
    "title": {
      "bn": "মেরামত ও টেকনিক্যাল সার্ভিস",
      "en": "Repair & Technical Services"
    },
    "subtitle": {
      "bn": "নষ্ট বা সমস্যা হলে দ্রুত সমাধান।",
      "en": "Fast solutions when something breaks."
    },
    "description": {
      "bn": "বাসা ও অফিসের এসি, ফ্রিজ, ইলেকট্রিক ও প্লাম্বিংসহ সকল কারিগরি সমস্যায় দক্ষ টেকনিশিয়ানের নির্ভরযোগ্য সমাধান।",
      "en": "Reliable solutions by skilled technicians for AC, fridge, electrical, plumbing and all technical problems at home and office."
    }
  },
  {
    "id": "property-maintenance-support",
    "code": "02",
    "image": "/images/categories/cat-cleaning.svg",
    "iconName": "Sparkles",
    "title": {
      "bn": "ক্লিনিং, শিফটিং ও মেইনটেন্যান্স",
      "en": "Cleaning, Shifting & Maintenance"
    },
    "subtitle": {
      "bn": "বাড়ি ও অফিস থাকুক পরিপাটি ও সচল।",
      "en": "Keep your home and office tidy and running."
    },
    "description": {
      "bn": "আপনার বাড়ি ও অফিস রাখুন পরিষ্কার, সুন্দর ও সচল।",
      "en": "Professional home and office cleaning, safe relocation and regular maintenance services."
    }
  },
  {
    "id": "new-construction-installation",
    "code": "03",
    "image": "/images/categories/cat-construction.svg",
    "iconName": "HardHat",
    "title": {
      "bn": "নতুন নির্মাণ, রেনোভেশন ও ইন্টেরিয়র",
      "en": "New Construction, Renovation & Interior"
    },
    "subtitle": {
      "bn": "পরিকল্পনা থেকে ফিনিশিং, সম্পূর্ণ সমাধান।",
      "en": "From planning to finishing, complete solutions."
    },
    "description": {
      "bn": "নতুন নির্মাণ, সংস্কার ও আধুনিক ইন্টেরিয়র ডিজাইনে পরিকল্পনা থেকে বাস্তবায়ন পর্যন্ত সমন্বিত সেবা।",
      "en": "Coordinated services from planning to execution for new construction, renovation and modern interior design."
    }
  }
];

export const SERVICES: ServiceItem[] = [
  {
    "slug": "ac-servicing-repair",
    "categoryId": "home-repair-care",
    "image": "/images/services-new/ac-servicing-repair.svg",
    "title": {
      "bn": "এসি (AC)",
      "en": "AC Servicing & Repair"
    },
    "chipLabel": {
      "bn": "এসি সার্ভিস",
      "en": "AC Service"
    },
    "shortDescription": {
      "bn": "এসি সাধারণ সার্ভিসিং, ওয়াশ, গ্যাস রিফিলিং, স্থাপন ও কুলিং সমস্যার সমাধান।",
      "en": "AC general servicing, wash, gas refilling, installation and cooling problem solutions."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "এসি সাধারণ সার্ভিসিং ও এসি ওয়াশ",
        "en": "AC General Servicing & Wash"
      },
      {
        "bn": "গ্যাস রিফিলিং ও লিকেজ মেরামত",
        "en": "Gas Refilling & Leakage Repair"
      },
      {
        "bn": "এসি স্থাপন ও খোলা",
        "en": "AC Installation & Removal"
      },
      {
        "bn": "কুলিং সংক্রান্ত সমস্যা ও ত্রুটি নির্ণয়",
        "en": "Cooling Problems & Fault Diagnosis"
      },
      {
        "bn": "এসির বৈদ্যুতিক ও বিভিন্ন যন্ত্রাংশ মেরামত",
        "en": "AC Electrical & Component Repair"
      }
    ],
    "demoStartingPriceBdt": "৳৭০০",
    "demoDuration": {
      "bn": "১–৩ ঘণ্টা",
      "en": "1–3 hrs"
    },
    "iconName": "Snowflake",
    "popular": true
  },
  {
    "slug": "refrigerator-freezer-repair",
    "categoryId": "home-repair-care",
    "image": "/images/services-new/refrigerator-freezer-repair.svg",
    "title": {
      "bn": "ফ্রিজ",
      "en": "Fridge & Freezer Repair"
    },
    "chipLabel": {
      "bn": "ফ্রিজ রিপেয়ার",
      "en": "Fridge Repair"
    },
    "shortDescription": {
      "bn": "রেফ্রিজারেটর ও ডিপ ফ্রিজার সার্ভিসিং, কুলিং, গ্যাস ও কম্প্রেসার মেরামত।",
      "en": "Refrigerator and deep freezer servicing, cooling, gas and compressor repair."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "রেফ্রিজারেটর ও ডিপ ফ্রিজার সার্ভিসিং",
        "en": "Refrigerator & Deep Freezer Servicing"
      },
      {
        "bn": "কুলিং ও তাপমাত্রা সংক্রান্ত সমস্যা",
        "en": "Cooling & Temperature Problems"
      },
      {
        "bn": "গ্যাস রিফিলিং ও লিকেজ মেরামত",
        "en": "Gas Refilling & Leakage Repair"
      },
      {
        "bn": "কম্প্রেসার ও বৈদ্যুতিক ত্রুটি মেরামত",
        "en": "Compressor & Electrical Fault Repair"
      },
      {
        "bn": "সাধারণ রক্ষণাবেক্ষণ",
        "en": "General Maintenance"
      }
    ],
    "demoStartingPriceBdt": "৳৬০০",
    "demoDuration": {
      "bn": "১–২ ঘণ্টা",
      "en": "1–2 hrs"
    },
    "iconName": "ThermometerSnowflake",
    "popular": true
  },
  {
    "slug": "electrical-servicing",
    "categoryId": "home-repair-care",
    "image": "/images/services-new/electrical-servicing.svg",
    "title": {
      "bn": "ইলেকট্রিক",
      "en": "Electrical Repair"
    },
    "chipLabel": {
      "bn": "ইলেকট্রিক্যাল",
      "en": "Electrical"
    },
    "shortDescription": {
      "bn": "ইলেকট্রিক্যাল লাইন ও ওয়্যারিং মেরামত, সুইচ, সকেট, ব্রেকার ও শর্ট সার্কিট সমাধান।",
      "en": "Electrical line and wiring repair, switch, socket, breaker and short-circuit solutions."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "ইলেকট্রিক্যাল লাইন ও ওয়্যারিং মেরামত",
        "en": "Electrical Line & Wiring Repair"
      },
      {
        "bn": "সুইচ, সকেট ও সার্কিট ব্রেকার ইনস্টলেশন ও স্থাপন",
        "en": "Switch, Socket & Circuit Breaker Installation"
      },
      {
        "bn": "লাইট, ফ্যান ও অন্যান্য ইলেকট্রিক্যাল ফিক্সচার ইনস্টলেশন",
        "en": "Light, Fan & Electrical Fixture Installation"
      },
      {
        "bn": "শর্ট সার্কিট ও পাওয়ার ফল্ট শনাক্তকরণ ও সমাধান",
        "en": "Short Circuit & Power Fault Diagnosis"
      },
      {
        "bn": "ডিস্ট্রিবিউশন বোর্ড (DB) ও MCB মেরামত",
        "en": "Distribution Board (DB) & MCB Repair"
      },
      {
        "bn": "ইলেকট্রিক্যাল সংযোগ ও রক্ষণাবেক্ষণ",
        "en": "Electrical Connection & Maintenance"
      }
    ],
    "demoStartingPriceBdt": "৳৩৫০",
    "demoDuration": {
      "bn": "১–২ ঘণ্টা",
      "en": "1–2 hrs"
    },
    "iconName": "Zap",
    "popular": true
  },
  {
    "slug": "washing-machine-servicing-repair",
    "categoryId": "home-repair-care",
    "image": "/images/services-new/washing-machine-servicing-repair.svg",
    "title": {
      "bn": "ওয়াশিং মেশিন",
      "en": "Washing Machine Servicing & Repair"
    },
    "chipLabel": {
      "bn": "ওয়াশিং মেশিন",
      "en": "Washing Machine"
    },
    "shortDescription": {
      "bn": "ওয়াশিং মেশিন সার্ভিসিং, মেরামত, ইনস্টলেশন ও ড্রাম পরিষ্কারসহ নিয়মিত রক্ষণাবেক্ষণ।",
      "en": "Washing machine servicing, repair, installation, drum cleaning and regular maintenance."
    },
    "propertyTypes": [
      "residential",
      "commercial"
    ],
    "tasks": [
      { "bn": "ওয়াশিং মেশিন সার্ভিসিং ও মেরামত", "en": "Washing Machine Servicing & Repair" },
      { "bn": "অটোমেটিক ও সেমি-অটোমেটিক মেশিন ইনস্টলেশন", "en": "Automatic & Semi-Automatic Machine Installation" },
      { "bn": "মোটর, ড্রাম ও বেল্ট সংক্রান্ত ত্রুটি সমাধান", "en": "Motor, Drum & Belt Fault Solutions" },
      { "bn": "পানি প্রবেশ, নিষ্কাশন ও লিকেজ সমস্যা মেরামত", "en": "Water Inlet, Drainage & Leakage Repair" },
      { "bn": "সার্কিট বোর্ড (PCB) ও বৈদ্যুতিক ত্রুটি সমাধান", "en": "Circuit Board (PCB) & Electrical Fault Solutions" },
      { "bn": "ড্রাম পরিষ্কার ও নিয়মিত রক্ষণাবেক্ষণ", "en": "Drum Cleaning & Regular Maintenance" }
    ],
    "demoStartingPriceBdt": "কাজের ধরন অনুযায়ী",
    "demoDuration": {
      "bn": "১–৩ ঘণ্টা",
      "en": "1–3 hrs"
    },
    "iconName": "WashingMachine"
  },
  {
    "slug": "gas-stove-servicing",
    "categoryId": "home-repair-care",
    "image": "/images/services-new/gas-stove-servicing.svg",
    "title": {
      "bn": "গ্যাসের চুলা",
      "en": "Gas Stove Servicing & Repair"
    },
    "chipLabel": {
      "bn": "গ্যাস স্টোভ",
      "en": "Gas Stove"
    },
    "shortDescription": {
      "bn": "গ্যাস স্টোভ ও বার্নার পরিষ্কার, ইগনিশন ও নব মেরামত, লিকেজ পরীক্ষা।",
      "en": "Gas stove and burner cleaning, ignition and knob repair, leakage inspection."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "গ্যাস স্টোভ ও বার্নার পরিষ্কার করা",
        "en": "Gas Stove & Burner Cleaning"
      },
      {
        "bn": "বার্নার, ইগনিশন ও নব (knob) মেরামত",
        "en": "Burner, Ignition & Knob Repair"
      },
      {
        "bn": "গ্যাস লিকেজ পরীক্ষা",
        "en": "Gas Leakage Inspection"
      },
      {
        "bn": "গ্যাস পাইপ ও রেগুলেটর পরিবর্তন",
        "en": "Gas Pipe & Regulator Replacement"
      },
      {
        "bn": "স্টোভ ইনস্টলেশন ও রক্ষণাবেক্ষণ",
        "en": "Stove Installation & Maintenance"
      }
    ],
    "demoStartingPriceBdt": "৳৪০০",
    "demoDuration": {
      "bn": "৪৫–৯০ মিনিট",
      "en": "45–90 min"
    },
    "iconName": "Flame"
  },
  {
    "slug": "door-lock-repair-unlocking",
    "categoryId": "home-repair-care",
    "image": "/images/services-new/door-lock-repair-unlocking.svg",
    "title": {
      "bn": "লক",
      "en": "Lock Repair & Installation"
    },
    "chipLabel": {
      "bn": "ডোর লক",
      "en": "Door Lock"
    },
    "shortDescription": {
      "bn": "ডোর লক মেরামত ও পরিবর্তন, লক ইনস্টলেশন ও জরুরি দরজা আনলক।",
      "en": "Door lock repair and replacement, lock installation and emergency unlocking."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "ডোর লক মেরামত ও পরিবর্তন",
        "en": "Door Lock Repair & Replacement"
      },
      {
        "bn": "লক ইনস্টলেশন",
        "en": "Lock Installation"
      },
      {
        "bn": "চাবি ও লক মেকানিজম মেরামত",
        "en": "Key & Lock Mechanism Repair"
      },
      {
        "bn": "জরুরি প্রয়োজনে দরজা আনলক করা",
        "en": "Emergency Door Unlocking"
      }
    ],
    "demoStartingPriceBdt": "৳৪৫০",
    "demoDuration": {
      "bn": "১–২ ঘণ্টা",
      "en": "1–2 hrs"
    },
    "iconName": "KeyRound"
  },
  {
    "slug": "glass-installation-repair",
    "categoryId": "home-repair-care",
    "image": "/images/services-new/glass-installation-repair.svg",
    "title": {
      "bn": "গ্লাস",
      "en": "Glass Installation & Repair"
    },
    "chipLabel": {
      "bn": "গ্লাস রিপেয়ার",
      "en": "Glass Repair"
    },
    "shortDescription": {
      "bn": "গ্লাস ডোর ও জানালা ইনস্টলেশন, জানালার লক, ভাঙা কাঁচ পরিবর্তন ও পার্টিশন।",
      "en": "Glass door and window installation, window locks, broken glass replacement and partitions."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "গ্লাস ডোর ও জানালা ইনস্টলেশন",
        "en": "Glass Door & Window Installation"
      },
      {
        "bn": "জানালার লক মেরামত ও পরিবর্তন",
        "en": "Window Lock Repair & Replacement"
      },
      {
        "bn": "স্লাইডিং জানালার লক মেরামত",
        "en": "Sliding Window Lock Repair"
      },
      {
        "bn": "ভাঙা কাঁচ পরিবর্তন",
        "en": "Broken Glass Replacement"
      },
      {
        "bn": "গ্লাস পার্টিশন ইনস্টলেশন",
        "en": "Glass Partition Installation"
      },
      {
        "bn": "গ্লাস ফিটিং ও অ্যাডজাস্টমেন্ট",
        "en": "Glass Fitting & Adjustment"
      }
    ],
    "demoStartingPriceBdt": "৳৬০০",
    "demoDuration": {
      "bn": "২–৫ ঘণ্টা",
      "en": "2–5 hrs"
    },
    "iconName": "Layers"
  },
  {
    "slug": "plumbing-water-line-repair",
    "categoryId": "home-repair-care",
    "image": "/images/services-new/plumbing-water-line-repair.svg",
    "title": {
      "bn": "প্লাম্বিং",
      "en": "Plumbing Repair"
    },
    "chipLabel": {
      "bn": "প্লাম্বিং",
      "en": "Plumbing"
    },
    "shortDescription": {
      "bn": "বেসিন ও কল মেরামত, পাইপ লিকেজ, ওয়াটার লাইন ও ড্রেনেজ সমস্যার সমাধান।",
      "en": "Basin and tap repair, pipe leakage, water line and drainage solutions."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "বেসিন, কল মেরামত",
        "en": "Basin & Tap Repair"
      },
      {
        "bn": "পানির পাইপ লিকেজ মেরামত",
        "en": "Water Pipe Leakage Repair"
      },
      {
        "bn": "ওয়াটার লাইন ইনস্টলেশন ও পরিবর্তন",
        "en": "Water Line Installation & Replacement"
      },
      {
        "bn": "ট্যাপ, ভালভ ও পাইপ মেরামত",
        "en": "Tap, Valve & Pipe Repair"
      },
      {
        "bn": "পানির চাপ ও ড্রেনেজ (নিষ্কাশন) সংক্রান্ত সমস্যা সমাধান",
        "en": "Water Pressure & Drainage Problems"
      },
      {
        "bn": "বাথরুম ও কিচেন প্লাম্বিং",
        "en": "Bathroom & Kitchen Plumbing"
      }
    ],
    "demoStartingPriceBdt": "৳৪০০",
    "demoDuration": {
      "bn": "১–৩ ঘণ্টা",
      "en": "1–3 hrs"
    },
    "iconName": "Droplets",
    "popular": true
  },
  {
    "slug": "sanitary-fittings-repair",
    "categoryId": "home-repair-care",
    "image": "/images/services-new/sanitary-fittings-repair.svg",
    "title": {
      "bn": "স্যানিটারি",
      "en": "Sanitary Fittings"
    },
    "chipLabel": {
      "bn": "স্যানিটারি",
      "en": "Sanitary"
    },
    "shortDescription": {
      "bn": "বেসিন, কমোড, শাওয়ার ও ফ্লাশ সিস্টেম ইনস্টলেশন ও মেরামত।",
      "en": "Basin, commode, shower and flush system installation and repair."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "বেসিন ইনস্টলেশন ও পরিবর্তন",
        "en": "Basin Installation & Replacement"
      },
      {
        "bn": "কমোড ও টয়লেট মেরামত ও ইনস্টলেশন",
        "en": "Commode & Toilet Repair & Installation"
      },
      {
        "bn": "শাওয়ার ও বাথরুম ফিটিংস ইনস্টলেশন",
        "en": "Shower & Bathroom Fittings Installation"
      },
      {
        "bn": "মিক্সার ও শাওয়ার ট্যাপ ইনস্টলেশন",
        "en": "Mixer & Shower Tap Installation"
      },
      {
        "bn": "পাইপ লিকেজ ও ব্লকেজ (জ্যাম) মেরামত",
        "en": "Pipe Leakage & Blockage Repair"
      },
      {
        "bn": "ফ্লাশ সিস্টেম মেরামত",
        "en": "Flush System Repair"
      },
      {
        "bn": "স্যানিটারি ফিক্সচার পরিবর্তন",
        "en": "Sanitary Fixture Replacement"
      },
      {
        "bn": "ড্রেনেজ পাইপলাইন রক্ষণাবেক্ষণ",
        "en": "Drainage Pipeline Maintenance"
      }
    ],
    "demoStartingPriceBdt": "৳৫০০",
    "demoDuration": {
      "bn": "১–৪ ঘণ্টা",
      "en": "1–4 hrs"
    },
    "iconName": "Bath"
  },
  {
    "slug": "water-purifier-servicing",
    "categoryId": "home-repair-care",
    "image": "/images/services-new/water-purifier-servicing.svg",
    "title": {
      "bn": "ওয়াটার পিউরিফায়ার",
      "en": "Water Purifier"
    },
    "chipLabel": {
      "bn": "পিউরিফায়ার",
      "en": "Purifier"
    },
    "shortDescription": {
      "bn": "ওয়াটার পিউরিফায়ার ইনস্টলেশন, ফিল্টার পরিবর্তন ও নিয়মিত সার্ভিসিং।",
      "en": "Water purifier installation, filter replacement and regular servicing."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "নতুন ওয়াটার পিউরিফায়ার স্থাপন",
        "en": "New Water Purifier Installation"
      },
      {
        "bn": "পানির সংযোগ ও ফিটিংস স্থাপন",
        "en": "Water Connection & Fittings Installation"
      },
      {
        "bn": "ফিল্টার ও কার্টিজ সেটআপ এবং পরীক্ষা",
        "en": "Filter & Cartridge Setup and Testing"
      }
    ],
    "demoStartingPriceBdt": "৳৪৫০",
    "demoDuration": {
      "bn": "১–১.৫ ঘণ্টা",
      "en": "1–1.5 hrs"
    },
    "iconName": "GlassWater"
  },
  {
    "slug": "cctv-camera-installation-servicing",
    "categoryId": "home-repair-care",
    "image": "/images/services-new/cctv-camera-installation-servicing.svg",
    "title": {
      "bn": "সিসি ক্যামেরা",
      "en": "CC Camera Installation & Servicing"
    },
    "chipLabel": {
      "bn": "সিসি ক্যামেরা",
      "en": "CC Camera"
    },
    "shortDescription": {
      "bn": "বাসা ও অফিসে সিসি ক্যামেরা ইনস্টলেশন, সেটআপ ও সার্ভিসিং।",
      "en": "CC camera installation, setup and servicing for homes and offices."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "নতুন সিসি ক্যামেরা স্থাপন ও ওয়্যারিং",
        "en": "New CC Camera Installation & Wiring"
      },
      {
        "bn": "DVR/NVR ও মনিটর সেটআপ",
        "en": "DVR/NVR & Monitor Setup"
      },
      {
        "bn": "মোবাইলে লাইভ দেখার সংযোগ স্থাপন",
        "en": "Mobile Live View Connection Setup"
      }
    ],
    "demoStartingPriceBdt": "৳৫০০",
    "demoDuration": {
      "bn": "১–৩ ঘণ্টা",
      "en": "1–3 hrs"
    },
    "iconName": "Cctv"
  },
  {
    "slug": "residential-commercial-cleaning",
    "categoryId": "property-maintenance-support",
    "image": "/images/services-new/residential-commercial-cleaning.svg",
    "title": {
      "bn": "ক্লিনিং",
      "en": "Cleaning Service"
    },
    "chipLabel": {
      "bn": "ক্লিনিং",
      "en": "Cleaning"
    },
    "shortDescription": {
      "bn": "বাসা ও অফিস ডিপ ক্লিনিং, কিচেন, বাথরুম, সোফা ও কার্পেট পরিষ্কার।",
      "en": "Home and office deep cleaning, kitchen, bathroom, sofa and carpet cleaning."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "বাসা ও অফিস ডিপ ক্লিনিং",
        "en": "Home & Office Deep Cleaning"
      },
      {
        "bn": "ফ্লোর ও টাইলস পরিষ্কার",
        "en": "Floor & Tiles Cleaning"
      },
      {
        "bn": "কিচেন ও বাথরুম ক্লিনিং",
        "en": "Kitchen & Bathroom Cleaning"
      },
      {
        "bn": "সোফা, কার্পেট ও ম্যাট্রেস পরিষ্কার",
        "en": "Sofa, Carpet & Mattress Cleaning"
      },
      {
        "bn": "গ্লাস ও জানালা পরিষ্কার",
        "en": "Glass & Window Cleaning"
      },
      {
        "bn": "পানির ট্যাংক পরিষ্কার",
        "en": "Water Tank Cleaning"
      }
    ],
    "demoStartingPriceBdt": "৳২,০০০",
    "demoDuration": {
      "bn": "৪–৮ ঘণ্টা",
      "en": "4–8 hrs"
    },
    "iconName": "Sparkles",
    "popular": true
  },
  {
    "slug": "home-office-relocation",
    "categoryId": "property-maintenance-support",
    "image": "/images/services-new/home-office-relocation.svg",
    "title": {
      "bn": "শিফটিং",
      "en": "Shifting Service"
    },
    "chipLabel": {
      "bn": "শিফটিং",
      "en": "Relocation"
    },
    "shortDescription": {
      "bn": "বাসা ও অফিস স্থানান্তর, প্যাকিং, আসবাবপত্র খোলা ও পুনরায় সংযোজন।",
      "en": "Home and office relocation, packing, furniture dismantling and reassembly."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "বাসা ও অফিস স্থানান্তর",
        "en": "Home & Office Relocation"
      },
      {
        "bn": "মালামাল প্যাকিং ও আনপ্যাকিং",
        "en": "Packing & Unpacking"
      },
      {
        "bn": "আসবাবপত্র খোলা ও পুনরায় সংযোজন",
        "en": "Furniture Dismantling & Reassembly"
      },
      {
        "bn": "লোডিং, পরিবহন ও আনলোডিং",
        "en": "Loading, Transport & Unloading"
      }
    ],
    "demoStartingPriceBdt": "৳৪,০০০",
    "demoDuration": {
      "bn": "৪–৮ ঘণ্টা",
      "en": "4–8 hrs"
    },
    "iconName": "Truck"
  },
  {
    "slug": "general-repairs-property-maintenance",
    "categoryId": "property-maintenance-support",
    "image": "/images/services-new/general-repairs-property-maintenance.svg",
    "title": {
      "bn": "রক্ষণাবেক্ষণ",
      "en": "Maintenance Service"
    },
    "chipLabel": {
      "bn": "মেইনটেন্যান্স",
      "en": "Maintenance"
    },
    "shortDescription": {
      "bn": "বাড়ি ও সম্পত্তির নিয়মিত পরিদর্শন, মাসিক ও বার্ষিক রক্ষণাবেক্ষণ।",
      "en": "Regular property inspection, monthly and annual maintenance."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "বাড়ি ও সম্পত্তির নিয়মিত পরিদর্শন",
        "en": "Regular Property Inspection"
      },
      {
        "bn": "মাসিক ও বার্ষিক রক্ষণাবেক্ষণ",
        "en": "Monthly & Annual Maintenance"
      },
      {
        "bn": "দরজা, জানালা ও ফিটিংসের যত্ন",
        "en": "Door, Window & Fittings Care"
      },
      {
        "bn": "ছোটখাটো মেরামত",
        "en": "Minor Repairs"
      }
    ],
    "demoStartingPriceBdt": "৳৫০০",
    "demoDuration": {
      "bn": "১–৪ ঘণ্টা",
      "en": "1–4 hrs"
    },
    "iconName": "Hammer"
  },
  {
    "slug": "electrical-wiring-line-installation",
    "categoryId": "new-construction-installation",
    "image": "/images/services-new/electrical-wiring-line-installation.svg",
    "title": {
      "bn": "নতুন ইলেকট্রিক কাজ",
      "en": "New Electrical Work"
    },
    "chipLabel": {
      "bn": "নতুন ওয়্যারিং",
      "en": "New Wiring"
    },
    "shortDescription": {
      "bn": "নতুন লাইন ও ওয়্যারিং, ডিস্ট্রিবিউশন বোর্ড স্থাপন, লাইট ও ফ্যান পয়েন্ট।",
      "en": "New lines and wiring, distribution board setup, light and fan points."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "নতুন লাইন ও ওয়্যারিং",
        "en": "New Line & Wiring"
      },
      {
        "bn": "ডিস্ট্রিবিউশন বোর্ড (DB) স্থাপন",
        "en": "Distribution Board (DB) Setup"
      },
      {
        "bn": "লাইট, ফ্যান ও সুইচ পয়েন্ট স্থাপন",
        "en": "Light, Fan & Switch Point Installation"
      }
    ],
    "demoStartingPriceBdt": "৳৬০০",
    "demoDuration": {
      "bn": "কাজের পরিধি অনুযায়ী",
      "en": "Scope-based"
    },
    "iconName": "Cable"
  },
  {
    "slug": "plumbing-water-supply-installation",
    "categoryId": "new-construction-installation",
    "image": "/images/services-new/plumbing-water-supply-installation.svg",
    "title": {
      "bn": "নতুন প্লাম্বিং",
      "en": "New Plumbing Installation"
    },
    "chipLabel": {
      "bn": "প্লাম্বিং সেটআপ",
      "en": "Plumbing Setup"
    },
    "shortDescription": {
      "bn": "পানির লাইন ও ড্রেনেজ স্থাপন, বাথরুম ও কিচেন ফিটিংস, ট্যাংক ও পাম্প।",
      "en": "Water line and drainage installation, bathroom and kitchen fittings, tank and pump."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "পানির লাইন ও ড্রেনেজ স্থাপন",
        "en": "Water Line & Drainage Installation"
      },
      {
        "bn": "বাথরুম ও কিচেন ফিটিংস",
        "en": "Bathroom & Kitchen Fittings"
      },
      {
        "bn": "পানির ট্যাংক ও পাম্প স্থাপন",
        "en": "Water Tank & Pump Installation"
      }
    ],
    "demoStartingPriceBdt": "৳৪,০০০",
    "demoDuration": {
      "bn": "প্রজেক্ট অনুযায়ী",
      "en": "Project-based"
    },
    "iconName": "Pipette"
  },
  {
    "slug": "ss-thai-aluminium-works",
    "categoryId": "new-construction-installation",
    "image": "/images/services-new/ss-thai-aluminium-works.svg",
    "title": {
      "bn": "SS ও থাই অ্যালুমিনিয়াম",
      "en": "SS & Thai Aluminium"
    },
    "chipLabel": {
      "bn": "এসএস ও থাই",
      "en": "SS & Thai"
    },
    "shortDescription": {
      "bn": "SS রেলিং, গেট ও গ্রিল, থাই দরজা, জানালা ও পার্টিশন।",
      "en": "SS railing, gate and grill, Thai doors, windows and partitions."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "SS রেলিং, গেট ও গ্রিল",
        "en": "SS Railing, Gate & Grill"
      },
      {
        "bn": "থাই দরজা, জানালা ও পার্টিশন",
        "en": "Thai Doors, Windows & Partitions"
      }
    ],
    "demoStartingPriceBdt": "৳৬০০",
    "demoDuration": {
      "bn": "২–৭ দিন",
      "en": "2–7 days"
    },
    "iconName": "Grid3x3"
  },
  {
    "slug": "glass-installation-fitting",
    "categoryId": "new-construction-installation",
    "image": "/images/services-new/glass-installation-fitting.svg",
    "title": {
      "bn": "গ্লাস ফিটিং",
      "en": "Glass Fitting"
    },
    "chipLabel": {
      "bn": "গ্লাস ফিটিং",
      "en": "Glass Fitting"
    },
    "shortDescription": {
      "bn": "রেস্টুরেন্ট, অফিস ও শোরুমের গ্লাস ডোর, পার্টিশন ও শাওয়ার গ্লাস।",
      "en": "Glass doors, partitions and shower glass for restaurants, offices and showrooms."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "রেস্টুরেন্ট ও ক্যাফের গ্লাস ডোর",
        "en": "Restaurant & Café Glass Doors"
      },
      {
        "bn": "অফিসের গ্লাস ডোর ও পার্টিশন",
        "en": "Office Glass Doors & Partitions"
      },
      {
        "bn": "দোকান ও শোরুমের গ্লাস ফ্রন্ট",
        "en": "Shop & Showroom Glass Fronts"
      },
      {
        "bn": "শাওয়ার গ্লাস ও আয়না স্থাপন",
        "en": "Shower Glass & Mirror Installation"
      },
      {
        "bn": "জানালা গ্লাস",
        "en": "Window Glass"
      }
    ],
    "demoStartingPriceBdt": "৳১,৫০০",
    "demoDuration": {
      "bn": "১–৩ দিন",
      "en": "1–3 days"
    },
    "iconName": "AppWindow"
  },
  {
    "slug": "new-construction-painting",
    "categoryId": "new-construction-installation",
    "image": "/images/services-new/new-construction-painting.svg",
    "title": {
      "bn": "রং",
      "en": "Painting Service"
    },
    "chipLabel": {
      "bn": "পেইন্টিং",
      "en": "Painting"
    },
    "shortDescription": {
      "bn": "ভেতর ও বাইরের দেয়ালে রং, পুটি, প্রাইমার ও টেক্সচার পেইন্ট।",
      "en": "Interior and exterior wall painting, putty, primer and texture paint."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "ভেতর ও বাইরের দেয়ালে রং",
        "en": "Interior & Exterior Wall Painting"
      },
      {
        "bn": "পুরোনো রং তুলে নতুন করে রং করা",
        "en": "Repainting After Removing Old Paint"
      },
      {
        "bn": "পুটি, প্রাইমার ও ড্যাম্প প্রতিরোধক কাজ",
        "en": "Putty, Primer & Damp-Proofing"
      },
      {
        "bn": "জানালা ও গ্রিল রং",
        "en": "Window & Grill Painting"
      },
      {
        "bn": "টেক্সচার ও ডিজাইন পেইন্ট",
        "en": "Texture & Design Paint"
      }
    ],
    "demoStartingPriceBdt": "৳২৫,০০০",
    "demoDuration": {
      "bn": "প্রজেক্ট অনুযায়ী",
      "en": "Project-based"
    },
    "iconName": "Palette",
    "popular": true
  },
  {
    "slug": "interior-decoration-finishing",
    "categoryId": "new-construction-installation",
    "image": "/images/services-new/interior-decoration-finishing.svg",
    "title": {
      "bn": "ইন্টেরিয়র",
      "en": "Interior Design & Finishing"
    },
    "chipLabel": {
      "bn": "ইন্টেরিয়র",
      "en": "Interior"
    },
    "shortDescription": {
      "bn": "বাসা, অফিস, দোকান ও রেস্টুরেন্ট ডিজাইন, ফলস সিলিং ও কিচেন ক্যাবিনেট।",
      "en": "Home, office, shop and restaurant design, false ceiling and kitchen cabinets."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "বাসা, অফিস, দোকান ও রেস্টুরেন্ট ডিজাইন",
        "en": "Home, Office, Shop & Restaurant Design"
      },
      {
        "bn": "রেস্টুরেন্ট ও ক্যাফে ডেকোরেশন",
        "en": "Restaurant & Café Decoration"
      },
      {
        "bn": "রিসেপশন, কাউন্টার ও অফিস ওয়ার্কস্টেশন",
        "en": "Reception, Counter & Office Workstations"
      },
      {
        "bn": "ওয়াল পেইন্টিং ও ওয়াল আর্ট",
        "en": "Wall Painting & Wall Art"
      },
      {
        "bn": "ফলস সিলিং ও লাইটিং",
        "en": "False Ceiling & Lighting"
      },
      {
        "bn": "কিচেন ক্যাবিনেট ও ওয়ারড্রোব",
        "en": "Kitchen Cabinets & Wardrobes"
      }
    ],
    "demoStartingPriceBdt": "৳৮০,০০০",
    "demoDuration": {
      "bn": "বাজেট অনুযায়ী",
      "en": "Budget-based"
    },
    "iconName": "Sofa"
  },
  {
    "slug": "other-construction-technical-services",
    "categoryId": "new-construction-installation",
    "image": "/images/services-new/other-construction-technical-services.svg",
    "title": {
      "bn": "রেনোভেশন ও নির্মাণ",
      "en": "Renovation & Construction"
    },
    "chipLabel": {
      "bn": "রেনোভেশন",
      "en": "Renovation"
    },
    "shortDescription": {
      "bn": "বাথরুম ও কিচেন সংস্কার, টাইলস, দেয়াল নির্মাণ ও অন্যান্য কারিগরি কাজ।",
      "en": "Bathroom and kitchen renovation, tiles, wall construction and other technical work."
    },
    "propertyTypes": [
      "residential",
      "commercial",
      "new-construction"
    ],
    "tasks": [
      {
        "bn": "বাথরুম ও কিচেন সংস্কার",
        "en": "Bathroom & Kitchen Renovation"
      },
      {
        "bn": "টাইলস ও ফ্লোরিং",
        "en": "Tiles & Flooring"
      },
      {
        "bn": "দেয়াল নির্মাণ, ভাঙা ও প্লাস্টার",
        "en": "Wall Construction, Demolition & Plaster"
      },
      {
        "bn": "অন্যান্য নির্মাণ ও কারিগরি কাজ",
        "en": "Other Construction & Technical Work"
      }
    ],
    "demoStartingPriceBdt": "৳৬০০",
    "demoDuration": {
      "bn": "কাজের ধরন অনুযায়ী",
      "en": "Scope-based"
    },
    "iconName": "Settings2"
  }
];

export const TEAM_MEMBERS = [
  {
    "id": "RS-101",
    "name": {
      "bn": "Safayet Hossen Shisir",
      "en": "Safayet Hossen Shisir"
    },
    "role": {
      "bn": "প্রধান টেকনিশিয়ান",
      "en": "Chief Technician"
    },
    "bio": {
      "bn": "দক্ষতা: ইলেকট্রিক, স্যানিটারি ও পানি সংক্রান্ত সমাধান। অভিজ্ঞতা: 4 বছর। সেবা এলাকা: সকল এলাকা।",
      "en": "Skills: Electrical, Sanitary & Water Solutions. Experience: 4 years. Service area: All Areas."
    },
    "skills": [
      {
        "bn": "ইলেকট্রিক, স্যানিটারি ও পানি সংক্রান্ত সমাধান",
        "en": "Electrical, Sanitary & Water Solutions"
      }
    ],
    "experienceYears": 4,
    "areas": {
      "bn": "সকল এলাকা",
      "en": "All Areas"
    }
  },
  {
    "id": "RS-102",
    "name": {
      "bn": "Hazi Saiful Islam",
      "en": "Hazi Saiful Islam"
    },
    "role": {
      "bn": "সিনিয়র টেকনিশিয়ান",
      "en": "Senior Technician"
    },
    "bio": {
      "bn": "দক্ষতা: থাই অ্যালুমিনিয়াম, SS ও গ্লাসের কাজ। অভিজ্ঞতা: 18 বছর। সেবা এলাকা: সকল এলাকা।",
      "en": "Skills: Thai Aluminium, SS & Glass Work. Experience: 18 years. Service area: All Areas."
    },
    "skills": [
      {
        "bn": "থাই অ্যালুমিনিয়াম, SS ও গ্লাসের কাজ",
        "en": "Thai Aluminium, SS & Glass Work"
      }
    ],
    "experienceYears": 18,
    "areas": {
      "bn": "সকল এলাকা",
      "en": "All Areas"
    }
  },
  {
    "id": "RS-103",
    "name": {
      "bn": "Md. Tushar Molla",
      "en": "Md. Tushar Molla"
    },
    "role": {
      "bn": "থাই অ্যালুমিনিয়াম ও গ্লাসের কাজ",
      "en": "Thai Aluminium & Glass Work"
    },
    "bio": {
      "bn": "দক্ষতা: থাই অ্যালুমিনিয়াম ও গ্লাসের কাজ। অভিজ্ঞতা: 8 বছর। সেবা এলাকা: মানিকগঞ্জ।",
      "en": "Skills: Thai Aluminium & Glass Work. Experience: 8 years. Service area: Manikganj."
    },
    "skills": [
      {
        "bn": "থাই অ্যালুমিনিয়াম ও গ্লাসের কাজ",
        "en": "Thai Aluminium & Glass Work"
      }
    ],
    "experienceYears": 8,
    "areas": {
      "bn": "মানিকগঞ্জ",
      "en": "Manikganj"
    }
  },
  {
    "id": "RS-104",
    "name": {
      "bn": "MD Akash Mia",
      "en": "MD Akash Mia"
    },
    "role": {
      "bn": "ইলেকট্রিক ও স্যানিটারি সেবা",
      "en": "Electrical & Sanitary Service"
    },
    "bio": {
      "bn": "দক্ষতা: ইলেকট্রিক ও স্যানিটারি সেবা। অভিজ্ঞতা: 4 বছর। সেবা এলাকা: মানিকগঞ্জ।",
      "en": "Skills: Electrical & Sanitary Service. Experience: 4 years. Service area: Manikganj."
    },
    "skills": [
      {
        "bn": "ইলেকট্রিক ও স্যানিটারি সেবা",
        "en": "Electrical & Sanitary Service"
      }
    ],
    "experienceYears": 4,
    "areas": {
      "bn": "মানিকগঞ্জ",
      "en": "Manikganj"
    }
  },
  {
    "id": "RS-105",
    "name": {
      "bn": "Fardin Ahsan",
      "en": "Fardin Ahsan"
    },
    "role": {
      "bn": "এসি ও ওয়াশিং মেশিন",
      "en": "AC & Washing Machine"
    },
    "bio": {
      "bn": "দক্ষতা: এসি ও ওয়াশিং মেশিন। অভিজ্ঞতা: 5 বছর। সেবা এলাকা: খিলগাঁও, মালিবাগ, রামপুরা।",
      "en": "Skills: AC & Washing Machine. Experience: 5 years. Service area: Khilgaon, Malibagh, Rampura."
    },
    "skills": [
      {
        "bn": "এসি ও ওয়াশিং মেশিন",
        "en": "AC & Washing Machine"
      }
    ],
    "experienceYears": 5,
    "areas": {
      "bn": "খিলগাঁও, মালিবাগ, রামপুরা",
      "en": "Khilgaon, Malibagh, Rampura"
    }
  },
  {
    "id": "RS-106",
    "name": {
      "bn": "Hemal Mia",
      "en": "Hemal Mia"
    },
    "role": {
      "bn": "এসি, ফ্রিজ, ওয়াশিং মেশিন ও গিজার",
      "en": "AC, Fridge, Washing Machine & Geyser"
    },
    "bio": {
      "bn": "দক্ষতা: এসি, ফ্রিজ, ওয়াশিং মেশিন ও গিজার। অভিজ্ঞতা: 2 বছর। সেবা এলাকা: মানিকগঞ্জ।",
      "en": "Skills: AC, Fridge, Washing Machine & Geyser. Experience: 2 years. Service area: Manikganj."
    },
    "skills": [
      {
        "bn": "এসি, ফ্রিজ, ওয়াশিং মেশিন ও গিজার",
        "en": "AC, Fridge, Washing Machine & Geyser"
      }
    ],
    "experienceYears": 2,
    "areas": {
      "bn": "মানিকগঞ্জ",
      "en": "Manikganj"
    }
  },
  {
    "id": "RS-107",
    "name": {
      "bn": "Ridoy Mia",
      "en": "Ridoy Mia"
    },
    "role": {
      "bn": "রং ও ওয়াল পেইন্টিং",
      "en": "Painting & Wall Painting"
    },
    "bio": {
      "bn": "দক্ষতা: রং ও ওয়াল পেইন্টিং। অভিজ্ঞতা: 5 বছর। সেবা এলাকা: সকল এলাকা।",
      "en": "Skills: Painting & Wall Painting. Experience: 5 years. Service area: All Areas."
    },
    "skills": [
      {
        "bn": "রং ও ওয়াল পেইন্টিং",
        "en": "Painting & Wall Painting"
      }
    ],
    "experienceYears": 5,
    "areas": {
      "bn": "সকল এলাকা",
      "en": "All Areas"
    }
  },
  {
    "id": "RS-108",
    "name": { "bn": "Jonab Ali", "en": "Jonab Ali" },
    "role": { "bn": "রং ও ওয়াল পেইন্টিং", "en": "Painting & Wall Painting" },
    "bio": {
      "bn": "দক্ষতা: রং ও ওয়াল পেইন্টিং। অভিজ্ঞতা: 7 বছর। সেবা এলাকা: মানিকগঞ্জ।",
      "en": "Skills: Painting & Wall Painting. Experience: 7 years. Service area: Manikganj."
    },
    "skills": [{ "bn": "রং ও ওয়াল পেইন্টিং", "en": "Painting & Wall Painting" }],
    "experienceYears": 7,
    "areas": { "bn": "মানিকগঞ্জ", "en": "Manikganj" }
  },
  {
    "id": "RS-109",
    "name": { "bn": "Sojib Mia", "en": "Sojib Mia" },
    "role": { "bn": "রং ও ওয়াল পেইন্টিং", "en": "Painting & Wall Painting" },
    "bio": {
      "bn": "দক্ষতা: রং ও ওয়াল পেইন্টিং। অভিজ্ঞতা: 6 বছর। সেবা এলাকা: মানিকগঞ্জ।",
      "en": "Skills: Painting & Wall Painting. Experience: 6 years. Service area: Manikganj."
    },
    "skills": [{ "bn": "রং ও ওয়াল পেইন্টিং", "en": "Painting & Wall Painting" }],
    "experienceYears": 6,
    "areas": { "bn": "মানিকগঞ্জ", "en": "Manikganj" }
  }
];


export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
export function getCategoryById(id: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((c) => c.id === id);
}
