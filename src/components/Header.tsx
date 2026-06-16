import React, { useState, useEffect } from "react";
import { Github, Linkedin, Menu, X, ArrowUpRight, Phone, Mail } from "lucide-react";
import { contactInfo, personalData } from "../data";

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Internship", id: "internship" },
    { label: "Projects", id: "projects" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header
      id="portfolio-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0b1329]/80 backdrop-blur-md border-b border-slate-800/60 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo / Initials */}
          <button
            id="logo-button"
            onClick={() => scrollToSection("home")}
            className="flex items-center space-x-2 text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-display font-bold text-white text-lg shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              AKP
            </div>
            <div className="hidden sm:block">
              <span className="block font-display font-bold text-white leading-none text-base group-hover:text-indigo-400 transition-colors">
                {personalData.name}
              </span>
              <span className="block font-mono text-[10px] text-slate-400 mt-0.5">
                CSE Portfolio &bull; 2026
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-2 rounded-md text-sm font-sans font-medium transition-all duration-200 cursor-pointer ${
                  activeSection === item.id
                    ? "text-indigo-400 bg-indigo-500/10 font-semibold"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/40"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Socials & Download CV */}
          <div id="desktop-social-actions" className="hidden md:flex items-center space-x-3">
            <a
              id="header-social-github"
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800/60 transition-colors"
              title="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              id="header-social-linkedin"
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800/60 transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              id="header-cta-cv"
              href={contactInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-sans text-xs font-semibold rounded-lg shadow-md shadow-indigo-550/20 hover:shadow-indigo-550/30 flex items-center space-x-1.5 transition-all"
            >
              <span>Download CV</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/60 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div id="mobile-nav-panel" className="md:hidden bg-[#0c152c] border-b border-slate-800/80 px-4 pt-2 pb-6 space-y-3">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-base font-medium transition-all ${
                  activeSection === item.id
                    ? "text-indigo-400 bg-indigo-500/10 font-bold"
                    : "text-slate-300 hover:bg-slate-800/40"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800/60 flex flex-col gap-3">
            <div className="flex items-center space-x-4 px-3">
              <a
                id="mobile-social-github"
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800/50 text-slate-300 hover:text-white rounded-lg"
              >
                <div className="flex items-center space-x-2">
                  <Github className="w-5 h-5" />
                  <span className="text-sm font-sans">GitHub</span>
                </div>
              </a>
              <a
                id="mobile-social-linkedin"
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800/50 text-slate-300 hover:text-white rounded-lg"
              >
                <div className="flex items-center space-x-2">
                  <Linkedin className="w-5 h-5" />
                  <span className="text-sm font-sans">LinkedIn</span>
                </div>
              </a>
            </div>

            <a
              id="mobile-cta-cv"
              href={contactInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-sans text-sm font-semibold rounded-lg flex items-center justify-center space-x-2 shadow-lg"
            >
              <span>Download CV</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
