import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { X } from "lucide-react";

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
  techStack: string[];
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
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            key="modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} project details`}
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-xl glass-modal overflow-y-auto scrollbar-thin"
          >
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs text-zinc-400 mb-1.5 block">
                    {project.role} · {project.period}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-50 tracking-tight">
                    {project.title}
                  </h2>
                  <p className="text-zinc-400 text-sm mt-1">
                    {project.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="shrink-0 p-2 rounded-lg glass-button text-zinc-400 hover:text-white transition-all cursor-pointer"
                  aria-label="Close project details"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex flex-wrap gap-2.5 mb-6">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 text-xs sm:text-sm font-medium transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    View Source
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl glass-button text-zinc-200 hover:text-white text-xs sm:text-sm font-medium transition-all"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Watch Demo
                  </a>
                )}
                {project.playStoreUrl && (
                  <a
                    href={project.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl glass-button text-zinc-200 hover:text-white text-xs sm:text-sm font-medium transition-all"
                  >
                    Google Play
                  </a>
                )}
              </div>

              <div className="h-px bg-white/[0.08] mb-6" />

              <p className="text-zinc-300 leading-relaxed text-sm mb-8">
                {project.description}
              </p>

              <div className="mb-8">
                <h3 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-3">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs bg-white/[0.05] border border-white/[0.09] text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-3.5">
                  Engineering Challenges
                </h3>
                <div className="space-y-3">
                  {project.challenges.map((c, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-white/[0.035] border border-white/[0.08]"
                    >
                      <h4 className="text-sm font-medium text-zinc-100 mb-1.5">
                        {c.title}
                      </h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {c.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {project.metrics.length > 0 && (
                <div>
                  <h3 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-3">
                    Highlights
                  </h3>
                  <ul className="space-y-2.5">
                    {project.metrics.map((m, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <span className="text-zinc-500 mt-0.5">—</span>
                        <span>{m}</span>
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
