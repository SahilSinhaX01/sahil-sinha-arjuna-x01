export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  phone: string;
  bookingUrl: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution?: string;
  status: string;
  period: string;
  focus: string;
}

export interface MarqueeAffiliation {
  id: string;
  name: string;
  shortLabel: string;
  roleHint: string;
  logo?: string;
  invertOnDark?: boolean;
  isPlaceholder?: boolean;
}

export interface WorkArea {
  number: string;
  slug: string;
  title: string;
  description: string;
  tags: string[];
  topicPrompt: string;
  accentType: "data" | "python" | "quantum" | "drone";
  imageUrl: string;
  highlight?: string;
}

export interface MethodStep {
  number: string;
  title: string;
  description: string;
  detail: string;
  illustration: "understand" | "build" | "iterate";
}

export interface ProfileData {
  wordmark: string;
  name: string;
  eyebrow: string;
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  heroHeadlineAccent: string;
  heroSubline: string;
  bio: string;
  ambitionLine: string;
  interests: string[];
  cvUrl: string;
  cvIsPlaceholder: boolean;
  avatarImage: string;
  avatarAlt: string;
  formspreeEndpoint: string;
  socials: SocialLinks;
  education: EducationEntry[];
  affiliations: MarqueeAffiliation[];
  workAreas: WorkArea[];
  methodSteps: MethodStep[];
  footerClosingLine: string;
  siteUrl: string;
}

export const profile: ProfileData = {
  wordmark: "Sahil Sinha",
  name: "Sahil Sinha",
  eyebrow: "Student · Researcher · Builder",
  heroHeadlineLine1: "Curious by nature.",
  heroHeadlineLine2: "Built with code.",
  heroHeadlineAccent: "Built with code.",
  heroSubline:
    "Integrated M.Sc. student and IIT Madras BS Data Science student working across data science, quantum computing and research.",
  bio: "I am an Integrated M.Sc. student concurrently pursuing a BS in Data Science and Applications at IIT Madras. My work centers on theoretical computer science, quantum computing, and early-stage hardware-software integration—with an eye toward building a research-driven technology venture one day.",
  ambitionLine:
    "Focused on theoretical computer science, quantum computing, hardware-software integration, AI, and data science.",
  interests: [
    "Computer Science",
    "Theoretical Computer Science",
    "Quantum Computing",
    "Data Science",
    "Artificial Intelligence",
  ],
  // PLACEHOLDER: Replace with your real PDF resume under public/cv/sahil-sinha-cv.pdf
  cvUrl: "/cv/sahil-sinha-cv.pdf",
  cvIsPlaceholder: true,
  avatarImage: "/images/sahil-portrait.jpg",
  avatarAlt: "Portrait of Sahil Sinha",
  // PLACEHOLDER: Replace with your Formspree endpoint, e.g. https://formspree.io/f/yourFormId
  formspreeEndpoint: "https://formspree.io/f/YOUR_FORMSPREE_ID",
  socials: {
    github: "https://github.com/SahilSinhaX01",
    linkedin: "https://www.linkedin.com/in/sahil-sinha-arjuna-x01/",
    email: "sahilsinha386386@gmail.com",
    phone: "+91 8825291260",
    // PLACEHOLDER: Replace with your Cal.com / Calendly link if you want live scheduling
    bookingUrl: "#contact-form",
  },
  education: [
    {
      id: "integrated-msc",
      degree: "Integrated M.Sc.",
      // Intentionally omitted per preference: refer only as Integrated M.Sc. student
      status: "Ongoing",
      period: "Current",
      focus: "Core sciences, mathematical foundations, and scientific research",
    },
    {
      id: "iitm-bs",
      degree: "BS in Data Science and Applications",
      institution: "IIT Madras",
      status: "Ongoing",
      period: "Current",
      focus: "Statistics, computational thinking, Python, databases, and applied ML",
    },
  ],
  affiliations: [
    {
      id: "isi-kolkata",
      name: "ISI Kolkata",
      shortLabel: "Indian Statistical Institute",
      roleHint: "Research Intern · Aug–Dec 2025",
      logo: "/images/logos/isi-kolkata.png",
      invertOnDark: true,
    },
    {
      id: "iit-madras",
      name: "IIT Madras",
      shortLabel: "BS Data Science & Applications",
      roleHint: "Undergraduate Degree · Ongoing",
      logo: "/images/logos/iit-madras.webp",
    },
    {
      id: "bserc",
      name: "BSERC",
      shortLabel: "Bharat Space Education Research Centre",
      roleHint: "Def-Space Winter Tech Intern · Dec 2025–Present",
      logo: "/images/logos/bserc.webp",
    },
    {
      id: "isro-linked",
      name: "ISRO",
      shortLabel: "ISRO-Linked Scheme (Confirm Details)",
      roleHint: "Add exact program title & dates",
      logo: "/images/logos/isro.webp",
      isPlaceholder: true,
    },
  ],
  workAreas: [
    {
      number: "01",
      slug: "data-science-ml",
      title: "Data Science & ML",
      description:
        "Structured data collection, cleaning pipelines, exploratory statistics, and careful modeling grounded in probability and linear algebra.",
      tags: ["Python", "Statistics", "PostgreSQL", "EDA"],
      topicPrompt:
        "Hi Sahil, I'd like to collaborate on a Data Science & Statistical Analysis project.",
      accentType: "data",
      imageUrl: "/images/neural-network-brain.jpg",
      highlight: "ISI · IITM",
    },
    {
      number: "02",
      slug: "python-software",
      title: "Python & Software",
      description:
        "Clean, reproducible scripts, database-backed tooling, and responsive web interfaces built with TypeScript, SQL, and versioned workflows.",
      tags: ["Python", "C/C++", "SQL", "Git/GitHub"],
      topicPrompt:
        "Hi Sahil, I'd like to discuss a Python or full-stack software build.",
      accentType: "python",
      imageUrl: "/images/retro-workstation.jpg",
      highlight: "Systems & Web",
    },
    {
      number: "03",
      slug: "quantum-computing",
      title: "Quantum Computing",
      description:
        "Exploring quantum information processing, quantum algorithms, and theoretical computer science fundamentals.",
      tags: ["Quantum Info", "Algorithms", "TCS", "Overleaf"],
      topicPrompt:
        "Hi Sahil, I'd love to connect around Quantum Computing research.",
      accentType: "quantum",
      imageUrl: "/images/waveform-silhouette.jpg",
      highlight: "QIP · TCS",
    },
    {
      number: "04",
      slug: "drones-embedded-concepts",
      title: "Drones & Embedded Concepts",
      description:
        "Payload mechanism concepts, mission-level systems thinking, and technical paper drafting from aerospace internship work.",
      tags: ["Drone Payload", "Systems Design", "BSERC", "Technical Writing"],
      topicPrompt:
        "Hi Sahil, I'd like to collaborate on Drone Systems or Embedded concepts.",
      accentType: "drone",
      imageUrl: "/images/hero-disc-concept.jpg",
      highlight: "BSERC UAV",
    },
  ],
  methodSteps: [
    {
      number: "01",
      title: "Understand the problem",
      description:
        "Start from first principles—map assumptions, constraints, and what the data or physical system actually tells us before writing code.",
      detail: "Literature review · Data audit · Mathematical framing",
      illustration: "understand",
    },
    {
      number: "02",
      title: "Build and test",
      description:
        "Prototype small, verifiable modules in Python, C/C++, or SQL, validating edge cases and statistical sanity at each step.",
      detail: "Reproducible scripts · Statistical checks · Clean Git history",
      illustration: "build",
    },
    {
      number: "03",
      title: "Iterate and share",
      description:
        "Refine based on measurements, document clearly in Overleaf or Markdown, and ship readable code or research notes others can build on.",
      detail: "Documentation · LaTeX write-ups · Open iteration",
      illustration: "iterate",
    },
  ],
  footerClosingLine: "Got an idea? Let's build it.",
  siteUrl: "https://sahilsinha.vercel.app",
};
