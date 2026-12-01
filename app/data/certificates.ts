export type Certificate = {
  title: string;
  category:
    | "Programming & Development"
    | "AI & Generative AI"
    | "Data Analytics"
    | "Cloud & Cybersecurity"
    | "Industry Job Simulations";
  images: string[];
  issuer?: string;
  date?: string;
  description: string;
  learned: string;
};

export const certificates: Certificate[] = [
  {
    title: "AI Fluency Foundations",
    category: "AI & Generative AI",
    issuer: "Anthropic",
    images: ["/assets/certificates/ai_fluency_foundations.jpg"],
    description:
      "Foundational course exploring the structural pillars and technical frameworks behind modern generative AI platforms.",
    learned:
      "Core AI frameworks, architectural foundations, and structural principles governing modern generative AI systems.",
  },
  {
    title: "AI for Nonprofits",
    category: "AI & Generative AI",
    issuer: "Anthropic",
    images: ["/assets/certificates/ai_nonprofits.jpg"],
    description:
      "Practical training track on applying generative AI tools to streamline operational workflows and data organization.",
    learned:
      "Applying open-ended AI workflows to automate routine tasks, organize records, and support operational resource allocation.",
  },
  {
    title: "AI for Students",
    category: "AI & Generative AI",
    issuer: "Anthropic",
    images: ["/assets/certificates/ai_students.jpg"],
    description:
      "Academic learning path focused on responsible conversational AI workflows and applied prompt engineering.",
    learned:
      "Responsible conversational workflows, practical prompt design, and applying generative AI to learning and software builds.",
  },
  {
    title: "Claude 101",
    category: "AI & Generative AI",
    issuer: "Anthropic",
    images: ["/assets/certificates/claude101.jpg"],
    description:
      "Introductory training track covering operational patterns, model capabilities, and effective prompting inside Claude.",
    learned:
      "Foundational operational concepts, model capabilities, and structured prompt patterns for working effectively with Claude.",
  },
  {
    title: "Introduction to Modern AI",
    category: "AI & Generative AI",
    issuer: "Cisco Networking Academy",
    images: ["/assets/certificates/modern_ai1.jpg", "/assets/certificates/modern_ai_scored.jpg"],
    description:
      "Foundational AI course introducing machine learning principles, LLM-enabled chatbots, and multimodal prompting.",
    learned:
      "Core machine learning concepts, multimodal text-and-image prompting, and practical LLM workflows like summarization and tool use.",
  },
  {
    title: "Data Analytics Essentials",
    category: "Data Analytics",
    issuer: "Cisco Networking Academy",
    images: ["/assets/certificates/data_analytics_ess.jpg"],
    description:
      "Hands-on analytics curriculum covering data collection, processing workflows, statistical modeling, and visualization.",
    learned:
      "Data collection workflows, foundational data processing mechanics, statistical modeling, and data visualization patterns.",
  },
  {
    title: "Analyze Reviews",
    category: "Data Analytics",
    issuer: "Cisco Networking Academy",
    images: ["/assets/certificates/analyze_reviews.jpg"],
    description:
      "Applied AI and text-analytics module focused on extracting structured insights from unstructured customer reviews.",
    learned:
      "Applying natural language processing and sentiment analysis pipelines to parse unstructured customer reviews.",
  },
  {
    title: "JavaScript Essentials 1",
    category: "Programming & Development",
    issuer: "Cisco Networking Academy",
    images: ["/assets/certificates/js_ess1.jpg"],
    description:
      "Foundational programming course introducing core JavaScript syntax, control structures, and web scripting.",
    learned:
      "JavaScript fundamentals including variables, data types, control flow, loops, and function scopes for web logic.",
  },
  {
    title: "JavaScript Essentials 2",
    category: "Programming & Development",
    issuer: "Cisco Networking Academy",
    images: ["/assets/certificates/js_ess2.jpg"],
    description:
      "Intermediate JavaScript track covering prototypes, encapsulation, JSON handling, and asynchronous patterns.",
    learned:
      "Object-oriented JavaScript, prototypes, JSON handling, and asynchronous programming with callbacks and iterators.",
  },
  {
    title: "Python Essentials 1",
    category: "Programming & Development",
    issuer: "Cisco Networking Academy",
    images: ["/assets/certificates/python_ess1.jpg"],
    description:
      "Core Python 3 programming course covering program design, debugging, and object-oriented problem modeling.",
    learned:
      "Designing, debugging, and refactoring Python 3 programs alongside foundational object-oriented programming concepts.",
  },
  {
    title: "Python Essentials 2",
    category: "Programming & Development",
    issuer: "Cisco Networking Academy",
    images: ["/assets/certificates/python_ess2.jpg"],
    description:
      "Advanced Python 3 track focused on multi-module architecture, OOP design, and structured software workflows.",
    learned:
      "Multi-module Python architecture, advanced OOP modeling, and structured software development workflows.",
  },
  {
    title: "Google Cloud Certificate",
    category: "Cloud & Cybersecurity",
    images: ["/assets/certificates/google%20cloud%20certificate.png"],
    description:
      "Cloud computing credential covering managed cloud services and core infrastructure concepts.",
    learned:
      "Foundational cloud computing concepts, managed services, and cloud infrastructure fundamentals.",
  },
  {
    title: "Microsoft Certificate",
    category: "Cloud & Cybersecurity",
    images: ["/assets/certificates/microsoft%20certificate.png"],
    description:
      "Technology and cloud learning credential completed through Microsoft coursework.",
    learned:
      "Core cloud and modern technology concepts covered through Microsoft learning coursework.",
  },
  {
    title: "Mastering Cloud Computing and AWS",
    category: "Cloud & Cybersecurity",
    images: [
      "/assets/certificates/Mastering%20Cloud%20Computing%20and%20AWS_%20From%20Fundamentals%20to%20Advanced%20Practices.png",
    ],
    description:
      "Comprehensive cloud computing course covering core AWS architecture from fundamentals to practical deployment.",
    learned:
      "Cloud architecture fundamentals, core AWS services, and practical cloud deployment concepts.",
  },
  {
    title: "Networking and Security Professional",
    category: "Cloud & Cybersecurity",
    images: ["/assets/certificates/Networking%20and%20Security%20Professional.png"],
    description:
      "Credential focused on network architecture, communication protocols, and defensive security fundamentals.",
    learned:
      "Network architecture principles, security fundamentals, and defensive networking practices.",
  },
  {
    title: "Certificate of Pentesting Achievement",
    category: "Cloud & Cybersecurity",
    images: ["/assets/certificates/Certificate%20of%20Pentesting%20Achievement.png"],
    description:
      "Cybersecurity credential introducing penetration testing methodology and vulnerability assessment.",
    learned:
      "Foundational penetration testing concepts, vulnerability assessment, and security testing workflows.",
  },
  {
    title: "British Airways Job Simulation",
    category: "Industry Job Simulations",
    images: ["/assets/certificates/british_airways_forage.jpg"],
    description:
      "Virtual industry simulation centered on data-driven customer insight modeling and analytical reporting.",
    learned:
      "Data-driven customer insight modeling and practical business analysis in a simulated aviation context.",
  },
  {
    title: "Deloitte Job Simulation",
    category: "Industry Job Simulations",
    images: ["/assets/certificates/deloitte_forage.jpg"],
    description:
      "Virtual technology consulting simulation focused on structured analytical problem solving.",
    learned:
      "Structured analytical problem solving and technology consulting workflows in a simulated client engagement.",
  },
  {
    title: "JPMorgan Chase Job Simulation",
    category: "Industry Job Simulations",
    images: ["/assets/certificates/jpmorgan_forage.jpg"],
    description:
      "Virtual software engineering simulation modeled on financial technology workflows.",
    learned:
      "Financial technology and software engineering tasks modeled on real-world enterprise workflows.",
  },
  {
    title: "Mastercard Job Simulation",
    category: "Industry Job Simulations",
    images: ["/assets/certificates/mastercard_forage.jpg"],
    description:
      "Virtual cybersecurity simulation focused on threat awareness in payment-network environments.",
    learned:
      "Cybersecurity awareness and threat-identification practices in a simulated payment-network scenario.",
  },
];

export const certificateCategories = [
  "Programming & Development",
  "AI & Generative AI",
  "Data Analytics",
  "Cloud & Cybersecurity",
  "Industry Job Simulations",
] as const;
