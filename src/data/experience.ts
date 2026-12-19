export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  tags: string[];
  isPlaceholder?: boolean;
}

export interface RecommendationItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export const experiences: ExperienceEntry[] = [
  {
    id: "bserc-def-space",
    role: "Def-Space Winter Tech Intern (Drone Module)",
    organization: "Bharat Space Education Research Center (BSERC)",
    location: "New Delhi",
    period: "Dec 2025 – Present",
    description:
      "Working on drone technology with a focus on the payload system and drone delivery system concept. Authored an unpublished technical paper aligned with the BSERC project work.",
    tags: ["Drone Technology", "Payload System", "System Concept", "Research Paper"],
  },
  {
    id: "isi-kolkata-research",
    role: "Research Intern",
    organization: "Indian Statistical Institute (ISI)",
    location: "Kolkata",
    period: "Aug 2025 – Dec 2025",
    description:
      "Conducted structured data collection, rigorous preprocessing, and statistical analysis for research workflows, building strong grounding in empirical rigor.",
    tags: ["Data Collection", "Preprocessing", "Statistical Analysis", "Research"],
  },
  {
    id: "isro-drdo-linked-placeholder",
    role: "Research Intern — ISRO / DRDO-Linked Scheme [Placeholder]",
    organization: "Program / Lab Name [To Be Confirmed]",
    location: "India",
    period: "Dates [To Be Confirmed]",
    description:
      "Placeholder entry for your ISRO/DRDO-linked research internship(s). Paste the exact scheme title, host organization, dates, and scope here without inventing details.",
    tags: ["ISRO / DRDO-Linked", "Placeholder", "Add Exact Details"],
    isPlaceholder: true,
  },
];

/**
 * Recommendations / Mentor Quotes.
 * Kept empty by default: the Recommendations section automatically hides
 * whenever this array has zero items.
 *
 * Example entry:
 * {
 *   id: "mentor-1",
 *   quote: "Exact verified quote from mentor or professor.",
 *   author: "Dr. Name",
 *   role: "Professor / Scientist",
 *   organization: "Institution",
 * }
 */
export const recommendations: RecommendationItem[] = [];
