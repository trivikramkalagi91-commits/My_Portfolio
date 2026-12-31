import { NextResponse } from "next/server";

export const revalidate = 1800; // Refresh every 30 minutes automatically

const USERNAME = "Trivikram17";

const FALLBACK = {
  username: USERNAME,
  total: 87,
  easy: 62,
  medium: 24,
  hard: 1,
  badges: ["50 Days Badge 2026"],
  ranking: 1957604,
  live: false,
};

export async function GET() {
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0",
        Referer: "https://leetcode.com",
      },
      body: JSON.stringify({
        query: `
          query($u: String!) {
            matchedUser(username: $u) {
              submitStatsGlobal {
                acSubmissionNum {
                  difficulty
                  count
                }
              }
              badges {
                displayName
              }
              profile {
                ranking
              }
            }
          }
        `,
        variables: { u: USERNAME },
      }),
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      return NextResponse.json(FALLBACK);
    }

    const json = await res.json();
    const user = json?.data?.matchedUser;
    if (!user) {
      return NextResponse.json(FALLBACK);
    }

    const counts: Record<string, number> = {};
    for (const row of user.submitStatsGlobal?.acSubmissionNum ?? []) {
      counts[row.difficulty] = Number(row.count ?? 0);
    }

    return NextResponse.json({
      username: USERNAME,
      total: counts.All ?? FALLBACK.total,
      easy: counts.Easy ?? FALLBACK.easy,
      medium: counts.Medium ?? FALLBACK.medium,
      hard: counts.Hard ?? FALLBACK.hard,
      badges: (user.badges ?? [])
        .map((b: { displayName?: string }) => b.displayName)
        .filter(Boolean),
      ranking: user.profile?.ranking ?? null,
      live: true,
    });
  } catch {
    return NextResponse.json(FALLBACK);
  }
}
