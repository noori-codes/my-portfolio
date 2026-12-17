"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

type ContributionDay = {
  contributionCount: number;
  date: string;
  weekday: number;
};

type ContributionCalendar = {
  totalContributions: number;
  weeks: Array<{ contributionDays: ContributionDay[] }>;
};

type ContributionResponse = ContributionCalendar & { error?: never };
type ErrorResponse = { error: string };

function getLevel(count: number) {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function getMonthLabel(date: string) {
  const month = Number(date.slice(5, 7)) - 1;
  return new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" })
    .format(new Date(Date.UTC(2024, month, 1)));
}

export function GitHubActivity() {
  const [calendar, setCalendar] = useState<ContributionCalendar | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadContributions() {
      try {
        const response = await fetch("/api/github-contributions", {
          signal: controller.signal,
        });
        const result = (await response.json()) as
          | ContributionResponse
          | ErrorResponse;

        if (!response.ok) {
          throw new Error(
            "error" in result
              ? result.error
              : "GitHub activity could not be loaded.",
          );
        }

        setCalendar(result as ContributionCalendar);
      } catch (loadError) {
        if (controller.signal.aborted) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "GitHub activity could not be loaded.",
        );
      }
    }

    void loadContributions();
    return () => controller.abort();
  }, []);

  const monthLabels = calendar?.weeks.flatMap((week, index) => {
    const firstOfMonth = week.contributionDays.find((day) =>
      day.date.endsWith("-01"),
    );
    return firstOfMonth
      ? [{ index, label: getMonthLabel(firstOfMonth.date) }]
      : [];
  });

  return (
    <section
      id="activity"
      className="github-activity scroll-mt-[var(--header-h)] border-b border-border py-20 sm:py-28"
    >
      <div className="page-shell">
        <Reveal>
          <p className="section-label">Open source</p>
          <h2 className="section-title">GitHub activity</h2>
          <p className="section-lede">
            A snapshot of my contributions over the past year.
          </p>

          <div className="github-activity__panel">
            <div className="github-activity__header">
              <p className="github-activity__total" aria-live="polite">
                {calendar
                  ? `${calendar.totalContributions.toLocaleString()} contributions in the last year`
                  : error || "Loading GitHub activity…"}
              </p>
              <a
                href={site.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-activity__link"
              >
                {site.contact.githubUsername} ↗
              </a>
            </div>

            {calendar ? (
              <>
                <div className="github-activity__scroll">
                  <div className="github-activity__calendar">
                    <div className="github-activity__day-labels" aria-hidden>
                      <span />
                      <span>Mon</span>
                      <span />
                      <span>Wed</span>
                      <span />
                      <span>Fri</span>
                      <span />
                    </div>
                    <div className="github-activity__calendar-content">
                      <div
                        className="github-activity__months"
                        style={{
                          gridTemplateColumns: `repeat(${calendar.weeks.length}, minmax(0, 1fr))`,
                        }}
                        aria-hidden
                      >
                        {monthLabels?.map(({ index, label }) => (
                          <span
                            key={`${index}-${label}`}
                            style={{ gridColumn: index + 1 }}
                          >
                            {label}
                          </span>
                        ))}
                      </div>
                      <div
                        className="github-activity__weeks"
                        role="img"
                        aria-label={`Contribution calendar showing ${calendar.totalContributions} contributions over the past year`}
                      >
                        {calendar.weeks.map((week, index) => (
                          <div
                            className="github-activity__week"
                            key={`week-${index}`}
                          >
                            {week.contributionDays.map((day) => (
                              <span
                                aria-hidden
                                className="github-activity__day"
                                data-level={getLevel(day.contributionCount)}
                                key={day.date}
                                title={`${day.contributionCount} ${
                                  day.contributionCount === 1
                                    ? "contribution"
                                    : "contributions"
                                } on ${day.date}`}
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="github-activity__legend" aria-hidden>
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((level) => (
                    <span
                      className="github-activity__day"
                      data-level={level}
                      key={level}
                    />
                  ))}
                  <span>More</span>
                </div>
              </>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
