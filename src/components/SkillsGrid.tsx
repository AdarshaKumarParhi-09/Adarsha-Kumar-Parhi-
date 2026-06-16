import React, { useState } from "react";
import { motion } from "motion/react";
import { Layout, Cpu, Database, Terminal, CheckCircle } from "lucide-react";
import { skillCategories } from "../data";

export default function SkillsGrid() {
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);

  // Map category titles to distinct elegant icons and styling classes
  const getCategoryTheme = (title: string) => {
    switch (title) {
      case "Frontend Technologies":
        return {
          icon: <Layout className="w-6 h-6 text-indigo-400" />,
          colorClass: "from-indigo-500/20 to-cyan-500/10 border-indigo-500/30",
          accentColor: "indigo",
          glowClass: "group-hover:shadow-indigo-500/10",
        };
      case "Backend Technologies":
        return {
          icon: <Cpu className="w-6 h-6 text-purple-400" />,
          colorClass: "from-purple-500/20 to-pink-500/10 border-purple-500/30",
          accentColor: "purple",
          glowClass: "group-hover:shadow-purple-500/10",
        };
      case "Databases & Storage":
        return {
          icon: <Database className="w-6 h-6 text-emerald-400" />,
          colorClass: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30",
          accentColor: "emerald",
          glowClass: "group-hover:shadow-emerald-500/10",
        };
      default:
        return {
          icon: <Terminal className="w-6 h-6 text-amber-400" />,
          colorClass: "from-amber-500/20 to-orange-500/10 border-amber-500/30",
          accentColor: "amber",
          glowClass: "group-hover:shadow-amber-500/10",
        };
    }
  };

  return (
    <section id="skills" className="py-24 bg-[#0a0f1d] border-t border-slate-900 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/5 to-purple-950/5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-400">
            Expertise Matrix
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
            Technical Stack & Proficiencies
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full" />
          <p className="font-sans text-slate-400 mt-4 text-base">
            Over the course of my B.Tech curriculum and rigorous internship, I have developed solid foundational and practical mastery across these stacks.
          </p>
        </div>

        {/* Categories Grid */}
        <div id="skills-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => {
            const theme = getCategoryTheme(category.title);
            const isHovered = hoveredCategory === idx;

            return (
              <motion.div
                key={category.title}
                id={`skill-card-${idx}`}
                className={`group relative rounded-2xl bg-slate-900/40 border border-slate-800 p-6 sm:p-8 hover:bg-slate-900/80 transition-all duration-300 overflow-hidden ${theme.glowClass} shadow-xl`}
                onMouseEnter={() => setHoveredCategory(idx)}
                onMouseLeave={() => setHoveredCategory(null)}
                whileHover={{ y: -4 }}
              >
                {/* Visual Accent Corner Glow */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${theme.colorClass} blur-xl opacity-30 group-hover:opacity-60 transition-opacity pointer-events-none`} />

                {/* Card Title Block */}
                <div className="flex items-center space-x-3.5 mb-6 pb-4 border-b border-slate-800/80">
                  <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl shadow-inner">
                    {theme.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg text-white group-hover:text-indigo-300 transition-colors">
                      {category.title}
                    </h4>
                    <p className="font-mono text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">
                      {category.skills.length} core competencies
                    </p>
                  </div>
                </div>

                {/* Skills Badges Container */}
                <div id={`skills-list-${idx}`} className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="px-3.5 py-2 bg-slate-950/80 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-700 hover:scale-[1.03] transition-all flex items-center space-x-2 rounded-xl text-slate-300 hover:text-white"
                    >
                      <CheckCircle className={`w-3.5 h-3.5 text-${theme.accentColor}-400 flex-shrink-0`} />
                      <span className="font-mono text-xs font-semibold">{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
