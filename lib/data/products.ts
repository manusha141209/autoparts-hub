import { CategoryCard, Product } from "@/lib/types";

export const categories: CategoryCard[] = [
  { name: "Brake Parts", image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=900&q=80", count: 120 },
  { name: "Batteries", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80", count: 54 },
  { name: "Tires & Wheels", image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80", count: 98 },
  { name: "Engine Parts", image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80", count: 145 },
  { name: "Lighting", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80", count: 63 },
  { name: "Electrical & Electronics", image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80", count: 72 },
  { name: "Filters", image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80", count: 84 },
  { name: "Suspension", image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80", count: 44 },
  { name: "Tools", image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80", count: 68 },
  { name: "Interior Accessories", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80", count: 59 },
  { name: "Exterior Accessories", image: "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=900&q=80", count: 87 },
  { name: "Oils & Fluids", image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=900&q=80", count: 39 },
];

export const products: Product[] = [
  {
    id: "p1",
    slug: "bosch-brake-pads",
    name: "Bosch Ceramic Brake Pads",
    brand: "Bosch",
    category: "Brake Parts",
    sku: "BOS-BP-204",
    partNumber: "BP-2025",
    description: "High-performance ceramic brake pads engineered for smooth stopping, reduced noise, and extended pad life across daily commuting and highway driving.",
    shortDescription: "Ceramic front pads for precise braking performance.",
    price: 89,
    originalPrice: 119,
    stock: 24,
    rating: 4.8,
    reviewCount: 312,
    warranty: "2 years",
    material: "Ceramic",
    dimensions: "150 x 70 x 18 mm",
    weight: "0.82 kg",
    countryOfOrigin: "Germany",
    badge: "Best Seller",
    featured: true,
    newArrival: false,
    images: [
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Bosch",
      PartNumber: "BP-2025",
      Material: "Ceramic",
      Dimensions: "150 x 70 x 18 mm",
      Weight: "0.82 kg",
      Warranty: "2 years",
      Country: "Germany"
    },
    compatibleVehicles: [
      { make: "Toyota", model: "Corolla", year: "2018-2024", engine: "1.8L Petrol" },
      { make: "Honda", model: "Civic", year: "2019-2024", engine: "1.5L Turbo" }
    ]
  },
  {
    id: "p2",
    slug: "exide-car-battery",
    name: "Exide Premium Car Battery",
    brand: "Exide",
    category: "Batteries",
    sku: "EXI-BAT-410",
    partNumber: "EX-410",
    description: "Reliable automotive battery with strong cranking power and excellent resistance to vibration for dependable all-weather starts.",
    shortDescription: "High-output battery for city and highway driving.",
    price: 149,
    originalPrice: 189,
    stock: 18,
    rating: 4.7,
    reviewCount: 240,
    warranty: "3 years",
    material: "Lead Acid",
    dimensions: "245 x 175 x 190 mm",
    weight: "15.2 kg",
    countryOfOrigin: "India",
    badge: "Hot Deal",
    featured: true,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Exide",
      PartNumber: "EX-410",
      Material: "Lead Acid",
      Dimensions: "245 x 175 x 190 mm",
      Weight: "15.2 kg",
      Warranty: "3 years",
      Country: "India"
    },
    compatibleVehicles: [
      { make: "Hyundai", model: "i20", year: "2016-2023", engine: "1.2L Kappa" },
      { make: "Maruti", model: "Swift", year: "2019-2024", engine: "1.2L DualJet" }
    ]
  },
  {
    id: "p3",
    slug: "michelin-performance-tires",
    name: "Michelin Energy XM2 Tyres",
    brand: "Michelin",
    category: "Tires & Wheels",
    sku: "MIC-TY-185",
    partNumber: "XM2-185/65R15",
    description: "Durable all-season tyre delivering improved grip, low rolling resistance, and excellent ride comfort.",
    shortDescription: "All-season performance tyre set for daily use.",
    price: 210,
    originalPrice: 260,
    stock: 12,
    rating: 4.9,
    reviewCount: 420,
    warranty: "5 years",
    material: "Rubber compound",
    dimensions: "185/65R15",
    weight: "8.2 kg",
    countryOfOrigin: "France",
    badge: "Premium",
    featured: true,
    newArrival: false,
    images: [
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Michelin",
      PartNumber: "XM2-185/65R15",
      Material: "Rubber compound",
      Dimensions: "185/65R15",
      Weight: "8.2 kg",
      Warranty: "5 years",
      Country: "France"
    },
    compatibleVehicles: [
      { make: "Toyota", model: "Etios", year: "2013-2023", engine: "1.5L Petrol" },
      { make: "Volkswagen", model: "Polo", year: "2015-2024", engine: "1.0L TSI" }
    ]
  },
  {
    id: "p4",
    slug: "philips-led-headlight-kit",
    name: "Philips LED Headlight Kit",
    brand: "Philips",
    category: "Lighting",
    sku: "PHI-LED-880",
    partNumber: "LED-880",
    description: "Brighter, more efficient LED headlight conversion designed for enhanced night visibility and modern styling.",
    shortDescription: "High-output LED kit with crisp illumination.",
    price: 160,
    originalPrice: 210,
    stock: 9,
    rating: 4.6,
    reviewCount: 168,
    warranty: "2 years",
    material: "Aluminum + polycarbonate",
    dimensions: "170 x 120 x 80 mm",
    weight: "1.2 kg",
    countryOfOrigin: "Netherlands",
    badge: "New",
    featured: true,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Philips",
      PartNumber: "LED-880",
      Material: "Aluminum + polycarbonate",
      Dimensions: "170 x 120 x 80 mm",
      Weight: "1.2 kg",
      Warranty: "2 years",
      Country: "Netherlands"
    },
    compatibleVehicles: [
      { make: "Hyundai", model: "Creta", year: "2020-2024", engine: "1.5L Diesel" },
      { make: "Kia", model: "Seltos", year: "2021-2024", engine: "1.5L Petrol" }
    ]
  },
  {
    id: "p5",
    slug: "bosch-air-filter",
    name: "Bosch Air Filter",
    brand: "Bosch",
    category: "Filters",
    sku: "BOS-AF-722",
    partNumber: "AF-722",
    description: "Premium engine air filter with high dust retention and efficient airflow for better engine performance and fuel economy.",
    shortDescription: "Clean intake air and protect engine components.",
    price: 34,
    originalPrice: 45,
    stock: 42,
    rating: 4.9,
    reviewCount: 201,
    warranty: "1 year",
    material: "Paper + foam",
    dimensions: "250 x 180 x 60 mm",
    weight: "0.32 kg",
    countryOfOrigin: "Germany",
    badge: "Value Pick",
    featured: false,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Bosch",
      PartNumber: "AF-722",
      Material: "Paper + foam",
      Dimensions: "250 x 180 x 60 mm",
      Weight: "0.32 kg",
      Warranty: "1 year",
      Country: "Germany"
    },
    compatibleVehicles: [
      { make: "Ford", model: "EcoSport", year: "2018-2024", engine: "1.5L TiVCT" },
      { make: "Mahindra", model: "XUV300", year: "2020-2024", engine: "1.5L Diesel" }
    ]
  },
  {
    id: "p6",
    slug: "ngk-spark-plug-set",
    name: "NGK Iridium Spark Plug Set",
    brand: "NGK",
    category: "Engine Parts",
    sku: "NGK-SP-450",
    partNumber: "SP-450",
    description: "High-efficiency spark plugs that provide reliable ignition, improved fuel combustion, and reduced emissions.",
    shortDescription: "Iridium spark plugs with cleaner combustion.",
    price: 55,
    originalPrice: 72,
    stock: 31,
    rating: 4.8,
    reviewCount: 182,
    warranty: "1 year",
    material: "Iridium",
    dimensions: "50 x 20 mm",
    weight: "0.12 kg",
    countryOfOrigin: "Japan",
    badge: "Popular",
    featured: false,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "NGK",
      PartNumber: "SP-450",
      Material: "Iridium",
      Dimensions: "50 x 20 mm",
      Weight: "0.12 kg",
      Warranty: "1 year",
      Country: "Japan"
    },
    compatibleVehicles: [
      { make: "Honda", model: "City", year: "2018-2024", engine: "1.5L i-DTEC" },
      { make: "Maruti", model: "Baleno", year: "2021-2024", engine: "1.2L DualJet" }
    ]
  },
  {
    id: "p7",
    slug: "castrol-engine-oil",
    name: "Castrol GTX Engine Oil",
    brand: "Castrol",
    category: "Oils & Fluids",
    sku: "CAS-OIL-4L",
    partNumber: "GTX-4L",
    description: "Synthetic blend motor oil that keeps engines running clean while reducing friction and improving longevity.",
    shortDescription: "Engine protection for daily and long-distance driving.",
    price: 48,
    originalPrice: 62,
    stock: 64,
    rating: 4.7,
    reviewCount: 149,
    warranty: "N/A",
    material: "Synthetic blend",
    dimensions: "4 liters",
    weight: "3.8 kg",
    countryOfOrigin: "United Kingdom",
    badge: "Top Rated",
    featured: false,
    newArrival: false,
    images: [
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Castrol",
      PartNumber: "GTX-4L",
      Material: "Synthetic blend",
      Dimensions: "4 liters",
      Weight: "3.8 kg",
      Warranty: "N/A",
      Country: "United Kingdom"
    },
    compatibleVehicles: [
      { make: "Toyota", model: "Innova", year: "2016-2024", engine: "2.7L Petrol" },
      { make: "Mahindra", model: "Scorpio", year: "2018-2024", engine: "2.2L mHawk" }
    ]
  },
  {
    id: "p8",
    slug: "monroe-shock-absorbers",
    name: "Monroe Front Shock Absorbers",
    brand: "Monroe",
    category: "Suspension",
    sku: "MON-SH-564",
    partNumber: "SH-564",
    description: "Comfort-focused shock absorbers that minimize road harshness while keeping vehicle stability in check.",
    shortDescription: "Better ride comfort and cornering control.",
    price: 128,
    originalPrice: 160,
    stock: 14,
    rating: 4.7,
    reviewCount: 92,
    warranty: "3 years",
    material: "Steel + hydraulic fluid",
    dimensions: "430 x 180 x 120 mm",
    weight: "2.6 kg",
    countryOfOrigin: "USA",
    badge: "Performance",
    featured: true,
    newArrival: false,
    images: [
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Monroe",
      PartNumber: "SH-564",
      Material: "Steel + hydraulic fluid",
      Dimensions: "430 x 180 x 120 mm",
      Weight: "2.6 kg",
      Warranty: "3 years",
      Country: "USA"
    },
    compatibleVehicles: [
      { make: "Ford", model: "Fiesta", year: "2015-2022", engine: "1.5L TiVCT" },
      { make: "Renault", model: "Duster", year: "2018-2024", engine: "1.5L Diesel" }
    ]
  },
  {
    id: "p9",
    slug: "tool-kit-mechanics-set",
    name: "Professional Mechanics Tool Kit",
    brand: "Craftsman",
    category: "Tools",
    sku: "CRA-TOOL-210",
    partNumber: "TOOL-210",
    description: "Practical, durable tool kit for DIY maintenance, repairs, and routine automotive service tasks.",
    shortDescription: "Complete toolkit for garage and roadside repair jobs.",
    price: 235,
    originalPrice: 290,
    stock: 20,
    rating: 4.5,
    reviewCount: 121,
    warranty: "2 years",
    material: "Chrome vanadium",
    dimensions: "420 x 280 x 170 mm",
    weight: "5.7 kg",
    countryOfOrigin: "USA",
    badge: "Garage Essential",
    featured: false,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Craftsman",
      PartNumber: "TOOL-210",
      Material: "Chrome vanadium",
      Dimensions: "420 x 280 x 170 mm",
      Weight: "5.7 kg",
      Warranty: "2 years",
      Country: "USA"
    },
    compatibleVehicles: [
      { make: "General Motors", model: "Cruze", year: "2015-2021", engine: "1.6L Petrol" },
      { make: "Nissan", model: "Micra", year: "2019-2024", engine: "1.0L Petrol" }
    ]
  },
  {
    id: "p10",
    slug: "car-floor-mats",
    name: "Luxury Car Floor Mats",
    brand: "AUTOFORM",
    category: "Interior Accessories",
    sku: "AUT-FM-110",
    partNumber: "FM-110",
    description: "Protective, stylish floor mats with anti-slip backing and durable stitched construction.",
    shortDescription: "Custom-fit mats for interior protection and aesthetics.",
    price: 68,
    originalPrice: 84,
    stock: 48,
    rating: 4.6,
    reviewCount: 178,
    warranty: "1 year",
    material: "Thermoplastic + fabric",
    dimensions: "Set of 4",
    weight: "1.4 kg",
    countryOfOrigin: "Germany",
    badge: "Interior Upgrade",
    featured: false,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "AUTOFORM",
      PartNumber: "FM-110",
      Material: "Thermoplastic + fabric",
      Dimensions: "Set of 4",
      Weight: "1.4 kg",
      Warranty: "1 year",
      Country: "Germany"
    },
    compatibleVehicles: [
      { make: "BMW", model: "3 Series", year: "2019-2024", engine: "2.0L Petrol" },
      { make: "Mercedes", model: "C Class", year: "2018-2023", engine: "2.0L Diesel" }
    ]
  },
  {
    id: "p11",
    slug: "led-fog-lights",
    name: "LED Fog Light Set",
    brand: "Hella",
    category: "Lighting",
    sku: "HEL-FOG-300",
    partNumber: "FOG-300",
    description: "Bright fog lights that improve visibility in weather conditions and off-road driving situations.",
    shortDescription: "Clearer low-visibility driving with focused beam pattern.",
    price: 120,
    originalPrice: 160,
    stock: 15,
    rating: 4.6,
    reviewCount: 134,
    warranty: "2 years",
    material: "Glass + aluminum",
    dimensions: "140 x 90 x 90 mm",
    weight: "0.95 kg",
    countryOfOrigin: "Germany",
    badge: "Night Drive",
    featured: false,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Hella",
      PartNumber: "FOG-300",
      Material: "Glass + aluminum",
      Dimensions: "140 x 90 x 90 mm",
      Weight: "0.95 kg",
      Warranty: "2 years",
      Country: "Germany"
    },
    compatibleVehicles: [
      { make: "Mahindra", model: "Thar", year: "2020-2024", engine: "2.2L Diesel" },
      { make: "Jeep", model: "Compass", year: "2018-2024", engine: "2.0L Diesel" }
    ]
  },
  {
    id: "p12",
    slug: "clutch-kit",
    name: "Premium Clutch Kit",
    brand: " Sachs",
    category: "Engine Parts",
    sku: "SAC-CLUTCH-440",
    partNumber: "CLUTCH-440",
    description: "Heavy-duty clutch kit built to handle stop-and-go traffic with smoother engagement and longer service life.",
    shortDescription: "Reliable clutch upgrade for everyday performance.",
    price: 245,
    originalPrice: 315,
    stock: 8,
    rating: 4.5,
    reviewCount: 84,
    warranty: "2 years",
    material: "Steel + friction disc",
    dimensions: "240 mm diameter",
    weight: "4.8 kg",
    countryOfOrigin: "Germany",
    badge: "Heavy Duty",
    featured: false,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Sachs",
      PartNumber: "CLUTCH-440",
      Material: "Steel + friction disc",
      Dimensions: "240 mm diameter",
      Weight: "4.8 kg",
      Warranty: "2 years",
      Country: "Germany"
    },
    compatibleVehicles: [
      { make: "Hyundai", model: "Verna", year: "2017-2023", engine: "1.6L Petrol" },
      { make: "Skoda", model: "Rapid", year: "2018-2024", engine: "1.5L TDI" }
    ]
  },
  {
    id: "p13",
    slug: "oil-filter-compact",
    name: "High Flow Oil Filter",
    brand: "MAHLE",
    category: "Filters",
    sku: "MAH-OF-430",
    partNumber: "OF-430",
    description: "Engine oil filter with strong contaminant capture and efficient flow to maintain lubrication quality.",
    shortDescription: "Protect your engine from debris and wear.",
    price: 19,
    originalPrice: 26,
    stock: 112,
    rating: 4.8,
    reviewCount: 198,
    warranty: "1 year",
    material: "Synthetic media",
    dimensions: "108 x 60 mm",
    weight: "0.22 kg",
    countryOfOrigin: "Germany",
    badge: "Engine Care",
    featured: false,
    newArrival: false,
    images: [
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "MAHLE",
      PartNumber: "OF-430",
      Material: "Synthetic media",
      Dimensions: "108 x 60 mm",
      Weight: "0.22 kg",
      Warranty: "1 year",
      Country: "Germany"
    },
    compatibleVehicles: [
      { make: "Toyota", model: "Fortuner", year: "2018-2024", engine: "2.8L Diesel" },
      { make: "Mitsubishi", model: "Outlander", year: "2017-2024", engine: "2.4L Petrol" }
    ]
  },
  {
    id: "p14",
    slug: "radiator-core",
    name: "Heavy Duty Radiator Core",
    brand: "Valeo",
    category: "Engine Parts",
    sku: "VAL-RAD-520",
    partNumber: "RAD-520",
    description: "Efficient cooling solution designed to support high temperature conditions and prevent overheating.",
    shortDescription: "Stay cool under load with reliable heat exchange.",
    price: 185,
    originalPrice: 230,
    stock: 11,
    rating: 4.5,
    reviewCount: 74,
    warranty: "2 years",
    material: "Aluminum + plastic",
    dimensions: "620 x 420 x 70 mm",
    weight: "4.1 kg",
    countryOfOrigin: "France",
    badge: "Cooling",
    featured: true,
    newArrival: false,
    images: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Valeo",
      PartNumber: "RAD-520",
      Material: "Aluminum + plastic",
      Dimensions: "620 x 420 x 70 mm",
      Weight: "4.1 kg",
      Warranty: "2 years",
      Country: "France"
    },
    compatibleVehicles: [
      { make: "Renault", model: "Duster", year: "2018-2024", engine: "1.5L Diesel" },
      { make: "Nissan", model: "Sunny", year: "2016-2022", engine: "1.5L Petrol" }
    ]
  },
  {
    id: "p15",
    slug: "alternator-assembly",
    name: "Alternator Assembly",
    brand: "Bosch",
    category: "Electrical & Electronics",
    sku: "BOS-ALT-900",
    partNumber: "ALT-900",
    description: "Robust alternator for dependable charging performance, stable electrical output, and long service life.",
    shortDescription: "Reliable power generation for daily use.",
    price: 215,
    originalPrice: 260,
    stock: 10,
    rating: 4.7,
    reviewCount: 108,
    warranty: "2 years",
    material: "Copper + steel",
    dimensions: "220 x 180 x 160 mm",
    weight: "6.3 kg",
    countryOfOrigin: "Germany",
    badge: "Power",
    featured: false,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Bosch",
      PartNumber: "ALT-900",
      Material: "Copper + steel",
      Dimensions: "220 x 180 x 160 mm",
      Weight: "6.3 kg",
      Warranty: "2 years",
      Country: "Germany"
    },
    compatibleVehicles: [
      { make: "Toyota", model: "Altis", year: "2018-2024", engine: "1.8L Petrol" },
      { make: "Honda", model: "Amaze", year: "2020-2024", engine: "1.2L Petrol" }
    ]
  },
  {
    id: "p16",
    slug: "car-jack-stand",
    name: "Hydraulic Car Jack",
    brand: "Torin",
    category: "Tools",
    sku: "TOR-JACK-700",
    partNumber: "JACK-700",
    description: "Heavy-duty hydraulic jack designed for safe lifting during maintenance and roadside emergencies.",
    shortDescription: "Lift with confidence when changing tires or servicing underbody.",
    price: 110,
    originalPrice: 145,
    stock: 21,
    rating: 4.6,
    reviewCount: 116,
    warranty: "1 year",
    material: "Steel",
    dimensions: "420 x 210 x 220 mm",
    weight: "5.4 kg",
    countryOfOrigin: "USA",
    badge: "Roadside Ready",
    featured: true,
    newArrival: false,
    images: [
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Torin",
      PartNumber: "JACK-700",
      Material: "Steel",
      Dimensions: "420 x 210 x 220 mm",
      Weight: "5.4 kg",
      Warranty: "1 year",
      Country: "USA"
    },
    compatibleVehicles: [
      { make: "Maruti", model: "Swift", year: "2019-2024", engine: "1.2L Petrol" },
      { make: "Nissan", model: "Magnite", year: "2019-2024", engine: "1.0L Petrol" }
    ]
  },
  {
    id: "p17",
    slug: "wiper-blades-ultra",
    name: "UltraGrip Wiper Blades",
    brand: "Rain-X",
    category: "Exterior Accessories",
    sku: "RAX-WIP-725",
    partNumber: "WIP-725",
    description: "Quiet and streak-free wiper blades that deliver clear visibility in wet and dusty driving conditions.",
    shortDescription: "Crystal-clear visibility for rainy roads.",
    price: 44,
    originalPrice: 58,
    stock: 36,
    rating: 4.7,
    reviewCount: 176,
    warranty: "1 year",
    material: "Silicone rubber",
    dimensions: "650 mm",
    weight: "0.38 kg",
    countryOfOrigin: "USA",
    badge: "Clear Vision",
    featured: false,
    newArrival: false,
    images: [
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Rain-X",
      PartNumber: "WIP-725",
      Material: "Silicone rubber",
      Dimensions: "650 mm",
      Weight: "0.38 kg",
      Warranty: "1 year",
      Country: "USA"
    },
    compatibleVehicles: [
      { make: "Hyundai", model: "Elantra", year: "2019-2024", engine: "1.5L Petrol" },
      { make: "Honda", model: "City", year: "2018-2024", engine: "1.5L Petrol" }
    ]
  },
  {
    id: "p18",
    slug: "diagnostic-scanner-pro",
    name: "OBD-II Diagnostic Scanner",
    brand: "Launch",
    category: "Electrical & Electronics",
    sku: "LAU-OBD-600",
    partNumber: "OBD-600",
    description: "Advanced scanner with fault code reading, live data, and system diagnostics for modern passenger vehicles.",
    shortDescription: "Fast diagnostics for maintenance and troubleshooting.",
    price: 279,
    originalPrice: 340,
    stock: 17,
    rating: 4.8,
    reviewCount: 63,
    warranty: "2 years",
    material: "ABS plastic",
    dimensions: "200 x 120 x 30 mm",
    weight: "0.58 kg",
    countryOfOrigin: "China",
    badge: "Professional",
    featured: true,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Launch",
      PartNumber: "OBD-600",
      Material: "ABS plastic",
      Dimensions: "200 x 120 x 30 mm",
      Weight: "0.58 kg",
      Warranty: "2 years",
      Country: "China"
    },
    compatibleVehicles: [
      { make: "Volkswagen", model: "Vento", year: "2018-2024", engine: "1.5L TSI" },
      { make: "Skoda", model: "Octavia", year: "2019-2024", engine: "1.8L TSI" }
    ]
  },
  {
    id: "p19",
    slug: "fuel-filter-premium",
    name: "Fuel Filter Unit",
    brand: "Mann-Filter",
    category: "Filters",
    sku: "MAN-FUEL-208",
    partNumber: "FUEL-208",
    description: "Clean fuel flow with efficient filtration to help protect injectors and maintain smooth combustion.",
    shortDescription: "Protect engine fuel system from contaminants.",
    price: 36,
    originalPrice: 49,
    stock: 25,
    rating: 4.6,
    reviewCount: 88,
    warranty: "1 year",
    material: "Synthetic + steel",
    dimensions: "160 x 90 x 85 mm",
    weight: "0.42 kg",
    countryOfOrigin: "Germany",
    badge: "Clean Fuel",
    featured: false,
    newArrival: false,
    images: [
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Mann-Filter",
      PartNumber: "FUEL-208",
      Material: "Synthetic + steel",
      Dimensions: "160 x 90 x 85 mm",
      Weight: "0.42 kg",
      Warranty: "1 year",
      Country: "Germany"
    },
    compatibleVehicles: [
      { make: "Maruti", model: "Dzire", year: "2017-2024", engine: "1.2L Petrol" },
      { make: "Hyundai", model: "Venue", year: "2020-2024", engine: "1.0L Turbo" }
    ]
  },
  {
    id: "p20",
    slug: "battery-terminal-kit",
    name: "Battery Terminal Kit",
    brand: "Apex",
    category: "Electrical & Electronics",
    sku: "APX-BAT-115",
    partNumber: "BAT-115",
    description: "Corrosion-resistant terminal kit for strong electrical connections and battery longevity.",
    shortDescription: "Reliable battery connections for long service life.",
    price: 26,
    originalPrice: 35,
    stock: 70,
    rating: 4.4,
    reviewCount: 52,
    warranty: "6 months",
    material: "Copper + zinc coating",
    dimensions: "80 x 40 x 30 mm",
    weight: "0.18 kg",
    countryOfOrigin: "USA",
    badge: "Essential",
    featured: false,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Apex",
      PartNumber: "BAT-115",
      Material: "Copper + zinc coating",
      Dimensions: "80 x 40 x 30 mm",
      Weight: "0.18 kg",
      Warranty: "6 months",
      Country: "USA"
    },
    compatibleVehicles: [
      { make: "Honda", model: "Brio", year: "2019-2024", engine: "1.2L Petrol" },
      { make: "Toyota", model: "Yaris", year: "2018-2023", engine: "1.5L Petrol" }
    ]
  },
  {
    id: "p21",
    slug: "car-charger-12v",
    name: "12V Smart Car Charger",
    brand: "Anker",
    category: "Electrical & Electronics",
    sku: "ANK-CHG-11",
    partNumber: "CHG-11",
    description: "Fast-charging USB car adapter with multiple ports and smart safety features for modern devices.",
    shortDescription: "Charge devices safely while driving.",
    price: 39,
    originalPrice: 54,
    stock: 80,
    rating: 4.8,
    reviewCount: 212,
    warranty: "1 year",
    material: "ABS plastic",
    dimensions: "70 x 50 x 30 mm",
    weight: "0.12 kg",
    countryOfOrigin: "China",
    badge: "Travel Ready",
    featured: false,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Anker",
      PartNumber: "CHG-11",
      Material: "ABS plastic",
      Dimensions: "70 x 50 x 30 mm",
      Weight: "0.12 kg",
      Warranty: "1 year",
      Country: "China"
    },
    compatibleVehicles: [
      { make: "Hyundai", model: "Grand i10", year: "2019-2024", engine: "1.2L Petrol" },
      { make: "Kia", model: "Sonet", year: "2020-2024", engine: "1.0L Turbo" }
    ]
  },
  {
    id: "p22",
    slug: "all-weather-cabin-filter",
    name: "Cabin Air Filter",
    brand: "Denso",
    category: "Filters",
    sku: "DEN-CAB-551",
    partNumber: "CAB-551",
    description: "Pleated cabin filter that helps reduce pollen, dust, and odors for a cleaner cabin environment.",
    shortDescription: "Improved cabin air quality for all seasons.",
    price: 28,
    originalPrice: 38,
    stock: 58,
    rating: 4.7,
    reviewCount: 137,
    warranty: "1 year",
    material: "Activated carbon + paper",
    dimensions: "240 x 170 x 30 mm",
    weight: "0.28 kg",
    countryOfOrigin: "Japan",
    badge: "Cabin Care",
    featured: false,
    newArrival: false,
    images: [
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "Denso",
      PartNumber: "CAB-551",
      Material: "Activated carbon + paper",
      Dimensions: "240 x 170 x 30 mm",
      Weight: "0.28 kg",
      Warranty: "1 year",
      Country: "Japan"
    },
    compatibleVehicles: [
      { make: "Mahindra", model: "XUV700", year: "2021-2024", engine: "2.2L Diesel" },
      { make: "Toyota", model: "Innova Crysta", year: "2019-2024", engine: "2.8L Diesel" }
    ]
  },
  {
    id: "p23",
    slug: "ceramic-coating-kit",
    name: "Ceramic Coating Kit",
    brand: "3M",
    category: "Exterior Accessories",
    sku: "3M-CER-600",
    partNumber: "CER-600",
    description: "Paint protection kit that enhances gloss and improves resistance to water spots and dirt build-up.",
    shortDescription: "Protect your paint and keep it glossy.",
    price: 92,
    originalPrice: 120,
    stock: 27,
    rating: 4.5,
    reviewCount: 69,
    warranty: "1 year",
    material: "Silica ceramic",
    dimensions: "1 x 100 ml kit",
    weight: "0.42 kg",
    countryOfOrigin: "USA",
    badge: "Care Kit",
    featured: false,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "3M",
      PartNumber: "CER-600",
      Material: "Silica ceramic",
      Dimensions: "1 x 100 ml kit",
      Weight: "0.42 kg",
      Warranty: "1 year",
      Country: "USA"
    },
    compatibleVehicles: [
      { make: "BMW", model: "5 Series", year: "2020-2024", engine: "3.0L Petrol" },
      { make: "Audi", model: "A4", year: "2019-2024", engine: "2.0L TFSI" }
    ]
  },
  {
    id: "p24",
    slug: "performance-air-intake",
    name: "Performance Air Intake Kit",
    brand: "K&N",
    category: "Engine Parts",
    sku: "KNA-AIR-800",
    partNumber: "AIR-800",
    description: "High-flow intake system that improves airflow and enhances throttle response in performance driving.",
    shortDescription: "Boost engine breathing with a better intake path.",
    price: 198,
    originalPrice: 248,
    stock: 9,
    rating: 4.8,
    reviewCount: 96,
    warranty: "2 years",
    material: "Aluminum + cotton filter",
    dimensions: "420 x 210 x 180 mm",
    weight: "1.9 kg",
    countryOfOrigin: "USA",
    badge: "Performance",
    featured: true,
    newArrival: true,
    images: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80"
    ],
    specifications: {
      Brand: "K&N",
      PartNumber: "AIR-800",
      Material: "Aluminum + cotton filter",
      Dimensions: "420 x 210 x 180 mm",
      Weight: "1.9 kg",
      Warranty: "2 years",
      Country: "USA"
    },
    compatibleVehicles: [
      { make: "Ford", model: "Mustang", year: "2018-2024", engine: "2.3L EcoBoost" },
      { make: "Jeep", model: "Wrangler", year: "2017-2024", engine: "2.0L Turbo" }
    ]
  }
];

export const featuredProducts = products.filter((product) => product.featured);
export const newArrivals = products.filter((product) => product.newArrival);

export const reviews = [
  { id: "r1", name: "Amit Sharma", rating: 5, comment: "Excellent fit and genuine quality. My brake pads feel smooth and quiet even on long highway drives.", product: "Bosch Ceramic Brake Pads" },
  { id: "r2", name: "Priya Nair", rating: 5, comment: "Battery arrived fully charged and started instantly in cold weather. Great value for money.", product: "Exide Premium Car Battery" },
  { id: "r3", name: "Rohit Jain", rating: 4, comment: "The LED headlights are brighter than stock and the installation was straightforward. Very happy.", product: "Philips LED Headlight Kit" }
];
