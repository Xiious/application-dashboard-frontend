import type { IJobOffer } from "../types/jobOffer.types";

export const mockJobOffers: IJobOffer[] = [
  {
    id: "cuid-1",
    source_link: "https://entreprise-a.com/careers/1",
    title: "Développeur Front-End React",
    description:
      "Conception et implémentation d'interfaces utilisateur complexes pour notre application SaaS principale.",
    contractType: "CDI",
    location: "Clermont-Ferrand",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    salary: " 35k - 45k €",
  },
  {
    id: "cuid-2",
    source_link: null,
    title: "Ingénieur Logiciel Backend",
    description:
      "Création et maintenance d'API RESTful haute performance et optimisation des requêtes SQL.",
    contractType: "CDI",
    location: "Lyon",
    technologies: ["Node.js", "Express", "PostgreSQL", "Prisma"],
    salary: " 45k - 60k €",
  },
  {
    id: "cuid-3",
    source_link: "https://startup-b.io/jobs/devops",
    title: "Ingénieur DevOps",
    description:
      "Mise en place de pipelines CI/CD et gestion de l'infrastructure cloud sous Kubernetes.",
    contractType: "CDI",
    location: "Paris (Hybride)",
    technologies: ["Docker", "Kubernetes", "GitLab CI", "AWS"],
    salary: " 55k - 75k €",
  },
  {
    id: "cuid-4",
    source_link: "https://agence-web.fr/recrutement",
    title: "Intégrateur Web",
    description:
      "Intégration de maquettes Figma en HTML/CSS avec un focus strict sur l'accessibilité et le responsive design.",
    contractType: "CDD",
    location: "Bordeaux",
    technologies: ["HTML5", "CSS3", "SASS", "JavaScript"],
    salary: " 28k - 32k €",
  },
  {
    id: "cuid-5",
    source_link: null,
    title: "Développeur Fullstack JS",
    description:
      "Développement de fonctionnalités de bout en bout, de la base de données jusqu'à l'interface utilisateur.",
    contractType: "Freelance",
    location: "100% Télétravail",
    technologies: ["Vue.js", "NestJS", "MongoDB"],
    salary: " 400€ - 550€ / jour",
  },
  {
    id: "cuid-6",
    source_link: "https://corp-c.com/jobs",
    title: "Tech Lead Frontend",
    description:
      "Encadrement technique d'une équipe de 4 développeurs et définition de l'architecture logicielle frontend.",
    contractType: "CDI",
    location: "Nantes",
    technologies: ["React", "Redux", "Webpack", "Jest"],
    salary: " 60k - 70k €",
  },
  {
    id: "cuid-7",
    source_link: "https://edtech.org/jobs/mobile",
    title: "Développeur Mobile React Native",
    description:
      "Développement de la nouvelle version de notre application éducative pour iOS et Android.",
    contractType: "CDI",
    location: "Clermont-Ferrand",
    technologies: ["React Native", "TypeScript", "Redux Toolkit"],
    salary: " 40k - 50k €",
  },
  {
    id: "cuid-8",
    source_link: null,
    title: "Développeur Backend Python",
    description:
      "Traitement de données asynchrones et développement de microservices liés à l'intelligence artificielle.",
    contractType: "CDI",
    location: "Toulouse",
    technologies: ["Python", "FastAPI", "Redis", "Celery"],
    salary: " 45k - 55k €",
  },
  {
    id: "cuid-9",
    source_link: "https://bank-d.com/careers/data",
    title: "Data Engineer",
    description:
      "Conception de pipelines de données ETL et optimisation des bases de données analytiques.",
    contractType: "CDI",
    location: "Paris",
    technologies: ["SQL", "Spark", "Airflow", "GCP"],
    salary: " 60k - 80k €",
  },
  {
    id: "cuid-10",
    source_link: null,
    title: "Développeur Junior Vue.js",
    description:
      "Participation à la refonte de l'extranet client sous la supervision d'un développeur senior.",
    contractType: "Alternance",
    location: "Lille",
    technologies: ["Vue.js", "Pinia", "Tailwind CSS"],
    salary: null,
  },
];
