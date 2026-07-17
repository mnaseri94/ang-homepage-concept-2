export const navigation = [
  { label: "Products", href: "#products" },
  { label: "Applications", href: "#applications" },
  { label: "Manufacturing", href: "#manufacturing" },
  { label: "Resources", href: "#resources" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export type Pillar = {
  id: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  image: string;
  imageAlt: string;
};

// The three large "discover" tiles — mirrors Arpa's Collections / Finishes /
// Technologies blocks, reworked around ANG's own product logic.
export const pillars: Pillar[] = [
  {
    id: "panels",
    title: "Decorative Panels",
    description:
      "Lux Panel, PVC-based boards, PET laminated MDF and HPL countertops for cabinetry and furniture.",
    cta: "Discover the panels",
    href: "#products",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Decorative panel surface used in bathroom furniture, placeholder photography",
  },
  {
    id: "finishes",
    title: "Finishes & Colours",
    description:
      "Decorative film, gloss and marble-effect finishes across the ANG colour collections.",
    cta: "Discover the finishes",
    href: "#resources",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Marble-effect panel finish detail, placeholder photography",
  },
  {
    id: "technologies",
    title: "Core Technologies",
    description:
      "Extrusion, co-extrusion and lamination processes behind every ANG panel core.",
    cta: "Discover manufacturing",
    href: "#manufacturing",
    image:
      "https://images.unsplash.com/photo-1565043666747-69f6646db940?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Panel production line, placeholder photography",
  },
];

export type FocusItem = {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
};

// "Focus on" editorial cards — short feature spotlights, not invented news.
export const focusItems: FocusItem[] = [
  {
    id: "lux-panel-bathroom",
    title: "Lux Panel for moisture-sensitive bathroom furniture",
    excerpt:
      "A film-laminated 3-layer PVC foam panel developed for vanity units and wet-area cabinetry.",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Bathroom vanity furniture using Lux Panel, placeholder photography",
  },
  {
    id: "psd-feature-walls",
    title: "PSD Wall Panels bring Bookmatch marble to feature walls",
    excerpt:
      "A lightweight PVC wall panel format for stone-inspired interiors with efficient installation.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Marble-effect feature wall panel, placeholder photography",
  },
  {
    id: "hpl-countertops-kitchen",
    title: "HPL Countertops for kitchens and commercial counters",
    excerpt:
      "MDF-based countertops with an HPL surface, developed through ANG's manufacturing experience.",
    image:
      "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Kitchen countertop surface, placeholder photography",
  },
];

export type ProductCard = {
  id: string;
  name: string;
  technicalName: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const products: ProductCard[] = [
  {
    id: "lux-panel",
    name: "Lux Panel",
    technicalName: "Film-Laminated 3-Layer PVC Foam Panel",
    description:
      "Premium decorative panels for cabinetry, bathroom furniture and commercial joinery.",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Lux Panel decorative surface, placeholder photography",
  },
  {
    id: "pvc-panels",
    name: "PVC-Based Panels",
    technicalName: "PVC Celuka Foam Board & Co-Extruded PVC Foam Board",
    description:
      "Practical board solutions for humid interiors, cabinetry and fabrication.",
    image:
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "PVC-based panel board, placeholder photography",
  },
  {
    id: "pet-mdf",
    name: "PET Laminated MDF Board",
    technicalName: "High-Gloss Decorative MDF Board",
    description:
      "Reflective decorative surfaces for modern cabinetry and furniture fronts.",
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "PET laminated MDF board gloss finish, placeholder photography",
  },
  {
    id: "hpl-countertops",
    name: "HPL Countertops",
    technicalName: "MDF-Based Countertops with HPL Surface",
    description:
      "ANG's trusted countertop range for kitchens and commercial interiors.",
    image:
      "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "HPL countertop surface, placeholder photography",
  },
  {
    id: "psd-wall-panels",
    name: "PSD Wall Panels",
    technicalName: "PVC Marble-Effect Decorative Wall Panels",
    description:
      "Stone-inspired wall panels with Bookmatch designs and efficient installation.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "PSD marble-effect wall panel, placeholder photography",
  },
];

export type ApplicationTab = {
  id: string;
  label: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
};

export const applicationTabs: ApplicationTab[] = [
  {
    id: "bathroom",
    label: "Bathroom",
    description:
      "Three-Layer PVC Foam Board and Lux Panel for vanity units, wet-area cabinetry and easy-clean interior applications.",
    tags: ["Lux Panel", "Three-Layer PVC Foam Board"],
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Bathroom furniture application, placeholder photography",
  },
  {
    id: "kitchen",
    label: "Kitchen",
    description:
      "PET Laminated MDF and PVC Celuka Board for kitchen doors, carcasses and worksurfaces.",
    tags: ["PET Laminated MDF", "PVC Celuka Board"],
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Kitchen cabinetry application, placeholder photography",
  },
  {
    id: "wardrobes",
    label: "Wardrobes",
    description:
      "Lux Panel and PET Laminated MDF for wardrobe doors and furniture fronts.",
    tags: ["Lux Panel", "PET Laminated MDF"],
    image:
      "https://images.unsplash.com/photo-1616627561950-9f746e330187?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Wardrobe furniture front application, placeholder photography",
  },
  {
    id: "commercial-joinery",
    label: "Commercial Joinery",
    description:
      "Three-Layer PVC Foam Board and HPL Countertops for fabrication-led joinery projects.",
    tags: ["Three-Layer PVC Foam Board", "HPL Countertops"],
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Commercial joinery interior, placeholder photography",
  },
  {
    id: "retail",
    label: "Retail",
    description:
      "PVC Celuka Board and PSD Wall Panels for fixtures, counters and interior fit-out.",
    tags: ["PVC Celuka Board", "PSD Wall Panels"],
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Retail shopfitting interior, placeholder photography",
  },
  {
    id: "display",
    label: "Display & Signage",
    description:
      "Single-Layer PVC Celuka Board for lightweight display structures and signage substrates.",
    tags: ["Single-Layer Celuka Board"],
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Display and signage structure, placeholder photography",
  },
  {
    id: "wall-cladding",
    label: "Wall & Ceiling",
    description:
      "PSD Wall Panels for feature walls and ceiling cladding with a stone-inspired appearance.",
    tags: ["PSD Wall Panels"],
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Wall cladding feature wall, placeholder photography",
  },
];

export const resources = [
  {
    id: "technical-data",
    title: "Technical Data Sheets",
    description: "Product specifications, thickness options and processing guidance.",
    cta: "Request Technical Data",
  },
  {
    id: "colour-collections",
    title: "Colour Collections",
    description: "Explore available finishes, surface categories and decorative options.",
    cta: "View Colour Collections",
  },
  {
    id: "sample-requests",
    title: "Sample Requests",
    description: "Discuss samples for trade, fabrication and project evaluation.",
    cta: "Request Samples",
  },
];
