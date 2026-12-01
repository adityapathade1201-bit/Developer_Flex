export type ProjectRecord = {
  title: string;
  categories: string[];
  description: string;
  status: string;
  technologies: string[];
  image: string | null;
  github: string;
  liveDemo: string | null;
  relatedRepositories?: { label: string; url: string }[];
};

export const projects: ProjectRecord[] = [
  {
    title: "Saksham",
    categories: ["ai-machine-learning"],
    description: "An AI-assisted platform intended to guide citizens through government and semi-government service processes with a conversational interface and local-only data storage.",
    status: "Frontend implementation; automation layer documented as planned.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: null,
    github: "https://github.com/adityapathade1201-bit/Saksham",
    liveDemo: null,
  },
  {
    title: "AutoBiz AI",
    categories: ["ai-machine-learning", "web-development"],
    description: "A business platform prototype for Indian SMEs with AI-driven agents, analytics, and a WhatsApp-inspired chat interface.",
    status: "Prototype; the repository documents a separate backend for real AI replies.",
    technologies: ["React", "TypeScript", "Vite", "FastAPI", "LangGraph", "Zustand"],
    image: null,
    github: "https://github.com/adityapathade1201-bit/AutoBizAIS",
    liveDemo: null,
  },
  {
    title: "TriageFlow AI",
    categories: ["ai-machine-learning"],
    description: "An adaptive emergency-triage decision-support prototype that collects changing information, reassesses risk, detects contradictions, and routes simulated cases.",
    status: "Simulation-only decision-support prototype; not a medical-diagnosis system.",
    technologies: ["React", "TypeScript", "Vite", "Supabase", "Recharts"],
    image: null,
    github: "https://github.com/adityapathade1201-bit/Agentic-AI",
    liveDemo: null,
  },
  {
    title: "Pothole Detection",
    categories: ["ai-machine-learning"],
    description: "An academic prototype for road-surface inspection that uses object detection, heuristic severity classification, geotagged reports, and an interactive review dashboard.",
    status: "Academic MVP; a trained pothole model file is required for inference.",
    technologies: ["Python", "Streamlit", "Ultralytics YOLO", "OpenCV", "SQLite"],
    image: null,
    github: "https://github.com/adityapathade1201-bit/prototype-porthole",
    liveDemo: null,
  },
  {
    title: "NetPulse",
    categories: ["data-analytics", "research-innovation"],
    description: "A packet-level network congestion and traffic simulator with live topology visualization, experiments, a TCP Reno versus CUBIC lab, and a rule-based congestion advisor.",
    status: "Repository documents backend test coverage; frontend deployment verification is listed as pending.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "Vite", "Recharts"],
    image: null,
    github: "https://github.com/adityapathade1201-bit/Data-Communication",
    liveDemo: "https://data-communication-pi.vercel.app",
  },
  {
    title: "SolarSquare",
    categories: ["web-development"],
    description: "A web and mobile-ready solar estimator for residential consumers, combining bill-based sizing, subsidy estimates, rooftop field testing, and survey or test-kit inquiries.",
    status: "Live demo URL is listed in the repository metadata.",
    technologies: ["Next.js", "React", "TypeScript", "MongoDB", "Mongoose", "Capacitor"],
    image: null,
    github: "https://github.com/adityapathade1201-bit/EVS",
    liveDemo: "https://evs-psi-olive.vercel.app",
  },
  {
    title: "SafeTemp / HeatWatch",
    categories: ["research-innovation"],
    description: "A heat-safety intelligence platform for localized thermal-risk assessment and multi-channel alert dispatch, represented with its related HeatWatch/RescueNET implementation source.",
    status: "Implementation and deployment setup are documented in the source repositories.",
    technologies: ["React", "TypeScript", "Vite", "Supabase", "Capacitor", "Firebase Cloud Messaging"],
    image: null,
    github: "https://github.com/adityapathade1201-bit/SIH",
    liveDemo: "https://sihresque.vercel.app",
    relatedRepositories: [
      { label: "HeatWatch / RescueNET source", url: "https://github.com/adityapathade1201-bit/RescueNET-" },
    ],
  },
];
