export type RestaurantCategory =
  | "All"
  | "Fine Dining"
  | "Wood-Fired & American"
  | "Direct Ordering"
  | "Multi-Cuisine Dining";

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
  liveUrl: string;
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
  subdomainUrl: "https://restaurants.ajaxdigitech.com",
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
  "Wood-Fired & American",
  "Direct Ordering",
  "Multi-Cuisine Dining",
];

export const RESTAURANT_PROJECTS: RestaurantProject[] = [
  {
    id: "al-faisal-mandi",
    index: "01",
    name: "Al Faisal Mandi",
    category: "Multi-Cuisine Dining",
    cuisine: "Authentic Halal Mandi & Italian Cuisine",
    location: "Sydney, Australia",
    year: "2026",
    summary:
      "Family-friendly hospitality platform uniting authentic Arabian Mandi and Italian dining across Sydney locations with a 60-second table booking flow.",
    challenge:
      "A dual-cuisine restaurant brand in Sydney needed to present generous Halal Mandi platters alongside Italian favorites while streamlining table bookings and occasion inquiries.",
    solution:
      "Delivered a rich food-photography hero with under-60-second reservation positioning, multi-location clarity, special offers, and private occasion booking pages.",
    image: "/images/al-faisal-mandi.png",
    imageAlt: "Live website screenshot of Al Faisal Mandi halal Arabian Mandi and Italian restaurant in Sydney",
    liveUrl: "https://alfaisalmandi.com.au/",
    tags: ["60s Table Booking", "Multi-Location", "Event Catering"],
    metrics: [
      { label: "Booking Promise", value: "< 60s" },
      { label: "Market", value: "Sydney, AU" },
      { label: "Live Domain", value: "alfaisalmandi.com.au" },
    ],
    deliverables: [
      "Full-Width Culinary Hero & Instant Table Booking",
      "Arabian Mandi & Italian Menu Presentation",
      "Special Offers & Multi-Location Finder",
      "Private Occasions & Family Dining Funnel",
    ],
    stack: ["WordPress", "Table Booking", "Local SEO", "Performance Tuning"],
    previewMockup: {
      eyebrow: "HALAL MANDI & ITALIAN CUISINE • SYDNEY",
      headline: "Sydney's Favourite Spot For Authentic Arabian Mandi & Italian dishes.",
      subline: "Book Your Table in Under 60 Seconds.",
      primaryAction: "Book Your Table",
      secondaryAction: "Explore Menus",
      highlights: [
        { label: "Under 60 Seconds", detail: "Fast reservation conversion right in the hero" },
        { label: "Dual Menu Craft", detail: "Showcasing both Arabian Mandi & Italian signatures" },
        { label: "Group Occasions", detail: "Dedicated family & event celebration flows" },
      ],
    },
  },
  {
    id: "sumi",
    index: "02",
    name: "Sumi",
    category: "Fine Dining",
    cuisine: "12-Seat Omakase & Sake Bar",
    location: "Capitol Hill, Seattle",
    year: "2026",
    summary:
      "Intimate dark-editorial omakase website built around twelve counter seats, split-screen culinary photography, and direct seat reservation conversion.",
    challenge:
      "A 12-seat omakase counter required a digital presence with the quiet discipline of the dining room itself — guiding guests straight to counter reservations without clutter.",
    solution:
      "Designed a high-contrast obsidian layout with vertical rail navigation, split-panel sushi imagery, and focused 'Reserve a Seat' and 'The Experience' paths.",
    image: "/images/sumi.png",
    imageAlt: "Live website screenshot of Sumi omakase and sake bar in Capitol Hill, Seattle",
    liveUrl: "https://sumi.ajaxdigitech.com/",
    tags: ["Omakase Counter", "Seat Reservation", "Editorial UI"],
    metrics: [
      { label: "Seating Format", value: "12 Seats" },
      { label: "Primary Action", value: "Reserve" },
      { label: "Live Domain", value: "sumi.ajaxdigitech.com" },
    ],
    deliverables: [
      "Custom Dark-Mode Hospitality Art Direction",
      "Vertical Rail Navigation (Counter, Omakase, Menu, Gallery)",
      "Direct Seat Reservation Funnel",
      "Mobile-Responsive Visual Gallery & Menu",
    ],
    stack: ["Custom Web Build", "Responsive UI", "Reservation Flow", "SEO"],
    previewMockup: {
      eyebrow: "OMAKASE • SAKE BAR • CAPITOL HILL, SEATTLE",
      headline: "Fish. Rice. Patience.",
      subline:
        "Twelve seats, one chef and a counter where every piece is placed in your hand the moment it's ready.",
      primaryAction: "Reserve a Seat",
      secondaryAction: "The Experience",
      highlights: [
        { label: "The Counter", detail: "Intimate 12-seat chef-led progression" },
        { label: "Omakase & Sake", detail: "Curated seasonal pairings and menu storytelling" },
        { label: "Direct Booking", detail: "Zero-friction reservation entry from every view" },
      ],
    },
  },
  {
    id: "alder-rye",
    index: "03",
    name: "Alder & Rye",
    category: "Wood-Fired & American",
    cuisine: "Wood-Fired American Kitchen",
    location: "South Congress, Austin",
    year: "2026",
    summary:
      "Warm editorial supper-house flagship showcasing Texas beef, Gulf seafood, and seasonal farm produce with immediate table booking and hours visibility.",
    challenge:
      "Diners searching on South Congress needed instant clarity on nightly hours, location, and live table availability alongside an authentic wood-fired atmosphere.",
    solution:
      "Crafted a full-bleed dining table hero with serif editorial typography, 'Book a Table' and 'See the Menu' actions, and a bottom utility strip for hours and address.",
    image: "/images/alder-rye.png",
    imageAlt: "Live website screenshot of Alder & Rye wood-fired kitchen in Austin, Texas",
    liveUrl: "https://alder-rye.ajaxdigitech.com/",
    tags: ["Table Reservations", "Full-Bleed Hero", "Local Info Bar"],
    metrics: [
      { label: "Service Window", value: "5–10 PM" },
      { label: "Guest Rating", value: "4.9 ★" },
      { label: "Live Domain", value: "alder-rye.ajaxdigitech.com" },
    ],
    deliverables: [
      "Editorial Serif & Sans Typography System",
      "Above-the-Fold Booking & Menu CTAs",
      "Hours, Street Address & Guest Rating Strip",
      "Story, Menu & Gallery Architecture",
    ],
    stack: ["Custom Web Build", "Editorial Typography", "Booking CTA", "Local SEO"],
    previewMockup: {
      eyebrow: "WOOD-FIRED KITCHEN • SOUTH CONGRESS, AUSTIN",
      headline: "Supper, the slow way.",
      subline:
        "Everything we cook touches fire. Texas beef, Gulf fish and whatever the farms down the road couldn't stop growing this week.",
      primaryAction: "Book a Table",
      secondaryAction: "See the Menu",
      highlights: [
        { label: "Tonight", detail: "Open 5 – 10 pm on South Congress Ave" },
        { label: "Wood-Fired Menu", detail: "Texas beef, Gulf seafood & local farm produce" },
        { label: "4.9 on Google", detail: "Social proof surfaced right below the fold" },
      ],
    },
  },
  {
    id: "calle-sol",
    index: "04",
    name: "Calle Sol",
    category: "Direct Ordering",
    cuisine: "Taqueria & Mezcal Bar",
    location: "Silver Lake, Los Angeles",
    year: "2026",
    summary:
      "Bold high-energy taqueria and mezcal bar storefront engineered for fast pickup ordering, patio bookings, and weekly Taco Tuesday promotions.",
    challenge:
      "A high-volume neighborhood taqueria needed a vibrant personality-driven site that puts 'Order Pickup' front and center without sacrificing mobile speed.",
    solution:
      "Built a sunlit editorial layout with oversized display typography, tactile photo card stack, promotional callout badge, and instant pickup/menu actions.",
    image: "/images/calle-sol.png",
    imageAlt: "Live website screenshot of Calle Sol taqueria and mezcal bar in Silver Lake, Los Angeles",
    liveUrl: "https://calle-sol.ajaxdigitech.com/",
    tags: ["Direct Pickup", "Promotional Badges", "Mobile-First"],
    metrics: [
      { label: "Primary Funnel", value: "Pickup" },
      { label: "Promo Feature", value: "$3 Taco Tue" },
      { label: "Live Domain", value: "calle-sol.ajaxdigitech.com" },
    ],
    deliverables: [
      "High-Contrast Brand & Display Typography",
      "Direct 'Order Pickup' & 'See the Menu' Flow",
      "Visual Dish Collage & Weekly Special Callouts",
      "Patio Dining & Vibes Showcase",
    ],
    stack: ["Custom Web Build", "Pickup Ordering", "Brand Identity", "Mobile UX"],
    previewMockup: {
      eyebrow: "SILVER LAKE • LOS ANGELES",
      headline: "Tacos. Mezcal. Sunshine.",
      subline:
        "Street-style tacos on hand-pressed tortillas, guac made to order and margaritas with real lime. Pull up a patio seat.",
      primaryAction: "Order Pickup",
      secondaryAction: "See the Menu",
      highlights: [
        { label: "Pickup Ordering", detail: "Direct order button anchored in header & hero" },
        { label: "Taco Tuesday", detail: "High-visibility promo badge built into hero cards" },
        { label: "Patio & Mezcal", detail: "Dedicated Vibes & Visit sections for foot traffic" },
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
    caption: "Frictionless table booking & counter seat reservation flows",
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
