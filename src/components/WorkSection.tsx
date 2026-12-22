import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ProjectModal, type ProjectDetail } from "./ProjectModal";

const PROJECTS: (ProjectDetail & { tags: string[]; year: string; status: string })[] = [
    {
    title: "MAP",
    subtitle: "Multi-agent AI workspace for chat, web research, and code generation",
    description:
      "MAP (Multi-Agent Platform) is a full-stack AI workspace. A LangGraph router sends each prompt to a chat, web-search, or coding agent, or the user can pick one. The backend is an Express API gateway with separate auth, chat, and agent services, backed by MongoDB and Redis. Generated code opens as editable files in Monaco with a sandboxed live preview.",
    role: "Solo Developer",
    period: "2026 – Present",
    tags: ["LangGraph", "Microservices", "React"],
    year: "2026",
    status: "Active",
    githubUrl: "https://github.com/igdevansh09/MAP--Multi-Agent-Platform-",
    demoUrl: "https://www.youtube.com/watch?v=mL4RQrMoM_Q",
    techStack: [
      { label: "React", color: "#61dafb" },
      { label: "Node.js", color: "#5fa04e" },
      { label: "Express", color: "#ffffff" },
      { label: "LangGraph", color: "#2dd4bf" },
      { label: "MongoDB", color: "#47a248" },
      { label: "Redis", color: "#ff4438" },
      { label: "Firebase Auth", color: "#ff6d00" },
      { label: "Docker", color: "#2496ed" },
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
  ,{
    title: "Orbit",
    subtitle: "Exclusive community platform for NSUT students",
    description:
      "Orbit is the go-to platform for NSUT students to share real interview experiences, track online assessment patterns across companies, and get placement-ready together. Built with React Native and Expo for cross-platform mobile, backed by Supabase for real-time data and authentication. The feed, post, and reaction system is built on Supabase's Postgres realtime subscriptions, giving users a live, Reddit-style experience on mobile.",
    role: "Solo Developer",
    period: "2026 – Present",
    tags: ["React Native", "Expo", "Supabase"],
    year: "2026",
    status: "Active",
    githubUrl: "https://github.com/igdevansh09/Orbit",
    demoUrl: "https://youtube.com/shorts/zClmFVKyZWM?si=_eyQl6Zt4D7lF7P_",
    apkUrl: "https://github.com/igdevansh09/Orbit/releases/download/apps/Orbit.apk",
    techStack: [
      { label: "React Native", color: "#61dafb" },
      { label: "Expo", color: "#ffffff" },
      { label: "Supabase", color: "#3ecf8e" },
      { label: "Zustand", color: "#f59e0b" },
      { label: "PostgreSQL", color: "#336791" },
      { label: "JavaScript", color: "#f7df1e" },
    ],
    challenges: [
      {
        title: "Real-time feed without polling overhead",
        description:
          "Classic REST polling every few seconds burned mobile data and battery. Migrated to Supabase Realtime channel subscriptions on the posts table. New posts and reactions push to connected clients instantly with zero extra network round-trips, and the client reconciles optimistic updates on the fly.",
      },
      {
        title: "AI data extraction via Edge Functions",
        description:
          "Used a custom Supabase Edge Function (extract-interview-data) to parse unstructured interview stories into structured, queryable data points — Company, Role, Compensation, Difficulty. Runs on Deno with zero cold-start infrastructure to manage.",
      },
    ],
    metrics: [
      "Live real-time feed with Supabase channel subscriptions",
      "AI moderation via auto-moderate-post Edge Function",
      "Role-scoped content via PostgreSQL RLS — zero middleware layer",
      "Expo Go + EAS Build pipeline for rapid deployment iteration",
    ],
  },
  {
    title: "Loop",
    subtitle: "AI-powered hackathon matchmaking via GitHub vectorization",
    description:
      "Loop replaces the usual self-reported resume system for hackathon team formation. Instead of asking people to describe their skills, it pulls their GitHub profile, vectorizes it with Google Gemini embeddings, and stores the vectors in Supabase pgvector. The matchmaking engine runs a cosine similarity search against all stored profiles to surface teammates whose actual code history complements yours — not just what they claim to know.",
    role: "Solo Developer",
    period: "2026 – Present",
    tags: ["React Native", "AI/ML", "Supabase pgvector"],
    year: "2026",
    status: "Production",
    githubUrl: "https://github.com/igdevansh09/Loop",
    demoUrl: "https://youtube.com/shorts/8DR-uTVp00Q?si=oQkI-qy-uLt4wEIb",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.igdevansh.loop",
    techStack: [
      { label: "React Native", color: "#61dafb" },
      { label: "TypeScript", color: "#3178c6" },
      { label: "Supabase pgvector", color: "#3ecf8e" },
      { label: "Google Gemini", color: "#4285f4" },
      { label: "Zustand", color: "#f59e0b" },
      { label: "Expo", color: "#ffffff" },
    ],
    challenges: [
      {
        title: "Meaningful GitHub profile vectorization",
        description:
          "Raw GitHub stats (stars, forks) are noise. Built a preprocessing pipeline that extracts repo language distribution, commit frequency, topic tags, and README summaries, then constructs a structured prompt fed to Gemini's embedding API. The resulting vectors capture engineering DNA, not vanity metrics.",
      },
      {
        title: "Fast cosine similarity at scale with pgvector",
        description:
          "Supabase pgvector's ivfflat index made k-NN queries over thousands of profiles complete in under 50ms. The match query runs as a single Postgres RPC call, keeping the mobile client thin and network round-trips to one per search.",
      },
    ],
    metrics: [
      "GitHub profile → embedding pipeline with Google Gemini API",
      "pgvector cosine similarity search — sub-50ms on thousands of profiles",
      "Tinder-style swipe interface built with Reanimated + Gesture Handler",
      "TypeScript end-to-end with strict Supabase type generation",
    ],
  },
  {
    title: "Brain Plus Academy",
    subtitle: "Full-stack coaching institute management app",
    description:
      "Brain Plus Academy digitises the day-to-day operations of a coaching institute. Admins manage enrolment and fee collection; teachers log attendance and upload study material; students track their progress and view content — all from a single React Native (Expo) app backed by Firebase. RBAC is implemented at the Firebase Security Rules layer, so each role only ever reads and writes its own data.",
    role: "Lead Developer",
    period: "2025 – 2026",
    tags: ["React Native", "Firebase", "RBAC"],
    year: "2025",
    status: "Production",
    githubUrl: "https://github.com/igdevansh09/Brain-Plus-Academy",
    demoUrl: "https://youtu.be/4EBRw99I4TM?si=wFNR0Y0KxvYsU2ia",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.brainplus.academy",
    techStack: [
      { label: "React Native", color: "#61dafb" },
      { label: "Expo", color: "#ffffff" },
      { label: "Firebase Firestore", color: "#ffca28" },
      { label: "Firebase Auth", color: "#ff6d00" },
      { label: "Firebase Storage", color: "#ffca28" },
      { label: "NativeWind", color: "#38bdf8" },
      { label: "JavaScript", color: "#f7df1e" },
    ],
    challenges: [
      {
        title: "Role-based access across three distinct user types",
        description:
          "Admins, teachers, and students have entirely different data needs and write permissions. Implemented Firebase Security Rules that gate every read/write on a role claim stored in the user's custom token. No shared collection paths — each role operates on separate subcollections, eliminating accidental cross-role data leakage.",
      },
      {
        title: "Offline-first attendance logging for low-connectivity classrooms",
        description:
          "Firebase's offline persistence handles reads, but batch writes needed explicit queuing for reliable sync. Built an AsyncStorage-backed attendance queue that flushes to Firestore when connectivity is restored, using Firestore transactions to prevent duplicate records on retry.",
      },
    ],
    metrics: [
      "Three distinct roles: Admin, Teacher, Student — enforced at Firebase Security Rules",
      "Offline-first attendance sync with AsyncStorage queue + Firestore transactions",
      "Atomic fee ledger writes via Firestore batch operations",
      "Live on Google Play Store",
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export function WorkSection() {
  const [selected, setSelected] = useState<ProjectDetail | null>(null);
  const [repoCount, setRepoCount] = useState<string>("12");

  useEffect(() => {
    fetch("https://api.github.com/users/igdevansh09")
      .then((res) => res.json())
      .then((data) => {
        if (data.public_repos !== undefined) {
          setRepoCount(data.public_repos.toString());
        }
      })
      .catch(console.error);
  }, []);

  return (
    <section id="work" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-blue-400/60 uppercase tracking-widest block mb-3">
            Selected Work
          </span>
          <h2 className="text-4xl font-bold text-white mb-4">The Real Work</h2>
          <p className="text-white/40 text-lg max-w-xl">
            Production systems and shipped code. Explore each project for the full engineering breakdown.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent ml-4 hidden sm:block" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-6"
          >
            {PROJECTS.map((project, index) => (
              <motion.div key={project.title} variants={itemVariants}>
                <div className="sm:pl-12 relative">
                  <div className="absolute left-0 top-6 w-8 h-8 rounded-full glass border border-white/10 flex items-center justify-center hidden sm:flex">
                    <span className="text-xs font-mono text-white/30">{String(index + 1).padStart(2, "0")}</span>
                  </div>

                  <div className="p-6 rounded-xl glass border border-white/8 hover:border-white/16 transition-all duration-300 hover:bg-white/[0.02]">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-xs font-mono text-white/25">{project.year}</span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400/70 border border-emerald-500/20 font-mono">
                            {project.status}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-white">
                          {project.title}
                        </h3>
                        <p className="text-sm text-white/40 mt-1">{project.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono px-2 py-0.5 rounded text-white/40 bg-white/4 border border-white/8"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 border border-white/12 text-white/50 hover:text-white/80 hover:bg-white/10 hover:border-white/20 text-xs font-mono transition-all"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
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
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-600/15 border border-blue-500/25 text-blue-300/80 hover:text-blue-300 hover:bg-blue-600/25 hover:border-blue-500/40 text-xs font-mono transition-all"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                          Demo
                        </a>
                      )}
                      {project.apkUrl && (
                        <a
                          href={project.apkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-600/15 border border-emerald-500/25 text-emerald-300/80 hover:text-emerald-300 hover:bg-emerald-600/25 hover:border-emerald-500/40 text-xs font-mono transition-all"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="7 10 12 15 17 10"/>
                            <line x1="12" y1="15" x2="12" y2="3"/>
                          </svg>
                          Download APK
                        </a>
                      )}
                      {project.playStoreUrl && (
                        <a
                          href={project.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-green-600/15 border border-green-500/25 text-green-300/80 hover:text-green-300 hover:bg-green-600/25 hover:border-green-500/40 text-xs font-mono transition-all"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3.18 23.76a1.5 1.5 0 001.54-.06l12.5-7.22-2.83-2.83-11.21 10.11zm17.4-10.73L17.4 11.3 14.14 14l3.26 3.26 3.18-1.84a1.5 1.5 0 000-2.53zM.5 1.44A1.5 1.5 0 000 2.5v19a1.5 1.5 0 00.5 1.06L14.14 10 .5 1.44zm3.22-.2L16.23 8.7l-2.83 2.83L3.72 1.24z"/>
                          </svg>
                          Google Play
                        </a>
                      )}
                      <button
                        onClick={() => setSelected(project)}
                        className="ml-auto text-xs font-mono text-white/25 hover:text-white/60 transition-colors flex items-center gap-1"
                      >
                        Full breakdown →
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/igdevansh09"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-mono text-white/30 hover:text-white/60 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            See all {repoCount} repos on GitHub →
          </a>
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
