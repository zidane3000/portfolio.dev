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
        "Lors du hackathon de l’ISTIC, notre équipe a créé un outil de planification. J’ai développé la recherche de profils par compétences, expérience et disponibilité dans l’API Java.",
      tags: ["Java 21", "Spring Boot", "PostgreSQL"],
      link: {
        label: "Voir la démo de SkillStack ↗",
        href: "https://github.com/zidane3000/zidane3000#skillstack--développement-backend",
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
