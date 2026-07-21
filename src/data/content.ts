export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  span?: "tall" | "wide" | "normal";
};

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80",
    alt: "Dimly lit fine dining dining room with candlelit tables",
    span: "wide",
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
    alt: "Elegant plated course with refined presentation",
    span: "tall",
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80",
    alt: "Chef plating seafood with precision",
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80",
    alt: "Luxury table setting with crystal glassware",
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1200&q=80",
    alt: "Premium steak served on dark ceramic",
    span: "tall",
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80",
    alt: "Signature cocktail with gold accents",
  },
  {
    id: "g7",
    src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1400&q=80",
    alt: "Wine cellar and cellar selection",
    span: "wide",
  },
  {
    id: "g8",
    src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=80",
    alt: "Dark chocolate dessert with gold leaf",
  },
  {
    id: "g9",
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1200&q=80",
    alt: "Restaurant ambiance at dusk",
    span: "tall",
  },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    quote:
      "An evening of quiet luxury. Every course arrived like a chapter in a story I did not want to end.",
    author: "Isabelle Moreau",
    role: "Food Critic, Le Monde",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "Maison Noir understands restraint. The room, the service, the wine — nothing shouts, everything resonates.",
    author: "James Harrington",
    role: "Condé Nast Traveller",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "The finest dining experience in Mayfair. Impeccable, intimate, and utterly unforgettable.",
    author: "Charlotte Reeves",
    role: "Guest",
    rating: 5,
  },
  {
    id: "t4",
    quote:
      "A masterclass in contemporary European cuisine. The chef’s tasting menu is pure poetry on a plate.",
    author: "Marcus Klein",
    role: "Michelin Guide Contributor",
    rating: 5,
  },
] as const;

export const EXPERIENCES = [
  {
    id: "e1",
    title: "Seasonal Ingredients",
    description:
      "Every plate begins with produce sourced at peak season from trusted British and European growers.",
    icon: "leaf",
  },
  {
    id: "e2",
    title: "Private Dining",
    description:
      "Intimate rooms for celebrations, board dinners, and evenings that demand discretion.",
    icon: "door",
  },
  {
    id: "e3",
    title: "Award-winning Chef",
    description:
      "Led by Chef Élise Moreau, whose cuisine balances classical technique with modern restraint.",
    icon: "award",
  },
  {
    id: "e4",
    title: "Premium Wines",
    description:
      "A cellar of over 800 labels, curated to elevate every course with quiet precision.",
    icon: "wine",
  },
  {
    id: "e5",
    title: "Luxury Atmosphere",
    description:
      "Candlelight, dark oak, and soft acoustics create a dining room designed for presence.",
    icon: "sparkles",
  },
] as const;

export const PRIVATE_EVENTS = [
  {
    id: "p1",
    title: "Corporate Dinners",
    description:
      "Boardroom-calibre evenings with bespoke menus, private service, and seamless discretion.",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p2",
    title: "Celebrations",
    description:
      "Birthdays, anniversaries, and milestones elevated with tasting menus and champagne service.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p3",
    title: "Wedding Receptions",
    description:
      "Intimate receptions for up to forty guests in our candlelit private salon.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "p4",
    title: "VIP Experiences",
    description:
      "Chef’s table, cellar tours, and curated evenings reserved for our most discerning guests.",
    image:
      "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80",
  },
] as const;

export const CHEF = {
  name: "Élise Moreau",
  title: "Executive Chef & Co-Founder",
  image:
    "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1000&q=80",
  philosophy:
    "Cuisine should whisper, not shout. I chase clarity — of flavour, of season, of memory. Every plate at Maison Noir is an invitation to slow down and taste with intention.",
  awards: [
    "Michelin Star — 2022, 2023, 2024, 2025",
    "World’s 50 Best — Top 100",
    "AA Restaurant of the Year — London",
    "James Beard International Nominee",
  ],
} as const;
