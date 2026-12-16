export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  tag: string;
  image: string;
  gallery: string[];
  description: string;
  dimensions: string;
  material: string;
  rating: number;
  reviewCount: number;
  colors: string[];
  highlights: string[];
  inStock: boolean;
}

export interface Category {
  number: string;
  label: string;
  description: string;
  image: string;
}

export const categories: Category[] = [
  {
    number: "01",
    label: "Electronics & Technology",
    description: "Smartphones, laptops, computers, gadgets and accessories.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=85",
  },
  {
    number: "02",
    label: "Grocery & Essentials",
    description: "Fruits, vegetables, dairy, meat and household essentials.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=85",
  },
  {
    number: "03",
    label: "Food & Beverages",
    description: "Restaurants, fast food, snacks, bakery and drinks.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=85",
  },
  {
    number: "04",
    label: "Fashion & Apparel",
    description: "Clothing, footwear, bags, watches and accessories.",
    image: "https://images.unsplash.com/photo-1483985988635-76728e1935b8?auto=format&fit=crop&w=600&q=85",
  },
  {
    number: "05",
    label: "Furniture & Home",
    description: "Furniture, home decor, lighting and kitchenware.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=85",
  },
  {
    number: "06",
    label: "Beauty & Personal Care",
    description: "Skincare, cosmetics, fragrances and grooming.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=85",
  },
  {
    number: "07",
    label: "Sports & Outdoors",
    description: "Fitness equipment, sportswear and outdoor gear.",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=85",
  },
  {
    number: "08",
    label: "Baby, Kids & Toys",
    description: "Baby products, toys, clothing and educational items.",
    image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=600&q=85",
  },
  {
    number: "09",
    label: "Automotive & Mobility",
    description: "Car accessories, motorcycle parts and vehicle equipment.",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=85",
  },
  {
    number: "10",
    label: "Books, Stationery & Education",
    description: "Books, notebooks, office and educational supplies.",
    image: "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=600&q=85",
  },
  {
    number: "11",
    label: "Hardware & Industrial",
    description: "Tools, machinery, construction and electrical supplies.",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=85",
  },
  {
    number: "12",
    label: "Travel & Lifestyle",
    description: "Luggage, travel accessories and lifestyle products.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=85",
  },
];

export const products: Product[] = [
  {
    id: "luna-lounge-chair",
    name: "Luna lounge chair",
    category: "Furniture & Home",
    price: 129,
    oldPrice: 159,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Curved, supportive seating designed for reading corners and living rooms. High-density foam cushions paired with a solid ash frame built for everyday comfort.",
    dimensions: '29" W × 31" D × 30" H',
    material: "Woven bouclé upholstery, solid ash wood legs",
    rating: 4.8,
    reviewCount: 142,
    colors: ["Cream Bouclé", "Cobalt Blue", "Warm Ochre"],
    highlights: [
      "10-minute tool-free leg assembly",
      "Stain-resistant woven performance fabric",
      "30-day easy home trial & returns",
    ],
    inStock: true,
  },
  {
    id: "noma-table-lamp",
    name: "Noma table lamp",
    category: "Furniture & Home",
    price: 38,
    oldPrice: 49,
    tag: "New",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Warm, diffused ambient glow with a matte spun-metal shade and tactile rotary dimmer. Ideal for desks, nightstands, and cozy shelves.",
    dimensions: '10" Dia × 15.5" H',
    material: "Powder-coated aluminum & frosted glass diffuser",
    rating: 4.7,
    reviewCount: 89,
    colors: ["Matte Chalk", "Deep Navy", "Zesty Yellow"],
    highlights: [
      "3-stage touch dimmer with warm 2700K LED bulb included",
      "6 ft braided fabric cord",
      "Weighted non-slip base",
    ],
    inStock: true,
  },
  {
    id: "cove-cookware-set",
    name: "Cove cookware set",
    category: "Furniture & Home",
    price: 84,
    oldPrice: 110,
    tag: "Save $26",
    image: "https://images.unsplash.com/photo-1584990347449-a4b2d0396d85?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1584990347449-a4b2d0396d85?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "6-piece ceramic non-stick cookware set engineered for fast, even heating on gas, electric, and induction stovetops without PTFE or PFOA.",
    dimensions: '10" Fry Pan, 2.5qt Saucepan, 5qt Dutch Oven + Lids',
    material: "Heavy-gauge anodized aluminum with ceramic coating",
    rating: 4.9,
    reviewCount: 215,
    colors: ["Slate Blue", "Sage", "Charcoal"],
    highlights: [
      "Oven safe up to 450°F & dishwasher friendly",
      "Stay-cool riveted stainless steel handles",
      "Compatible with all cooktops including induction",
    ],
    inStock: true,
  },
  {
    id: "arc-side-table",
    name: "Arc side table",
    category: "Furniture & Home",
    price: 69,
    oldPrice: 89,
    tag: "Everyday value",
    image: "https://images.unsplash.com/photo-1532372320572-cda25653a694?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1532372320572-cda25653a694?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Compact architectural side table with a raised tray lip and lower magazine shelf. Slides neatly beside sofas or beds in tight spaces.",
    dimensions: '18" Dia × 21" H',
    material: "Bent birch veneer & powder-coated steel frame",
    rating: 4.6,
    reviewCount: 64,
    colors: ["Natural Birch", "Walnut", "Cobalt"],
    highlights: [
      "Raised rim keeps mugs and glasses secure",
      "Supports up to 45 lbs",
      "Wipes clean in seconds",
    ],
    inStock: true,
  },
  {
    id: "pulse-desk-speaker",
    name: "Pulse desk speaker",
    category: "Electronics & Technology",
    price: 79,
    oldPrice: 99,
    tag: "Top rated",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Rich room-filling wireless audio with crisp vocals and deep bass in a compact acoustic knit enclosure. Connects via Bluetooth 5.3 or USB-C.",
    dimensions: '7.5" W × 4.2" D × 4.8" H',
    material: "Recycled acoustic fabric & brushed aluminum",
    rating: 4.8,
    reviewCount: 118,
    colors: ["Graphite", "Cobalt Blue", "Sand"],
    highlights: [
      "18-hour battery life with USB-C fast charging",
      "Stereo pairing for two speakers",
      "Built-in speakerphone mic",
    ],
    inStock: true,
  },
  {
    id: "aero-usb-c-hub",
    name: "Aero laptop stand & hub",
    category: "Electronics & Technology",
    price: 54,
    oldPrice: 69,
    tag: "New",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Ergonomic aluminum laptop riser with an integrated 6-in-1 USB-C hub (4K HDMI, 100W PD pass-through, SD/TF, and dual USB-A ports).",
    dimensions: '10.2" W × 8.5" D × 2.1" H',
    material: "CNC-machined anodized aluminum",
    rating: 4.8,
    reviewCount: 94,
    colors: ["Space Gray", "Silver"],
    highlights: ["Folds flat for travel", "100W USB-C power delivery", "Non-slip silicone pads"],
    inStock: true,
  },
  {
    id: "harvest-produce-box",
    name: "Organic harvest produce box",
    category: "Grocery & Essentials",
    price: 29,
    oldPrice: 36,
    tag: "Fresh daily",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Curated weekly box of farm-fresh seasonal fruits, crisp vegetables, and kitchen staples packed chilled for same-day delivery.",
    dimensions: "12 lb family assortment",
    material: "100% locally sourced organic produce",
    rating: 4.9,
    reviewCount: 312,
    colors: ["Classic Mix", "Salad & Greens", "Fruit Heavy"],
    highlights: ["Picked within 24 hours of delivery", "Zero plastic packaging", "100% freshness guarantee"],
    inStock: true,
  },
  {
    id: "artisan-sourdough-bundle",
    name: "Artisan bakery & coffee bundle",
    category: "Food & Beverages",
    price: 24,
    oldPrice: 32,
    tag: "Save $8",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Fresh-baked country sourdough loaf, four butter croissants, and a 12oz bag of medium-roast single-origin whole bean coffee.",
    dimensions: "3-item morning bundle",
    material: "Organic stone-ground flour & Arabica beans",
    rating: 4.9,
    reviewCount: 178,
    colors: ["Whole Bean", "Drip Grind", "Espresso Grind"],
    highlights: ["Baked fresh every morning", "Small-batch roasted coffee", "Ready for same-day delivery"],
    inStock: true,
  },
  {
    id: "meridian-weekender-tote",
    name: "Meridian canvas weekender",
    category: "Fashion & Apparel",
    price: 64,
    oldPrice: 85,
    tag: "Trending",
    image: "https://images.unsplash.com/photo-1483985988635-76728e1935b8?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1483985988635-76728e1935b8?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Structured heavyweight organic cotton canvas bag with full-grain leather straps, padded 16-inch laptop sleeve, and trolley pass-through.",
    dimensions: '19" W × 13" H × 7.5" D',
    material: "18oz waxed cotton canvas & brass hardware",
    rating: 4.7,
    reviewCount: 109,
    colors: ["Navy", "Olive", "Sand"],
    highlights: ["Water-repellent exterior", "Fits airline under-seat dimensions", "Lifetime stitch warranty"],
    inStock: true,
  },
  {
    id: "sola-botanical-serum",
    name: "Sola vitamin C glow set",
    category: "Beauty & Personal Care",
    price: 42,
    oldPrice: 56,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Daily brightening skincare duo featuring 15% Vitamin C serum and barrier-repair hyaluronic moisturizer for all skin types.",
    dimensions: "30ml Serum + 50ml Cream",
    material: "Dermatologist tested, vegan & cruelty-free",
    rating: 4.8,
    reviewCount: 204,
    colors: ["Unscented", "Botanical Citrus"],
    highlights: ["Fragrance-free option available", "Recyclable glass dropper bottle", "30-day glow guarantee"],
    inStock: true,
  },
  {
    id: "solis-patio-bistro-set",
    name: "Solis fitness & patio gear",
    category: "Sports & Outdoors",
    price: 149,
    oldPrice: 189,
    tag: "Save $40",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Adjustable home training & outdoor activity kit with non-slip mat, resistance bands, and weather-resistant steel frame accessories.",
    dimensions: "Complete 5-piece kit",
    material: "Natural rubber & powder-coated steel",
    rating: 4.7,
    reviewCount: 73,
    colors: ["Sunburst Yellow", "Forest Green", "Navy"],
    highlights: ["Indoor & outdoor ready", "Compact carry strap included", "No assembly required"],
    inStock: true,
  },
  {
    id: "kubo-wooden-blocks",
    name: "Kubo wooden builder set",
    category: "Baby, Kids & Toys",
    price: 36,
    oldPrice: 48,
    tag: "Kid favorite",
    image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "60-piece Montessori-inspired solid beechwood building blocks with non-toxic water-based colors and a cotton drawstring storage bag.",
    dimensions: "60 blocks · Ages 2+",
    material: "FSC-certified beechwood & non-toxic paint",
    rating: 4.9,
    reviewCount: 158,
    colors: ["Primary Brights", "Pastel"],
    highlights: ["Smooth rounded safety edges", "Develops spatial & motor skills", "Includes canvas storage tote"],
    inStock: true,
  },
  {
    id: "apex-car-dash-mount",
    name: "Apex smart car charger & mount",
    category: "Automotive & Mobility",
    price: 39,
    oldPrice: 52,
    tag: "New",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "15W Qi2 magnetic wireless car charger and vibration-damped vent/dash mount with dual-port 45W USB-C car adapter included.",
    dimensions: "Universal fit · 360° swivel",
    material: "Anodized alloy & heat-resistant polycarbonate",
    rating: 4.8,
    reviewCount: 87,
    colors: ["Matte Black", "Carbon"],
    highlights: ["One-hand snap-on magnetic lock", "Includes 45W fast car adapter", "Fits all MagSafe & Qi2 phones"],
    inStock: true,
  },
  {
    id: "atelier-notebook-bundle",
    name: "Atelier hardcover notebook set",
    category: "Books, Stationery & Education",
    price: 26,
    oldPrice: 34,
    tag: "Everyday value",
    image: "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Set of 3 lay-flat thread-bound A5 notebooks with 120gsm fountain-pen friendly ivory paper, numbered pages, and brass rollerball pen.",
    dimensions: 'A5 (5.8" × 8.3") · 192 pages each',
    material: "120gsm acid-free paper & linen bookcloth",
    rating: 4.9,
    reviewCount: 141,
    colors: ["Cobalt & Yellow", "Charcoal", "Sage"],
    highlights: ["Zero ink bleed-through", "Dual ribbon bookmarks", "Includes solid brass pen"],
    inStock: true,
  },
  {
    id: "titan-cordless-drill-kit",
    name: "Titan 20V brushless drill kit",
    category: "Hardware & Industrial",
    price: 119,
    oldPrice: 149,
    tag: "Save $30",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Compact 20V brushless cordless drill/driver with two 2.0Ah lithium batteries, rapid charger, LED work light, and 32-piece bit case.",
    dimensions: "20V Max · 450 in-lbs torque",
    material: "Glass-filled nylon & all-metal 1/2\" chuck",
    rating: 4.9,
    reviewCount: 230,
    colors: ["Zesty Yellow / Black"],
    highlights: ["2-speed all-metal gearbox", "Includes 2 batteries & fast charger", "3-year tool warranty"],
    inStock: true,
  },
  {
    id: "nomad-carry-on-spinner",
    name: "Nomad hardshell carry-on",
    category: "Travel & Lifestyle",
    price: 139,
    oldPrice: 179,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Lightweight aerospace-grade polycarbonate carry-on suitcase with 360° Hinomoto silent wheels, TSA lock, and compression packing pad.",
    dimensions: '21.7" × 14.4" × 9.1" · 38L',
    material: "100% Makrolon polycarbonate shell",
    rating: 4.8,
    reviewCount: 184,
    colors: ["Cobalt Blue", "Matte Black", "Butter Yellow"],
    highlights: ["Fits overhead bins on major airlines", "Built-in TSA-approved combination lock", "5-year travel warranty"],
    inStock: true,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
