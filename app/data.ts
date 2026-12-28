export const links = {
  email: "affiqem@gmail.com",
  github: "https://github.com/affiq23",
  linkedin: "https://www.linkedin.com/in/affiq-mohammed-920bb0201/",
};

// Shown at the bottom of the homepage. Add or remove albums freely; an empty list hides the section.
// For url: in Spotify, open the album, then Share > Copy album link.
// For cover: visit https://open.spotify.com/oembed?url=<album link> and copy thumbnail_url.
// Swapping 00001e02 for 0000b273 in that address gives the sharper 640px version.
export type Album = { album: string; artist: string; url: string; cover: string };

export const listening: Album[] = [
  {
    album: "A Lesson In Romantics",
    artist: "Mayday Parade",
    url: "https://open.spotify.com/album/0UtenXp3qVbWedKEaNRAp9",
    cover: "https://i.scdn.co/image/ab67616d0000b273f7a58da348455480bf248fd5",
  },
  {
    album: "F-1 Trillion",
    artist: "Post Malone",
    url: "https://open.spotify.com/album/4BbsHmXEghoPPevQjPnHXx",
    cover: "https://i.scdn.co/image/ab67616d0000b27388208159b1b3c69eefdeb2e0",
  },
  {
    album: "The Crux",
    artist: "Djo",
    url: "https://open.spotify.com/album/1xQGeKOIMZrPBUlDJuqZGQ",
    cover: "https://i.scdn.co/image/ab67616d0000b273473ce335c7b34527271d668c",
  },
  {
    album: "blink-182",
    artist: "blink-182",
    url: "https://open.spotify.com/album/4hBTxv4QRPePXCFcEI7Vjp",
    cover: "https://i.scdn.co/image/ab67616d0000b2730538b48c180256e0bdd8363f",
  },
];

export const skills = [
  {
    label: "Languages",
    items: [
      { name: "Python", icon: "/icons/python.svg" },
      { name: "Java", icon: "/icons/java.svg" },
      { name: "JavaScript", icon: "/icons/javascript.svg" },
      { name: "TypeScript", icon: "/icons/typescript.svg" },
      { name: "C++", icon: "/icons/cpp.svg" },
      { name: "Swift", icon: "/icons/swift.png" },
      { name: "Go", icon: "/icons/go.png" },
    ],
  },
  {
    label: "Frameworks & libraries",
    items: [
      { name: "React.js", icon: "/icons/react.svg" },
      { name: "Next.js", icon: "/icons/nextjs.jpeg" },
      { name: "Node.js", icon: "/icons/nodejs.png" },
      { name: "Flask", icon: "/icons/flask.png" },
      { name: "Express", icon: "/icons/express.png" },
      { name: "LangChain", icon: "/icons/langchain.png" },
      { name: "Tailwind CSS", icon: "/icons/tailwind.png" },
    ],
  },
  {
    label: "Tools & technologies",
    items: [
      { name: "Docker", icon: "/icons/docker.png" },
      { name: "PostgreSQL", icon: "/icons/postgres.png" },
      { name: "MongoDB", icon: "/icons/mongodb.svg" },
      { name: "Supabase", icon: "/icons/supabase.jpg" },
      { name: "Prisma", icon: "/icons/prisma.jpg" },
      { name: "Prometheus", icon: "/icons/prom.png" },
      { name: "Grafana", icon: "/icons/grafana.jpeg" },
    ],
  },
];

export const experiences = [
  {
    role: "Software Engineer",
    company: "Citi",
    logo: "/citi.png", 
    period: "July 2026 – Present",
    location: "Irving, TX",
    tags: ["Java", "Spring Boot", "Angular", "MongoDB"],
    summary: "Rotation 1 as Technology Analyst: Banking Technology.",
    bullets: [
      "Built centralized completion routes in Java and Spring Boot for approval forms, replacing logic that tightly coupled them to each other",
      "Implemented in-app and email notifications for one component of the deal workflow, alerting requestor and bankers on the deal when it's submitted",
      "Work across 5+ APIs, mainly on backend",
    ],
  },
  {
    role: "Site Reliability Engineer Fellow",
    company: "Meta/Major League Hacking",
    logo: "/mlh.jpg",
    period: "June 2025 – August 2025",
    location: "Remote",
    tags: ["Flask", "Python", "Docker", "MySQL", "Prometheus", "Grafana", "GitHub Actions"],
    bullets: [
      "Developed Flask application with Python ORM for efficient data modeling and database interactions",
      "Containerized application and MySQL services using Docker for consistent deployment environments",
      "Implemented comprehensive monitoring stack with Prometheus metrics, Grafana dashboards, and automated CI/CD pipelines via GitHub Actions",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "UTDesign Studio",
    logo: "/utdesign.jpg",
    period: "June 2025 – August 2025",
    location: "Richardson, TX",
    tags: ["Vue.js", "Nuxt.js", "Prisma", "Express.js"],
    bullets: [
      "Built internal real-time event calendar and merchandise application for client using Vue.js, Nuxt.js, and Prisma, enabling seamless event scheduling and inventory tracking",
      "Developed RESTful API endpoints with Express.js for event operations, user session management, and push notifications",
      "Implemented secure email verification system with token-based authentication to enhance account security and user onboarding",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "Texas A&M Health Science Center",
    logo: "/tamu.jpg",
    period: "May 2024 – August 2024",
    location: "Bryan, TX",
    tags: ["Next.js", "React", "PostgreSQL", "Prisma ORM"],
    bullets: [
      "Built internal digital intake portal with dynamic frontend forms and integrated backend data layer, reducing manual data entry by streamlining workflow processes",
      "Designed 20+ responsive UI components in Next.js with reusable React architecture, improving form layouts and user experience consistency",
      "Optimized PostgreSQL database operations using Prisma ORM, implementing efficient CRUD functionality for scalable record management",
    ],
  },
  {
    role: "Member",
    company: "Association for Computing Machinery",
    logo: "/acm.png",
    period: "Fall 2022 – May 2026",
    location: "UT Dallas",
    tags: [],
    bullets: ["Active participation in workshops, hackathons, and mentorship programs."],
  },
];

export const projects = [
  {
    title: "LightHouse",
    tech: ["React", "FastAPI", "XGBoost", "Ollama", "AWS EC2", "LangGraph"],
    description:
      "Real-time disaster monitoring platform that processes Bluesky social posts through an ML classifier and local LLM for automated event detection and categorization.",
    bullets: [
      "Designed workflow pipeline for preprocessing tweet data and classifying using XGBoost classifier",
      "Integrated local Ollama LLM with custom prompting for disaster metadata extraction including event type, geographic location, and urgency level",
      "Built React UI dashboard displaying real-time disaster alerts with interactive filtering and maps",
    ],
    github: "https://github.com/EJcoding/LightHouse",
    demo: "http://lighthouse-2025.netlify.app",
  },
  {
    title: "P2P File Sharing Network",
    tech: ["Python", "TCP Sockets", "Multithreading", "P2P Architecture"],
    description:
      "A decentralized peer-to-peer file sharing system featuring a tracker for peer discovery and concurrent, multi-node chunk downloading.",
    bullets: [
      "Engineered a centralized TCP tracker server to manage active peer swarms, utilizing heartbeat timeouts to dynamically purge disconnected nodes",
      "Developed a concurrent transfer engine using Python ThreadPoolExecutor to download 1024-byte file segments simultaneously from multiple peers",
      "Implemented file integrity verification via MD5 hashing and state persistence to support pausing and resuming interrupted downloads",
    ],
    github: "https://github.com/affiq23/socket-programming",
    demo: null,
  },
  {
    title: "Kvault",
    tech: ["React", "Node.js", "LangChain", "Supabase", "Commander.js", "PostgreSQL"],
    description:
      "Version-controlled note-taking platform with real-time sync, a CLI tool for offline workflows, and AI-powered document summarization and QA.",
    bullets: [
      "Developed CLI tool using Commander.js for efficient note synchronization and offline workflows",
      "Integrated LangChain AI for document summarization and QA chatbot interactions with user content",
      "Built scalable PostgreSQL database with Supabase for robust data persistence",
    ],
    github: "https://github.com/affiq23/kvault",
    demo: "https://kvault.vercel.app/",
  },
  {
    title: "Expense Tracker",
    tech: ["React", "Next.js", "TypeScript", "Express.js", "Tesseract.js", "Multer"],
    description:
      "Full-stack expense tracking app with receipt image upload and OCR data extraction, reducing manual entry for everyday transactions.",
    bullets: [
      "Implemented Tesseract.js OCR engine to automatically extract expense data from receipt images",
      "Built RESTful API with Express.js and Multer for file uploads and expense management",
      "Created responsive interface with expense history, sorting, filtering, and receipt display features",
    ],
    github: "https://github.com/affiq23/expense-tracker",
    demo: null,
  },
  {
    title: "STEM4stems",
    tech: ["React", "TypeScript", "Three.js", "OpenAI API"],
    description:
      "Interactive educational platform using 3D visualizations and AI-generated content to teach STEM concepts to younger students.",
    bullets: [
      "Built responsive frontend with Three.js integration for dynamic 3D visualizations optimized for performance",
      "Integrated OpenAI API to generate real-time educational content and adaptive quiz questions",
    ],
    github: "https://github.com/affiq23/stem4stems",
    demo: "https://stem4stems.vercel.app/",
  },
];
