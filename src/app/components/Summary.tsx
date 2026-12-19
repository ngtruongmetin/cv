import React from "react";
import type { RESUME_DATA } from "@/data/resume-data";
import { Section, SectionHeading } from "../../components/ui/section";

interface AboutProps {
  summary: typeof RESUME_DATA.summary;
  title: string;
  className?: string;
}

/**
 * Summary section component
 * Displays a summary of professional experience and goals
 */
export function Summary({ summary, title, className }: AboutProps) {
  return (
    <Section className={className}>
      <SectionHeading id="about-section">{title}</SectionHeading>
      <div className="text-pretty font-mono text-sm text-foreground/80 print:text-[12px]">
        {summary}
      </div>
    </Section>
  );
}
