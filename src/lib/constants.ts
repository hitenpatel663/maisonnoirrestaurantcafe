export const SITE = {
  name: "Maison Noir",
  tagline: "Where Every Course Becomes a Memory.",
  description:
    "Contemporary European fine dining in the heart of Mayfair, London. Seasonal cuisine, impeccable service, and an unforgettable atmosphere.",
  cuisine: "Contemporary European Fine Dining",
  location: "Mayfair, London, United Kingdom",
  address: "14 Berkeley Square, Mayfair, London W1J 6BD",
  phone: "+44 20 7946 0958",
  email: "reservations@maisonnoir.london",
  instagram: "https://instagram.com/maisonnoir",
  facebook: "https://facebook.com/maisonnoir",
  url: "https://maisonnoir.london",
  hours: {
    monday: "Closed",
    tuesday: "18:00 – 23:00",
    wednesday: "18:00 – 23:00",
    thursday: "18:00 – 23:00",
    friday: "12:00 – 14:30 · 18:00 – 23:30",
    saturday: "12:00 – 14:30 · 18:00 – 23:30",
    sunday: "12:00 – 15:00 · 18:00 – 22:00",
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/private-dining", label: "Private Dining" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
] as const;

export const GUEST_OPTIONS = ["1", "2", "3", "4", "5", "6", "7", "8+"] as const;

export const TIME_SLOTS = [
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
] as const;
