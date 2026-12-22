import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WorkSection } from "@/components/WorkSection";
import { TerminalSection } from "@/components/TerminalSection";
import { GitHubTerminal } from "@/components/GitHubTerminal";
import { AboutSection } from "@/components/AboutSection";
import { BlogSection } from "@/components/BlogSection";
import { Footer } from "@/components/Footer";

function App() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-clip">
      <div className="ambient-orb ambient-orb-1" aria-hidden="true" />
      <div className="ambient-orb ambient-orb-2" aria-hidden="true" />
      <div className="ambient-orb ambient-orb-3" aria-hidden="true" />

      <Navbar />
      <main>
        <Hero />
        <WorkSection />
        <TerminalSection />
        <GitHubTerminal />
        <BlogSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
