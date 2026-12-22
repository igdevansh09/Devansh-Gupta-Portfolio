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
  {
    title: "Loop",
    subtitle: "AI-powered hackathon matchmaking from GitHub profiles",
    description:
      "Loop replaces self-reported resumes in hackathon team formation. It reads your GitHub profile, has Gemini write a structured assessment, stores it as an embedding in Supabase pgvector, and matches you with teams based on their requirements.",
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
    tags: ["Python", "RAG", "LangChain"],
    year: "2026",
    status: "Complete",
    githubUrl: "https://github.com/igdevansh09/ai-video-assistant",
    techStack: [
      { label: "Python", color: "#4b8bbe" },
      { label: "LangChain", color: "#2dd4bf" },
      { label: "ChromaDB", color: "#f59e0b" },
      { label: "Mistral", color: "#ff7000" },
      { label: "Whisper", color: "#a3a3a3" },
      { label: "Streamlit", color: "#ff4b4b" },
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
    githubUrl: "https://github.com/igdevansh09/low-light-fas",
    techStack: [
      { label: "Python", color: "#4b8bbe" },
      { label: "PyTorch", color: "#ee4c2c" },
      { label: "OpenCV", color: "#5c9ded" },
      { label: "UniFace", color: "#a78bfa" },
      { label: "Streamlit", color: "#ff4b4b" },
    ],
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
    githubUrl: "https://github.com/igdevansh09/Brain-Plus-Academy",
    demoUrl: "https://youtu.be/4EBRw99I4TM?si=wFNR0Y0KxvYsU2ia",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.brainplus.academy",
    techStack: [
      { label: "React Native", color: "#61dafb" },
      { label: "Expo", color: "#ffffff" },
      { label: "Firebase Firestore", color: "#ffca28" },
      { label: "Firebase Auth", color: "#ff6d00" },
      { label: "Firebase Storage", color: "#ffca28" },
      { label: "Cloud Functions", color: "#4285f4" },
      { label: "NativeWind", color: "#38bdf8" },
      { label: "JavaScript", color: "#f7df1e" },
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
            Shipped apps and AI systems. Explore each project for the full engineering breakdown.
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
