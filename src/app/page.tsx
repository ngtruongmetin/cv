import type { Metadata } from "next";
import { Suspense } from "react";
import { CommandMenu } from "@/components/command-menu";
import { GitHubActivity, type GitHubCalendar } from "@/components/github-activity";
import { SectionErrorBoundary } from "@/components/section-error-boundary";
import { SectionSkeleton } from "@/components/section-skeleton";
import { RESUME_DATA_EN } from "@/data/resume-data";
import { generateResumeStructuredData } from "@/lib/structured-data";
import { Education } from "./components/Education";
import { Header } from "./components/Header";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Summary } from "./components/Summary";
import { WorkExperience } from "./components/WorkExperience";

const CONTRIBUTION_CALENDAR_URL =
  "https://gh-calendar.rschristian.dev/user/ngtruongmetin";

export const metadata: Metadata = {
  title: { absolute: `${RESUME_DATA_EN.name} - Resume` },
  description: RESUME_DATA_EN.about,
  openGraph: {
    title: `${RESUME_DATA_EN.name} - Resume`,
    description: RESUME_DATA_EN.about,
    type: "profile",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: `${RESUME_DATA_EN.name} - Resume`,
    description: RESUME_DATA_EN.about,
  },
};

async function getGitHubCalendar(): Promise<GitHubCalendar | null> {
  try {
    const response = await fetch(CONTRIBUTION_CALENDAR_URL, {
      next: { revalidate: 86400 },
    });

    if (!response.ok) return null;

    const calendar = (await response.json()) as GitHubCalendar;
    if (!Array.isArray(calendar.contributions)) return null;

    return calendar;
  } catch {
    return null;
  }
}

export default async function ResumePage() {
  const data = RESUME_DATA_EN;
  const calendar = await getGitHubCalendar();
  const structuredData = generateResumeStructuredData(data);
  const links = [
    ...(data.personalWebsiteUrl
      ? [{ url: data.personalWebsiteUrl, title: "Personal Website" }]
      : []),
    ...data.contact.social.map((social) => ({
      url: social.url,
      title: social.name,
    })),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Safe for JSON-LD structured data
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main
        className="container relative mx-auto scroll-my-12 overflow-auto p-4 print:p-11 md:p-16"
        id="main-content"
      >
        <div className="sr-only">
          <h1>{data.name}&apos;s Resume</h1>
        </div>

        <section
          className="mx-auto w-full max-w-2xl space-y-8 bg-white print:space-y-4"
          aria-label={data.labels.about}
        >
          <SectionErrorBoundary sectionName="Header">
            <Suspense fallback={<SectionSkeleton lines={4} />}>
              <Header data={data} />
            </Suspense>
          </SectionErrorBoundary>

          <div className="space-y-8 print:space-y-4">
            <SectionErrorBoundary sectionName={data.labels.about}>
              <Suspense fallback={<SectionSkeleton lines={2} />}>
                <Summary summary={data.summary} title={data.labels.about} />
              </Suspense>
            </SectionErrorBoundary>

            <SectionErrorBoundary sectionName={data.labels.experience}>
              <Suspense fallback={<SectionSkeleton lines={6} />}>
                <WorkExperience work={data.work} title={data.labels.experience} />
              </Suspense>
            </SectionErrorBoundary>

            <SectionErrorBoundary sectionName={data.labels.education}>
              <Suspense fallback={<SectionSkeleton lines={3} />}>
                <Education education={data.education} title={data.labels.education} />
              </Suspense>
            </SectionErrorBoundary>

            <SectionErrorBoundary sectionName={data.labels.skills}>
              <Suspense fallback={<SectionSkeleton lines={2} />}>
                <Skills skills={data.skills} title={data.labels.skills} />
              </Suspense>
            </SectionErrorBoundary>

            <SectionErrorBoundary sectionName={data.labels.projects}>
              <Suspense fallback={<SectionSkeleton lines={5} />}>
                <Projects projects={data.projects} title={data.labels.projects} />
              </Suspense>
            </SectionErrorBoundary>

            <GitHubActivity
              title={data.labels.githubActivity}
              chartAlt={data.labels.githubChartAlt}
              fallbackLabel={data.labels.githubProfileFallback}
              calendar={calendar}
            />
          </div>
        </section>

        <nav className="print:hidden" aria-label={data.labels.links}>
          <CommandMenu links={links} labels={data.labels} />
        </nav>
      </main>
    </>
  );
}
