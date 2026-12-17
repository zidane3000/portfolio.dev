import type { SiteContent } from "./types";

export const SITE = {
  wordmark: "Zidane.dev",
  name: "Zidane Benlamlih",
  // Rendered verbatim into the OG image and JSON-LD. Keep it short or the OG
  // line wraps.
  jobTitle: "Ingénieur full stack",
  url: "https://zidane3000.github.io",
  title: "Zidane Benlamlih | Ingénieur full stack Java à Montpellier",
  titleTemplate: "%s | Zidane Benlamlih",
  description:
    "Ingénieur full stack à Montpellier, spécialisé en Java, Quarkus et Spring Boot. Découvrez mes projets et mon parcours chez Kereval.",
  keywords: [
    "Zidane Benlamlih",
    "Java",
    "Quarkus",
    "Spring Boot",
    "Montpellier",
  ],
  ogTitle: "Zidane Benlamlih — Ingénieur full stack Java",
  ogDescription:
    "De la modernisation de services Java aux applications web et mobiles.",
  ogImageAlt: "Portfolio de Zidane Benlamlih",
  twitterTitle: "Zidane Benlamlih | Ingénieur full stack",
  twitterDescription:
    "Mes projets Java et mon parcours à Montpellier et Rennes.",
  locale: "fr_FR",
  themeColor: "white",
  locationLabel: "Montpellier, France",
  locality: "Montpellier",
  region: "Occitanie",
  countryCode: "FR",
  timeZone: "Europe/Paris",
  email: "zidan.benlamlih@gmail.com",
  emailHref: "mailto:zidan.benlamlih@gmail.com",
  phoneLabel: "+33 7 49 43 66 67",
  // Written by hand, not derived from phoneLabel — a string replace only swaps
  // the first match and once left a space in the number.
  phoneHref: "tel:+33749436667",
  cv: {
    label: "Mon CV",
    href: "/files/Zidane-Benlamlih.pdf",
  },
  // One record read by both hero and footer, so they can never disagree. If
  // this flips to false: label becomes "Booked until <Month>" and the green
  // dot is not rendered at all. The wording is also hand-written in places
  // this record does not drive — update them too: hero.ts terminal status
  // line, faq.ts "getting-started" answer, about.ts closing, and the
  // description/ogDescription/twitterDescription strings above.
  availability: { available: true, label: "À l’écoute des opportunités" },
  social: [
    { label: "GitHub", href: "https://github.com/zidane3000", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/zidane-ben-lamlih-11a381235",
      icon: "linkedin",
    },
  ],
  repoUrl: "https://github.com/zidane3000/portfolio.dev",
  figmaTemplateUrl:
    "https://www.figma.com/community/file/1262992249991763120/Personal-Portfolio-Website-Template-%7C-Mobile-%26-Desktop",
  skipLinkLabel: "Aller au contenu",
  mainLandmarkLabel: "Contenu principal",
  notFound: {
    title: "Page introuvable",
    heading: "Page introuvable",
    body: "Retrouvez toutes les rubriques du portfolio sur la page d’accueil.",
    link: { label: "Retour à l’accueil", href: "/" },
  },
  errorPage: {
    title: "Une erreur est survenue",
    heading: "Une erreur est survenue.",
    body: "Impossible d’afficher cette page. Merci de réessayer.",
    retryLabel: "Réessayer",
    link: { label: "Retour à l’accueil", href: "/" },
    digestLabel: "Référence",
  },
} as const satisfies SiteContent;
