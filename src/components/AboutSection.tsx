import { useEffect, useState } from "react";

import { motion } from "framer-motion";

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
    display: "igdevansh09",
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
    display: "igdevansh09",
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
    display: "igdevansh09",
  },
];

export function AboutSection() {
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

  const stats = [
    { value: repoCount, label: "Public repos on GitHub" },
    { value: "5+", label: "Shipped React Native apps" },
    { value: "4", label: "Platforms: iOS, Android, Web, API" },
    { value: "2025", label: "Actively building & shipping" },
  ];

  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
        >
          <div>
            <span className="text-xs font-mono text-blue-400/60 uppercase tracking-widest block mb-3">
              About
            </span>
            <h2 className="text-4xl font-bold text-white mb-6">
              Build first,
              <br />
              learn the hard parts.
            </h2>
            <div className="space-y-4 text-white/50 leading-relaxed">
              <p>
                I'm Devansh Gupta — a Mobile &amp; Full-Stack developer based in
                Delhi. I build real apps with React Native and the MERN stack,
                and I'm actively levelling up in System Design and DSA.
              </p>
              <p>
                My approach: ship something real, hit a wall, understand why,
                and rebuild it better. From RBAC-enforced coaching platforms to
                AI-powered hackathon matchmaking, every project is a forcing
                function for learning.
              </p>
              <p>
                Currently studying at NSUT and actively building community tools
                for students while deepening my backend and systems knowledge.
              </p>
            </div>

            <div className="mt-8 space-y-2">
              <p className="text-xs font-mono text-white/25 uppercase tracking-widest mb-4">
                Contact
              </p>
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-2.5 rounded-lg glass border border-white/8 hover:border-white/16 text-white/50 hover:text-white/80 text-sm font-mono transition-all group"
                >
                  <span className="text-white/30 group-hover:text-white/60 transition-colors">
                    {link.icon}
                  </span>
                  <span className="truncate">{link.display}</span>
                  <span className="ml-auto text-white/20 group-hover:text-white/40 text-xs">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.value}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-5 rounded-xl glass border border-white/8"
              >
                <div className="text-3xl font-bold text-gradient-accent mb-2">
                  {stat.value}
                </div>
                <div className="text-xs text-white/35 leading-snug">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
