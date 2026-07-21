export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: MenuCategory;
  featured?: boolean;
};

export type MenuCategory =
  | "starters"
  | "mains"
  | "seafood"
  | "steaks"
  | "desserts"
  | "cocktails"
  | "wine";

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: "starters", label: "Starters" },
  { id: "mains", label: "Main Course" },
  { id: "seafood", label: "Seafood" },
  { id: "steaks", label: "Premium Steaks" },
  { id: "desserts", label: "Desserts" },
  { id: "cocktails", label: "Cocktails" },
  { id: "wine", label: "Wine Collection" },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "s1",
    name: "Heirloom Tomato Consommé",
    description:
      "Crystal-clear consommé, basil oil, burrata foam, and dried olive dust.",
    price: "28",
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80",
    category: "starters",
    featured: true,
  },
  {
    id: "s2",
    name: "Seared Scallop",
    description:
      "Hand-dived scallop, cauliflower purée, brown butter, and caviar pearls.",
    price: "36",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
    category: "starters",
  },
  {
    id: "s3",
    name: "Duck Liver Parfait",
    description:
      "Silken parfait, spiced cherry gelée, toasted brioche, and fleur de sel.",
    price: "32",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    category: "starters",
  },
  {
    id: "m1",
    name: "Heritage Beef Cheek",
    description:
      "Slow-braised cheek, smoked potato, black garlic, and red wine jus.",
    price: "58",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80",
    category: "mains",
    featured: true,
  },
  {
    id: "m2",
    name: "Roasted Quail",
    description:
      "Stuffed quail, wild mushrooms, quince compote, and thyme jus.",
    price: "54",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    category: "mains",
  },
  {
    id: "m3",
    name: "Truffle Risotto",
    description:
      "Carnaroli rice, aged Parmigiano, black truffle, and aged balsamic.",
    price: "48",
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1200&q=80",
    category: "mains",
    featured: true,
  },
  {
    id: "sf1",
    name: "Dover Sole Meunière",
    description:
      "Whole Dover sole, brown butter, capers, lemon, and parsley.",
    price: "72",
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80",
    category: "seafood",
    featured: true,
  },
  {
    id: "sf2",
    name: "Langoustine Thermidor",
    description:
      "Scottish langoustine, cognac cream, Gruyère crust, and chives.",
    price: "68",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80",
    category: "seafood",
  },
  {
    id: "sf3",
    name: "Turbot with Champagne Sauce",
    description:
      "Line-caught turbot, champagne beurre blanc, and samphire.",
    price: "76",
    image:
      "https://images.unsplash.com/photo-1534604973900-c43fb00b5ce0?auto=format&fit=crop&w=1200&q=80",
    category: "seafood",
  },
  {
    id: "st1",
    name: "Chateaubriand for Two",
    description:
      "Centre-cut fillet, bone marrow butter, hand-cut chips, and béarnaise.",
    price: "145",
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1200&q=80",
    category: "steaks",
    featured: true,
  },
  {
    id: "st2",
    name: "Wagyu Ribeye",
    description:
      "A5 Japanese Wagyu, grilled over charcoal, wasabi salt, and yuzu.",
    price: "128",
    image:
      "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=80",
    category: "steaks",
  },
  {
    id: "st3",
    name: "Dry-Aged Sirloin",
    description:
      "45-day aged sirloin, roasted bone marrow, and peppercorn sauce.",
    price: "64",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    category: "steaks",
  },
  {
    id: "d1",
    name: "Dark Chocolate Sphere",
    description:
      "Valrhona sphere, salted caramel, gold leaf, and warm chocolate sauce.",
    price: "24",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=80",
    category: "desserts",
    featured: true,
  },
  {
    id: "d2",
    name: "Vanilla Soufflé",
    description:
      "Classic Madagascan vanilla soufflé with crème anglaise.",
    price: "22",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
    category: "desserts",
  },
  {
    id: "d3",
    name: "Seasonal Fruit Tart",
    description:
      "Pâte sablée, crème pâtissière, and market-fresh berries.",
    price: "20",
    image:
      "https://images.unsplash.com/photo-1464349095431-e485aed724e9?auto=format&fit=crop&w=1200&q=80",
    category: "desserts",
  },
  {
    id: "c1",
    name: "Noir Martini",
    description:
      "Black vodka, espresso, coffee liqueur, and gold dust.",
    price: "18",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
    category: "cocktails",
  },
  {
    id: "c2",
    name: "Mayfair Spritz",
    description:
      "Champagne, elderflower, cucumber, and edible flowers.",
    price: "16",
    image:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80",
    category: "cocktails",
  },
  {
    id: "c3",
    name: "Smoked Old Fashioned",
    description:
      "Bourbon, demerara, bitters, and oak smoke.",
    price: "19",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1200&q=80",
    category: "cocktails",
  },
  {
    id: "w1",
    name: "Dom Pérignon 2013",
    description: "Champagne, France — luminous, precise, and ethereal.",
    price: "420",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80",
    category: "wine",
  },
  {
    id: "w2",
    name: "Château Margaux 2015",
    description: "Bordeaux First Growth — silk, depth, and quiet power.",
    price: "980",
    image:
      "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=1200&q=80",
    category: "wine",
  },
  {
    id: "w3",
    name: "Puligny-Montrachet 2019",
    description: "Burgundy Premier Cru — mineral, citrus, and oak.",
    price: "185",
    image:
      "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=1200&q=80",
    category: "wine",
  },
];

export const SIGNATURE_DISHES = MENU_ITEMS.filter((item) => item.featured);
