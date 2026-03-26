export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 px-6">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-sm text-white/20">
          <span className="text-gradient-accent">@</span>igdevansh09
        </span>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/igdevansh09"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-white/25 hover:text-white/60 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/igdevansh09"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-white/25 hover:text-white/60 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:devanshgupta09072004@gmail.com"
            className="text-xs font-mono text-white/25 hover:text-white/60 transition-colors"
          >
            Email
          </a>
          <a
            href="/Devansh_Gupta_Resume.pdf"
            download
            className="text-xs font-mono text-emerald-400/40 hover:text-emerald-400/70 transition-colors"
          >
            Resume ↓
          </a>
        </div>
        <span className="text-[10px] font-mono text-white/15">
          React · Three.js · Framer Motion
        </span>
      </div>
    </footer>
  );
}
