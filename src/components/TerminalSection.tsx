import { useState } from "react";

const skills = [
  { name: "React Native", category: "Languages & Mobile", color: "#61dafb", detail: "Cross-platform mobile apps with Expo and React Native." },
  { name: "TypeScript", category: "Languages & Mobile", color: "#3178c6", detail: "Type-safe applications with strict TypeScript." },
  { name: "C++", category: "Languages & Mobile", color: "#00b4ff", detail: "Data structures, algorithms, and competitive programming." },
  { name: "Kotlin", category: "Languages & Mobile", color: "#7f52ff", detail: "Native Android application development." },
  { name: "Supabase", category: "Database & Backend", color: "#3ecf8e", detail: "Postgres, authentication, and edge functions." },
  { name: "Firebase", category: "Database & Backend", color: "#ffca28", detail: "Cloud Functions, Firestore, and push notifications." },
  { name: "Convex", category: "Database & Backend", color: "#f97316", detail: "Reactive backend functions and real-time data." },
  { name: "Expo", category: "Frameworks & Tools", color: "#ffffff", detail: "Build, ship, and maintain React Native apps." },
  { name: "Zustand", category: "Frameworks & Tools", color: "#f59e0b", detail: "Lightweight state management for React applications." },
  { name: "Express", category: "Frameworks & Tools", color: "#ffffff", detail: "Node.js APIs and backend services." },
];

export function TerminalSection() {
  const [activeSkill, setActiveSkill] = useState(skills[0]);
  const categories = [...new Set(skills.map((skill) => skill.category))];

  return (
    <section id="stack" className="bg-gradient-to-b from-transparent to-black/20 px-6 py-32">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12">
          <span className="mb-3 block font-mono text-xs uppercase tracking-widest text-blue-400/60">
            Tech Stack
          </span>
          <h2 className="mb-4 text-4xl font-bold text-white">Production-Proven</h2>
          <p className="max-w-xl text-lg text-white/40">
            Explore the technologies I use to build and ship products.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="glass min-h-64 overflow-hidden rounded-xl border border-white/10">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
              <span className="ml-2 font-mono text-[10px] tracking-widest text-white/30">
                devansh@skills ~
              </span>
            </div>
            <div className="p-6 font-mono">
              <p className="mb-4 text-sm" style={{ color: activeSkill.color }}>
                $ {activeSkill.name}
              </p>
              <p className="text-sm leading-relaxed text-emerald-400/80">{activeSkill.detail}</p>
              <span className="terminal-cursor mt-4 inline-block" />
            </div>
          </div>

          <div className="space-y-6">
            {categories.map((category) => (
              <div key={category}>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-white/25">
                  {category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {skills.filter((skill) => skill.category === category).map((skill) => (
                    <button
                      key={skill.name}
                      type="button"
                      onMouseEnter={() => setActiveSkill(skill)}
                      onFocus={() => setActiveSkill(skill)}
                      onClick={() => setActiveSkill(skill)}
                      className="rounded-md border px-3 py-1.5 font-mono text-sm transition-colors"
                      style={{
                        color: activeSkill.name === skill.name ? skill.color : "rgba(255,255,255,0.55)",
                        borderColor: activeSkill.name === skill.name ? `${skill.color}66` : "rgba(255,255,255,0.08)",
                        background: activeSkill.name === skill.name ? `${skill.color}18` : "rgba(255,255,255,0.03)",
                      }}
                    >
                      {skill.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
