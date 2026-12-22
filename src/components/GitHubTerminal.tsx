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
  { type: "success", text: "devansh-cli — profile & live GitHub API" },
  { type: "blank" },
  { type: "info", text: "Profile" },
  { type: "dim", text: "  whoami              Role, focus & education" },
  { type: "dim", text: "  stack               Full Stack AI engineering stack" },
  { type: "dim", text: "  projects            Featured AI & shipped products" },
  { type: "dim", text: "  contact             Email & social links" },
  { type: "blank" },
  { type: "info", text: "GitHub API" },
  { type: "dim", text: "  user <username>     Fetch GitHub profile info" },
  { type: "dim", text: "  repos <username>    List top 5 repos by stars" },
  { type: "dim", text: "  compare <u1> <u2>   Compare two GitHub profiles" },
  { type: "dim", text: "  clear               Clear terminal output" },
  { type: "blank" },
  { type: "dim", text: "Try: whoami  or  user igdevansh09" },
];

const PROFILE_COMMANDS: Record<string, OutputLine[]> = {
  whoami: [
    { type: "divider" },
    { type: "success", text: "Devansh Gupta (@igdevansh09)" },
    { type: "info", text: "Role      : Full Stack AI Engineer" },
    { type: "dim", text: "Focus     : Multi-agent LLMs, RAG, APIs, Web & Mobile" },
    { type: "dim", text: "Education : B.Tech, NSUT New Delhi (2023 – 2027)" },
    { type: "dim", text: "Location  : Delhi, India" },
    { type: "divider" },
  ],
  stack: [
    { type: "divider" },
    { type: "success", text: "Tech Stack" },
    { type: "blank" },
    { type: "info", text: "AI & Agents  : LangGraph, LangChain, RAG, MCP, Gemini, Mistral, Whisper, PyTorch" },
    { type: "info", text: "Backend/Data : Python, NestJS, Node.js, PostgreSQL, pgvector, ChromaDB, MongoDB, Redis" },
    { type: "info", text: "Client       : Next.js, React, TypeScript, React Native (Expo), Zustand" },
    { type: "info", text: "Infra & Core : Docker, Supabase, Firebase, OpenCV, C++, Git" },
    { type: "divider" },
  ],
  projects: [
    { type: "divider" },
    { type: "success", text: "Selected Projects" },
    { type: "blank" },
    { type: "info", text: "MAP                        Multi-agent AI workspace (LangGraph, Docker)" },
    { type: "info", text: "Loop                       AI hackathon matchmaking (Gemini, pgvector)" },
    { type: "info", text: "AI Video Assistant         Whisper/Sarvam + ChromaDB RAG + Mistral" },
    { type: "info", text: "Low-Light Face Anti-Spoof  MiniFASNet + UniFace + ArcFace" },
    { type: "info", text: "Brain Plus Academy         RBAC Expo app + Firebase (Play Store)" },
    { type: "divider" },
  ],
  contact: [
    { type: "divider" },
    { type: "success", text: "Contact" },
    { type: "info", text: "Email    : devanshgupta09072004@gmail.com" },
    { type: "info", text: "GitHub   : https://github.com/igdevansh09" },
    { type: "info", text: "LinkedIn : https://linkedin.com/in/igdevansh09" },
    { type: "info", text: "Hashnode : https://hashnode.com/@igdevansh09" },
    { type: "divider" },
  ],
};

function formatDate(iso: string) {
  const d = new Date(iso);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
}

async function fetchUser(username: string): Promise<GitHubUser> {
  const res = await fetch(`https://api.github.com/users/${username}`);
  if (!res.ok) {
    throw new Error(
      res.status === 404
        ? `User "${username}" not found.`
        : `API error ${res.status}`
    );
  }
  return res.json();
}

async function fetchRepos(username: string): Promise<GitHubRepo[]> {
  const res = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=10`
  );
  if (!res.ok) throw new Error(`Failed to fetch repos for "${username}".`);
  const repos: GitHubRepo[] = await res.json();
  return repos
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 5);
}

function userToLines(u: GitHubUser): OutputLine[] {
  const joined = formatDate(u.created_at);
  return [
    { type: "divider" },
    { type: "success", text: `${u.name ?? u.login} (@${u.login})` },
    u.bio
      ? { type: "info", text: `"${u.bio.replace(/\r?\n/g, " ")}"` }
      : { type: "blank" },
    { type: "blank" },
    { type: "dim", text: `Location : ${u.location ?? "Unknown"}` },
    ...(u.company ? [{ type: "dim" as const, text: `Company  : ${u.company}` }] : []),
    { type: "dim", text: `Joined   : ${joined}` },
    { type: "blank" },
    {
      type: "info",
      text: `Repos: ${u.public_repos}   Followers: ${u.followers}   Following: ${u.following}`,
    },
    { type: "dim", text: u.html_url },
    { type: "divider" },
  ];
}

function reposToLines(username: string, repos: GitHubRepo[]): OutputLine[] {
  const lines: OutputLine[] = [
    { type: "divider" },
    { type: "success", text: `Top repos for @${username}` },
    { type: "blank" },
  ];
  if (repos.length === 0) {
    lines.push({ type: "dim", text: "No public repos found." });
  } else {
    repos.forEach((r) => {
      lines.push({ type: "info", text: `★ ${r.stargazers_count}  ${r.name}` });
      if (r.description) {
        lines.push({ type: "dim", text: `  ${r.description.slice(0, 74)}` });
      }
      lines.push({
        type: "dim",
        text: `  ${r.language ?? "—"}  ·  ${r.forks_count} forks  ·  Updated ${formatDate(r.updated_at)}`,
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
    { type: "success", text: `@${u1.login}  vs  @${u2.login}` },
    { type: "blank" },
    {
      type: "info",
      text: `Repos      ${String(u1.public_repos).padStart(4)}  ${winner(u1.public_repos, u2.public_repos)}  ${u2.public_repos}`,
    },
    {
      type: "info",
      text: `Followers  ${String(u1.followers).padStart(4)}  ${winner(u1.followers, u2.followers)}  ${u2.followers}`,
    },
    {
      type: "info",
      text: `Following  ${String(u1.following).padStart(4)}  ${winner(u1.following, u2.following)}  ${u2.following}`,
    },
    { type: "blank" },
    { type: "dim", text: `${u1.location ?? "?"}  vs  ${u2.location ?? "?"}` },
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
        behavior: "smooth",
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

      if (verb in PROFILE_COMMANDS) {
        pushLines(PROFILE_COMMANDS[verb]);
        return;
      }

      if (verb === "user") {
        const username = parts[1];
        if (!username) {
          pushLines([{ type: "error", text: "Usage: user <github-username>" }]);
          return;
        }
        setLoading(true);
        try {
          const u = await fetchUser(username);
          pushLines(userToLines(u));
        } catch (e: unknown) {
          pushLines([
            {
              type: "error",
              text: e instanceof Error ? e.message : "Unknown error",
            },
          ]);
        } finally {
          setLoading(false);
        }
        return;
      }

      if (verb === "repos") {
        const username = parts[1];
        if (!username) {
          pushLines([{ type: "error", text: "Usage: repos <github-username>" }]);
          return;
        }
        setLoading(true);
        try {
          const repos = await fetchRepos(username);
          pushLines(reposToLines(username, repos));
        } catch (e: unknown) {
          pushLines([
            {
              type: "error",
              text: e instanceof Error ? e.message : "Unknown error",
            },
          ]);
        } finally {
          setLoading(false);
        }
        return;
      }

      if (verb === "compare") {
        const [, u1name, u2name] = parts;
        if (!u1name || !u2name) {
          pushLines([{ type: "error", text: "Usage: compare <user1> <user2>" }]);
          return;
        }
        setLoading(true);
        try {
          const [u1, u2] = await Promise.all([
            fetchUser(u1name),
            fetchUser(u2name),
          ]);
          pushLines(compareToLines(u1, u2));
        } catch (e: unknown) {
          pushLines([
            {
              type: "error",
              text: e instanceof Error ? e.message : "Unknown error",
            },
          ]);
        } finally {
          setLoading(false);
        }
        return;
      }

      pushLines([
        { type: "error", text: `Unknown command: "${verb}"` },
        { type: "dim", text: 'Type "help" to see available commands.' },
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
    if (line.type === "divider") {
      return (
        <div key={i} className="text-white/10 py-1 select-none">
          {"─".repeat(48)}
        </div>
      );
    }
    if (line.type === "blank") return <div key={i} className="h-2" />;

    const colorMap = {
      input: "text-zinc-100 font-medium",
      success: "text-zinc-100 font-medium",
      error: "text-red-300",
      info: "text-zinc-300",
      dim: "text-zinc-500",
    } as const;

    return (
      <div
        key={i}
        className={`whitespace-pre-wrap break-words text-xs leading-5 ${colorMap[line.type]}`}
      >
        {line.text}
      </div>
    );
  }

  const quickCommands = [
    { label: "whoami", cmd: "whoami" },
    { label: "stack", cmd: "stack" },
    { label: "projects", cmd: "projects" },
    { label: "user igdevansh09", cmd: "user igdevansh09" },
    { label: "repos igdevansh09", cmd: "repos igdevansh09" },
    { label: "clear", cmd: "clear" },
  ];

  return (
    <section id="terminal" className="py-28 px-6 border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="text-sm text-zinc-500 mb-2">Interactive</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-100 mb-3">
            Terminal
          </h2>
          <p className="text-zinc-400 text-base max-w-xl">
            Run quick commands about my profile and projects, or query the live
            GitHub API for any username.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08]">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
              </div>
              <span className="text-zinc-500 text-[11px] font-mono">
                devansh-cli — zsh
              </span>
              <span className="w-10 hidden sm:block" />
            </div>

            <div
              ref={containerRef}
              className="p-5 sm:p-6 h-96 overflow-y-auto scrollbar-thin font-mono bg-black/25"
              onClick={() => inputRef.current?.focus()}
            >
              {output.map(renderLine)}

              {loading && (
                <div className="text-xs text-zinc-400 mt-1 animate-pulse">
                  loading...
                </div>
              )}

              <div
                className={`flex items-center gap-2.5 mt-2 ${
                  loading ? "opacity-40 pointer-events-none" : ""
                }`}
              >
                <span className="text-zinc-500 text-xs">$</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={loading}
                  aria-label="Terminal command input"
                  placeholder="type a command..."
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="flex-1 bg-transparent text-zinc-100 text-xs font-mono outline-none placeholder:text-zinc-600 caret-zinc-200"
                />
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-white/[0.08] flex flex-wrap gap-2 items-center">
              {quickCommands.map(({ label, cmd }) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => {
                    setInput("");
                    runCommand(cmd);
                  }}
                  disabled={loading}
                  className="text-xs font-mono px-2.5 py-1 rounded-md glass-button text-zinc-300 hover:text-white transition-all disabled:opacity-30 cursor-pointer"
                >
                  {label}
                </button>
              ))}
              <span className="text-[11px] text-zinc-600 ml-auto hidden md:block">
                ↑↓ history · Enter to run
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
