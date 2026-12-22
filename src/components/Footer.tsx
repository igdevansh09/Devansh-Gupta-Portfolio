export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-sm">
          <span className="text-zinc-200 font-medium">Devansh Gupta</span>
          <span className="text-zinc-600">·</span>
          <span className="text-zinc-500 text-xs">Full Stack AI Engineer</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/igdevansh09"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/igdevansh09"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:devanshgupta09072004@gmail.com"
            className="text-xs text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            Email
          </a>
          <a
            href="/Devansh_Gupta_Resume.pdf"
            download
            className="text-xs text-zinc-300 hover:text-white transition-colors"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
