import type { NavContent } from "./types";

export const NAV = {
  // "/#hero", not "/": next/link ignores a click on the route you are already
  // on, so "/" would never scroll. The leading slash also keeps the link
  // working from the 404 page.
  wordmark: { label: "Zidane.dev", href: "/#hero" },
  landmarkLabel: "Principale",
  // Five links is the ceiling — six start wrapping on tablet widths. Stack,
  // FAQ and Contact are left out here but stay in the footer, which keeps
  // every section linked (check-anchors verifies this).
  links: [
    { label: "À propos", href: "#about" },
    { label: "Compétences", href: "#stack" },
    { label: "Expériences", href: "#experience" },
    { label: "Projets", href: "#work" },
  ],
  cv: {
    label: "Mon CV",
    href: "/files/Zidane-Benlamlih.pdf",
  },
  cta: { label: "Contact", href: "#contact" },
  menuOpenLabel: "Ouvrir le menu",
  menuCloseLabel: "Fermer le menu",
  menuTitle: "Menu de navigation",
} as const satisfies NavContent;
