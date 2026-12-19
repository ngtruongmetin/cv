import { Section, SectionHeading } from "@/components/ui/section";

export interface ContributionDay {
  date: string;
  intensity: string;
  count: number;
}

export interface GitHubCalendar {
  total: number;
  contributions: ContributionDay[][];
}

interface GitHubActivityProps {
  title: string;
  chartAlt: string;
  fallbackLabel: string;
  calendar: GitHubCalendar | null;
}

const GITHUB_PROFILE_URL = "https://github.com/ngtruongmetin";
const ACTIVITY_COLORS = ["#ebedf0", "#c6cbd1", "#8c959f", "#57606a", "#24292f"];
const WEEKDAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

function getDayDetails(day: ContributionDay) {
  const contributionLabel = day.count === 1 ? "contribution" : "contributions";
  const dateLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${day.date}T00:00:00Z`));

  return `${day.count} ${contributionLabel} on ${dateLabel}`;
}

function getActivityColor(intensity: string) {
  const parsed = Number.parseInt(intensity, 10);
  const level = Number.isNaN(parsed) ? 0 : parsed;
  return ACTIVITY_COLORS[Math.max(0, Math.min(level, ACTIVITY_COLORS.length - 1))];
}

export function GitHubActivity({
  title,
  chartAlt,
  fallbackLabel,
  calendar,
}: GitHubActivityProps) {
  return (
    <Section className="print:break-inside-avoid">
      <SectionHeading id="github-activity">{title}</SectionHeading>
      {calendar && calendar.contributions.length > 0 ? (
        <div
          className="github-activity-panel w-full overflow-x-auto rounded-lg border border-[#d0d7de] bg-white p-3 text-[#1f2328] print:overflow-visible"
          role="img"
          aria-label={`${chartAlt}: ${calendar.total} total contributions in the past year`}
        >
          <div className="min-w-[620px] print:min-w-0">
            <div
              className="mb-2 ml-8 grid h-4 gap-[3px] text-[10px] text-[#656d76]"
              style={{
                gridTemplateColumns: `repeat(${calendar.contributions.length}, minmax(0, 1fr))`,
              }}
              aria-hidden="true"
            >
              {calendar.contributions.map((week, index) => {
                const firstOfMonth = week.find((day) => day.date.slice(8, 10) === "01");
                const month = firstOfMonth
                  ? new Intl.DateTimeFormat("en-US", {
                      month: "short",
                      timeZone: "UTC",
                    }).format(new Date(`${firstOfMonth.date}T00:00:00Z`))
                  : "";

                return (
                  <span key={`${week[0]?.date ?? "week"}-${index}`} className="truncate">
                    {month}
                  </span>
                );
              })}
            </div>
            <div className="flex gap-2">
              <div
                className="grid w-6 shrink-0 grid-rows-7 gap-[3px] text-[9px] leading-[10px] text-[#656d76]"
                aria-hidden="true"
              >
                {WEEKDAY_LABELS.map((label, index) => (
                  <span key={`${label}-${index}`}>{label}</span>
                ))}
              </div>
              <div
                className="grid min-w-0 flex-1 gap-[3px]"
                style={{
                  gridTemplateColumns: `repeat(${calendar.contributions.length}, minmax(0, 1fr))`,
                }}
              >
                {calendar.contributions.map((week, weekIndex) => (
                  <div
                    className="grid grid-rows-7 gap-[3px]"
                    key={`${week[0]?.date ?? "week"}-${weekIndex}`}
                  >
                    {week.map((day) => {
                      const details = getDayDetails(day);

                      return (
                        <span
                          key={day.date}
                          className="aspect-square min-w-0 rounded-[2px] outline-offset-1 hover:outline hover:outline-1 hover:outline-[#24292f]"
                          style={{ backgroundColor: getActivityColor(day.intensity) }}
                          title={details}
                          aria-label={details}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="github-activity-panel rounded-lg border border-[#d0d7de] bg-white p-4 text-sm text-[#1f2328]">
          <a
            className="underline underline-offset-2 hover:text-black"
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {fallbackLabel}
          </a>
        </div>
      )}
    </Section>
  );
}
