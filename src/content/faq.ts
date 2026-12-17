import type { FaqContent } from "./types";

// No pricing on purpose: a rate on the page prices the work before the
// conversation that would justify it.
export const FAQ = {
  header: {
    id: "faq",
    eyebrow: "FAQ",
    heading: "Quelques précisions",
    subhead: "Mon projet professionnel et ma façon de travailler.",
  },
  // Every <details> shares this name, so the browser closes one answer when
  // another opens — an accordion with zero JavaScript.
  groupName: "faq",
  items: [
    {
      id: "poste",
      question: "Quel poste est-ce que je recherche ?",
      answer:
        "Je recherche un poste d’ingénieur logiciel ou de développeur full stack, avec une composante Java et une équipe qui accorde du temps aux tests et à la qualité du code.",
    },
    {
      id: "migration",
      question: "Comment sécuriser une migration Java ?",
      answer:
        "Chez Kereval, j’ai écrit des tests de non-régression avec JUnit pour vérifier que le validateur produisait les mêmes résultats après le passage à Quarkus. J’ai aussi isolé les composants pour pouvoir les tester séparément.",
    },
    {
      id: "langues",
      question: "Dans quelles langues pouvons-nous échanger ?",
      answer:
        "En français, en anglais (niveau C1) ou en arabe, ma langue maternelle.",
    },
  ],
} as const satisfies FaqContent;
