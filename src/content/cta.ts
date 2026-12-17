import type { CtaContent } from "./types";

// Every contact row keeps a real href — in the old site these links were
// commented out and the email was not clickable.
export const CTA = {
  id: "contact",
  eyebrow: "Contact",
  heading: "Parlons de votre équipe.",
  subhead:
    "Vous cherchez un développeur Java ou full stack ? Écrivez-moi pour me parler du poste et des défis techniques de votre équipe.",
  primary: {
    label: "Me contacter",
    href: "mailto:zidan.benlamlih@gmail.com",
  },
  secondary: {
    label: "Mon CV",
    href: "/files/Zidane-Benlamlih.pdf",
  },
  contactsLead: "Mes coordonnées",
  contacts: [
    {
      id: "email",
      label: "Email",
      value: "zidan.benlamlih@gmail.com",
      href: "mailto:zidan.benlamlih@gmail.com",
      copyLabel: "Copier l’adresse e-mail",
      copiedLabel: "Copié !",
    },
    {
      id: "phone",
      label: "Téléphone",
      value: "+33 7 49 43 66 67",
      href: "tel:+33749436667",
      copyLabel: "Copier le numéro",
      copiedLabel: "Copié !",
    },
  ],
} as const satisfies CtaContent;
