import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface Skill {
  name: string;
  category: string;
  color: string;
  commands: string[];
}

const SKILLS: Skill[] = [
  {
    name: "React Native",
    category: "languages & mobile",
    color: "#61dafb",
    commands: [
      "$ npx expo start --platform android",
      "",
      "Frame budget: 16.67ms (60fps)",
      "JS thread:   avg 4.2ms ✓",
      "UI thread:   avg 2.8ms ✓",
      "New Architecture (JSI):  enabled ✓",
      "",
      "$ eas build --platform android --profile production",
      "✓ Build succeeded",
      "✓ APK uploaded to release",
    ],
  },
  {
    name: "TypeScript",
    category: "languages & mobile",
    color: "#3178c6",
    commands: [
      "$ npx tsc --strict --noEmit",
      "",
      "Found 0 errors. ✓",
      "",
      "$ npx ts-node src/index.ts",
      "→ Type-safe Supabase client initialized",
      "→ Inferred schema: 14 tables, 0 any",
      "→ Strict mode: ON",
      "Compile time: 1.2s",
    ],
  },
  {
    name: "Go",
    category: "languages & mobile",
    color: "#00d8ff",
    commands: [
      "$ go build ./cmd/api && ./api --bench",
      "",
      "$ wrk -t4 -c100 -d30s http://localhost:8080",
      "Requests/sec: 94,201",
      "Latency p99: 3.2ms",
      "Transfer/sec: 218MB",
      "",
      "→ go-web-server: 0 allocs/op hot path",
      "→ go-crm-backend: Fiber + GORM",
    ],
  },
  {
    name: "C++",
    category: "languages & mobile",
    color: "#00b4ff",
    commands: [
      "$ g++ -O2 -std=c++17 solution.cpp -o sol",
      "",
      "$ ./sol < input.txt",
      "Test 1: PASSED (0.02s)",
      "Test 2: PASSED (0.04s)",
      "Test 3: PASSED (0.11s)",
      "",
      "→ DSA: Trees, Graphs, DP",
      "→ Competitive: Codeforces rated",
    ],
  },
  {
    name: "Kotlin",
    category: "languages & mobile",
    color: "#7f52ff",
    commands: [
      "$ ./gradlew :app:assembleRelease",
      "",
      "StartupBenchmark_coldStartup",
      "  median: 312ms",
      "  min:    294ms  max: 341ms",
      "",
      "FrameBenchmark_scrollLeaderboard",
      "  P50 frameMs: 5.2ms  P95: 12.1ms",
      "✓ Currency-Convertor: 0 jank frames",
    ],
  },
  {
    name: "Supabase",
    category: "database & backend",
    color: "#3ecf8e",
    commands: [
      "$ supabase functions deploy analyze-signal",
      "✓ Edge function deployed (Deno runtime)",
      "",
      "-- pgvector cosine similarity search",
      "SELECT id, 1 - (embedding <=> $1) AS sim",
      "FROM profiles ORDER BY sim DESC LIMIT 10;",
      "",
      "Execution Time: 48ms (ivfflat index)",
      "RLS policies: active ✓",
    ],
  },
  {
    name: "Firebase",
    category: "database & backend",
    color: "#ffca28",
    commands: [
      "$ firebase deploy --only functions",
      "✓ 3 Cloud Functions deployed",
      "",
      "// Firestore batch write (atomic)",
      "const batch = db.batch();",
      "batch.update(studentRef, { balance });",
      "batch.set(logRef, { event, timestamp });",
      "await batch.commit(); // ✓ ACID",
      "",
      "FCM push: 142 devices notified",
    ],
  },
  {
    name: "Convex",
    category: "database & backend",
    color: "#f97316",
    commands: [
      "$ npx convex dev",
      "✓ Connected to Convex cloud",
      "✓ Functions synced in 1.2s",
      "",
      "// Reactive query — live sync",
      'const tasks = useQuery(api.tasks.list, {',
      '  status: "active"',
      "});",
      "",
      "→ Real-time updates: 0 polling",
      "→ End-to-end type-safe mutations",
    ],
  },
  {
    name: "Expo",
    category: "frameworks & tools",
    color: "#ffffff",
    commands: [
      "$ npx expo install expo-router zustand",
      "✓ Packages installed",
      "",
      "$ eas build --profile preview",
      "Bundling JavaScript (85%) ████████░░",
      "Bundling JavaScript (100%) ██████████",
      "✓ Build #47 succeeded",
      "",
      "→ Orbit APK: released ✓",
      "→ Loop APK:   released ✓",
    ],
  },
  {
    name: "Zustand",
    category: "frameworks & tools",
    color: "#f59e0b",
    commands: [
      "// Modular store — zero boilerplate",
      "const useAuthStore = create((set) => ({",
      "  user: null,",
      "  setUser: (u) => set({ user: u }),",
      "  clear:   () => set({ user: null }),",
      "}));",
      "",
      "→ authStore, arenaStore, ledgerStore",
      "→ Used in: Orbit, Loop, Brain Plus",
    ],
  },
  {
    name: "Express",
    category: "frameworks & tools",
    color: "#ffffff",
    commands: [
      "$ node server.js",
      "→ Express listening on :3000",
      "",
      "app.get('/health', (req, res) =>",
      "  res.json({ status: 'ok' }));",
      "",
      "POST /api/submit  200  12ms",
      "GET  /api/users   200   8ms",
      "→ go-crm-backend: Fiber (Go equiv)",
    ],
  },
];

function useTypewriter(lines: string[], active: boolean, speed = 18) {
  const [displayed, setDisplayed] = useState<string[]>([]);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const frameRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!active) {
      setDisplayed([]);
      setLineIndex(0);
      setCharIndex(0);
      return;
    }

    if (lineIndex >= lines.length) return;

    const currentLine = lines[lineIndex];

    if (charIndex <= currentLine.length) {
      frameRef.current = setTimeout(() => {
        if (charIndex === currentLine.length) {
          setDisplayed((prev) => [...prev, currentLine]);
          setLineIndex((l) => l + 1);
          setCharIndex(0);
        } else {
          setCharIndex((c) => c + 1);
        }
      }, charIndex === 0 ? 60 : speed);
    }

    return () => {
      if (frameRef.current) clearTimeout(frameRef.current);
    };
  }, [active, lineIndex, charIndex, lines, speed]);

  const currentPartial =
    active && lineIndex < lines.length
      ? lines[lineIndex].slice(0, charIndex)
      : "";

  return { displayed, currentPartial, done: lineIndex >= lines.length };
}

function TerminalOutput({ skill, active }: { skill: Skill; active: boolean }) {
  const { displayed, currentPartial, done } = useTypewriter(
    skill.commands,
    active
  );

  return (
    <div className="p-5 font-mono text-xs leading-relaxed min-h-[200px]">
      <div className="flex items-center gap-2 mb-4">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="text-white/20 text-[10px] tracking-widest ml-2">
          bash — devansh@prod ~
        </span>
      </div>
      <div className="space-y-0.5">
        {displayed.map((line, i) => (
          <div key={i} className={line.startsWith("$") || line.startsWith("//") ? "text-white/90" : "text-emerald-400/80"}>
            {line || "\u00A0"}
          </div>
        ))}
        {!done && (
          <div className={currentPartial.startsWith("$") || currentPartial.startsWith("//") ? "text-white/90" : "text-emerald-400/80"}>
            {currentPartial}
            <span className="terminal-cursor" />
          </div>
        )}
        {done && (
          <div className="text-white/90">
            <span className="terminal-cursor" />
          </div>
        )}
      </div>
    </div>
  );
}

export function TerminalSection() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const activeSkill = SKILLS.find((s) => s.name === hoveredSkill) || SKILLS[0];

  const categories = Array.from(new Set(SKILLS.map((s) => s.category)));

  return (
    <section id="stack" className="py-32 px-6 bg-gradient-to-b from-transparent to-black/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-blue-400/60 uppercase tracking-widest block mb-3">
            Tech Stack
          </span>
          <h2 className="text-4xl font-bold text-white mb-4">Production-Proven</h2>
          <p className="text-white/40 text-lg max-w-xl">
            Hover any skill to see how it's actually used in production.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-xl overflow-hidden"
          >
            <div
              className="rounded-xl overflow-hidden border transition-all duration-300"
              style={{ borderColor: `${activeSkill.color}30` }}
            >
              <div
                className="px-5 py-3 flex items-center gap-2 border-b"
                style={{
                  background: `${activeSkill.color}08`,
                  borderColor: `${activeSkill.color}20`,
                }}
              >
                <span
                  className="text-xs font-mono font-semibold"
                  style={{ color: activeSkill.color }}
                >
                  {activeSkill.name}
                </span>
                <span className="text-white/20 text-[10px] font-mono">/{activeSkill.category}</span>
              </div>
              <TerminalOutput
                key={activeSkill.name}
                skill={activeSkill}
                active={true}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            {categories.map((cat) => (
              <div key={cat}>
                <p className="text-[10px] font-mono text-white/25 uppercase tracking-widest mb-2">
                  {cat}
                </p>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.filter((s) => s.category === cat).map((skill) => (
                    <button
                      key={skill.name}
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      onClick={() => setHoveredSkill(skill.name)}
                      className="group relative px-3 py-1.5 rounded-md text-sm font-mono font-medium transition-all duration-200"
                      style={{
                        background:
                          hoveredSkill === skill.name || (!hoveredSkill && activeSkill.name === skill.name)
                            ? `${skill.color}18`
                            : "rgba(255,255,255,0.03)",
                        border: `1px solid ${
                          hoveredSkill === skill.name || (!hoveredSkill && activeSkill.name === skill.name)
                            ? skill.color + "40"
                            : "rgba(255,255,255,0.08)"
                        }`,
                        color:
                          hoveredSkill === skill.name || (!hoveredSkill && activeSkill.name === skill.name)
                            ? skill.color
                            : "rgba(255,255,255,0.45)",
                        boxShadow:
                          hoveredSkill === skill.name
                            ? `0 0 16px ${skill.color}20`
                            : "none",
                      }}
                    >
                      {skill.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <p className="text-[11px] font-mono text-white/20 mt-4 pt-4 border-t border-white/5">
              hover to see production usage →
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
