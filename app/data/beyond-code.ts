export type AboutFacet = {
  number: string;
  title: string;
  summary: string;
};

export type SkillGroup = {
  number: string;
  title: string;
  skills: string[];
};

export type EducationItem = {
  period: string;
  institution: string;
  credential: string;
  details: string;
};

export type ExperienceItem = {
  period: string;
  organization: string;
  role: string;
  summary: string;
  skills: string[];
};

export type BeyondHighlight = {
  number: string;
  title: string;
  copy: string;
};

export const beyondCodeData = {
  hero: {
    eyebrow: "Outside the interface",
    title: "Beyond the",
    titleEmphasis: "code.",
    intro:
      "Aditya Pathade — Second-Year B.Tech Information Technology Engineering Student exploring Data Science, AI/ML and building practical software projects.",
  },
  about: {
    eyebrow: "01 / About me",
    heading: "Curiosity, systems,",
    headingEmphasis: "and craft.",
    lead: "I am an Information Technology undergraduate at MIT Academy of Engineering, Pune, focused on the intersection of computer science fundamentals, data science workflows, and applied AI/ML.",
    body: "Across coursework, virtual industry tracks, and self-directed software builds, I enjoy turning complex questions into clear, usable tools—combining Python data pipelines, modern language models, and responsive web interfaces.",
    facets: [
      {
        number: "01",
        title: "Education",
        summary:
          "Pursuing a B.Tech. in Information Technology at MIT Academy of Engineering, Pune (2025 – 2029), following Higher Secondary education at Chaitanya's International School, Baramati (2025).",
      },
      {
        number: "02",
        title: "Technical interests",
        summary:
          "Data science workflows, applied machine learning, natural language processing, computer vision, and full-stack web engineering that makes intelligence accessible.",
      },
      {
        number: "03",
        title: "Learning journey",
        summary:
          "Grounded in hands-on credentials across Python, JavaScript, Data Analytics, and Modern AI with Cisco Networking Academy and Anthropic, alongside competitive mathematics (IYMC Pre-Final Round).",
      },
      {
        number: "04",
        title: "Project-building experience",
        summary:
          "Built prototypes spanning AI-assisted citizen guidance (Saksham), SME business agents (AutoBiz AI), emergency triage (TriageFlow AI), road-surface inspection (Pothole Detection), network simulation (NetPulse), solar estimation (SolarSquare), and thermal-risk alerts (SafeTemp / HeatWatch).",
      },
      {
        number: "05",
        title: "Professional goals",
        summary:
          "Deepen engineering rigor in data science and AI/ML systems while contributing to real-world software products, research experiments, and collaborative engineering teams.",
      },
    ] satisfies AboutFacet[],
  },
  skills: {
    eyebrow: "02 / Technical skills",
    heading: "Tools &",
    headingEmphasis: "foundations.",
    intro:
      "Technologies applied across academic coursework, certifications, and documented GitHub repositories.",
    groups: [
      {
        number: "01",
        title: "Programming Languages",
        skills: ["Python", "C", "TypeScript", "JavaScript"],
      },
      {
        number: "02",
        title: "AI & Machine Learning",
        skills: [
          "Large Language Models (LLMs)",
          "Prompt Engineering",
          "Multimodal Prompting",
          "Natural Language Processing",
          "Sentiment Analysis",
          "LangGraph",
          "Ultralytics YOLO",
          "OpenCV",
        ],
      },
      {
        number: "03",
        title: "Data Science & Analytics",
        skills: [
          "NumPy",
          "Pandas",
          "Data Analysis",
          "Statistical Modeling",
          "Data Visualization",
          "Recharts",
        ],
      },
      {
        number: "04",
        title: "Web Development",
        skills: [
          "Next.js",
          "React",
          "Vite",
          "Tailwind CSS",
          "FastAPI",
          "Framer Motion",
          "Zustand",
          "Streamlit",
          "Capacitor",
        ],
      },
      {
        number: "05",
        title: "Databases",
        skills: ["MongoDB", "Mongoose", "Supabase", "SQLite"],
      },
      {
        number: "06",
        title: "Development Tools",
        skills: ["Git", "GitHub", "Firebase Cloud Messaging"],
      },
    ] satisfies SkillGroup[],
  },
  educationAndExperience: {
    eyebrow: "03 / Education & experience",
    heading: "Academic path &",
    headingEmphasis: "training.",
    education: [
      {
        period: "2025 – 2029",
        institution: "MIT Academy of Engineering, Pune",
        credential: "B.Tech. — Information Technology",
        details: "Undergraduate engineering program focused on computer science fundamentals and data-driven software systems.",
      },
      {
        period: "2025",
        institution: "Chaitanya's International School, Baramati",
        credential: "Higher Secondary (12th, MSBSHSE)",
        details: "Completed higher secondary education before transitioning into undergraduate Information Technology studies.",
      },
    ] satisfies EducationItem[],
    experience: [
      {
        period: "01 Jun 2026 – 31 Jul 2026",
        organization: "Cisco",
        role: "IT / Computers — Software Virtual Intern",
        summary:
          "Completed a 60-hour virtual internship program focused on foundational technology tracks including modern AI architecture, network structures, programming models, data applications, and foundational machine learning concepts.",
        skills: ["Python", "Artificial Intelligence", "Machine Learning"],
      },
    ] satisfies ExperienceItem[],
  },
  highlights: {
    eyebrow: "04 / Community & highlights",
    heading: "Beyond the",
    headingEmphasis: "screen.",
    items: [
      {
        number: "01",
        title: "Co-curricular & speaking",
        copy: "Prepared and presented an academic poster and presentation on the alignment of Mathematics and Technology for a university-level competition on National Mathematics Day at Pune University.",
      },
      {
        number: "02",
        title: "Hackathons & problem solving",
        copy: "Participated in an intensive 4-hour hackathon, contributing to product ideation and structural planning for a Smart Community Health Monitoring and Early Warning System for Water-Borne Diseases.",
      },
      {
        number: "03",
        title: "Competitive mathematics",
        copy: "Ranked as a top qualifier in the international qualification stage and advanced to the Pre-Final Round of the International Youth Math Challenge (IYMC).",
      },
      {
        number: "04",
        title: "Personal interests",
        copy: "Strategic gaming, automotive aesthetics, exploring historical sites — alongside ongoing community feedback, talks, and creative highlights to be added as they are published.",
      },
    ] satisfies BeyondHighlight[],
  },
} as const;
