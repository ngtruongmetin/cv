import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Section, SectionHeading } from "../../components/ui/section";
import type { RESUME_DATA } from "../../data/resume-data";

type ProjectTags = readonly string[];

interface ProjectLinkProps {
  title: string;
}

/**
 * Renders the project title
 */
function ProjectLink({ title }: ProjectLinkProps) {
  return <span>{title}</span>;
}

interface ProjectResourceLinksProps {
  repository?: { label: string; href: string };
  demo?: { label: string; href: string };
}

function ProjectResourceLinks({ repository, demo }: ProjectResourceLinksProps) {
  const links = [repository, demo].filter(
    (link): link is { label: string; href: string } => Boolean(link),
  );

  if (links.length === 0) return null;

  return (
    <ul className="mt-3 flex list-none flex-wrap gap-2 p-0 text-xs print:hidden">
      {links.map(({ label, href }) => (
        <li key={href}>
          <a
            className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {label}
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

interface ProjectTagsProps {
  tags: ProjectTags;
}

/**
 * Renders a list of technology tags used in the project
 */
function ProjectTags({
  tags,
}: ProjectTagsProps) {
  if (tags.length === 0) return null;

  return (
    <ul
      className="mt-2 flex list-none flex-wrap gap-1 p-0"
      aria-label="Technologies used"
    >
      {tags.map((tag) => (
        <li key={tag}>
          <Badge
            className="px-1 py-0 text-[10px] print:px-1 print:py-0.5 print:text-[8px] print:leading-tight"
            variant="secondary"
          >
            {tag}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

interface ProjectCardProps {
  title: string;
  description: string;
  tags: ProjectTags;
  link?: { label: string; href: string };
  demoLink?: { label: string; href: string };
}

/**
 * Card component displaying project information
 */
function ProjectCard({
  title,
  description,
  tags,
  link,
  demoLink,
}: ProjectCardProps) {
  return (
    <Card className="flex h-full flex-col overflow-hidden border p-3">
      <CardHeader>
        <div className="space-y-1">
          <CardTitle className="text-base">
            <ProjectLink title={title} />
          </CardTitle>
          <CardDescription
            className="text-pretty font-mono text-xs print:text-[10px]"
            aria-label="Project description"
          >
            {description}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="mt-auto flex flex-col">
        <ProjectTags tags={tags} />
        <ProjectResourceLinks repository={link} demo={demoLink} />
      </CardContent>
    </Card>
  );
}

interface ProjectsProps {
  projects: (typeof RESUME_DATA)["projects"];
  title: string;
}

/**
 * Section component displaying all side projects
 */
export function Projects({
  projects,
  title,
}: ProjectsProps) {
  return (
    <Section className="scroll-mb-16 print:space-y-4">
      <SectionHeading id="side-projects">{title}</SectionHeading>
      <div
        className="-mx-3 grid grid-cols-1 gap-3 md:grid-cols-2 print:grid-cols-2 print:gap-2"
        role="feed"
        aria-labelledby="side-projects"
      >
        {projects.map((project) => (
          <article
            key={project.title}
            className="h-full" // Added h-full here
          >
            <ProjectCard
              title={project.title}
              description={project.description}
              tags={project.techStack}
              link={project.link}
              demoLink={project.demoLink}
            />
          </article>
        ))}
      </div>
    </Section>
  );
}
