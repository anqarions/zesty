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
  label: string;
  image: string;
}

export const categories: Category[] = [
  { label: "Furniture", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=85" },
  { label: "Kitchen", image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=600&q=85" },
  { label: "Home decor", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=85" },
  { label: "Electronics", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=85" },
  { label: "Outdoor", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=600&q=85" },
  { label: "Storage", image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=85" },
];

export const products: Product[] = [
  {
    id: "luna-lounge-chair",
    name: "Luna lounge chair",
    category: "Furniture",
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
    category: "Home decor",
    price: 38,
    oldPrice: 49,
    tag: "New",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=90",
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
    category: "Kitchen",
    price: 84,
    oldPrice: 110,
    tag: "Save $26",
    image: "https://images.unsplash.com/photo-1584990347449-a4b2d0396d85?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1584990347449-a4b2d0396d85?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=900&q=90",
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
    category: "Furniture",
    price: 69,
    oldPrice: 89,
    tag: "Everyday value",
    image: "https://images.unsplash.com/photo-1532372320572-cda25653a694?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1532372320572-cda25653a694?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=90",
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
    category: "Electronics",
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
    id: "solis-patio-bistro-set",
    name: "Solis patio bistro set",
    category: "Outdoor",
    price: 149,
    oldPrice: 189,
    tag: "Save $40",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Weather-resistant foldable steel table and two slatted chairs made for balconies, porches, and sunny backyard mornings.",
    dimensions: 'Table: 24" Dia × 28" H · 2 Chairs',
    material: "UV-resistant powder-coated steel",
    rating: 4.7,
    reviewCount: 73,
    colors: ["Sunburst Yellow", "Forest Green", "Navy"],
    highlights: [
      "Folds flat for winter storage",
      "Rust-proof outdoor finish",
      "No assembly required",
    ],
    inStock: true,
  },
  {
    id: "kubo-modular-bins",
    name: "Kubo modular storage bins",
    category: "Storage",
    price: 34,
    oldPrice: 44,
    tag: "20% off",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Set of 3 stackable, lidded organizer bins with bamboo tops and recessed grip handles. Built to tame closets, pantries, and playrooms.",
    dimensions: '14" L × 10" W × 7" H (each)',
    material: "Recycled matte polypropylene & natural bamboo lids",
    rating: 4.9,
    reviewCount: 196,
    colors: ["Cloud White", "Ocean Blue", "Warm Gray"],
    highlights: [
      "Stackable flush-fit bamboo lids",
      "Includes 6 erasable label clips",
      "BPA-free & moisture resistant",
    ],
    inStock: true,
  },
  {
    id: "aero-kettle-pour",
    name: "Aero gooseneck kettle",
    category: "Kitchen",
    price: 58,
    oldPrice: 74,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=900&q=90",
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=90",
    ],
    description:
      "Precision electric pour-over kettle with variable temperature control, 60-minute hold mode, and balanced gooseneck spout.",
    dimensions: '0.9L capacity · 1200W quick boil',
    material: "304 stainless steel & matte walnut handle",
    rating: 4.9,
    reviewCount: 164,
    colors: ["Matte Black", "Cream", "Cobalt"],
    highlights: [
      "Degree-by-degree temperature dial (104°F–212°F)",
      "Auto shut-off & boil-dry protection",
      "Built-in brew stopwatch",
    ],
    inStock: true,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
