import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ProjectModal, type ProjectDetail } from "./ProjectModal";
import { useGitHubStats } from "@/hooks/useGitHubStats";

type ProjectCategory = "all" | "ai" | "fullstack" | "mobile-cv";

interface ProjectItem extends ProjectDetail {
  tags: string[];
  year: string;
  status: "Active" | "Production" | "Complete" | "Prototype";
  categories: Exclude<ProjectCategory, "all">[];
}

const PROJECTS: ProjectItem[] = [
  {
    title: "MAP",
    subtitle: "Multi-agent AI workspace for chat, web research, and code generation",
    description:
      "MAP (Multi-Agent Platform) is a full-stack AI workspace. A LangGraph router sends each prompt to a chat, web-search, or coding agent, or the user can pick one. The backend is an Express API gateway with separate auth, chat, and agent services, backed by MongoDB and Redis. Generated code opens as editable files in Monaco with a sandboxed live preview.",
    role: "Solo Developer",
    period: "2026 – Present",
    tags: ["LangGraph", "Microservices", "React", "Docker"],
    year: "2026",
    status: "Active",
    categories: ["ai", "fullstack"],
    githubUrl: "https://github.com/igdevansh09/MAP--Multi-Agent-Platform-",
    demoUrl: "https://www.youtube.com/watch?v=mL4RQrMoM_Q",
    techStack: [
      "React",
      "Node.js",
      "Express",
      "LangGraph",
      "MongoDB",
      "Redis",
      "Firebase Auth",
      "Docker",
    ],
    challenges: [
      {
        title: "Routing each prompt to the right agent",
        description:
          "A LangGraph state graph starts at a router node. In Auto mode an LLM picks chat, search, or coding, and unrecognised answers fall back to chat. Search results are passed to the chat agent as untrusted reference material, with a prompt rule to ignore instructions inside them.",
      },
      {
        title: "Previewing AI-generated code safely",
        description:
          "Generated code runs in an iframe with allow-scripts but no allow-same-origin, plus a restrictive Content Security Policy that blocks network requests, external resources, and forms.",
      },
    ],
    metrics: [
      "API gateway plus auth, chat, and agent services, run with Docker Compose",
      "Redis-backed sessions in HTTP-only, SameSite=Strict cookies",
      "Conversations and messages scoped to each user in MongoDB",
      "Tavily web search with source results and image thumbnails",
    ],
  },
  {
    title: "Loop",
    subtitle: "AI-powered hackathon matchmaking from GitHub profiles",
    description:
      "Loop replaces self-reported resumes in hackathon team formation. It reads your GitHub profile, has Gemini write a structured assessment, stores it as an embedding in Supabase pgvector, and matches you with teams based on their requirements.",
    role: "Solo Developer",
    period: "2026 – Present",
    tags: ["Gemini", "Supabase pgvector", "React Native"],
    year: "2026",
    status: "Production",
    categories: ["ai", "mobile-cv"],
    githubUrl: "https://github.com/igdevansh09/Loop",
    demoUrl: "https://youtube.com/shorts/8DR-uTVp00Q?si=oQkI-qy-uLt4wEIb",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.igdevansh.loop",
    techStack: [
      "React Native",
      "TypeScript",
      "Supabase pgvector",
      "Google Gemini",
      "Zustand",
      "Expo",
    ],
    challenges: [
      {
        title: "Turning a GitHub profile into a vector",
        description:
          "An Edge Function collects recent repo metadata, plus language breakdown and README snippets from the top three repos. Gemini returns a structured assessment, which is embedded into a 768-dimension vector.",
      },
      {
        title: "Handling model limits and bad output",
        description:
          "Profile generation requests JSON output, retries with exponential backoff when Gemini returns 429 or 503, and rejects responses that fail to parse.",
      },
    ],
    metrics: [
      "GitHub profile to embedding pipeline with the Gemini API",
      "Team matching through a single Postgres RPC call",
      "Swipe interface for browsing matched teams",
      "Live on Google Play Store",
    ],
  },
  {
    title: "AI Video Assistant",
    subtitle: "Summarise and chat with videos and meeting recordings",
    description:
      "Takes a YouTube link or a local audio or video file, transcribes it, and returns a title, summary, action items, decisions and open questions. You can then chat with the transcript through a RAG pipeline. English is transcribed with Whisper and Hinglish with Sarvam AI.",
    role: "Solo Developer",
    period: "2026",
    tags: ["Python", "RAG", "LangChain", "ChromaDB"],
    year: "2026",
    status: "Complete",
    categories: ["ai"],
    githubUrl: "https://github.com/igdevansh09/ai-video-assistant",
    techStack: [
      "Python",
      "LangChain",
      "ChromaDB",
      "Mistral",
      "Whisper",
      "Streamlit",
    ],
    challenges: [
      {
        title: "Summarising long transcripts",
        description:
          "The transcript is split into overlapping chunks, each chunk is summarised on its own, and the partial summaries are combined into one (map-reduce).",
      },
      {
        title: "Transcribing long and mixed-language audio",
        description:
          "Audio is cut into 10-minute chunks. For Hinglish, each chunk is cut again into 25-second pieces before being sent to Sarvam's speech-to-text-translate API.",
      },
    ],
    metrics: [
      "Transcript chat using Chroma and all-MiniLM-L6-v2 embeddings",
      "System prompt limits answers to the retrieved transcript context",
      "YouTube and local file input via yt-dlp and pydub",
      "Web app and command-line interface",
    ],
  },
  {
    title: "Low-Light Face Anti-Spoofing",
    subtitle: "Liveness detection and face verification research prototype",
    description:
      "A B.Tech project that checks whether a face is live before matching it against a reference photo. A pretrained MiniFASNet ensemble handles liveness, UniFace detects faces, and ArcFace embeddings are compared by cosine similarity. It runs in Streamlit and can simulate low light.",
    role: "B.Tech Team Project",
    period: "2026",
    tags: ["Computer Vision", "PyTorch", "Python"],
    year: "2026",
    status: "Prototype",
    categories: ["ai", "mobile-cv"],
    githubUrl: "https://github.com/igdevansh09/low-light-fas",
    techStack: ["Python", "PyTorch", "OpenCV", "UniFace", "Streamlit"],
    challenges: [
      {
        title: "Checking liveness before identity",
        description:
          "Identity is matched only when the liveness score clears an adjustable threshold. Otherwise the frame is rejected or another one is requested.",
      },
      {
        title: "Measuring results by lighting condition",
        description:
          "An evaluation script reports APCER, BPCER and ACER for each lighting level, plus identity FAR and FRR, and can compare runs with and without CLAHE.",
      },
    ],
    metrics: [
      "Still image upload and live browser camera verification",
      "Adjustable liveness and similarity thresholds",
      "pytest tests for the pipeline and evaluation code",
    ],
  },
  {
    title: "Brain Plus Academy",
    subtitle: "Full-stack coaching institute management app",
    description:
      "Brain Plus Academy digitises the day-to-day operations of a coaching institute. Admins manage enrolment and fees, teachers log attendance and upload study material, and students track their progress, all from one React Native (Expo) app backed by Firebase.",
    role: "Lead Developer",
    period: "2025 – 2026",
    tags: ["React Native", "Firebase", "RBAC"],
    year: "2025",
    status: "Production",
    categories: ["fullstack", "mobile-cv"],
    githubUrl: "https://github.com/igdevansh09/Brain-Plus-Academy",
    demoUrl: "https://youtu.be/4EBRw99I4TM?si=wFNR0Y0KxvYsU2ia",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.brainplus.academy",
    techStack: [
      "React Native",
      "Expo",
      "Firebase Firestore",
      "Firebase Auth",
      "Firebase Storage",
      "Cloud Functions",
      "NativeWind",
      "JavaScript",
    ],
    challenges: [
      {
        title: "Role-based access for three user types",
        description:
          "Cloud Functions store each user's role and verification status as Firebase custom claims. New sign-ups stay unverified until approved.",
      },
      {
        title: "Running side effects on the server",
        description:
          "Firestore triggers send push notifications for fees, attendance, notices, test results and leave requests, and clean up related data when records are deleted.",
      },
    ],
    metrics: [
      "Three roles: Admin, Teacher and Student",
      "Monthly fee generation through a callable Cloud Function",
      "Push notifications through Firebase Cloud Messaging",
      "Live on Google Play Store",
    ],
  },
];

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & Agents" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "mobile-cv", label: "Mobile / CV" },
];

export function WorkSection() {
  const [selected, setSelected] = useState<ProjectDetail | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const { repoCount } = useGitHubStats();

  const visibleProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  return (
    <section id="work" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-sm text-zinc-500 mb-2">Selected Work</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-100">
              Projects
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap gap-1 p-1 rounded-xl glass-chip w-fit"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((filter) => {
              const filterId = filter.id;
              const isActive = activeFilter === filterId;
              return (
                <button
                  key={filterId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filterId)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    isActive ? "text-zinc-950" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-zinc-100"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.03,
                  ease: [0.16, 1, 0.3, 1] as const,
                }}
                onClick={() => setSelected(project)}
                className="group glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 cursor-pointer"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2 text-xs text-zinc-500">
                      <span className="font-mono tabular-nums">{project.year}</span>
                      <span className="text-zinc-700">·</span>
                      <span className="inline-flex items-center gap-1.5 text-zinc-400">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            project.status === "Production" ||
                            project.status === "Active"
                              ? "bg-emerald-400/90"
                              : "bg-zinc-500"
                          }`}
                        />
                        {project.status}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-zinc-100 group-hover:text-white tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-zinc-400 mt-1.5 max-w-2xl leading-relaxed">
                      {project.subtitle}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="hidden sm:block shrink-0 text-zinc-500 group-hover:text-zinc-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all mt-1"
                  />
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-md bg-white/[0.045] border border-white/[0.07] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/[0.07]">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-button text-zinc-300 hover:text-white text-xs transition-all"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      GitHub
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-button text-zinc-300 hover:text-white text-xs transition-all"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      Demo
                    </a>
                  )}
                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-button text-zinc-300 hover:text-white text-xs transition-all"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M3.18 23.76a1.5 1.5 0 001.54-.06l12.5-7.22-2.83-2.83-11.21 10.11zm17.4-10.73L17.4 11.3 14.14 14l3.26 3.26 3.18-1.84a1.5 1.5 0 000-2.53zM.5 1.44A1.5 1.5 0 000 2.5v19a1.5 1.5 0 00.5 1.06L14.14 10 .5 1.44zm3.22-.2L16.23 8.7l-2.83 2.83L3.72 1.24z" />
                      </svg>
                      Google Play
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelected(project);
                    }}
                    className="ml-auto text-xs text-zinc-400 group-hover:text-zinc-100 transition-colors"
                  >
                    Case study →
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/igdevansh09"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            View all {repoCount} repositories on GitHub →
          </a>
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
