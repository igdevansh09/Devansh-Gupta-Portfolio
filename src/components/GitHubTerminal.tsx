import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  avatar_url: string;
  html_url: string;
  company: string | null;
  blog: string | null;
  created_at: string;
}

interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
}

type OutputLine =
  | { type: "input"; text: string }
  | { type: "success"; text: string }
  | { type: "error"; text: string }
  | { type: "info"; text: string }
  | { type: "dim"; text: string }
  | { type: "divider" }
  | { type: "blank" };

const HELP_TEXT: OutputLine[] = [
  { type: "success", text: "╔══════════════════════════════════════════════╗" },
  { type: "success", text: "║       GitHub Explorer Terminal v1.0          ║" },
  { type: "success", text: "╚══════════════════════════════════════════════╝" },
  { type: "blank" },
  { type: "info", text: "Available commands:" },
  { type: "dim", text: "  user <username>     Fetch GitHub profile info" },
  { type: "dim", text: "  repos <username>    List top 5 repos by stars" },
  { type: "dim", text: "  compare <u1> <u2>  Compare two GitHub profiles" },
  { type: "dim", text: "  clear               Clear the terminal" },
  { type: "dim", text: "  help                Show this message" },
  { type: "blank" },
  { type: "dim", text: '  Try: user igdevansh09' },
];

function formatDate(iso: string) {
  const d = new Date(iso);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
}

function langColor(lang: string | null): string {
  const map: Record<string, string> = {
    JavaScript: "#f7df1e",
    TypeScript: "#3178c6",
    Python: "#3776ab",
    Go: "#00add8",
    Kotlin: "#7f52ff",
    Swift: "#f05138",
    Rust: "#dea584",
    Java: "#b07219",
    "C++": "#00599c",
    CSS: "#563d7c",
    HTML: "#e34c26",
    Shell: "#89e051",
    Dart: "#00b4ab",
  };
  return lang ? (map[lang] ?? "#aaaaaa") : "#555555";
}

async function fetchUser(username: string): Promise<GitHubUser> {
  const res = await fetch(`https://api.github.com/users/${username}`);
  if (!res.ok) throw new Error(res.status === 404 ? `User "${username}" not found.` : `API error ${res.status}`);
  return res.json();
}

async function fetchRepos(username: string): Promise<GitHubRepo[]> {
  const res = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=5`
  );
  if (!res.ok) throw new Error(`Failed to fetch repos for "${username}".`);
  const repos: GitHubRepo[] = await res.json();
  return repos.sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 5);
}

function userToLines(u: GitHubUser): OutputLine[] {
  const joined = formatDate(u.created_at);
  return [
    { type: "divider" },
    { type: "success", text: `  ${u.name ?? u.login} (@${u.login})` },
    u.bio ? { type: "info", text: `  "${u.bio.replace(/\r?\n/g, " ")}"` } : { type: "blank" },
    { type: "blank" },
    { type: "dim", text: `  📍 ${u.location ?? "Unknown"}` },
    u.company ? { type: "dim", text: `  🏢 ${u.company}` } : { type: "blank" },
    { type: "dim", text: `  📅 Joined ${joined}` },
    { type: "blank" },
    { type: "info", text: `  Repos: ${u.public_repos}   Followers: ${u.followers}   Following: ${u.following}` },
    { type: "dim", text: `  🔗 ${u.html_url}` },
    { type: "divider" },
  ];
}

function reposToLines(username: string, repos: GitHubRepo[]): OutputLine[] {
  const lines: OutputLine[] = [
    { type: "divider" },
    { type: "success", text: `  Top repos for @${username}` },
    { type: "blank" },
  ];
  if (repos.length === 0) {
    lines.push({ type: "dim", text: "  No public repos found." });
  } else {
    repos.forEach((r) => {
      lines.push({ type: "info", text: `  ★ ${r.stargazers_count}  ${r.name}` });
      if (r.description)
        lines.push({ type: "dim", text: `     ${r.description.slice(0, 70)}` });
      lines.push({
        type: "dim",
        text: `     ${r.language ?? "—"}  ⑂ ${r.forks_count}  Updated ${formatDate(r.updated_at)}`,
      });
      lines.push({ type: "blank" });
    });
  }
  lines.push({ type: "divider" });
  return lines;
}

function compareToLines(u1: GitHubUser, u2: GitHubUser): OutputLine[] {
  const winner = (a: number, b: number) => (a > b ? "←" : a < b ? "→" : "=");
  return [
    { type: "divider" },
    { type: "success", text: `  @${u1.login}  vs  @${u2.login}` },
    { type: "blank" },
    { type: "info", text: `  Repos      ${String(u1.public_repos).padStart(4)}  ${winner(u1.public_repos, u2.public_repos)}  ${u2.public_repos}` },
    { type: "info", text: `  Followers  ${String(u1.followers).padStart(4)}  ${winner(u1.followers, u2.followers)}  ${u2.followers}` },
    { type: "info", text: `  Following  ${String(u1.following).padStart(4)}  ${winner(u1.following, u2.following)}  ${u2.following}` },
    { type: "blank" },
    { type: "dim", text: `  ${u1.location ?? "?"}  vs  ${u2.location ?? "?"}` },
    { type: "divider" },
  ];
}

export function GitHubTerminal() {
  const [output, setOutput] = useState<OutputLine[]>(HELP_TEXT);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
  if (containerRef.current) {
    containerRef.current.scrollTo({
      top: containerRef.current.scrollHeight,
      behavior: "smooth"
    });
  }
}, [output, loading]);

  const pushLines = useCallback((lines: OutputLine[]) => {
    setOutput((prev) => [...prev, ...lines]);
  }, []);

  const runCommand = useCallback(
    async (raw: string) => {
      const cmd = raw.trim();
      if (!cmd) return;

      setHistory((h) => [cmd, ...h.slice(0, 49)]);
      setHistIdx(-1);
      pushLines([{ type: "input", text: `$ ${cmd}` }]);

      const parts = cmd.split(/\s+/);
      const verb = parts[0].toLowerCase();

      if (verb === "clear") {
        setOutput([]);
        return;
      }

      if (verb === "help") {
        pushLines(HELP_TEXT);
        return;
      }

      if (verb === "user") {
        const username = parts[1];
        if (!username) {
          pushLines([{ type: "error", text: "  Usage: user <github-username>" }]);
          return;
        }
        setLoading(true);
        try {
          const u = await fetchUser(username);
          pushLines(userToLines(u));
        } catch (e: unknown) {
          pushLines([{ type: "error", text: `  ✗ ${e instanceof Error ? e.message : "Unknown error"}` }]);
        } finally {
          setLoading(false);
        }
        return;
      }

      if (verb === "repos") {
        const username = parts[1];
        if (!username) {
          pushLines([{ type: "error", text: "  Usage: repos <github-username>" }]);
          return;
        }
        setLoading(true);
        try {
          const repos = await fetchRepos(username);
          pushLines(reposToLines(username, repos));
        } catch (e: unknown) {
          pushLines([{ type: "error", text: `  ✗ ${e instanceof Error ? e.message : "Unknown error"}` }]);
        } finally {
          setLoading(false);
        }
        return;
      }

      if (verb === "compare") {
        const [, u1name, u2name] = parts;
        if (!u1name || !u2name) {
          pushLines([{ type: "error", text: "  Usage: compare <user1> <user2>" }]);
          return;
        }
        setLoading(true);
        try {
          const [u1, u2] = await Promise.all([fetchUser(u1name), fetchUser(u2name)]);
          pushLines(compareToLines(u1, u2));
        } catch (e: unknown) {
          pushLines([{ type: "error", text: `  ✗ ${e instanceof Error ? e.message : "Unknown error"}` }]);
        } finally {
          setLoading(false);
        }
        return;
      }

      pushLines([
        { type: "error", text: `  ✗ Unknown command: "${verb}"` },
        { type: "dim", text: '  Type "help" to see available commands.' },
      ]);
    },
    [pushLines]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const cmd = input;
      setInput("");
      runCommand(cmd);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(histIdx - 1, -1);
      setHistIdx(next);
      setInput(next === -1 ? "" : (history[next] ?? ""));
    }
  };

  function renderLine(line: OutputLine, i: number) {
    if (line.type === "divider")
      return <div key={i} className="text-white/10 py-0.5">{"─".repeat(46)}</div>;
    if (line.type === "blank") return <div key={i} className="h-2" />;

    const colorMap = {
      input: "text-white/80",
      success: "text-emerald-400",
      error: "text-red-400",
      info: "text-blue-300",
      dim: "text-white/35",
    } as const;

    return (
      <div key={i} className={`whitespace-pre-wrap break-all text-xs leading-5 ${colorMap[line.type]}`}>
        {line.text}
      </div>
    );
  }

  const quickCommands = [
    { label: "My profile", cmd: "user igdevansh09" },
    { label: "My repos", cmd: "repos igdevansh09" },
    { label: "Compare devs", cmd: "compare igdevansh09 torvalds" },
    { label: "Help", cmd: "help" },
  ];

  return (
    <section id="terminal" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-xs font-mono text-blue-400/60 uppercase tracking-widest block mb-3">
            Interactive
          </span>
          <h2 className="text-4xl font-bold text-white mb-4">GitHub Explorer</h2>
          <p className="text-white/40 text-lg max-w-xl">
            A live terminal hooked up to the GitHub API. Type any username to explore their profile and repos.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.04] border-b border-white/8">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <span className="text-white/25 text-xs font-mono ml-3 tracking-wide">
                github-explorer — bash
              </span>
            </div>

            <div
              ref={containerRef}
              className="p-4 h-96 overflow-y-auto scrollbar-thin font-mono bg-black/40"
              onClick={() => inputRef.current?.focus()}
            >
              {output.map(renderLine)}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-emerald-400/60 mt-1">
                  <span className="animate-pulse">fetching</span>
                  <span className="inline-flex gap-0.5">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="w-1 h-1 rounded-full bg-emerald-400 animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </span>
                </div>
              )}

              <div
                className={`flex items-center gap-2 mt-2 ${loading ? "opacity-30 pointer-events-none" : ""}`}
              >
                <span className="text-emerald-400 text-xs">$</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={loading}
                  placeholder="type a command..."
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="flex-1 bg-transparent text-white/80 text-xs font-mono outline-none placeholder:text-white/15 caret-emerald-400"
                />
              </div>
              
            </div>

            <div className="px-4 py-3 border-t border-white/5 bg-white/[0.02] flex flex-wrap gap-2">
              {quickCommands.map(({ label, cmd }) => (
                <button
                  key={cmd}
                  onClick={() => {
                    setInput(cmd);
                    setTimeout(() => runCommand(cmd), 0);
                    setInput("");
                  }}
                  disabled={loading}
                  className="text-[10px] font-mono px-2.5 py-1 rounded bg-white/4 border border-white/8 text-white/35 hover:text-white/70 hover:border-white/20 hover:bg-white/8 transition-all disabled:opacity-30"
                >
                  {label}
                </button>
              ))}
              <span className="text-[10px] font-mono text-white/15 ml-auto self-center hidden sm:block">
                ↑↓ for history · Enter to run
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
