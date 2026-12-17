import { SITE } from "./site";
import type { FooterContent } from "./types";

export const FOOTER = {
  landmarkLabel: "Pied de page",
  brand: {
    wordmark: "Zidane.dev",
    tagline: "Ingénieur full stack. Java et Quarkus.",
    location: "Montpellier, France",
  },
  columns: [
    {
      id: "sections",
      heading: "Sections",
      // Every section must remain reachable (check-anchors).
      links: [
        { label: "À propos", href: "#about" },
        { label: "Compétences", href: "#stack" },
        { label: "Expériences", href: "#experience" },
        { label: "Projets", href: "#work" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      id: "connect",
      heading: "Contact",
      links: [
        { label: "E-mail", href: SITE.emailHref },
        { label: "Téléphone", href: SITE.phoneHref },
        ...SITE.social,
      ],
    },
    {
      id: "resources",
      heading: "Ressources",
      links: [
        SITE.cv,
        { label: "Code source", href: SITE.repoUrl },
        { label: "llms.txt", href: "/llms.txt" },
      ],
    },
  ],
  copyright: {
    symbol: "©",
    owner: "Zidane Benlamlih",
    separator: "·",
    // The year comes from src/lib/now.ts, never stored here.
    segments: [
      {
        text: "Code source",
        href: "https://github.com/zidane3000/portfolio.dev",
      },
    ],
  },
} as const satisfies FooterContent;
