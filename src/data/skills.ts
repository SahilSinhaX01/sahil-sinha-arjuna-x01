export interface SkillRing {
  id: string;
  name: string;
  comfortLevel: number; // 0-100 editable self-assessed comfort level
  summary: string;
  tools: string[];
}

export const skillRings: SkillRing[] = [
  {
    id: "python",
    name: "Python",
    comfortLevel: 88,
    summary: "Scripting, data preprocessing, scientific workflows",
    tools: ["Python", "NumPy / Pandas", "Automation"],
  },
  {
    id: "data-analysis",
    name: "Data Analysis",
    comfortLevel: 84,
    summary: "Collection, cleaning, statistical exploration",
    tools: ["R", "Probability", "EDA"],
  },
  {
    id: "cpp",
    name: "C / C++",
    comfortLevel: 76,
    summary: "Algorithms, foundational systems & problem solving",
    tools: ["C", "C++", "Data Structures"],
  },
  {
    id: "sql",
    name: "SQL & PostgreSQL",
    comfortLevel: 80,
    summary: "Relational & document modeling, CRUD, queries",
    tools: ["SQL", "PostgreSQL", "MongoDB"],
  },
  {
    id: "web",
    name: "Web & Tooling",
    comfortLevel: 78,
    summary: "Clean interfaces, version control & LaTeX writing",
    tools: ["HTML", "CSS", "Git / GitHub", "Overleaf"],
  },
];

export const coursework: string[] = [
  "Linear Algebra",
  "Calculus",
  "Discrete Mathematics",
  "Probability",
  "Data Science",
  "Python",
  "C / C++",
  "Quantum Computing",
];

export const toolStack: string[] = [
  "Python",
  "R",
  "C / C++",
  "SQL",
  "PostgreSQL",
  "MongoDB",
  "HTML",
  "CSS",
  "Git / GitHub",
  "Overleaf",
];
