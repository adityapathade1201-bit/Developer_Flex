export const portfolio = {
  name: "Aditya Pathade",
  monogram: "AP",
  role: "Second-Year Information Technology Engineering Student",
  introduction:
    "Exploring Data Science, AI/ML and building practical software projects.",
  availability: "B.Tech IT · MIT Academy of Engineering, Pune",
  roleCard: {
    label: "CURRENT FOCUS",
    roles: [
      {
        title: "Second-Year IT Student",
        detail: "Building computer science and engineering fundamentals.",
      },
      {
        title: "Data Science Learner",
        detail: "Exploring data, questions, and analytical workflows.",
      },
      {
        title: "AI/ML Enthusiast",
        detail: "Building practical software projects with intelligent systems.",
      },
    ],
  },
  navigation: [
    { label: "Home", href: "#top" },
    { label: "Selected Work", href: "/work" },
    { label: "Certificates", href: "/certificates" },
    { label: "About", href: "/beyond-code" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export const doors = [
  {
    id: "selected-work",
    number: "01",
    name: "Selected Work",
    description: "Every verified project, organized by the disciplines it explores.",
    services: ["All projects", "Filter by discipline", "GitHub sources"],
    color: "navy",
    href: "/work",
  },
  {
    id: "certificates-learning",
    number: "02",
    name: "Certificates & Learning",
    description: "A visual record of learning across development, AI, analytics, cloud, and industry simulations.",
    services: ["Certificate gallery", "Full-size previews", "Learning record"],
    color: "lavender",
    href: "/certificates",
  },
  {
    id: "lets-connect",
    number: "03",
    name: "Let's Connect",
    description: "A considered place to connect about collaboration, ideas, and thoughtful work.",
    services: ["Public channels", "Contact form", "Collaboration"],
    color: "forest",
    href: "/contact",
  },
  {
    id: "beyond-the-code",
    number: "04",
    name: "Beyond the Code",
    description: "More context on learning, creativity, community, and the ideas around the work.",
    services: ["Creative highlights", "Speaking", "Community"],
    color: "terracotta",
    href: "/beyond-code",
  },
] as const;

export const workCategories = [
  { id: "ai-machine-learning", number: "01", name: "AI & Machine Learning", description: "Intelligent systems, machine learning, NLP and multimodal AI." },
  { id: "data-analytics", number: "02", name: "Data Analytics", description: "Data exploration, SQL, Python, visualization and analytical insights." },
  { id: "web-development", number: "03", name: "Web Development", description: "Interactive web applications, frontend engineering and full-stack development." },
  { id: "research-innovation", number: "04", name: "Research & Innovation", description: "Research experiments, AI innovation and technology-driven problem solving." },
] as const;
