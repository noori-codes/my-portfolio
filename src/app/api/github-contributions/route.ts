import { createHash } from "node:crypto";
import { unstable_cache } from "next/cache";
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

type GitHubResponse = {
  data?: {
    user?: {
      contributionsCollection: {
        contributionCalendar: ContributionCalendar;
      };
    } | null;
  } | null;
  errors?: Array<{ message: string }>;
};

const query = `
  query ContributionCalendar($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
              weekday
            }
          }
        }
      }
    }
  }
`;

function isContributionCalendar(value: unknown): value is ContributionCalendar {
  if (typeof value !== "object" || value === null) return false;
  const calendar = value as Partial<ContributionCalendar>;

  return (
    typeof calendar.totalContributions === "number" &&
    Array.isArray(calendar.weeks) &&
    calendar.weeks.every(
      (week) =>
        Array.isArray(week.contributionDays) &&
        week.contributionDays.every(
          (day) =>
            typeof day.contributionCount === "number" &&
            typeof day.date === "string" &&
            typeof day.weekday === "number",
        ),
    )
  );
}

async function fetchContributionCalendar(token: string) {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    body: JSON.stringify({
      query,
      variables: { login: site.contact.githubUsername },
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`GitHub returned HTTP ${response.status}`);
  }

  const result = (await response.json()) as GitHubResponse;
  if (result.errors?.length) {
    throw new Error(result.errors.map(({ message }) => message).join("; "));
  }

  const calendar = result.data?.user?.contributionsCollection.contributionCalendar;
  if (!isContributionCalendar(calendar)) {
    throw new Error("GitHub returned an invalid contribution calendar");
  }

  return calendar;
}

export async function GET() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return Response.json(
      {
        error:
          "GitHub activity needs a GITHUB_TOKEN configured in the server environment.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const tokenFingerprint = createHash("sha256").update(token).digest("hex");
  const getCachedCalendar = unstable_cache(
    () => fetchContributionCalendar(token),
    ["github-contributions", site.contact.githubUsername, tokenFingerprint],
    { revalidate: 3600 },
  );

  try {
    const calendar = await getCachedCalendar();
    return Response.json(calendar, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("Failed to fetch GitHub contributions:", error);
    return Response.json(
      { error: "GitHub activity could not be loaded. Please try again later." },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
