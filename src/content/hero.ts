import portrait from "@/assets/images/zidane-benlamlih.jpg";
import type { HeroContent } from "./types";

export const HERO = {
  id: "hero",
  languages: "Français · Anglais C1 · Arabe",
  portrait: { src: portrait, alt: "" },
  headlineLead: "Bonjour, je suis Zidane", // Separate from headlineLead so it can sit in its own span — animated by
  // CSS, hidden from screen readers.
  wave: "👋",
  headlineClaim: "Ingénieur full stack Java",
  subhead:
    "Diplômé d’un master en ingénierie logicielle à Rennes, je développe des applications web et des API REST avec Java, Quarkus et Spring Boot. Chez Kereval, j’ai modernisé un service de validation de messages de santé.",
  primary: { label: "Me contacter", href: "#contact" },
  secondary: { label: "Mes projets", href: "#work" },
  location: "Montpellier, France",
} as const satisfies HeroContent;
