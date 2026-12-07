import { IoLogoVercel } from 'react-icons/io5';
import {
  SiArgo,
  SiBootstrap,
  SiChakraui,
  SiCss3,
  SiDocker,
  SiFirebase,
  SiGit,
  SiGoogleanalytics,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiJest,
  SiJquery,
  SiLaravel,
  SiMarkdown,
  SiMobx,
  SiMongodb,
  SiMui,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNotion,
  SiNx,
  SiPhp,
  SiPrettier,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiReacttable,
  SiRedux,
  SiSass,
  SiSqlite,
  SiStyledcomponents,
  SiTailwindcss,
  SiTelegram,
  SiTypescript,
  SiUmami,
  SiVerdaccio,
  SiVisualstudiocode,
  SiVite,
  SiVitest,
  SiZod,
} from 'react-icons/si';

// Intro
export const introData = {
  name: 'ismail',
  subtitle: `I build beautiful, fast and responsive web applications to make people's lives easier.`,
  description: `I'm a lifelong learner and self-taught software engineer specializing in front end development based in Jakarta, Indonesia.`,
  nextSection: 'about',
  ctaText: 'Know more',
};

// About
export const aboutTechStack =
  'javascript, typescript, react, nextjs, nx, vite, redux, mobx, html5, css3, scss, tailwindcss, materialui, styledComponents, chakraui, vitest, jest, reactQuery, reactTable, reactHookForm, zod, umami, firebase, git, vscode, verdaccio, docker, jenkins, argo';

export const aboutCTA = {
  text: 'View Resume',
  url: 'https://drive.google.com/file/d/1ooEBNxoygxCCQsh75g_MovNCg4d_Nnth/view',
};

// Experience
export const experienceItems = {
  'Blue Bird Group': {
    jobTitle: 'Frontend Engineer',
    duration: 'JUN 2024 - PRESENT',
    desc: [
      'Initiated and built the integration of Kit Analytics, an internal product analytics platform for event tracking, user behavior, and funnel analysis — from inception to rollout across engineering teams.',
      'Currently dedicated to the finance squad, contributing end-to-end payment business processes and integrations with third-party services such as banks and other financial partners.',
      'Implemented Spec-Driven Development (SDD) practices to align frontend and backend teams on API contracts, reducing integration mismatches and accelerating feature delivery.',
      'Contributed to the transition to a micro-frontend architecture using Nx and Vite, building reusable modules and supporting deployment across multiple engineering squads.',
      'Helped architect and maintain the internal UI Library (KitBird) and Webservice APIs, standardizing components and contributing to documentation for company-wide frontend workflows.',
      'Supported engineering standards through code reviews, technical sharing sessions, and Jest/Vitest unit testing pipelines, achieving over 80% code coverage.',
    ],
    jobTitle2: '',
    duration2: '',
    desc2: [] as string[],
  },
  'Flash Mobile': {
    jobTitle: 'Frontend Developer',
    duration: 'NOV 2021 - MAY 2024',
    desc: [
      'Managed and maintained 13+ critical services within the Merchant Portal ecosystem, including Auth, Admin Management, Merchant Management, User Management, SMS, QRIS, Virtual Account, Biller, Transfer, PG Card, Flashevent, Flashcheckout, E-Wallet, and KYC',
      'Led the successful revamp of multiple high-impact projects (Merchant Portal): FrontOffice and BackOffice v2 and Ultimate',
      'Designed and developed the Dashboard DocSign application for internal use, built using React, TypeScript, Redux Toolkit, and Chakra UI',
      'Contributed to the BaaS (Bank as a Service) project by designing and implementing the Portal Backoffice and Portal Merchant interfaces using Laravel and Bootstrap',
      'Consistently improved application performance, user experience, and code maintainability across all projects',
      'Collaborated closely with UX/UI team to ensure a seamless user experience',
      'Implemented responsive design, increasing mobile user engagement by 35%',
      'Established and enforced coding standards, leading to a 20% reduction in code review time',
      'Worked closely with backend teams to optimize API endpoints, and partnered with QA to implement robust end-to-end testing',
    ],
    jobTitle2: '',
    duration2: '',
    desc2: [] as string[],
  },
  Flick: {
    jobTitle: 'Frontend Developer',
    duration: 'NOV 2020 - NOV 2021',
    desc: [
      'Architecting and implementing complex web applications from inception, utilizing React, TypeScript, state management solutions (Redux, MobX), and modern CSS frameworks (Material UI, Tailwind CSS, SCSS)',
      'Spearheading the development of critical projects such as BeePay Back Office for Financial Institutions, BeePay Shop, FlickSilvi Web, and Silvi Merchant Back Office',
      'Collaborating closely with cross-functional teams (Backend, QA, Product) to ensure seamless system integration, explore problem spaces, and implement innovative features',
      'Adhering to agile development methodologies to maintain project efficiency and adaptability',
      'Continuously optimizing, troubleshooting, and enhancing web-based applications to improve performance and user experience',
    ],
    jobTitle2: 'Lead Frontend Developer',
    duration2: 'JUN 2021 - NOV 2021',
    desc2: [
      'Led a team of 4 frontend developers, increasing sprint velocity by 30% over 6 months through improved processes and mentorship',
      'Conducted over 200 code reviews in the past year, reducing production bugs by 25%',
      'Drove key technical decisions for frontend projects, ensuring alignment with business objectives and industry best practices',
      'Mentored team members on frontend engineering best practices and code design patterns, facilitating regular pair programming sessions which improved code quality by 20%',
      'Championed user-centric design principles, improving user satisfaction scores by 15% through continuous UX enhancements',
      'Achieved and maintained a 95% satisfaction rate in internal developer experience surveys',
      'Collaborated with cross-functional teams to align frontend development with overall product vision, resulting in 40% faster time-to-market for new features',
    ],
  },
  'Kementerian PUPR': {
    jobTitle: 'Web Application Developer Intern',
    duration: 'JUL 2019 - AUG 2019',
    desc: [
      'Design and build a web-based letter submission and approval system for managing letter drafts using PHP, MySql, including a custom UI with Bootstrap and CSS',
    ],
    jobTitle2: '',
    duration2: '',
    desc2: [] as string[],
  },
};

// Projects
export const projectData = {
  IDTV: {
    desc: `An ad-free live TV web app for 129 Indonesian channels and 24 radio stations, designed for Android TV. Every stream goes through the app's own relay, so CORS, mixed content and hotlink protection stop being a problem, and channels with mirror URLs fail over automatically.`,
    techStack: 'react, typescript, vite, reactQuery, nodejs',
    link: '',
    open: 'https://tv.ismlhbb.xyz',
    active: true,
  },
  Jalurin: {
    desc: `KRL train schedules plus a trip planner that runs entirely in the browser: it finds a route between two stations and adds the Transjakarta BRT leg whenever the trip needs a transfer, using the official GTFS feed.`,
    techStack: 'typescript, react, vite, swr, tailwindcss',
    link: 'https://github.com/ismlhbb/jalurin',
    open: 'https://jalurin.ismlhbb.xyz',
    active: true,
  },
  Filebay: {
    desc: `A private file library — folders, upload, search and revocable share links — where the bytes live in a private Telegram channel and this app is the only thing that can read them. Files above the Telegram cap are split into parts and streamed back as one download.`,
    techStack: 'typescript, nodejs, sqlite, telegram',
    link: '',
    open: 'https://filebay.ismlhbb.xyz',
    active: true,
  },
  DocSign: {
    desc: `A dashboard web application that serves as an internal platform for digitally signing documents.`,
    techStack: 'react, typescript, redux, chakraui',
    link: '',
    open: '',
    active: false,
  },
  'Merchant Portal FrontOffice': {
    desc: `A dashboard web application to provide Flash Mobile Merchants to register, manage, control and utilize products and services of Flash Mobile.`,
    techStack: 'react, typescript, redux, scss',
    link: '',
    open: '',
    active: false,
  },
  'Merchant Portal BackOffice': {
    desc: `A dashboard web application to provide Flash Mobile internal admins and other staff to manage and control various configurations, products and features of the Flash Mobile System.`,
    techStack: 'react, typescript, redux, scss',
    link: '',
    open: '',
    active: false,
  },
  'Silvi Merchant Back Office v1.1+': {
    desc: `A dashboard application for Silvi's Merchant to manage and control various features of the Silvi System.`,
    techStack: 'react, typescript, mobx, tailwindcss, materialui, scss',
    link: '',
    open: '',
    active: false,
  },
  'BeePay Shop': {
    desc: 'A social commerce application for BeePay Users to shop for various kinds of goods sold by BeePay Merchants.',
    techStack: 'react, typescript, redux, materialui, scss',
    link: '',
    open: '',
    active: false,
  },
  'FlickSilvi Web v1': {
    desc: 'A self service application that allows users to directly order food by simply scanning the QR code at the restaurant table.',
    techStack: 'react, typescript, redux, materialui, scss, analytics',
    link: '',
    open: '',
    active: false,
  },
  'BeePay Back Office': {
    desc: 'A dashboard application for BeePay Admins and Financial Institutions to manage and control various features of the BeePay System.',
    techStack: 'react, typescript, redux, materialui, scss',
    link: '',
    open: '',
    active: false,
  },
  'ismlhbb.xyz': {
    desc: 'An online portfolio by Ismail Habibi Herman. Showcase of my projects, details about me and my experiences. Built using Next, TypeScript, Tailwind, Scss',
    techStack: 'nextjs, typescript, tailwindcss, scss',
    link: 'https://github.com/ismlhbb/ismlhbb.xyz',
    open: 'https://ismlhbb.xyz',
    active: true,
  },
  'Next Starter': {
    desc: 'An opinionated Next.js starter project bootstrapped with create-next-app, added with TypeScript, Tailwind, SCSS and Redux Setup.',
    techStack: 'nextjs, typescript, tailwindcss, redux, scss',
    link: 'https://github.com/ismlhbb/next-ts-tw-starter/',
    open: 'https://next-ts-tw.ismlhbb.xyz/',
    active: true,
  },
  'React Vite Starter': {
    desc: 'An opinionated React.js starter project bootstrapped with Vite, added with TypeScript, Tailwind, SCSS and Redux Setup.',
    techStack: 'react, vite, typescript, tailwindcss, redux, scss',
    link: 'https://github.com/ismlhbb/react-vite-ts-tw-starter/',
    open: 'http://react-vite-ts-tw.ismlhbb.xyz/',
    active: true,
  },
  'React Starter': {
    desc: 'An opinionated React.js starter project bootstrapped with create-react-app, added with TypeScript, Tailwind, SCSS and Redux Setup.',
    techStack: 'react, typescript, tailwindcss, redux, scss',
    link: 'https://github.com/ismlhbb/react-ts-tw-starter/',
    open: 'http://react-ts-tw.ismlhbb.xyz/',
    active: true,
  },
  'COVID-19 Tracker': {
    desc: `A very simple Coronavirus Disease (COVID-19) realtime tracker app that visualize and track the 2020 COVID-19 pandemic around the world.`,
    techStack: 'react, materialui, css3',
    link: 'https://github.com/ismlhbb/covid-19-tracker/',
    open: 'https://covid-19-tracker-7ea93.web.app/',
    active: false,
  },
  Shovel: {
    desc: `An online book store management application built using Laravel 6. `,
    techStack: 'laravel, mysql, css3, jquery',
    link: 'https://github.com/ismlhbb/shovel/',
    open: '',
    active: false,
  },
  'Simple Quiz App': {
    desc: `A very simple quiz app.`,
    techStack: 'react, css3',
    link: 'https://github.com/ismlhbb/quizzapp',
    open: 'https://quizz-app-ismlhbb.web.app/',
    active: false,
  },
  'Simple To-Do List App': {
    desc: `A simple to-do list app built with React Js with Material-UI for the design and integrated with realtime database on Firebase.`,
    techStack: 'react, materialui, css3, firebase',
    link: 'https://github.com/ismlhbb/todolistapp/',
    open: 'https://to-do-list-app-3d20f.web.app/',
    active: false,
  },
  'Letter Submission and Approval System Web App': {
    desc: `A web-based letter submission and approval system for managing letter drafts created by staff to be submitted and then revised or approved by echelons.`,
    techStack: 'php, mysql, css3, bootstrap, jquery',
    link: 'https://github.com/ismlhbb/manajemen-konsep-surat',
    open: '',
    active: false,
  },
};

// Footer
export const footerData = {
  profileName: 'Ismail Habibi Herman',
  profileUrl: process.env.NEXT_PUBLIC_APPLICATION_BASE_URL,
};

// TechStack
export const techList = {
  react: {
    icon: SiReact,
    name: 'React',
  },
  nextjs: {
    icon: SiNextdotjs,
    name: 'Next.js',
  },
  tailwindcss: {
    icon: SiTailwindcss,
    name: 'Tailwind CSS',
  },
  scss: {
    icon: SiSass,
    name: 'SCSS',
  },
  javascript: {
    icon: SiJavascript,
    name: 'JavaScript',
  },
  typescript: {
    icon: SiTypescript,
    name: 'TypeScript',
  },
  nodejs: {
    icon: SiNodedotjs,
    name: 'Node.js',
  },
  firebase: {
    icon: SiFirebase,
    name: 'Firebase',
  },
  mongodb: {
    icon: SiMongodb,
    name: 'MongoDB',
  },
  swr: {
    icon: IoLogoVercel,
    name: 'SWR',
  },
  redux: {
    icon: SiRedux,
    name: 'Redux',
  },
  mdx: {
    icon: SiMarkdown,
    name: 'MDX',
  },
  prettier: {
    icon: SiPrettier,
    name: 'Prettier',
  },
  analytics: {
    icon: SiGoogleanalytics,
    name: 'Google Analytics',
  },
  git: {
    icon: SiGit,
    name: 'Git',
  },
  notion: {
    icon: SiNotion,
    name: 'Notion API',
  },
  mobx: {
    icon: SiMobx,
    name: 'MobX',
  },
  php: {
    icon: SiPhp,
    name: 'PHP',
  },
  html5: {
    icon: SiHtml5,
    name: 'HTML5',
  },
  css3: {
    icon: SiCss3,
    name: 'CSS3',
  },
  materialui: {
    icon: SiMui,
    name: 'Material UI',
  },
  bootstrap: {
    icon: SiBootstrap,
    name: 'Bootstrap',
  },
  jquery: {
    icon: SiJquery,
    name: 'jQuery',
  },
  mysql: {
    icon: SiMysql,
    name: 'MySQL',
  },
  laravel: {
    icon: SiLaravel,
    name: 'Laravel',
  },
  vite: {
    icon: SiVite,
    name: 'Vite',
  },
  vscode: {
    icon: SiVisualstudiocode,
    name: 'Visual Studio Code',
  },
  chakraui: {
    icon: SiChakraui,
    name: 'Chakra UI',
  },
  jest: {
    icon: SiJest,
    name: 'Jest',
  },
  vitest: {
    icon: SiVitest,
    name: 'Vitest',
  },
  nx: {
    icon: SiNx,
    name: 'Nx',
  },
  verdaccio: {
    icon: SiVerdaccio,
    name: 'Verdaccio',
  },
  styledComponents: {
    icon: SiStyledcomponents,
    name: 'Styled Components',
  },
  docker: {
    icon: SiDocker,
    name: 'Docker',
  },
  jenkins: {
    icon: SiJenkins,
    name: 'Jenkins',
  },
  argo: {
    icon: SiArgo,
    name: 'Argo',
  },
  umami: {
    icon: SiUmami,
    name: 'Umami',
  },
  sqlite: {
    icon: SiSqlite,
    name: 'SQLite',
  },
  telegram: {
    icon: SiTelegram,
    name: 'Telegram MTProto',
  },
  reactQuery: {
    icon: SiReactquery,
    name: 'React Query',
  },
  reactTable: {
    icon: SiReacttable,
    name: 'React Table',
  },
  reactHookForm: {
    icon: SiReacthookform,
    name: 'React Hook Form',
  },
  zod: {
    icon: SiZod,
    name: 'Zod',
  },
};
