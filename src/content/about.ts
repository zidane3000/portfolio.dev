import type { Entry } from "./profile";
export const ABOUT = {
  eyebrow: "À propos",
  heading: "De Meknès à Montpellier",
  entries: [
    {
      title: "Formation",
      detail: "ISTIC · Université Rennes 1",
      summary:
        "Après ma licence en informatique en 2023, j’ai obtenu mon master en ingénierie logicielle en 2025. J’ai effectué ma dernière année en alternance chez Kereval.",
      tags: ["Rennes", "2022 – 2025"],
    },
    {
      title: "Ce qui m’intéresse",
      detail: "Ingénierie logicielle",
      summary:
        "J’aime comprendre comment fonctionne un logiciel existant avant de le faire évoluer. En dehors du code, je partage mon temps entre le volley, la cuisine et les jeux de société.",
      tags: ["Français", "Anglais C1", "Arabe"],
    },
  ],
} as const satisfies { eyebrow: string; heading: string; entries: Entry[] };
