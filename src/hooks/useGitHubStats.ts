import { useEffect, useState } from "react";

interface GitHubSummary {
  publicRepos: number | null;
  followers: number | null;
}

let cachedSummary: GitHubSummary | null = null;
let inFlightPromise: Promise<GitHubSummary> | null = null;

function loadGitHubSummary(): Promise<GitHubSummary> {
  if (cachedSummary) return Promise.resolve(cachedSummary);
  if (inFlightPromise) return inFlightPromise;

  inFlightPromise = fetch("https://api.github.com/users/igdevansh09")
    .then((res) => {
      if (!res.ok) throw new Error(`GitHub API ${res.status}`);
      return res.json();
    })
    .then((data) => {
      const summary: GitHubSummary = {
        publicRepos:
          typeof data.public_repos === "number" ? data.public_repos : null,
        followers: typeof data.followers === "number" ? data.followers : null,
      };
      cachedSummary = summary;
      return summary;
    })
    .catch(() => ({ publicRepos: null, followers: null }))
    .finally(() => {
      inFlightPromise = null;
    });

  return inFlightPromise;
}

export function useGitHubStats() {
  const [stats, setStats] = useState<GitHubSummary>(
    cachedSummary ?? { publicRepos: null, followers: null }
  );

  useEffect(() => {
    let active = true;
    loadGitHubSummary().then((summary) => {
      if (active) setStats(summary);
    });
    return () => {
      active = false;
    };
  }, []);

  return {
    repoCount: stats.publicRepos !== null ? String(stats.publicRepos) : "12+",
    followersCount: stats.followers !== null ? String(stats.followers) : "—",
  };
}
