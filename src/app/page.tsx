import React from "react";
import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/HeroSection";
import { AffiliationMarquee } from "@/components/sections/AffiliationMarquee";

const SelectedProjectsSection = dynamic(() =>
  import("@/components/sections/SelectedProjectsSection").then(
    (m) => m.SelectedProjectsSection
  )
);
const WorkAreasSection = dynamic(() =>
  import("@/components/sections/WorkAreasSection").then(
    (m) => m.WorkAreasSection
  )
);
const SkillRingsSection = dynamic(() =>
  import("@/components/sections/SkillRingsSection").then(
    (m) => m.SkillRingsSection
  )
);
const AboutSection = dynamic(() =>
  import("@/components/sections/AboutSection").then((m) => m.AboutSection)
);
const ExperienceSection = dynamic(() =>
  import("@/components/sections/ExperienceSection").then(
    (m) => m.ExperienceSection
  )
);
const RecommendationsSection = dynamic(() =>
  import("@/components/sections/RecommendationsSection").then(
    (m) => m.RecommendationsSection
  )
);
const ContactSection = dynamic(() =>
  import("@/components/sections/ContactSection").then((m) => m.ContactSection)
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AffiliationMarquee />
      <SelectedProjectsSection showViewAll={true} />
      <WorkAreasSection />
      <SkillRingsSection />
      <AboutSection />
      <ExperienceSection />
      <RecommendationsSection />
      <ContactSection />
    </>
  );
}
