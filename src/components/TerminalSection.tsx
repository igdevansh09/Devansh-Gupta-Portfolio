import { useState } from "react";
import { motion } from "framer-motion";

interface Skill {
  name: string;
  category: string;
  detail: string;
  usedIn: string[];
}

const SKILLS: Skill[] = [
  // AI & Agents
  {
    name: "LangGraph",
    category: "AI & Agents",
    detail:
      "Stateful multi-agent graphs with router nodes, tool calling, and fallback paths for LLM workflows.",
    usedIn: ["MAP"],
  },
  {
    name: "LangChain",
    category: "AI & Agents",
    detail:
      "Prompt-engineered chains, document chunking, map-reduce summarization, and retrieval over transcripts.",
    usedIn: ["AI Video Assistant", "MASS"],
  },
  {
    name: "RAG",
    category: "AI & Agents",
    detail:
      "Retrieval-augmented generation grounded in vector stores with context-constrained system prompts.",
    usedIn: ["AI Video Assistant", "Loop"],
  },
  {
    name: "MCP",
    category: "AI & Agents",
    detail:
      "Model Context Protocol for exposing structured tools and data sources to AI agents.",
    usedIn: ["AI Workflows"],
  },
  {
    name: "Google Gemini",
    category: "AI & Agents",
    detail:
      "Structured JSON assessments, 768-dim profile embeddings, retry backoff, and multi-agent reasoning.",
    usedIn: ["Loop", "MASS"],
  },
  {
    name: "Mistral",
    category: "AI & Agents",
    detail:
      "LLM inference for summaries, action items, key decisions, and transcript Q&A.",
    usedIn: ["AI Video Assistant"],
  },
  {
    name: "Whisper",
    category: "AI & Agents",
    detail:
      "Chunked audio and video transcription paired with Sarvam AI for Hinglish speech-to-text.",
    usedIn: ["AI Video Assistant"],
  },
  {
    name: "PyTorch",
    category: "AI & Agents",
    detail:
      "Deep learning inference pipelines for liveness detection (MiniFASNet) and face verification (ArcFace).",
    usedIn: ["Low-Light FAS"],
  },

  // Backend & Data
  {
    name: "Python",
    category: "Backend & Data",
    detail:
      "Primary language for AI agents, RAG orchestration, speech pipelines, computer vision, and APIs.",
    usedIn: ["AI Video Assistant", "Low-Light FAS", "MASS"],
  },
  {
    name: "NestJS",
    category: "Backend & Data",
    detail:
      "Modular TypeScript backend framework for scalable APIs, services, and AI-powered application backends.",
    usedIn: ["Backend APIs"],
  },
  {
    name: "Node.js",
    category: "Backend & Data",
    detail:
      "Express API gateways, microservices, WebSocket real-time servers, and auth/chat/agent orchestration.",
    usedIn: ["MAP"],
  },
  {
    name: "PostgreSQL",
    category: "Backend & Data",
    detail:
      "Relational modeling, Row-Level Security, and RPC functions powering production apps on Supabase.",
    usedIn: ["Loop"],
  },
  {
    name: "pgvector",
    category: "Backend & Data",
    detail:
      "Vector similarity search inside Postgres storing 768-dimension GitHub profile embeddings.",
    usedIn: ["Loop"],
  },
  {
    name: "ChromaDB",
    category: "Backend & Data",
    detail:
      "Vector store indexing overlapping transcript chunks with sentence-transformer embeddings.",
    usedIn: ["AI Video Assistant"],
  },
  {
    name: "MongoDB",
    category: "Backend & Data",
    detail:
      "User-scoped persistence for multi-agent chat threads, tool messages, and session history.",
    usedIn: ["MAP"],
  },
  {
    name: "Redis",
    category: "Backend & Data",
    detail:
      "Server-side session storage backing HTTP-only, SameSite=Strict cookies across microservices.",
    usedIn: ["MAP"],
  },

  // Frontend & Mobile
  {
    name: "Next.js",
    category: "Frontend & Mobile",
    detail:
      "Full-stack React framework for responsive AI web apps, dashboards, and product interfaces.",
    usedIn: ["Web Products"],
  },
  {
    name: "React",
    category: "Frontend & Mobile",
    detail:
      "Interactive AI workspaces, Monaco code views, sandboxed live previews, and modular UIs.",
    usedIn: ["MAP", "Portfolio"],
  },
  {
    name: "TypeScript",
    category: "Frontend & Mobile",
    detail:
      "Strict typing across frontend UIs, mobile state stores, and serverless Edge Functions.",
    usedIn: ["Loop", "Portfolio"],
  },
  {
    name: "React Native",
    category: "Frontend & Mobile",
    detail:
      "Cross-platform Expo mobile apps with gesture animations, deep linking, and Play Store releases.",
    usedIn: ["Loop", "Brain Plus Academy"],
  },
  {
    name: "Zustand",
    category: "Frontend & Mobile",
    detail:
      "Lightweight state management for mobile matching flows and real-time views.",
    usedIn: ["Loop"],
  },

  // Infrastructure & Core
  {
    name: "Docker",
    category: "Infrastructure & Core",
    detail:
      "Containerized multi-service deployments running API gateways, auth, chat, and agent services.",
    usedIn: ["MAP"],
  },
  {
    name: "Supabase",
    category: "Infrastructure & Core",
    detail:
      "Deno Edge Functions, Postgres pgvector, Realtime sync, and Row-Level Security.",
    usedIn: ["Loop"],
  },
  {
    name: "Firebase",
    category: "Infrastructure & Core",
    detail:
      "Auth with custom RBAC claims, Firestore triggers, Cloud Functions, Storage, and push notifications.",
    usedIn: ["Brain Plus Academy", "MAP"],
  },
  {
    name: "OpenCV",
    category: "Infrastructure & Core",
    detail:
      "Image preprocessing, CLAHE lighting normalization, and anti-spoofing evaluation scripts.",
    usedIn: ["Low-Light FAS"],
  },
  {
    name: "C++",
    category: "Infrastructure & Core",
    detail:
      "Core computer science fundamentals, OOP, data structures, and algorithms.",
    usedIn: ["Core CS & DSA"],
  },
  {
    name: "Git",
    category: "Infrastructure & Core",
    detail:
      "Version control, branching workflows, pull request reviews, and releases.",
    usedIn: ["All Projects"],
  },
];

export function TerminalSection() {
  const [activeSkill, setActiveSkill] = useState<Skill>(SKILLS[0]);
  const categories = [...new Set(SKILLS.map((skill) => skill.category))];

  return (
    <section id="stack" className="py-28 px-6 border-t border-white/[0.06]">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="text-sm text-zinc-500 mb-2">Tech Stack</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-100">
            Tools I Build With
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="glass-panel rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <span className="font-mono text-[11px] text-zinc-500">
                  stack inspector
                </span>
              </div>

              <div className="p-6 min-h-[250px] flex flex-col justify-between">
                <div>
                  <p className="text-xs text-zinc-500 mb-2">
                    {activeSkill.category}
                  </p>
                  <h3 className="text-2xl font-semibold text-zinc-50 tracking-tight mb-3">
                    {activeSkill.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    {activeSkill.detail}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08]">
                  <span className="text-[11px] text-zinc-500 block mb-2.5">
                    Used in
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeSkill.usedIn.map((project) => (
                      <span
                        key={project}
                        className="text-xs px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.09] text-zinc-200"
                      >
                        {project}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {categories.map((category) => (
              <div key={category} className="glass-panel rounded-2xl p-5 sm:p-6">
                <p className="mb-3.5 text-xs font-medium text-zinc-500">
                  {category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.filter((skill) => skill.category === category).map(
                    (skill) => {
                      const isActive = activeSkill.name === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onMouseEnter={() => setActiveSkill(skill)}
                          onFocus={() => setActiveSkill(skill)}
                          onClick={() => setActiveSkill(skill)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                            isActive
                              ? "bg-zinc-100 text-zinc-950 border-zinc-100"
                              : "bg-white/[0.04] text-zinc-300 border-white/[0.08] hover:bg-white/[0.09] hover:border-white/[0.16] hover:text-white"
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
