import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import SkillsGrid from "./components/SkillsGrid";
import EducationExperience from "./components/EducationExperience";
import ProjectsShowcase from "./components/ProjectsShowcase";
import ContactSection from "./components/ContactSection";
import { ArrowUp, Terminal, Heart } from "lucide-react";
import { personalData } from "./data";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor active section using Intersection Observer
  useEffect(() => {
    const sections = ["home", "about", "skills", "internship", "projects", "contact"];
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -55% 0px", // triggers when section covers middle of viewport
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    const handleScrollButtonVisibility = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScrollButtonVisibility);

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
      window.removeEventListener("scroll", handleScrollButtonVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-white">
      {/* Dynamic Sticky Header */}
      <Header activeSection={activeSection} />

      {/* Main Single Page Sections */}
      <main>
        {/* Home / Hero Segment */}
        <Hero />

        {/* About Profile Segment */}
        <About />

        {/* Specialized Skills Grid */}
        <SkillsGrid />

        {/* Education & Internship Credentials */}
        <EducationExperience />

        {/* Dynamic Project Portfolios */}
        <ProjectsShowcase />

        {/* Interactive Contact & Toasts segment */}
        <ContactSection />
      </main>

      {/* Premium Compact Footer */}
      <footer className="bg-[#070b16] border-t border-slate-900/80 py-8 text-center relative z-10 font-mono text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded bg-indigo-500/10 flex items-center justify-center font-display font-bold text-[11px] text-indigo-400">
              AKP
            </div>
            <span>&copy; {new Date().getFullYear()} &bull; {personalData.name}</span>
          </div>

          <div className="flex items-center space-x-1">
            <span>Handcrafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>using React, TypeScript &amp; Tailwind</span>
          </div>

          <div className="flex items-center space-x-1.5 text-[10px] text-slate-650">
            <Terminal className="w-3.5 h-3.5 text-indigo-500" />
            <span>Passout Class of 2026</span>
          </div>
        </div>
      </footer>

      {/* Floating Back To Top Indicator */}
      {showScrollTop && (
        <button
          id="back-to-top-btn"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-505/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          aria-label="Back to Top"
        >
          <ArrowUp className="w-5 h-5 animate-pulse" />
        </button>
      )}
    </div>
  );
}
