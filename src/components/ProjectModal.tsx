import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

interface TechBadge {
  label: string;
  color: string;
}

interface Challenge {
  title: string;
  description: string;
}

export interface ProjectDetail {
  title: string;
  subtitle: string;
  description: string;
  role: string;
  period: string;
  techStack: TechBadge[];
  challenges: Challenge[];
  metrics: string[];
  githubUrl?: string;
  demoUrl?: string;
  apkUrl?: string;
  playStoreUrl?: string;
}

interface ProjectModalProps {
  project: ProjectDetail | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            key="modal"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-xl glass-modal shadow-2xl overflow-y-auto scrollbar-thin"
          >
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="text-xs font-mono text-emerald-400/70 uppercase tracking-widest mb-1 block">
                    {project.role} · {project.period}
                  </span>
                  <h2 className="text-2xl font-bold text-white">{project.title}</h2>
                  <p className="text-white/40 text-sm mt-1">{project.subtitle}</p>
                </div>
                <button
                  onClick={onClose}
                  className="ml-4 flex-shrink-0 p-2 rounded-md text-white/30 hover:text-white/70 hover:bg-white/5 transition-all font-mono text-lg"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/6 border border-white/12 text-white/60 hover:text-white/90 hover:bg-white/10 hover:border-white/20 text-sm font-mono transition-all"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    View on GitHub
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-300 hover:bg-blue-600/30 hover:border-blue-500/50 text-sm font-mono transition-all"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                    Watch Demo
                  </a>
                )}
                {project.apkUrl && (
                  <a
                    href={project.apkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-600/30 hover:border-emerald-500/50 text-sm font-mono transition-all"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600/20 border border-green-500/30 text-green-300 hover:bg-green-600/30 hover:border-green-500/50 text-sm font-mono transition-all"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3.18 23.76a1.5 1.5 0 001.54-.06l12.5-7.22-2.83-2.83-11.21 10.11zm17.4-10.73L17.4 11.3 14.14 14l3.26 3.26 3.18-1.84a1.5 1.5 0 000-2.53zM.5 1.44A1.5 1.5 0 000 2.5v19a1.5 1.5 0 00.5 1.06L14.14 10 .5 1.44zm3.22-.2L16.23 8.7l-2.83 2.83L3.72 1.24z"/>
                    </svg>
                    Google Play
                  </a>
                )}
              </div>

              <div className="h-px bg-white/8 mb-6" />

              <p className="text-white/60 leading-relaxed text-sm mb-8">
                {project.description}
              </p>

              <div className="mb-8">
                <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech.label}
                      className="px-2.5 py-1 rounded text-xs font-mono font-medium"
                      style={{
                        background: tech.color + "18",
                        border: `1px solid ${tech.color}30`,
                        color: tech.color,
                      }}
                    >
                      {tech.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-4">
                  Engineering Challenges
                </h3>
                <div className="space-y-4">
                  {project.challenges.map((c, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-lg glass border-l-2 border-blue-500/40"
                    >
                      <h4 className="text-sm font-semibold text-white/80 mb-1.5">
                        {c.title}
                      </h4>
                      <p className="text-xs text-white/45 leading-relaxed">
                        {c.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {project.metrics.length > 0 && (
                <div>
                  <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">
                    Impact &amp; Metrics
                  </h3>
                  <ul className="space-y-2">
                    {project.metrics.map((m, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-white/50">
                        <span className="text-emerald-400 mt-0.5">›</span>
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
