import type { TechContent } from "./types";
import javaLogo from "@/assets/images/tech/java.svg";
import springbootLogo from "@/assets/images/tech/spring-boot.svg";
import phpLogo from "@/assets/images/tech/php.svg";
import pythonLogo from "@/assets/images/tech/python.svg";
import javascriptLogo from "@/assets/images/tech/javascript.svg";
import reactLogo from "@/assets/images/tech/react.svg";
import nextjsLogo from "@/assets/images/tech/nextjs.svg";
import postgresqlLogo from "@/assets/images/tech/postgresql.svg";
import mysqlLogo from "@/assets/images/tech/mysql.svg";
import oracleLogo from "@/assets/images/tech/oracle.svg";
import dockerLogo from "@/assets/images/tech/docker.svg";
import gitlabLogo from "@/assets/images/tech/gitlab.svg";
import mavenLogo from "@/assets/images/tech/maven.svg";
import junitLogo from "@/assets/images/tech/junit.svg";
import sonarqubeLogo from "@/assets/images/tech/sonarqube.svg";
export const TECH = {
  header: {
    id: "stack",
    eyebrow: "Compétences",
    heading: "Mes outils de développement",
    subhead: "Du code Java au déploiement sur Kubernetes.",
  },
  groups: [
    {
      id: "backend",
      title: "Back-end",
      descriptor: "Services REST avec Quarkus et Spring Boot.",
      items: [
        { name: "Java", href: "https://dev.java", logo: javaLogo },
        {
          name: "Spring Boot",
          href: "https://spring.io/projects/spring-boot",
          logo: springbootLogo,
        },
        { name: "PHP", href: "https://php.net", logo: phpLogo },
        { name: "Python", href: "https://python.org", logo: pythonLogo },
      ],
    },
    {
      id: "web",
      title: "Interfaces web",
      descriptor: "Applications avec Vue.js, Nuxt et React.",
      items: [
        {
          name: "JavaScript",
          href: "https://developer.mozilla.org/fr/docs/Web/JavaScript",
          logo: javascriptLogo,
        },
        { name: "React", href: "https://react.dev", logo: reactLogo },
        { name: "Next.js", href: "https://nextjs.org", logo: nextjsLogo },
      ],
    },
    {
      id: "db",
      title: "Bases de données",
      descriptor: "Modélisation et accès aux données relationnelles.",
      items: [
        {
          name: "PostgreSQL",
          href: "https://postgresql.org",
          logo: postgresqlLogo,
        },
        { name: "MySQL", href: "https://mysql.com", logo: mysqlLogo },
        {
          name: "Oracle",
          href: "https://oracle.com/database",
          logo: oracleLogo,
        },
      ],
    },
    {
      id: "ops",
      title: "Déploiement et qualité",
      descriptor: "Tests automatisés et intégration continue.",
      items: [
        { name: "Docker", href: "https://docker.com", logo: dockerLogo },
        { name: "GitLab", href: "https://gitlab.com", logo: gitlabLogo },
        { name: "Maven", href: "https://maven.apache.org", logo: mavenLogo },
        { name: "JUnit", href: "https://junit.org", logo: junitLogo },
        {
          name: "SonarQube",
          href: "https://sonarsource.com",
          logo: sonarqubeLogo,
        },
      ],
    },
  ],
} as const satisfies TechContent;

export const STRIP = {
  label: "Outils et technologies",
  pause: "Mettre le défilement des technologies en pause",
  items: TECH.groups.flatMap((group) => [...group.items]),
} as const;
