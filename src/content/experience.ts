import type { Entry } from "./profile";
export const EXPERIENCE = {
  eyebrow: "Expériences",
  heading: "Mon parcours professionnel",
  entries: [
    {
      title: "Kereval · Alternance",
      detail: "Sept. 2024 – août 2025 · Rennes",
      summary:
        "J’ai intégré Gazelle v2 au validateur HL7v2 et adapté son API REST. En chargeant les ressources JSON au démarrage, j’ai supprimé le besoin d’accéder à PostgreSQL pendant la validation.",
      tags: ["Java 21", "Quarkus", "GitLab CI/CD"],
    },
    {
      title: "Kereval · Stage",
      detail: "Avr. – août 2024 · Rennes",
      summary:
        "J’ai porté le validateur de Java 7 et JBoss vers Java 21 et Quarkus, remplacé SOAP par REST et écrit les tests de non-régression.",
      tags: ["MicroProfile", "JUnit", "Docker"],
    },
    {
      title: "Présidence My. Smaïl · Stage",
      detail: "Avr. – juin 2022 · Meknès",
      summary:
        "J’ai recueilli les besoins des utilisateurs, conçu un environnement numérique de travail et développé ses interfaces et son serveur.",
      tags: ["Laravel", "AngularJS", "MySQL"],
    },
    {
      title: "Délégation du ministère de la Santé · Stage",
      detail: "Avr. – juin 2021 · Meknès",
      summary:
        "J’ai développé des interfaces adaptées aux mobiles et mis en place le traitement des données utilisateurs côté serveur.",
      tags: ["PHP", "JavaScript", "CSS"],
    },
  ],
} as const satisfies { eyebrow: string; heading: string; entries: Entry[] };
