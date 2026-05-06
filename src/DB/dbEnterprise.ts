import type { IEnterprise } from "../types/enterprise.types";

export const mockEnterprises: IEnterprise[] = [
  {
    id: "clh1234560001",
    name: "TechFlow Solutions",
    description:
      "Fournisseur de pointe de solutions SaaS B2B dédiées à l'automatisation et à la gestion avancée des flux de travail. TechFlow Solutions permet aux entreprises de digitaliser leurs processus internes, d'optimiser la collaboration entre les équipes réparties et de réduire les goulets d'étranglement opérationnels grâce à des tableaux de bord analytiques en temps réel et des intégrations natives avec les principaux ERP du marché.",
    technical_information:
      "Stack: Node.js, React, PostgreSQL. Infrastructure: AWS (us-east-1).",
    contact_information: "Email: contact@techflow.io, Tel: +33123456789",
    created_at: new Date("2026-01-15T08:00:00Z"),
    updated_at: new Date("2026-03-20T10:30:00Z"),
  },
  {
    id: "clh1234560002",
    name: "GreenGrid Systems",
    description:
      "Pionnier dans le développement de solutions logicielles et matérielles pour l'optimisation énergétique des infrastructures industrielles et des smart cities. GreenGrid Systems déploie des capteurs IoT avancés couplés à des algorithmes de machine learning pour surveiller la consommation en temps réel, identifier les déperditions d'énergie et automatiser la distribution électrique afin de minimiser l'empreinte carbone globale.",
    technical_information: "Protocoles: MQTT, AMQP. Backend: FastAPI.",
    contact_information: "Support: support@greengrid.com",
    created_at: new Date("2026-01-16T09:15:00Z"),
    updated_at: new Date("2026-01-16T09:15:00Z"),
  },
  {
    id: "clh1234560003",
    name: "NovaStream Media",
    description:
      "Plateforme de diffusion de contenu multimédia nouvelle génération, spécialisée dans le streaming vidéo en très haute définition (4K/8K) à faible latence. NovaStream Media fournit une architecture distribuée robuste pour les créateurs de contenu et les diffuseurs, garantissant une qualité de visionnage fluide à l'échelle mondiale, tout en proposant des outils de monétisation et d'analyse d'audience comportementale de bout en bout.",
    technical_information: "Encodage: H.265. Stockage: S3 compatible.",
    contact_information: "Presse: media@novastream.net",
    created_at: new Date("2026-01-18T14:20:00Z"),
    updated_at: new Date("2026-02-01T11:00:00Z"),
  },
  {
    id: "clh1234560004",
    name: "Apex Logistics",
    description:
      "Leader innovant dans le secteur de la logistique du dernier kilomètre, spécialisé dans la gestion automatisée de flottes de drones de livraison. Apex Logistics conçoit des systèmes de routage dynamiques capables de s'adapter aux conditions météorologiques et au trafic aérien en temps réel, offrant ainsi des solutions de transport rapides, sécurisées et écologiques pour les secteurs du e-commerce et de l'urgence médicale.",
    technical_information: "Routage: GraphHopper modifiée. Temps réel: Elixir.",
    contact_information: "Ops: ops@apex-log.com",
    created_at: new Date("2026-01-20T10:00:00Z"),
    updated_at: new Date("2026-01-20T10:00:00Z"),
  },
  {
    id: "clh1234560005",
    name: "BioSynthetix",
    description:
      "Laboratoire de recherche de pointe spécialisé dans l'ingénierie et la génomique synthétique. BioSynthetix développe des plateformes de séquençage et de modélisation moléculaire pour concevoir de nouveaux micro-organismes capables de produire des biomatériaux durables, des thérapies ciblées et des biocarburants. Leur approche combine la biologie computationnelle et l'automatisation de laboratoire à haut débit.",
    technical_information: "Pipelines: Nextflow. Cluster: Slurm.",
    contact_information: "Scientifique: research@biosynth.org",
    created_at: new Date("2026-01-22T16:45:00Z"),
    updated_at: new Date("2026-03-05T09:15:00Z"),
  },
  {
    id: "clh1234560006",
    name: "Quantum Leap",
    description:
      "Entreprise deeptech spécialisée dans l'élaboration de solutions d'analyse prédictive et le déploiement de grands modèles de langage (LLM) personnalisés pour le secteur financier et industriel. Quantum Leap aide les organisations à extraire des informations exploitables à partir de pétaoctets de données non structurées, en garantissant la confidentialité des données grâce à des architectures de modèles hébergées sur site et des techniques d'apprentissage fédéré.",
    technical_information: "Modèles: Transformer, XGBoost. Python environment.",
    contact_information: "Sales: hello@quantumleap.ai",
    created_at: new Date("2026-01-25T11:30:00Z"),
    updated_at: new Date("2026-01-25T11:30:00Z"),
  },
  {
    id: "clh1234560007",
    name: "TerraForma",
    description:
      "Acteur majeur de la PropTech révolutionnant l'industrie de la construction par l'ingénierie modulaire et l'utilisation de matériaux biosourcés durables. TerraForma intègre la modélisation des données du bâtiment (BIM) dès la phase de conception pour optimiser le cycle de vie des structures, réduire drastiquement les déchets de chantier et proposer des bâtiments intelligents, passifs et rapides à assembler.",
    technical_information: "BIM: Revit API integration.",
    contact_information: "Info: info@terra-forma.eu",
    created_at: new Date("2026-01-28T08:20:00Z"),
    updated_at: new Date("2026-01-28T08:20:00Z"),
  },
  {
    id: "clh1234560008",
    name: "OmniCloud Sec",
    description:
      "Cabinet d'expertise et fournisseur d'infrastructures spécialisé dans la cybersécurité offensive et défensive pour les environnements cloud hybrides. OmniCloud Sec propose des audits de sécurité continus, des tests de pénétration automatisés et une surveillance des menaces (SOC) 24/7. Leur mission est de protéger les actifs numériques critiques contre les vulnérabilités zero-day et les attaques ciblées avancées.",
    technical_information: "Monitoring: ELK Stack. Suite d'outils offensive.",
    contact_information: "Security: security@omnicloud.com",
    created_at: new Date("2026-02-02T13:10:00Z"),
    updated_at: new Date("2026-02-15T17:40:00Z"),
  },
  {
    id: "clh1234560009",
    name: "Pulse Healthtech",
    description:
      "Fabricant certifié de dispositifs médicaux connectés et de capteurs biométriques portables de grade clinique. Pulse Healthtech développe un écosystème matériel et logiciel sécurisé permettant la télésurveillance des patients souffrant de maladies chroniques. Leurs solutions facilitent le diagnostic précoce et assurent la transmission chiffrée des données physiologiques directement aux systèmes d'information hospitaliers.",
    technical_information:
      "Certification: ISO 13485. InfluxDB pour les séries temporelles.",
    contact_information: "Medical: clinic@pulse-health.ch",
    created_at: new Date("2026-02-05T09:00:00Z"),
    updated_at: new Date("2026-02-05T09:00:00Z"),
  },
  {
    id: "clh1234560010",
    name: "Zenith Aerospace",
    description:
      "Startup aérospatiale spécialisée dans la conception, la fabrication et le contrôle en orbite de constellations de micro-satellites (CubeSats) pour l'observation de la Terre et les télécommunications spatiales. Zenith Aerospace démocratise l'accès à l'espace grâce à des plateformes satellitaires standardisées à bas coût, équipées de charges utiles optiques et radar de haute précision, et opérées via un centre de contrôle automatisé.",
    technical_information: "OS: RTOS. Langages: Rust, C++.",
    contact_information: "Engineering: dev@zenith-aero.com",
    created_at: new Date("2026-02-10T15:55:00Z"),
    updated_at: new Date("2026-03-10T12:00:00Z"),
  },
];
