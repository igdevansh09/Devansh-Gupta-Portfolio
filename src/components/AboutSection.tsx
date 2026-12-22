import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useGitHubStats } from "@/hooks/useGitHubStats";

const contactLinks = [
  {
    label: "GitHub",
    href: "https://github.com/igdevansh09",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    display: "github.com/igdevansh09",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/igdevansh09",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    display: "linkedin.com/in/igdevansh09",
  },
  {
    label: "Email",
    href: "mailto:devanshgupta09072004@gmail.com",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    display: "devanshgupta09072004@gmail.com",
  },
  {
    label: "Hashnode",
    href: "https://hashnode.com/@igdevansh09",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M22.351 8.019l-7.103-7.103a3.189 3.189 0 00-4.496 0L3.649 8.019a3.189 3.189 0 000 4.496l7.103 7.103a3.189 3.189 0 004.496 0l7.103-7.103a3.189 3.189 0 000-4.496zM12 15.253a3.253 3.253 0 110-6.506 3.253 3.253 0 010 6.506z" />
      </svg>
    ),
    display: "hashnode.com/@igdevansh09",
  },
];

export function AboutSection() {
  const { repoCount } = useGitHubStats();

  const stats = [
    { value: repoCount, label: "Public repositories" },
    { value: "2", label: "Apps on Google Play" },
    { value: "5", label: "Featured systems" },
    { value: "2027", label: "B.Tech · NSUT" },
  ];

  return (
    <section id="about" className="py-28 px-6 border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          <div className="lg:col-span-7">
            <p className="text-sm text-zinc-500 mb-2">About</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-100 mb-6 leading-[1.15]">
              Building AI systems that actually ship.
            </h2>
            <div className="space-y-4 text-zinc-400 leading-relaxed text-[15px] sm:text-base">
              <p>
                I&apos;m Devansh Gupta, a Full Stack AI Engineer based in Delhi.
                I build applications that combine LLM orchestration, retrieval
                pipelines, and backend APIs with clean web and mobile
                interfaces.
              </p>
              <p>
                Lately my work has focused on LangGraph multi-agent routing,
                embedding-based matching with pgvector and ChromaDB,
                containerized Node.js and Python services, and React Native apps
                published to Google Play.
              </p>
              <p>
                I&apos;m currently pursuing my B.Tech at Netaji Subhas
                University of Technology (NSUT) while exploring MCP, reliable
                agent workflows, and practical AI infrastructure.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="grid grid-cols-2 gap-3.5">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="glass-panel rounded-2xl p-5"
                >
                  <div className="text-3xl font-semibold text-zinc-100 mb-1 tabular-nums tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-zinc-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="space-y-2 pt-1">
              <p className="text-xs text-zinc-500 mb-3">Contact</p>
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl glass-panel glass-panel-hover text-zinc-300 hover:text-white text-sm transition-all group"
                >
                  <span className="text-zinc-500 group-hover:text-zinc-200 transition-colors">
                    {link.icon}
                  </span>
                  <span className="truncate">{link.display}</span>
                  <ArrowUpRight
                    size={14}
                    className="ml-auto shrink-0 text-zinc-600 group-hover:text-zinc-200 transition-colors"
                  />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
