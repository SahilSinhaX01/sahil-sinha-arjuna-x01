import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SelectedProjectsSection } from "@/components/sections/SelectedProjectsSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected engineering, data science, and research projects by Sahil Sinha.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-28 pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to home</span>
        </Link>
      </div>

      <SelectedProjectsSection
        showViewAll={false}
        headingAsPageTitle={true}
      />
    </div>
  );
}
