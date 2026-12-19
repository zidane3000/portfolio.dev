import filters from "@/assets/images/skillstack-filtres.gif";

import type { Entry } from "./profile";
export const WORK = {
  eyebrow: "Projets",
  heading: "Trois projets en détail",
  entries: [
    {
      title: "HL7v2 Validator",
      detail: "Interopérabilité en santé · Kereval",
      summary:
        "Pour faciliter la création de nouveaux services de validation, j’ai conçu un archétype Maven qui génère leur structure, leur configuration, leurs routes REST et leurs tests.",
      tags: ["Maven", "Quarkus", "JUnit"],
    },
    {
      title: "SkillStack",
      detail: "Planification d’équipe",
      summary:
        "Lors du hackathon de l’ISTIC, j’ai contribué au backend de SkillStack en développant la recherche dans l’API de gestion des profils. La démo montre comment le filtre par compétence actualise le nombre de profils.",
      tags: ["Java 21", "Spring Boot", "PostgreSQL"],
      preview: {
        image: filters,
        label: "Aperçu animé du filtre",
        alt: "La sélection d’une compétence filtre la liste et met à jour le compteur de profils.",
      },
      link: {
        label: "Voir la démo SkillStack (MP4) ↗",
        href: "https://raw.githubusercontent.com/zidane3000/zidane3000/main/media/skillstack-filtres.mp4",
      },
    },
    {
      title: "YourDoctor",
      detail: "Application Android",
      summary:
        "L’application permet d’explorer 67 fiches de cabinets à Meknès dans 17 spécialités. La carte fonctionne même si l’utilisateur refuse de partager sa position.",
      tags: ["Java", "Android", "Google Maps"],
      link: {
        label: "Voir YourDoctor sur GitHub ↗",
        href: "https://github.com/zidane3000/YourDoctor",
      },
    },
  ],
} as const satisfies { eyebrow: string; heading: string; entries: Entry[] };
