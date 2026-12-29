export interface ExperienceItem {
  id: string
  role: string
  company: string
  location: string
  period: string
  type: string
  current?: boolean
  highlights: string[]
  stack: string[]
}

export interface EducationItem {
  title: string
  institution: string
  year: string
  kind: 'diplome' | 'formation' | 'certification'
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  category: 'web' | 'mobile'
  typeLabel: string
  description: string
  valueAdded?: string
  features: string[]
  stack: string[]
  image: string
  imagePosition?: 'top' | 'center'
  imageFit?: 'cover' | 'contain'
  link?: string
  featured?: boolean
  accent: string
}

export interface SkillGroup {
  id: string
  badge: string
  title: string
  description: string
  skills: string[]
}

export interface StrengthItem {
  title: string
  description: string
}

export const profile = {
  firstName: 'Espérance Yannick',
  lastName: 'Kouakou',
  fullName: 'KOUAKOU ESPÉRANCE YANNICK',
  shortName: 'Kouakou E. Yannick',
  monogram: 'K.E.Y',
  title: 'Développeur Fullstack Web & Mobile',
  rolesAnimated: [
    'Fullstack Web & Mobile',
    'React & Next.js',
    'Flutter & React Native',
    'Node.js & Laravel',
  ],
  location: "Abidjan, Côte d'Ivoire",
  email: 'kouakouy898@gmail.com',
  phone: '+225 07 57 86 32 74',
  phoneHref: 'tel:+2250757863274',
  availability: 'Disponible pour CDI, missions & projets',
  cvUrl: '/CV-Kouakou-Esperance-Yannick.pdf',
  cvFileName: 'CV-Kouakou-Esperance-Yannick.pdf',
  bio: "Développeur web et mobile passionné, je conçois des applications modernes et efficaces en alliant créativité, rigueur technique et architecture évolutive. Mon sens de l'innovation et ma maîtrise des écosystèmes JavaScript, PHP/Laravel et Flutter me permettent de livrer des solutions concrètes, maintenables et orientées résultats.",
  socials: {
    github: 'https://github.com/Kouakouy',
    facebook: 'https://web.facebook.com/profile.php?id=61573155691965',
    email: 'mailto:kouakouy898@gmail.com',
  },
}

export const keyMetrics = [
  {
    value: '4+ ans',
    label: "D'expérience",
    detail: 'Web, Mobile & Backend',
  },
  {
    value: 'France & CI',
    label: 'Expérience terrain',
    detail: 'Priviapps • Ivoire TIC • Freelance',
  },
  {
    value: 'Master',
    label: 'En Algèbre (UFHB)',
    detail: 'Licence Web & Mobile (UVCI)',
  },
  {
    value: 'Fullstack',
    label: 'Next.js • Flutter',
    detail: 'Node.js • Laravel • CI/CD',
  },
]

export const experiences: ExperienceItem[] = [
  {
    id: 'priviapps',
    role: 'Développeur Fullstack Web - Mobile',
    company: 'PRIVIAPPS',
    location: 'France (Remote)',
    period: 'Février 2025 – Avril 2026',
    type: 'Fullstack',
    current: true,
    highlights: [
      "Développement des interfaces utilisateur pour les applications Mobile et Web.",
      'Intégration des APIs et des services externes.',
      'Conception de fonctionnalités maintenables, robustes et orientées produit.',
      'Participation active aux revues de code (code review) et au maintien de la qualité.',
    ],
    stack: ['React.js', 'Next.js', 'React Native', 'API REST', 'Java (SpringBoot)'],
  },
  {
    id: 'freelance',
    role: 'Développeur Web - Mobile Freelance',
    company: 'Indépendant',
    location: "Abidjan, Côte d'Ivoire",
    period: "Janvier 2024 – Aujourd'hui",
    type: 'Freelance',
    current: true,
    highlights: [
      "Développement d'applications web modernes et responsives avec React.js, Next.js, HTML5, CSS3 et JavaScript.",
      "Conception d'interfaces utilisateur intuitives et ergonomiques (UI/UX Design).",
      "Développement d'applications mobiles multiplateformes Android et iOS avec Flutter et React Native.",
      "Intégration d'API REST et gestion d'état avancée avec Provider, Bloc et Redux.",
      'Développement backend complet avec Node.js, Express.js, MongoDB et PostgreSQL.',
    ],
    stack: ['Next.js', 'React Native', 'Flutter', 'Bloc', 'Redux', 'Node.js', 'PostgreSQL', 'MongoDB', 'Laravel'],
  },
  {
    id: 'ivoire-tic-junior',
    role: 'Développeur Web Junior',
    company: 'IVOIRE TIC',
    location: "Abidjan, Côte d'Ivoire",
    period: 'Octobre 2022 – Décembre 2023',
    type: 'Temps plein',
    highlights: [
      "Développement et maintenance d'applications mobiles multiplateformes avec Flutter et React Native.",
      "Conception et intégration de services backend avec Node.js, Express.js et API REST.",
      "Réalisation d'audits de code pour améliorer la qualité, les performances et réduire les bugs.",
      'Mise en place de systèmes de monitoring et de notifications push temps réel avec Firebase et WebSockets.',
    ],
    stack: ['Flutter', 'React Native', 'Node.js', 'Express.js', 'Firebase', 'WebSockets'],
  },
  {
    id: 'ivoire-tic-stage',
    role: 'Stagiaire en Informatique',
    company: 'IVOIRE TIC',
    location: "Abidjan, Côte d'Ivoire",
    period: 'Juin 2022 – Août 2022',
    type: 'Stage',
    highlights: [
      "Conception et développement d'un outil web interactif de visualisation de données pour le département marketing (analyse des campagnes et suivi des KPIs).",
      'Optimisation des temps de génération des rapports via des requêtes SQL optimisées et un meilleur rendu côté client.',
      'Développement de scripts backend (Node.js / PHP) pour automatiser les tâches répétitives de l’équipe data.',
      'Intégration de tableaux de bord dynamiques avec Chart.js, D3.js et ApexCharts.',
      "Support technique aux utilisateurs internes et collaboration Agile pour le déploiement sur l'intranet.",
    ],
    stack: ['Node.js', 'PHP', 'SQL', 'Chart.js', 'D3.js', 'ApexCharts', 'Agile'],
  },
]

export const education: EducationItem[] = [
  {
    title: 'Master en Algèbre',
    institution: 'Université Félix Houphouët-Boigny',
    year: '2024 – 2025',
    kind: 'diplome',
  },
  {
    title: 'Licence en Développement Web et Mobile',
    institution: "Université Virtuelle de Côte d'Ivoire",
    year: '2023 – 2024',
    kind: 'diplome',
  },
  {
    title: 'Baccalauréat Scientifique',
    institution: "Lycée Classique d'Abidjan",
    year: '2020',
    kind: 'diplome',
  },
  {
    title: 'Formation de Développeur Web',
    institution: 'Simplon CI',
    year: '2025',
    kind: 'formation',
  },
  {
    title: 'Diplôme de Développeur Fullstack JS',
    institution: 'GoMyCode CI',
    year: '2023',
    kind: 'formation',
  },
  {
    title: 'Développement Python Avancé',
    institution: 'Certification technique',
    year: 'Certifié',
    kind: 'certification',
  },
  {
    title: 'Advanced Data Analyst',
    institution: 'Certification Data & Analytics',
    year: 'Certifié',
    kind: 'certification',
  },
  {
    title: '3D Unity Game',
    institution: 'Certification Développement 3D',
    year: 'Certifié',
    kind: 'certification',
  },
]

export const projects: ProjectItem[] = [
  {
    id: 'weseemba',
    title: 'Weseemba',
    subtitle: "Plateforme de vente d'images, vidéos et audios",
    category: 'web',
    typeLabel: 'Web App • Marketplace',
    description:
      'Marketplace numérique dédiée à la création africaine, permettant aux photographes, vidéastes et artistes sonores de publier et vendre leurs œuvres en ligne.',
    valueAdded:
      'Valorise les créateurs africains grâce à une vitrine fluide, un catalogue multi-formats et un tunnel d’achat intégré.',
    features: [
      'Inscription et gestion de profils créateurs / acheteurs',
      'Téléversement et gestion de médias (images, vidéos, audios)',
      "Système de paiement intégré pour l'achat de contenus",
      'Recherche et filtrage avancés par catégories, thèmes et prix',
    ],
    stack: ['Next.js', 'Laravel', 'PostgreeSQL', 'API REST'],
    image: '/images/Wee.png',
    imagePosition: 'top',
    featured: true,
    accent: 'from-sky-500 to-indigo-600',
  },
  {
    id: 'superprof',
    title: 'SUPERPROF',
    subtitle: 'Application mobile de gestion scolaire pour enseignants',
    category: 'mobile',
    typeLabel: 'Mobile Flutter • INNOVA SCHOOL',
    description:
      "Application mobile destinée aux enseignants d'INNOVA SCHOOL permettant de simplifier et digitaliser la gestion des activités pédagogiques et du suivi scolaire.",
    valueAdded:
      'Facilite le travail quotidien des enseignants, optimise la gestion pédagogique et réduit les tâches administratives même sans connexion internet.',
    features: [
      'Authentification sécurisée des enseignants (JWT)',
      'Consultation des emplois du temps',
      'Gestion des présences et réalisation des appels en classe',
      'Saisie et gestion des notes des élèves',
      'Consultation des informations élèves et établissements',
      'Architecture hors ligne (Offline First) avec synchronisation centrale',
    ],
    stack: ['Flutter', 'Dart', 'API REST', 'JWT', 'Offline First', 'Stockage local'],
    image: '/images/superprof.jpg',
    imagePosition: 'center',
    imageFit: 'contain',
    featured: true,
    accent: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'monecolier',
    title: 'MonEcolier',
    subtitle: 'Application mobile de suivi scolaire destinée aux parents',
    category: 'mobile',
    typeLabel: 'Mobile Flutter • IA & EdTech',
    description:
      "Application mobile permettant aux parents d'élèves de suivre en temps réel la scolarité de leurs enfants, leurs paiements et de communiquer avec l'établissement.",
    valueAdded:
      "Renforce le lien parents-établissement, facilite le suivi académique multi-enfants et centralise l'accès à l'information scolaire avec un assistant IA.",
    features: [
      'Authentification sécurisée des parents (JWT)',
      'Consultation des notes, moyennes et classements en temps réel',
      'Suivi des absences, présences et emplois du temps',
      'Suivi des paiements et abonnements scolaires',
      'Gestion de plusieurs enfants depuis un même compte parent',
      'Assistant conversationnel intelligent (IA) basé sur les données scolaires',
    ],
    stack: ['Flutter', 'Dart', 'API REST', 'JWT', 'IA', 'Stockage local'],
    image: '/images/monecolier.jpg',
    imagePosition: 'center',
    imageFit: 'contain',
    featured: true,
    accent: 'from-violet-500 to-blue-600',
  },
  
  {
    id: 'innova-school',
    title: 'Innova School',
    subtitle: 'Logiciel de gestion scolaire',
    category: 'web',
    typeLabel: 'Web App • EdTech',
    description:
      "Plateforme web de gestion scolaire développée pour INNOVA SCHOOL, permettant de digitaliser et centraliser les processus pédagogiques, administratifs et financiers des établissements.",
    valueAdded:
      "Contribue à la modernisation de la gestion scolaire en facilitant le suivi des élèves et l'organisation des activités des établissements.",
    features: [
      'Gestion des élèves et des établissements scolaires',
      'Suivi pédagogique et gestion des notes',
      'Gestion administrative et financière',
      'Centralisation des données scolaires',
    ],
    stack: ['PHP', 'MySQL'],
    image: '/images/innova-school.jpg',
    imagePosition: 'top',
    featured: true,
    accent: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'akuunda-pay',
    title: 'Akuunda Pay',
    subtitle: 'Application mobile de paiement transfrontalier',
    category: 'mobile',
    typeLabel: 'Mobile Flutter • FinTech',
    description:
      "Application mobile de paiement Akuunda Pay conçue pour faciliter les transactions financières et les paiements transfrontaliers. J'ai participé au développement frontend de l'application avec Flutter.",
    valueAdded:
      "Participation à la conception et à l'intégration des interfaces mobiles offrant une expérience utilisateur fluide pour les opérations financières.",
    features: [
      'Conception et intégration des interfaces mobiles avec Flutter',
      'Interface de consultation du solde disponible',
      'Parcours de réception, paiement et retrait',
      'Consultation de l’historique des transactions',
      'Interfaces dédiées aux services financiers complémentaires',
    ],
    stack: ['Flutter', 'Dart'],
    image: '/images/akuunda-pay.png',
    imagePosition: 'center',
    imageFit: 'contain',
    featured: true,
    accent: 'from-purple-700 to-orange-500',
  },
  {
    id: 'felicity-solar-erp',
    title: 'Felicity Solar ERP',
    subtitle: "Système ERP de gestion d'entreprise",
    category: 'web',
    typeLabel: 'Web App • ERP • Fullstack',
    description:
      "Solution ERP développée pour Felicity Solar, visant à digitaliser et centraliser les processus de gestion de l'entreprise à travers une application web moderne.",
    valueAdded:
      "Conception d'une solution fullstack reposant sur une architecture séparant le frontend et le backend, avec une base de données relationnelle et une infrastructure conteneurisée.",
    features: [
      'Développement frontend avec Next.js',
      'Développement backend avec NestJS',
      'Gestion et persistance des données avec PostgreSQL',
      'Conteneurisation des services avec Docker',
    ],
    stack: ['Next.js', 'NestJS', 'Docker', 'PostgreSQL'],
    image: '/images/felicity-solar-erp.jpg',
    imagePosition: 'top',
    featured: true,
    accent: 'from-orange-500 to-amber-600',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    badge: '01',
    title: 'Frontend Web & UI/UX',
    description:
      'Interfaces réactives, accessibles et soignées avec intégration de tableaux de bord et data-visualisation.',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'Chart.js',
      'D3.js',
      'Angular.js',
      'ApexCharts',
    ],
  },
  {
    id: 'mobile',
    badge: '02',
    title: 'Mobile Multiplateforme',
    description:
      "Applications Android et iOS fluides, gestion d'états avancée et architectures Offline First synchronisées.",
    skills: [
      'Flutter',
      'Dart',
      'React Native',
      'Kotlin',
      'Provider',
      'Bloc',
      'Redux',
      'Offline First',
    ],
  },
  {
    id: 'backend',
    badge: '03',
    title: 'Backend & Bases de données',
    description:
      'APIs REST sécurisées, temps réel par WebSockets, optimisation SQL/NoSQL et intégration de services IA.',
    skills: [
      'Node.js',
      'Express.js',
      'Laravel',
      'PHP',
      'Python',
      'MongoDB',
      'PostgreSQL',
      'API REST',
      'JWT',
      'Firebase',
      'WebSockets',
    ],
  },
  {
    id: 'devops',
    badge: '04',
    title: 'DevOps, Qualité & Méthodes',
    description:
      'Automatisation des livraisons, conteneurisation, revues et audits de code en environnement Agile.',
    skills: [
      'Git',
      'GitHub',
      'GitLab',
      'GitHub Actions',
      'CI/CD',
      'Docker',
      'Audits de code',
      'Agile',
    ],
  },
]

export const strengths: StrengthItem[] = [
  {
    title: 'Maîtrise de la complexité',
    description:
      'Capacité à analyser les problématiques techniques, identifier les causes des dysfonctionnements et proposer des solutions durables.',
  },
  {
    title: 'Agilité technologique',
    description:
      "Facilité d'adaptation aux nouveaux langages, frameworks et outils, appuyée par une veille technologique régulière.",
  },
  {
    title: "Dynamique d'optimisation continue",
    description:
      "Recherche permanente d'amélioration des performances, de la qualité du code et de la fiabilité des applications.",
  },
  {
    title: "Autonomie et prise d'initiative",
    description:
      'Capacité à gérer des tâches techniques en autonomie, anticiper les besoins et proposer des améliorations.',
  },
  {
    title: "Esprit d'analyse et de conception",
    description:
      'Aptitude à comprendre les besoins métiers et concevoir des architectures logicielles structurées et évolutives.',
  },
  {
    title: "Esprit d'équipe et collaboration",
    description:
      'Facilité à travailler en équipe, partager les connaissances et collaborer efficacement en environnement Agile.',
  },
  {
    title: 'Résolution de problèmes',
    description:
      'Capacité à diagnostiquer les erreurs, déboguer les applications et mettre en œuvre des solutions efficaces.',
  },
]

export const interests = [
  { label: 'Lecture', detail: 'Veille technique, mathématiques & essais' },
  { label: 'Musique', detail: 'Écoute active & concentration créative' },
]

export interface TechToolItem {
  name: string
  src: string
  category: 'mobile' | 'frontend' | 'backend' | 'devops'
  padded?: boolean
}

export const techLogos: TechToolItem[] = [
  // Mobile
  { name: 'Flutter', src: '/images/flutter.svg', category: 'mobile' },
  { name: 'Dart', src: '/images/dart.svg', category: 'mobile' },
  { name: 'React Native', src: '/images/react.svg', category: 'mobile' },
  { name: 'Kotlin', src: '/images/kotlin.svg', category: 'mobile' },
  { name: 'Firebase', src: '/images/firebase.svg', category: 'mobile' },

  // Web Frontend
  { name: 'React.js', src: '/images/react.svg', category: 'frontend' },
  { name: 'Next.js', src: '/images/nextjs2.svg', category: 'frontend', padded: true },
  { name: 'TypeScript', src: '/images/typescript.svg', category: 'frontend' },
  { name: 'JavaScript', src: '/images/javascript.svg', category: 'frontend' },
  { name: 'Tailwind CSS', src: '/images/tailwind.svg', category: 'frontend', padded: true },
  { name: 'HTML5', src: '/images/html5.svg', category: 'frontend' },
  { name: 'CSS3', src: '/images/css3.svg', category: 'frontend' },
  { name: 'Redux', src: '/images/redux.svg', category: 'frontend' },
  { name: 'Vite.js', src: '/images/vitejs.svg', category: 'frontend', padded: true },

  // Backend & Bases de données
  { name: 'Node.js', src: '/images/nodejs.svg', category: 'backend' },
  { name: 'Express.js', src: '/images/express.svg', category: 'backend' },
  { name: 'Laravel', src: '/images/laravel.svg', category: 'backend', padded: true },
  { name: 'PHP', src: '/images/php.svg', category: 'backend' },
  { name: 'Python', src: '/images/python.svg', category: 'backend' },
  { name: 'MongoDB', src: '/images/mongodb.svg', category: 'backend' },
  { name: 'PostgreSQL', src: '/images/postgresql.svg', category: 'backend' },

  // DevOps, CI/CD & Outils
  { name: 'Docker', src: '/images/docker.svg', category: 'devops', padded: true },
  { name: 'Git', src: '/images/git.svg', category: 'devops' },
  { name: 'GitHub', src: '/images/github.svg', category: 'devops' },
  { name: 'GitLab', src: '/images/gitlab.svg', category: 'devops', padded: true },
  { name: 'GitHub Actions', src: '/images/github-actions.svg', category: 'devops' },
  { name: 'Figma', src: '/images/figma.svg', category: 'devops', padded: true },
  { name: 'Unity 3D', src: '/images/unity.svg', category: 'devops' },
]
