export interface NavLink {
  id: string;
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { id: "top", label: "Home", href: "/#top" },
  { id: "services", label: "Services", href: "/#services" },
  { id: "how-it-works", label: "How It Works", href: "/#how-it-works" },
  { id: "reviews", label: "Reviews", href: "/#reviews" },
  { id: "faq", label: "FAQ", href: "/#faq" },
];
