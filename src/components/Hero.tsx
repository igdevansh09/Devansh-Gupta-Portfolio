import { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

const HeroCanvas = lazy(() =>
  import("./HeroCanvas").then((m) => ({ default: m.HeroCanvas }))
);

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-24 pb-16">
      <Suspense fallback={null}>
        <HeroCanvas />
      </Suspense>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-8 rounded-full glass-chip text-xs text-zinc-300"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Delhi, India · Open to opportunities
        </motion.div>

        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-5xl sm:text-7xl font-semibold tracking-[-0.035em] text-zinc-50 leading-[1.06] mb-6"
        >
          Full Stack AI Engineer
        </motion.h1>

        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed font-normal"
        >
          I&apos;m Devansh Gupta. I build multi-agent LLM systems, RAG
          pipelines, and full-stack web &amp; mobile products with Python,
          LangGraph, NestJS, Next.js, and React Native.
        </motion.p>

        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-medium transition-colors"
          >
            View Projects
            <ArrowRight size={15} />
          </a>
          <a
            href="/Devansh_Gupta_Resume.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-button text-zinc-200 hover:text-white text-sm font-medium transition-all"
          >
            <Download size={14} />
            Download Resume
          </a>
          <a
            href="https://github.com/igdevansh09"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-button text-zinc-300 hover:text-white text-sm font-medium transition-all"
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
            igdevansh09
          </a>
        </motion.div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #09090b)",
        }}
      />
    </section>
  );
}
