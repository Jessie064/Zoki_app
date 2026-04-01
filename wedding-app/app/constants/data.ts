/**
 * data.ts
 * ─────────────────────────────────────────────────────
 * All static / mock data for the app.
 * Keep data separate from UI so screens stay clean.
 */

// ── 80 Cebu City Barangays ──────────────────────────
export const BARANGAYS: string[] = [
  "Adlaon","Agsungot","Apas","Babag","Bacayan","Banilad","Basak Pardo",
  "Basak San Nicolas","Binaliw","Bonbon","Budla-an","Buhisan","Bulacao",
  "Buot-Taup","Busay","Calamba","Cambinocot","Capitol Site","Carreta",
  "Cogon Pardo","Cogon Ramos","Day-as","Duljo Fatima","Ermita","Guadalupe",
  "Guba","Hipodromo","Inayawan","Kalubihan","Kalunasan","Kamagayan",
  "Kamputhaw","Kasambagan","Kinasang-an","Labangon","Lahug","Langtad",
  "Lorega San Miguel","Lusaran","Luz","Mabini","Mabolo","Malubog",
  "Mambaling","Pahina Central","Pahina San Nicolas","Pamutan","Pardo",
  "Pari-an","Paril","Pasil","Pit-os","Poblacion Pardo","Pulangbato",
  "Pung-ol Sibugay","Punta Princesa","Quiot","Sambag I","Sambag II",
  "San Antonio","San Jose","San Nicolas Proper","San Roque","Santa Cruz",
  "Sapangdaku","Sawang Calero","Sinsin","Sirao","Suba","Sudlon I","Sudlon II",
  "T. Padilla","Tabunan","Tagbao","Talamban","Taptap","Tejero","Tinago",
  "Toong","Zapatera",
];

// ── Vendor type ──────────────────────────────────────
export type VendorCategory =
  | "Photographer"
  | "Decoration"
  | "Catering"
  | "Venue"
  | "Entertainment";

export interface Vendor {
  id: number;
  name: string;
  category: VendorCategory;
  location: string;
  emoji: string;
  rating: string;   // "4.5"
  reviews: number;
  price: string;    // "₱15,000"
  description: string;
}

export const VENDORS: Vendor[] = [
  {
    id: 0,
    name: "SilverLight Photography",
    category: "Photographer",
    location: "Lahug",
    emoji: "📷",
    rating: "4.5",
    reviews: 38,
    price: "₱15,000",
    description:
      "Award-winning wedding photography & videography. From prenuptial to reception, every magical moment preserved.",
  },
  {
    id: 1,
    name: "LensPro Studio",
    category: "Photographer",
    location: "Talamban",
    emoji: "📸",
    rating: "4.8",
    reviews: 52,
    price: "₱15,000",
    description:
      "Modern studio with cinematic wedding films. Full-day coverage with same-day edit available.",
  },
  {
    id: 2,
    name: "Belarosa Photography",
    category: "Photographer",
    location: "Mabolo",
    emoji: "🌸",
    rating: "4.7",
    reviews: 29,
    price: "₱18,000",
    description:
      "Romantic fine art wedding photography. Artistic approach to preserve your love story forever.",
  },
  {
    id: 3,
    name: "Bloom & Petal Florals",
    category: "Decoration",
    location: "Banilad",
    emoji: "💐",
    rating: "4.9",
    reviews: 41,
    price: "₱8,000",
    description:
      "Exquisite floral arrangements. Bouquets, centerpieces, and full venue décor tailored to your theme.",
  },
  {
    id: 4,
    name: "Grand Cebu Venue",
    category: "Venue",
    location: "Capitol Site",
    emoji: "🏛",
    rating: "4.8",
    reviews: 61,
    price: "₱25,000",
    description:
      "Elegant ballroom for up to 500 guests with full amenities, catering coordination, and event support.",
  },
  {
    id: 5,
    name: "Casa Fiesta Catering",
    category: "Catering",
    location: "Guadalupe",
    emoji: "🍽",
    rating: "4.7",
    reviews: 33,
    price: "₱350/head",
    description:
      "Award-winning Cebuano cuisine. Traditional and fusion menus for weddings of all sizes.",
  },
  {
    id: 6,
    name: "Harmony Strings Band",
    category: "Entertainment",
    location: "Lahug",
    emoji: "🎵",
    rating: "4.6",
    reviews: 22,
    price: "₱12,000",
    description:
      "Live band and acoustic entertainment. Jazz, OPM, and international songs for your special evening.",
  },
];

// ── Inquiry type ─────────────────────────────────────
export type InquiryStatus = "new" | "pending" | "confirmed";

export interface Inquiry {
  id: string;
  client: string;
  initials: string;
  message: string;
  date: string;
  event: string;
  guests: string;
  packageName: string;
  amount: string;
  status: InquiryStatus;
}

export const INQUIRIES: Inquiry[] = [
  {
    id: "ZK-2024-8841",
    client: "Maria Santos",
    initials: "MS",
    message: "Hi! I need a photographer for my wedding on Dec 14.",
    date: "Dec 14, 2024",
    event: "Wedding",
    guests: "150 pax",
    packageName: "Premium Full Day",
    amount: "₱18,000",
    status: "new",
  },
  {
    id: "ZK-2024-8842",
    client: "Andrea Reyes",
    initials: "AR",
    message: "Can I get a quote for 80 guests?",
    date: "Dec 20, 2024",
    event: "Wedding",
    guests: "80 pax",
    packageName: "Standard Half Day",
    amount: "₱12,000",
    status: "pending",
  },
  {
    id: "ZK-2024-8843",
    client: "Jose Miguel",
    initials: "JM",
    message: "We would like to book you for our debut!",
    date: "Dec 28, 2024",
    event: "Debut",
    guests: "120 pax",
    packageName: "Full Day Coverage",
    amount: "₱15,000",
    status: "confirmed",
  },
  {
    id: "ZK-2024-8844",
    client: "Carla Santos",
    initials: "CS",
    message: "Looking for prenuptial coverage.",
    date: "Jan 5, 2025",
    event: "Prenuptial",
    guests: "N/A",
    packageName: "Prenup Package",
    amount: "₱8,000",
    status: "new",
  },
  {
    id: "ZK-2024-8845",
    client: "Liza Cruz",
    initials: "LC",
    message: "Is December 22 still available?",
    date: "Dec 22, 2024",
    event: "Wedding",
    guests: "200 pax",
    packageName: "Premium Full Day",
    amount: "₱18,000",
    status: "new",
  },
  {
    id: "ZK-2024-8846",
    client: "Ramon dela Cruz",
    initials: "RD",
    message: "We need same day edit for our wedding.",
    date: "Jan 12, 2025",
    event: "Wedding",
    guests: "160 pax",
    packageName: "Premium + SDE",
    amount: "₱22,000",
    status: "pending",
  },
  {
    id: "ZK-2024-8847",
    client: "Patricia Sy",
    initials: "PS",
    message: "Is photobooth included in your package?",
    date: "Jan 18, 2025",
    event: "Wedding",
    guests: "100 pax",
    packageName: "Standard Package",
    amount: "₱15,000",
    status: "confirmed",
  },
];

// ── Checklist data ───────────────────────────────────
export interface ChecklistItem {
  task: string;
  subtitle: string;
  due: string;
  done: boolean;
}

export type ChecklistTab = "6m" | "3m" | "1m";

export const CHECKLIST_DATA: Record<ChecklistTab, ChecklistItem[]> = {
  "6m": [
    { task: "Book Ceremony Venue",  subtitle: "Reserve your dream venue early",       due: "6 mo", done: true },
    { task: "Hire Photographer",    subtitle: "Shortlist and book photo/video team",   due: "6 mo", done: true },
    { task: "Set Guest List",       subtitle: "Draft initial headcount",               due: "5 mo", done: false },
    { task: "Choose Wedding Theme", subtitle: "Colors, mood board, and style",         due: "5 mo", done: false },
    { task: "Hire Caterer",         subtitle: "Book catering and finalize menu",        due: "5 mo", done: false },
  ],
  "3m": [
    { task: "Send Invitations",   subtitle: "Mail or digital invites to guests", due: "3 mo", done: true },
    { task: "Dress Fitting",      subtitle: "Final fitting with tailor or boutique", due: "3 mo", done: true },
    { task: "Book Accommodation", subtitle: "Hotel blocks for out-of-town guests",  due: "2 mo", done: false },
    { task: "Finalize Menu",      subtitle: "Confirm headcount with caterer",         due: "2 mo", done: false },
  ],
  "1m": [
    { task: "Final Venue Walk-Through", subtitle: "Visit with your coordinator",         due: "3 wk", done: false },
    { task: "Pick Up Wedding Rings",    subtitle: "Collect from jeweler",                due: "2 wk", done: false },
    { task: "Rehearsal Dinner",         subtitle: "Confirm all bridal party details",    due: "1 wk", done: false },
    { task: "Confirm All Vendors",      subtitle: "Final check-in with every supplier",  due: "1 wk", done: false },
  ],
};
