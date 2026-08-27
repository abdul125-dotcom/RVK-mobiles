/**
 * RVK MOBILES - Core Data Store & Inventory Matrix
 * Contact Person: KRISHNA (Call: 8610903892 | WhatsApp: 8608103543)
 * Trichy 20 KM Operational Zone
 */

const RVK_DATA = {
  contact: {
    person: "KRISHNA",
    callNumber: "8610903892",
    callUrl: "tel:8610903892",
    whatsappNumber: "918608103543",
    whatsappDisplay: "+91 8608103543",
    defaultWhatsappMsg: "Hi Krishna, I need doorstep display replacement service in Trichy.",
    tamilNotice: "உடைந்த அல்லது சேதமடைந்த உங்கள் போன் டிஸ்ப்ளேவை 20 KM Radius-க்குள் உங்கள் இடத்திற்கே வந்து மாற்றித் தருகிறோம்! (Doorstep Mobile Display Replacement Service across Trichy)"
  },

  hub: {
    city: "Tiruchirappalli (Trichy)",
    center: "Cantonment / Central Bus Stand Hub",
    maxRadiusKm: 20,
    travelTiers: [
      { maxKm: 5, fee: 0, label: "FREE (Zone 1 - Central Hub)" },
      { maxKm: 12, fee: 50, label: "₹50 (Zone 2 - City Perimeter)" },
      { maxKm: 20, fee: 120, label: "₹120 (Zone 3 - Outer Trichy Reach)" }
    ],
    popularLocations: [
      { name: "Thillai Nagar, Trichy", distanceKm: 3.5 },
      { name: "Cantonment, Trichy", distanceKm: 1.2 },
      { name: "KK Nagar, Trichy", distanceKm: 4.8 },
      { name: "Srirangam, Trichy", distanceKm: 9.5 },
      { name: "Airport Area, Trichy", distanceKm: 6.2 },
      { name: "NIT Trichy / Thuvakudi", distanceKm: 18.0 },
      { name: "Samayapuram Tollgate", distanceKm: 15.5 },
      { name: "BHEL Township", distanceKm: 14.2 },
      { name: "Lalgudi (Out of 20KM Radius)", distanceKm: 24.5 }
    ]
  },

  // 6 Specified Products & Accessories
  products: [
    {
      id: "prod-01",
      sku: "RVK-GLS-11D",
      name: "11D Premium Temper Glass",
      category: "Protection",
      price: 89,
      origPrice: 299,
      badge: "HOT DEAL",
      specs: "Edge-to-edge protection, matte finish, 9H anti-shatter hardness",
      rating: 4.9,
      reviews: 418,
      icon: "shield",
      image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: "prod-02",
      sku: "RVK-SPK-BT",
      name: "Wireless Bluetooth Speaker",
      category: "Audio",
      price: 599,
      origPrice: 1299,
      badge: "HEAVY BASS",
      specs: "Heavy bass driver, 8hr battery backup, splash-proof casing",
      rating: 4.8,
      reviews: 215,
      icon: "speaker",
      image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: "prod-03",
      sku: "RVK-HT-41",
      name: "4.1 Multimedia Home Theatre",
      category: "Audio",
      price: 1988,
      origPrice: 3999,
      badge: "SURROUND 4.1",
      specs: "Subwoofer surround sound, Bluetooth/AUX/Remote, deep bass",
      rating: 5.0,
      reviews: 94,
      icon: "speaker_group",
      image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: "prod-04",
      sku: "RVK-CHG-65W",
      name: "65W GaN Super Fast Charger",
      category: "Power",
      price: 449,
      origPrice: 999,
      badge: "65W TURBO",
      specs: "Type-C PD quick charge, QC 4.0+ multi-device smart protection",
      rating: 4.9,
      reviews: 320,
      icon: "bolt",
      image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: "prod-05",
      sku: "RVK-TWS-RGB",
      name: "Cyberpunk Gaming TWS Earbuds",
      category: "Audio",
      price: 699,
      origPrice: 1799,
      badge: "45ms LATENCY",
      specs: "45ms ultra-low latency RGB case, dual mode gaming/music, ENC mic",
      rating: 4.7,
      reviews: 180,
      icon: "headphones",
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: "prod-06",
      sku: "RVK-PB-20K",
      name: "20,000mAh Dual-Port Power Bank",
      category: "Power",
      price: 999,
      origPrice: 2199,
      badge: "22.5W FAST",
      specs: "22.5W two-way fast charge, dual USB + Type-C PD output, digital LED",
      rating: 4.9,
      reviews: 260,
      icon: "battery_charging_full",
      image: "https://images.unsplash.com/photo-1609592426815-1b329c323f46?w=500&auto=format&fit=crop&q=60"
    }
  ],

  // Display Repair Database
  displayBrands: [
    {
      id: "apple",
      name: "Apple iPhone",
      icon: "smartphone",
      models: [
        {
          id: "ip15pro",
          name: "iPhone 15 Pro / 15 Pro Max",
          grades: [
            { id: "orig", name: "OEM 120Hz Super Retina XDR OLED", price: 14999, warranty: "180 Days", time: "45 Mins" },
            { id: "prem", name: "Premium Soft OLED (TrueTone Support)", price: 9499, warranty: "90 Days", time: "40 Mins" },
            { id: "econ", name: "Hard OLED Replacement", price: 6999, warranty: "60 Days", time: "35 Mins" }
          ]
        },
        {
          id: "ip14",
          name: "iPhone 14 / 14 Plus",
          grades: [
            { id: "orig", name: "OEM Super Retina OLED Panel", price: 9999, warranty: "180 Days", time: "40 Mins" },
            { id: "prem", name: "Premium Soft OLED Matrix", price: 6499, warranty: "90 Days", time: "35 Mins" },
            { id: "econ", name: "Standard OLED Assembly", price: 4499, warranty: "60 Days", time: "30 Mins" }
          ]
        },
        {
          id: "ip13",
          name: "iPhone 13 / 13 Mini",
          grades: [
            { id: "orig", name: "OEM Super Retina OLED", price: 7999, warranty: "180 Days", time: "35 Mins" },
            { id: "prem", name: "Premium Soft OLED (TrueTone)", price: 4999, warranty: "90 Days", time: "30 Mins" }
          ]
        }
      ]
    },
    {
      id: "samsung",
      name: "Samsung Galaxy",
      icon: "devices",
      models: [
        {
          id: "s24u",
          name: "Galaxy S24 Ultra / S23 Ultra",
          grades: [
            { id: "orig", name: "Official Dynamic AMOLED 2X 120Hz + Frame", price: 16499, warranty: "180 Days", time: "50 Mins" },
            { id: "prem", name: "Curved Premium OLED Assembly", price: 10999, warranty: "90 Days", time: "45 Mins" }
          ]
        },
        {
          id: "s23",
          name: "Galaxy S23 / S22 5G",
          grades: [
            { id: "orig", name: "Official Dynamic AMOLED Panel", price: 8999, warranty: "180 Days", time: "40 Mins" },
            { id: "prem", name: "Premium Full HD+ AMOLED", price: 5499, warranty: "90 Days", time: "35 Mins" }
          ]
        }
      ]
    },
    {
      id: "oneplus",
      name: "OnePlus",
      icon: "bolt",
      models: [
        {
          id: "op12",
          name: "OnePlus 12 / 12R",
          grades: [
            { id: "orig", name: "Original 2K ProXDR Curved AMOLED", price: 11499, warranty: "180 Days", time: "45 Mins" },
            { id: "prem", name: "Premium 120Hz Curved OLED", price: 7499, warranty: "90 Days", time: "40 Mins" }
          ]
        },
        {
          id: "op11",
          name: "OnePlus 11 / 11R / 10 Pro",
          grades: [
            { id: "orig", name: "Original Fluid AMOLED 120Hz", price: 8499, warranty: "180 Days", time: "40 Mins" },
            { id: "prem", name: "Premium Curved OLED Glass", price: 5299, warranty: "90 Days", time: "35 Mins" }
          ]
        }
      ]
    },
    {
      id: "xiaomi_vivo",
      name: "Xiaomi / Vivo / Realme",
      icon: "token",
      models: [
        {
          id: "note13pro",
          name: "Redmi Note 13 Pro+ / 13 Pro",
          grades: [
            { id: "orig", name: "Original 1.5K 120Hz AMOLED", price: 4899, warranty: "120 Days", time: "35 Mins" },
            { id: "prem", name: "Premium OLED Matrix", price: 3199, warranty: "60 Days", time: "30 Mins" }
          ]
        },
        {
          id: "v29",
          name: "Vivo V29 / V27 / V30 Pro",
          grades: [
            { id: "orig", name: "Original 3D Curved AMOLED 120Hz", price: 7999, warranty: "180 Days", time: "45 Mins" },
            { id: "prem", name: "Premium Curved OLED Panel", price: 4999, warranty: "90 Days", time: "40 Mins" }
          ]
        }
      ]
    }
  ],

  // Initial Bookings
  initialBookings: [
    {
      id: "RX-8821",
      client: "Neo Anderson",
      phone: "+91 98421 88210",
      deviceType: "iPhone 15 Pro",
      icon: "smartphone",
      service: "OEM 120Hz Super Retina XDR OLED",
      assignedTech: "T. Smith (U-04)",
      status: "IN-PROGRESS",
      amount: 14999,
      location: "Thillai Nagar, Trichy (3.5 KM)",
      createdAt: "10:30 AM"
    },
    {
      id: "RX-8822",
      client: "Trinity M.",
      phone: "+91 97902 44321",
      deviceType: "Galaxy S24 Ultra",
      icon: "devices",
      service: "Dynamic AMOLED 2X 120Hz Screen",
      assignedTech: "J. Dozer (U-11)",
      status: "COMPLETED",
      amount: 16499,
      location: "KK Nagar, Trichy (4.8 KM)",
      createdAt: "09:15 AM"
    },
    {
      id: "RX-8823",
      client: "Morpheus",
      phone: "+91 94431 10022",
      deviceType: "OnePlus 12",
      icon: "bolt",
      service: "2K ProXDR Curved AMOLED",
      assignedTech: "C. Jones (U-09)",
      status: "PENDING",
      amount: 11499,
      location: "Srirangam, Trichy (9.5 KM)",
      createdAt: "11:00 AM"
    },
    {
      id: "RX-8824",
      client: "Agent Brown",
      phone: "+91 99940 77654",
      deviceType: "iPhone 14 Plus",
      icon: "smartphone",
      service: "Critical Drop Display Replacement",
      assignedTech: "T. Smith (U-04)",
      status: "CRITICAL",
      amount: 9999,
      location: "NIT Thuvakudi, Trichy (18.0 KM)",
      createdAt: "11:20 AM"
    },
    {
      id: "RX-8825",
      client: "Oracle",
      phone: "+91 98944 55110",
      deviceType: "Vivo V29 Pro",
      icon: "smartphone",
      service: "Original 3D Curved AMOLED",
      assignedTech: "J. Dozer (U-11)",
      status: "IN-PROGRESS",
      amount: 7999,
      location: "Airport Area, Trichy (6.2 KM)",
      createdAt: "11:45 AM"
    }
  ],

  technicians: ["T. Smith (U-04)", "J. Dozer (U-11)", "C. Jones (U-09)", "K. Raghunath (U-02)", "M. Abdul (U-07)"],

  notifications: [
    {
      id: "notif-01",
      type: "critical",
      title: "CRITICAL OFFER: 20% OFF OLED REPLACEMENTS",
      time: "ACTIVE NOW",
      unread: true,
      color: "alert-crimson",
      icon: "warning",
      details: "Flash protocol activated! Get 20% instant discount on all Premium & OEM OLED Display replacements in Trichy. Use coupon 'RVK20OLED'.",
      code: "RVK20OLED"
    },
    {
      id: "notif-02",
      type: "dispatch",
      title: "Technician Dispatched for Ticket #RX-8821",
      time: "10:42 AM",
      unread: true,
      color: "primary-container",
      icon: "local_shipping",
      details: "Mobile Tech T. Smith deployed to Thillai Nagar 11th Cross with OEM panel kit. ETA: 25 Mins."
    },
    {
      id: "notif-03",
      type: "inventory",
      title: "Inventory Update: 11D Glasses & GaN Chargers Restocked",
      time: "09:30 AM",
      unread: false,
      color: "primary-container",
      icon: "inventory_2",
      details: "Batch #408 received at Trichy Hub. 65W GaN Chargers & 20,000mAh Power Banks available for instant WhatsApp order."
    },
    {
      id: "notif-04",
      type: "maintenance",
      title: "Trichy 20KM Radius Telemetry Nominal",
      time: "YESTERDAY",
      unread: false,
      color: "on-surface-variant",
      icon: "sensors",
      details: "Krishna and mobile repair vans active in Cantonment, Srirangam, Thillai Nagar, and KK Nagar."
    }
  ]
};

if (typeof window !== "undefined") {
  window.RVK_DATA = RVK_DATA;
}
