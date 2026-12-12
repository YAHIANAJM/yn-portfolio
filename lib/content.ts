// Single source of truth for the portfolio's professional content.
// Edit text here — the sections read from this file.

export const profile = {
  name: "Yahia Najm",
  role: "Full Stack Developer",
  location: "Casablanca, Morocco",
  email: "yahyadev33@gmail.com",
  linkedin: "https://www.linkedin.com/in/yahya-najm-12490a362",
  github: "https://github.com/YAHIANAJM",
  instagram: "https://instagram.com/najm__yahia",
  cv: "/cv-yahia-najm.pdf",
  agencySite: "https://techermanos.org",
  agencySiteAlt: "https://devhermanos.me",
};

export const heroStack = ["React", "Next.js", "TypeScript", "Node.js", "Laravel", "MongoDB", "MySQL"];

export const tickerItems = [
  "REACT",
  "NEXT.JS",
  "TYPESCRIPT",
  "NODE.JS",
  "LARAVEL",
  "MONGODB",
  "MYSQL",
  "SUPABASE",
  "FLUTTER",
  "AI & AUTOMATION",
];

export type Project = {
  title: string;
  kind: string;
  desc: string;
  tags: string[];
  href?: string;
  images?: string[];
};

export const featuredProjects: Project[] = [
  {
    title: "Le Racine",
    kind: "Restaurant website",
    desc: "Website for a brasserie, café and lounge in Casablanca. Menu, gallery, table reservation, a greeting that changes with the time of day, and a dark mode.",
    tags: ["Reservations", "Menu & gallery", "Dark mode"],
    href: "https://www.le-racine.techermanos.org/",
    images: [
      "/outfits/project-images/leracine-1.png",
      "/outfits/project-images/leracine-2.png",
      "/outfits/project-images/leracine-3.png",
    ],
  },
  {
    title: "Bee House",
    kind: "Café & restaurant website",
    desc: "Website for a café, restaurant and ice-cream spot in Ain Chock, Casablanca. Online menu, photo gallery, table booking and a light/dark theme.",
    tags: ["Reservations", "Menu & gallery", "Light / dark"],
    href: "https://beehouse.techermanos.org/",
    images: [
      "/outfits/project-images/beehouse-1.png",
      "/outfits/project-images/beehouse-2.png",
      "/outfits/project-images/beehouse-3.png",
    ],
  },
  {
    title: "La Moda",
    kind: "Fashion e-commerce",
    desc: "Storefront for a minimalist fashion brand. Video hero, collections, lookbook and brand story, with ambient music and a light/dark theme.",
    tags: ["E-commerce", "Lookbook", "Light / dark"],
    href: "https://la-moda-1.vercel.app/",
    images: [
      "/outfits/project-images/lamoda-1.png",
      "/outfits/project-images/lamoda-2.png",
      "/outfits/project-images/lamoda-3.png",
    ],
  },
];

export const moreProjects: Project[] = [
  {
    title: "I9amati",
    kind: "Building management platform",
    desc: "A web platform for syndics and residents in Morocco. It replaces WhatsApp threads and paper notebooks with one organised place for building management.",
    tags: ["Web platform", "Full stack"],
  },
  {
    title: "Atlas Chat",
    kind: "Real-time chat application",
    desc: "A chat application with live messaging between users, built on WebSockets.",
    tags: ["Real-time", "Socket.io"],
  },
  {
    title: "Task manager with chat",
    kind: "Productivity app",
    desc: "A task management app with a built-in chat so a team can discuss work next to the tasks themselves.",
    tags: ["Tasks", "Integrated chat"],
  },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  place: string;
  bullets: string[];
  stack?: string[];
  href?: string;
};

export const experience: Job[] = [
  {
    company: "Tython",
    role: "Software Engineer · Full Stack",
    period: "Current",
    place: "Casablanca, Morocco",
    bullets: [
      "Full stack development on Tython's AI assistant and messaging-automation platform.",
      "Work across front end and back end in a product team that ships to business clients.",
      "Building up my AI and automation skills on real production workflows.",
    ],
  },
  {
    company: "TecHermanos",
    role: "Co-founder · Web Agency",
    period: "Ongoing",
    place: "Casablanca, Morocco",
    href: "https://techermanos.org",
    bullets: [
      "Co-founded a web agency that designs and builds websites and web apps for local businesses.",
      "Delivered restaurant and café sites with menus, galleries and online table reservations.",
      "Handle the work end to end: design direction, development, deployment and client communication.",
    ],
    stack: ["React", "Next.js", "Node.js", "Tailwind CSS"],
  },
  {
    company: "Freelance",
    role: "Full Stack Developer",
    period: "May 2025 – Present",
    place: "Remote",
    bullets: [
      "Building I9amati, a building-management platform for syndics and residents.",
      "Built ATLAS Chat, a real-time messaging app, and a task manager with integrated chat.",
    ],
    stack: ["React", "Node.js", "Express", "PHP", "MySQL", "MongoDB", "Flutter", "Socket.io"],
  },
  {
    company: "Ark-X Talent Solutions",
    role: "Web Developer Intern",
    period: "2025",
    place: "Casablanca, Morocco",
    bullets: [
      "Learned the MERN stack and Next.js through hands-on projects.",
      "Built a blog app with Passport.js authentication and a weather app on top of an external API.",
    ],
    stack: ["TypeScript", "React", "Next.js", "Node.js", "Express", "MongoDB", "Passport.js"],
  },
  {
    company: "Event management platform",
    role: "Full Stack Intern",
    period: "2024 · 3 months",
    place: "Casablanca, Morocco",
    bullets: [
      "Built authentication, notifications and participant management for an events platform.",
      "Designed a modular, reusable architecture and delivered it for a client demo.",
    ],
    stack: ["React", "Laravel", "MySQL", "GitHub"],
  },
];

export const education = [
  {
    school: "MIAGE, Casablanca",
    degree: "Technical Specialist Diploma (DTS) · Software Development",
    period: "2023 – 2025",
  },
  {
    school: "OFPPT, Automotive Engineering Research Center",
    degree: "Technical Specialist Diploma (DTS) · Embedded Electrical Diagnostics",
    period: "2021 – 2023",
  },
];

export const certifications = [
  ".NET / Blazor · Microsoft (Coursera)",
  "JavaScript · Scrimba (Coursera)",
  "React.js · Scrimba (Coursera)",
  "MongoDB · IBM (Coursera)",
  "Node.js / Express.js · Coursera",
  "Git & GitHub · Coursera",
  "Ark-X Academy · internal certifications",
];

export const skillGroups = [
  { title: "Front end", items: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Redux", "Tailwind CSS", "Bootstrap", "HTML5 / CSS3", "Framer Motion"] },
  { title: "Back end", items: ["Node.js", "Express", "Laravel (PHP)", "Python", ".NET / Blazor", "REST APIs", "Socket.io", "Passport.js"] },
  { title: "Databases", items: ["MongoDB", "MySQL", "Supabase"] },
  { title: "Mobile", items: ["Flutter"] },
  { title: "AI & automation", items: ["LLM integration", "Workflow automation", "Machine learning (learning)"] },
  { title: "Tools", items: ["Git & GitHub", "Vercel", "Jira", "Notion", "Figma", "Postman", "VS Code"] },
];

export const languages = ["Arabic (native)", "French", "English"];

export const services = [
  { title: "Web development", desc: "Fast, responsive sites and web apps." },
  { title: "UI / UX design", desc: "Interfaces that are clear and considered." },
  { title: "Mobile", desc: "Cross-platform apps with Flutter." },
  { title: "AI integration", desc: "Assistants and automation for business workflows." },
];
