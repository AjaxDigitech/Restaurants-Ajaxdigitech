export type RestaurantCategory =
  | "All"
  | "Fine Dining"
  | "Steakhouse & Lounge"
  | "Brasserie & Wine"
  | "Direct Ordering";

export interface RestaurantMetric {
  label: string;
  value: string;
}

export interface RestaurantProject {
  id: string;
  index: string;
  name: string;
  category: Exclude<RestaurantCategory, "All">;
  cuisine: string;
  location: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  image: string;
  imageAlt: string;
  liveUrl?: string;
  tags: string[];
  metrics: RestaurantMetric[];
  deliverables: string[];
  stack: string[];
  previewMockup: {
    eyebrow: string;
    headline: string;
    subline: string;
    primaryAction: string;
    secondaryAction: string;
    highlights: { label: string; detail: string }[];
  };
}

export const SITE_CONFIG = {
  brandName: "Ajax Digitech",
  subdomainUrl: "https://restraunts.ajaxdigitech.com",
  mainSiteUrl: "https://ajaxdigitech.com",
  announcement: "Premium Web Development & Digital Marketing Agency",
  email: "connect@ajaxdigitech.com",
  phone: "+1 (954) 999-7703",
  phoneHref: "tel:+19549997703",
  hours: "Mon–Fri, 9:00–18:00 EST.",
  socials: {
    linkedin: "https://www.linkedin.com/company/ajaxdigitech",
    instagram: "https://www.instagram.com/ajaxdigitech",
    x: "https://x.com/ajaxdigitech",
  },
} as const;

export const PORTFOLIO_CATEGORIES: RestaurantCategory[] = [
  "All",
  "Fine Dining",
  "Brasserie & Wine",
  "Steakhouse & Lounge",
  "Direct Ordering",
];

export const RESTAURANT_PROJECTS: RestaurantProject[] = [
  {
    id: "kurogane-omakase",
    index: "01",
    name: "Kurogane Omakase",
    category: "Fine Dining",
    cuisine: "14-Seat Kaiseki & Edomae Tasting Counter",
    location: "SoHo, New York",
    year: "2026",
    summary:
      "Dark-room editorial architecture engineered around timed tasting-counter releases, private buyout inquiries, and seasonal fish provenance stories.",
    challenge:
      "A 14-seat omakase room relied on a rigid third-party template that diluted Michelin-caliber dining perception and buried private chef buyout inquiries behind four sub-menus.",
    solution:
      "We designed an obsidian editorial flagship with direct Tock seat-release synchronization, interactive seasonal course previews, and a streamlined one-screen concierge buyout flow.",
    image: "/images/kurogane-omakase.jpg",
    imageAlt:
      "Artisanal nigiri served on dark chiseled slate stone over a charred cedar counter with brushed silver chopsticks",
    // Set liveUrl: "https://your-client-restaurant.com" to display an external "Visit Live Site" link in the preview modal
    tags: ["Tock Seat Releases", "Tasting Menu CMS", "Private Buyout Funnel"],
    metrics: [
      { label: "Private Dining Inquiries", value: "+142%" },
      { label: "First Contentful Paint", value: "0.7s" },
      { label: "Waitlist Fill Rate", value: "99.4%" },
    ],
    deliverables: [
      "Bespoke Art Direction & Editorial Copywriting",
      "Real-Time Tock Release Countdown & Seat Widget",
      "Seasonal Omakase & Sake Pairing Archive",
      "Structured Michelin & Local Culinary Schema",
    ],
    stack: ["Next.js", "Tailwind CSS", "Tock Embed API", "Sanity CMS"],
    previewMockup: {
      eyebrow: "/// COUNTER SEATINGS • TWO NIGHTLY RELEASES",
      headline: "Eighteen courses cut to order on aged hinoki.",
      subline:
        "Reservations open on the first of each month at 10:00 EST for counter and private tatami seatings.",
      primaryAction: "Reserve Counter",
      secondaryAction: "View Seasonal Progression",
      highlights: [
        { label: "18:00 & 20:45", detail: "Two intimate nightly counter seatings" },
        { label: "Toyosu Direct", detail: "Nightly air-freighted seasonal line-caught fish" },
        { label: "Private Buyout", detail: "Up to 14 guests with custom sommelier pairing" },
      ],
    },
  },
  {
    id: "osteria-vespera",
    index: "02",
    name: "Osteria Vespera",
    category: "Brasserie & Wine",
    cuisine: "Wood-Fired Piedmontese & Natural Wine Bar",
    location: "Coconut Grove, Miami",
    year: "2026",
    summary:
      "Accessible HTML wine cellar index and Resy table architecture turning late-night neighborhood searches into high-margin sommelier pairings.",
    challenge:
      "Guests on mobile struggled to pinch-zoom 12-page PDF wine and pasta menus, causing high bounce rates on Friday evenings and missed cellar pre-orders.",
    solution:
      "Replaced static PDFs with an instant-filter cellar & daily pasta board backed by CMS controls, Resy priority table routing, and neighborhood Google Pack SEO.",
    image: "/images/osteria-vespera.jpg",
    imageAlt:
      "Hand-rolled tagliolini topped with shaved black truffle beside a crystal glass of Nebbiolo wine on slate",
    tags: ["Interactive Wine Cellar", "Resy Routing", "Local SEO"],
    metrics: [
      { label: "Direct Table Bookings", value: "+68%" },
      { label: "Mobile Bounce Reduction", value: "-54%" },
      { label: "Lighthouse SEO Score", value: "100/100" },
    ],
    deliverables: [
      "Zero-PDF Filterable Menu & Sommelier Cellar List",
      "Resy Table Availability & Bar Walk-In Status",
      "Private Cellar Vault Inquiry Flow",
      "Menu & Restaurant JSON-LD Structured Data",
    ],
    stack: ["Next.js", "TypeScript", "Resy API", "Edge Caching"],
    previewMockup: {
      eyebrow: "/// PASTA LAB & SUBTERRANEAN CELLAR",
      headline: "Hand-cut tajarin, Nebbiolo by the glass, open hearth.",
      subline:
        "Daily extruded heritage grain pasta and 420 low-intervention Piedmont & Etna bottles poured until midnight.",
      primaryAction: "Book a Table",
      secondaryAction: "Explore Wine Cellar",
      highlights: [
        { label: "420+ Labels", detail: "Searchable cellar by region, vintage & pairing" },
        { label: "Live Menu Sync", detail: "Front-of-house updates sell-outs in 10 seconds" },
        { label: "Cellar Vault", detail: "Private chef dinners for 8 to 22 guests" },
      ],
    },
  },
  {
    id: "fuego-brasa",
    index: "03",
    name: "Fuego & Brasa",
    category: "Steakhouse & Lounge",
    cuisine: "Dry-Aged Open-Hearth Steakhouse & Mezcaleria",
    location: "Brickell, Miami",
    year: "2025",
    summary:
      "High-ticket corporate buyout and VIP bottle-service platform unifying multi-room dining reservations with automated event deposits.",
    challenge:
      "Corporate dining inquiries were handled manually over scattered email threads, losing weekend private room deposits to faster competing hospitality groups.",
    solution:
      "Engineered a sharp architectural private dining configurator with SevenRooms sync, dry-aging locker previews, and instant deposit workflows.",
    image: "/images/fuego-brasa.jpg",
    imageAlt:
      "Charred dry-aged tomahawk ribeye on dark basalt stone beside brushed steel carving utensils and hearth embers",
    tags: ["SevenRooms Sync", "Private Event Portal", "VIP Locker Club"],
    metrics: [
      { label: "Private Events Pipeline", value: "$48K/mo" },
      { label: "Corporate Booking Speed", value: "3.1x" },
      { label: "Mobile Speed Index", value: "0.9s" },
    ],
    deliverables: [
      "Interactive Private Room Capacity & Menu Builder",
      "SevenRooms Dining Room & Mezcal Lounge Routing",
      "Dry-Age Reserve & Sommelier Cut Guide",
      "Executive Concierge SMS & CRM Webhook Sync",
    ],
    stack: ["Next.js", "SevenRooms", "Tailwind CSS", "Stripe Deposits"],
    previewMockup: {
      eyebrow: "/// LIVE-FIRE HEARTH • MEZCALERIA",
      headline: "45-day Prime cuts over white oak embers.",
      subline:
        "Main dining room, hidden agave tasting lounge, and three soundproofed private vaults in the heart of Brickell.",
      primaryAction: "Reserve Dining Room",
      secondaryAction: "Plan Private Event",
      highlights: [
        { label: "Three Vaults", detail: "Dedicated audio-visual suites for 12–60 guests" },
        { label: "Agave Program", detail: "95 artisanal mezcals curated by glass or flight" },
        { label: "Instant Proposals", detail: "Downloadable per-guest prix-fixe specifications" },
      ],
    },
  },
  {
    id: "saffron-salt",
    index: "04",
    name: "Saffron & Salt",
    category: "Direct Ordering",
    cuisine: "Coastal Mediterranean & Raw Bar",
    location: "Coral Gables, FL",
    year: "2025",
    summary:
      "Commission-free direct online ordering and seasonal catch flagship built to reclaim profit margin from third-party delivery apps.",
    challenge:
      "Third-party marketplaces were capturing 28–30% commission on takeout orders while presenting the restaurant in an undifferentiated feed.",
    solution:
      "Built an editorial Toast-integrated native ordering storefront with SMS reorder links, dynamic catch-of-the-day updates, and branded loyalty capture.",
    image: "/images/saffron-salt.jpg",
    imageAlt:
      "Seared sea bass with saffron emulsion plated on matte black stoneware with silver spoon on dark slate",
    tags: ["Direct Ordering", "Toast POS Sync", "Margin Recovery"],
    metrics: [
      { label: "App Commission Saved", value: "-42%" },
      { label: "Repeat Direct Orders", value: "+89%" },
      { label: "Avg. Ticket Lift", value: "+24%" },
    ],
    deliverables: [
      "Commission-Free Branded Takeout & Curbside Flow",
      "Real-Time Toast POS Menu & Modifier Sync",
      "Daily Raw Bar & Mediterranean Catch Board",
      "Neighborhood Local Pack & Schema Optimization",
    ],
    stack: ["Next.js", "Toast POS API", "Tailwind CSS", "Analytics"],
    previewMockup: {
      eyebrow: "/// MEDITERRANEAN COASTAL KITCHEN",
      headline: "Line-caught branzino, saffron broth, zero delivery markups.",
      subline:
        "Dine overlooking the courtyard or order directly from our kitchen with exact prep-time tracking.",
      primaryAction: "Order Direct",
      secondaryAction: "Reserve Patio",
      highlights: [
        { label: "Zero Markups", detail: "In-house pricing preserved on every direct order" },
        { label: "Live Kitchen Prep", detail: "Real-time pickup countdown synced with Toast" },
        { label: "Family Feasts", detail: "One-tap curated dinner packages for four" },
      ],
    },
  },
  {
    id: "maison-verre",
    index: "05",
    name: "Maison Verre",
    category: "Brasserie & Wine",
    cuisine: "All-Day French Brasserie, Patisserie & Espresso Bar",
    location: "West Village, New York",
    year: "2026",
    summary:
      "Dual-mode day-to-night digital experience uniting morning viennoiserie pre-order drops with candlelit evening brasserie table bookings.",
    challenge:
      "Morning bakery regulars and evening steak-frites diners needed distinct booking and pre-order journeys without fragmenting the brand across two domains.",
    solution:
      "Created an adaptive single-domain web flagship with morning/evening service modes, pre-order pastry allocation drops, and catering ledger automation.",
    image: "/images/maison-verre.jpg",
    imageAlt:
      "Flaky golden croissants on matte charcoal stoneware beside a brushed silver espresso demitasse on dark marble",
    tags: ["Pastry Pre-Orders", "Day/Night Architecture", "Catering Portal"],
    metrics: [
      { label: "Weekly Direct Pre-Orders", value: "2,400+" },
      { label: "Checkout Completion", value: "4.2x" },
      { label: "Catering Lead Volume", value: "+118%" },
    ],
    deliverables: [
      "Scheduled Morning Viennoiserie & Espresso Drop Storefront",
      "Evening Brasserie Reservation & Prix-Fixe Showcase",
      "Executive Office & Shoot Catering Request Engine",
      "Sub-Second Image Optimization & Motion System",
    ],
    stack: ["Next.js", "Square Orders API", "OpenTable", "TypeScript"],
    previewMockup: {
      eyebrow: "/// BOULANGERIE 07:30 • BRASSERIE 17:30",
      headline: "Laminated butter by morning. Burgundy & brass by night.",
      subline:
        "Reserve limited weekend pastry boxes ahead of sell-out or claim a marble booth for late dinner.",
      primaryAction: "Pre-Order Pastry Box",
      secondaryAction: "Book Dinner",
      highlights: [
        { label: "Timed Bake Drops", detail: "Live batch inventory preventing morning sell-out queues" },
        { label: "After-Hours Switch", detail: "Interface transitions seamlessly for evening service" },
        { label: "Studio Catering", detail: "Automated morning pastry & coffee box scheduling" },
      ],
    },
  },
];

export interface HospitalityStat {
  title: string;
  headline: string;
  caption: string;
}

export const STATS_ITEMS: HospitalityStat[] = [
  {
    title: "01 / DIRECT RESERVATIONS",
    headline: "Reservation-First Architecture",
    caption: "Frictionless Resy, Tock, OpenTable & SevenRooms guest flows",
  },
  {
    title: "02 / MARGIN PROTECTION",
    headline: "Commission-Free Ordering",
    caption: "Convert delivery-app regulars into direct high-margin repeat diners",
  },
  {
    title: "03 / MOBILE VELOCITY",
    headline: "Sub-Second Menu Clarity",
    caption: "Accessible HTML menus built for guests searching on the move",
  },
];

export interface CapabilityItem {
  index: string;
  id: string;
  title: string;
  summary: string;
  tags: string[];
  iconName: "utensils" | "calendar" | "book-open" | "shopping-bag" | "search";
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: "01",
    id: "custom-design",
    title: "Bespoke Hospitality Web Design",
    summary:
      "Editorial digital flagships calibrated to match your dining room's lighting, plating craft, and price tier — built from scratch without generic restaurant templates.",
    tags: ["Art Direction", "Dark & Light Modes", "Brand Systems"],
    iconName: "utensils",
  },
  {
    index: "02",
    id: "reservations-events",
    title: "Reservations & Private Dining Funnels",
    summary:
      "Zero-friction booking paths integrated directly with Resy, OpenTable, Tock, or SevenRooms, paired with high-converting private event and buyout inquiry builders.",
    tags: ["Resy / Tock / SevenRooms", "Buyout Portals", "Automated Deposits"],
    iconName: "calendar",
  },
  {
    index: "03",
    id: "interactive-menus",
    title: "Interactive HTML Menus & Multi-Location CMS",
    summary:
      "Instant, crawlable menus that never trap mobile guests in unclickable PDFs — featuring dietary tags, sommelier cellar filters, and ten-second staff updates.",
    tags: ["Zero-PDF Menus", "Allergen Filtering", "Multi-Unit Control"],
    iconName: "book-open",
  },
  {
    index: "04",
    id: "direct-ordering",
    title: "Commission-Free Direct Ordering",
    summary:
      "Native takeout, curbside, and catering checkout synced directly with Toast or Square POS to recapture the 25–30% margin surrendered to third-party marketplaces.",
    tags: ["Toast & Square Sync", "Catering Checkout", "VIP Reordering"],
    iconName: "shopping-bag",
  },
  {
    index: "05",
    id: "hospitality-seo",
    title: "Local Culinary SEO & Schema Engineering",
    summary:
      "Structured Restaurant, Menu, and Event JSON-LD paired with neighborhood keyword architecture so high-intent diners find your table before third-party aggregators.",
    tags: ["Google Pack Dominance", "Menu Schema", "Core Web Vitals"],
    iconName: "search",
  },
];

export interface ProcessStep {
  index: string;
  timeframe: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    timeframe: "Week 01",
    title: "Hospitality Audit & Conversion Mapping",
    description:
      "We analyze where your current site leaks reservations, private dining inquiries, and direct orders across mobile, local search, and POS flows.",
  },
  {
    index: "02",
    timeframe: "Week 02",
    title: "Culinary Art Direction & Menu Architecture",
    description:
      "Custom editorial layouts, dish photography treatment, crisp menu typography, and reservation/ordering UX tailored to your dining concept.",
  },
  {
    index: "03",
    timeframe: "Week 03",
    title: "Engineering, POS & Booking Integrations",
    description:
      "Next.js build with sub-second page speeds, live Resy/Tock/OpenTable embeds, Toast/Square direct ordering hooks, and CMS menu editing.",
  },
  {
    index: "04",
    timeframe: "Week 04",
    title: "Local SEO Schema & Opening Launch",
    description:
      "Full Google Business alignment, structured Restaurant & Menu schema validation, analytics goal tracking, and zero-downtime deployment.",
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    title: "Atmosphere Before Arrival",
    detail: "82% of first-time diners evaluate a restaurant's website before booking a table.",
    iconName: "sparkles" as const,
  },
  {
    title: "Zero PDF Friction",
    detail: "Instant, legible mobile menus that convert neighborhood searches into seated covers.",
    iconName: "smartphone" as const,
  },
  {
    title: "Direct Revenue Ownership",
    detail: "Shift regulars from 30%-commission delivery platforms onto your own domain.",
    iconName: "trending-up" as const,
  },
];
