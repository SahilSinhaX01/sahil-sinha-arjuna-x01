export interface ProjectItem {
  slug: string;
  title: string;
  oneLiner: string;
  year: string;
  tags: string[];
  previewImage: string;
  previewAlt: string;
  previewIsLogo?: boolean;
  previewLogoBg?: "black" | "white";
  problem: string;
  approach: string;
  stack: string[];
  outcome: string;
  repoUrl?: string;
  demoUrl?: string;
  paperStatus?: string;
  isPlaceholder: boolean;
  placeholderNote?: string;
}

/**
 * Edit this file to showcase your selected projects.
 * Entries marked `isPlaceholder: true` are clearly labeled placeholders
 * awaiting your final selection from the GitHub candidate list.
 */
export const projects: ProjectItem[] = [
  {
    slug: "bserc-drone-payload-system",
    title: "Autonomous Medical Drone Payload & Release System",
    oneLiner:
      "MAVLink/ArduPilot mission control, PWM servo payload release concept, and technical manuscript developed at BSERC.",
    year: "2025–2026",
    tags: ["BSERC", "ArduPilot", "MAVLink", "Drone Payload"],
    previewImage: "/images/logos/bserc.webp",
    previewAlt: "Bharat Space Education Research Centre (BSERC) emblem",
    previewIsLogo: true,
    previewLogoBg: "black",
    problem:
      "Coordinating safe autonomous UAV takeoff, guided flight sequencing, and deterministic payload drop-and-relock cycles for lightweight medical delivery missions.",
    approach:
      "Built Python MAVLink flight-control and mission scripts (`mission_upload.py` and `drone_control.py` supporting simulation and hardware COM serial modes) paired with Arduino servo release firmware (`payload_release.ino`) and a supporting technical paper.",
    stack: [
      "Python (pymavlink)",
      "ArduPilot / MAVLink",
      "Arduino Payload Firmware",
      "Overleaf (LaTeX)",
    ],
    outcome:
      "Implemented simulated guided-mode takeoff, `MAV_CMD_DO_SET_SERVO` PWM release/lock cycling, and compiled the technical project report (`BSERC_Medical_Delivery_Drone_Report.pdf`) alongside an unpublished research manuscript.",
    repoUrl:
      "https://github.com/SahilSinhaX01/medical-delivery-drone-bserc",
    paperStatus: "Unpublished Technical Paper · BSERC",
    isPlaceholder: false,
  },
  {
    slug: "isi-kolkata-report-automation",
    title: "Automated Statistical Report Generation Pipeline",
    oneLiner:
      "Automated data preprocessing, statistical modeling, and report generation workflow developed during my research internship at ISI Kolkata.",
    year: "2025",
    tags: ["ISI Kolkata", "Report Automation", "Statistics", "Python"],
    previewImage: "/images/logos/isi-kolkata.png",
    previewAlt: "Indian Statistical Institute (ISI Kolkata) emblem",
    previewIsLogo: true,
    previewLogoBg: "white",
    problem:
      "Manual dataset cleaning, multi-batch statistical aggregation, and recurring report compilation create formatting overhead and repeatability bottlenecks in research workflows.",
    approach:
      "Developed an automated Python data ingestion, preprocessing, and statistical report-generation workflow during my Aug–Dec 2025 ISI Kolkata research internship.",
    stack: ["Python", "Data Preprocessing", "Statistical Analysis", "Automation"],
    outcome:
      "Streamlined end-to-end dataset validation through structured statistical report output during the ISI Kolkata internship.",
    paperStatus: "ISI Kolkata Internship · Report Automation",
    isPlaceholder: false,
  },
  {
    slug: "gitfit",
    title: "GitFit — Unified Competitive Programming & GitHub Tracker",
    oneLiner:
      "Full-stack web app integrating LeetCode, GitHub, and Codeforces profiles into one analytics, streak, and XP dashboard.",
    year: "2026",
    tags: ["React", "Firebase", "LeetCode", "Codeforces"],
    previewImage: "/images/logos/gitfit.jpg",
    previewAlt: "GitFit — Health of Code logo",
    previewIsLogo: true,
    previewLogoBg: "white",
    problem:
      "Competitive programmers and student developers frequently switch between LeetCode, Codeforces, and GitHub to track problem-solving streaks, contest ratings, and repository commits across separate platforms.",
    approach:
      "Engineered a React 19 and Tailwind CSS platform (gitfi-v1) backed by Firebase Authentication and Cloud Functions, featuring dedicated API/service adapters (leetcodeService.js, codeforcesService.js, githubService.js), analytics and gamified XP/achievement services, Recharts visualizations, and calendar heatmaps.",
    stack: [
      "React 19",
      "Tailwind CSS",
      "Firebase & Cloud Functions",
      "Recharts & Calendar Heatmap",
      "Framer Motion",
    ],
    outcome:
      "Unified handle onboarding (ConnectHandles.jsx), cross-platform coding analytics (Dashboard.jsx), and user notifications into a single interactive web application.",
    repoUrl: "https://github.com/SahilSinhaX01/gitfi-v1",
    paperStatus: "Featured App · GitHub (gitfi-v1)",
    isPlaceholder: false,
  },
  {
    slug: "selected-github-slot-two",
    title: "Quantum Information & Scientific Computing Study [Placeholder]",
    oneLiner:
      "Placeholder slot for a quantum information processing, quantum chemistry, or computational mathematics project.",
    year: "2026",
    tags: ["Quantum", "Scientific Computing", "Placeholder"],
    previewImage: "/images/logos/quantum-fridge.jpg",
    previewAlt:
      "Cryogenic dilution refrigerator hardware representing quantum computing study",
    problem:
      "[Placeholder] Define the theoretical or numerical problem explored.",
    approach:
      "[Placeholder] Describe the mathematical formulation, simulation setup, or notebook structure.",
    stack: ["Python", "Linear Algebra", "Probability", "Overleaf"],
    outcome:
      "[Placeholder] Add repository link, notes, or PDF write-up when ready.",
    isPlaceholder: true,
    placeholderNote:
      "Placeholder slot — fill in when you publish or select a quantum/research repository.",
  },
  {
    slug: "beyond-the-surface",
    title: "Beyond the Surface — Interactive Ocean Depth Landing Page",
    oneLiner:
      "Scroll-driven parallax landing page built for IIT Bombay as a Campus Ambassador, simulating a descent from the Surface Zone to the Hadal Trench.",
    year: "2026",
    tags: ["IIT Bombay CA", "HTML5", "CSS3", "JavaScript"],
    previewImage: "/images/chrome-data-figure.jpg",
    previewAlt: "Atmospheric monochrome artwork representing Beyond the Surface",
    problem:
      "Designing an engaging, scroll-reactive landing page for an IIT Bombay Campus Ambassador initiative that turns multi-zone ocean science into interactive visual storytelling.",
    approach:
      "Built with pure HTML5, CSS3, and ES6 JavaScript (index.html, style.css, app.js) featuring smooth parallax scrolling, marine life animations, depth lighting shifts across five ocean zones (Surface, Sunlight, Twilight, Midnight, and Hadal Trench), and ambient audio.",
    stack: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6)",
      "Parallax Scrolling",
      "Responsive Design",
    ],
    outcome:
      "Delivered an interactive, responsive web experience combining atmospheric visuals, ambient ocean soundscapes, and smooth CSS choreography.",
    repoUrl: "https://github.com/SahilSinhaX01/Beyond-the-Surface",
    paperStatus: "IIT Bombay Campus Ambassador · Landing Page",
    isPlaceholder: false,
  },
];
