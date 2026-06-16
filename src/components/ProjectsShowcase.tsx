import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FolderGit2, ArrowUpRight, Github, Code2, Globe, Sparkles } from "lucide-react";
import { projectsData } from "../data";

export default function ProjectsShowcase() {
  const [filter, setFilter] = useState<"all" | "java" | "react" | "angular">("all");

  const filteredProjects = projectsData.filter((project) => {
    if (filter === "all") return true;
    if (filter === "java") return project.technologies.some((tech) => ["Java", "Spring Boot", "MVC Architecture"].includes(tech));
    if (filter === "react") return project.technologies.some((tech) => ["React", "Express.js", "Node.js"].includes(tech));
    if (filter === "angular") return project.technologies.some((tech) => ["Angular"].includes(tech));
    return true;
  });

  const filterTabs = [
    { label: "All Works", value: "all" as const },
    { label: "Java / Spring Boot", value: "java" as const },
    { label: "React / Node.js", value: "react" as const },
    { label: "Angular", value: "angular" as const },
  ];

  return (
    <section id="projects" className="py-24 bg-[#0a0f1d] border-t border-slate-900 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/5 to-purple-950/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#6366f1]">
              Featured Applications
            </h2>
            <h3 className="font-display font-bold text-3xl sm:text-4xl text-white mt-1">
              Engineering Projects
            </h3>
            <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mt-4 rounded-full" />
          </div>

          {/* Filtering Navigation */}
          <div id="project-filters" className="flex flex-wrap gap-2 bg-slate-900/60 p-1.5 border border-slate-800/80 rounded-xl self-start md:self-auto">
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                id={`filter-tab-${tab.value}`}
                onClick={() => setFilter(tab.value)}
                className={`px-4 py-2 text-xs font-sans font-semibold rounded-lg transition-all cursor-pointer ${
                  filter === tab.value
                    ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/25"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid with Entry Animations */}
        <div id="projects-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.title}
                id={`project-card-${idx}`}
                className="group relative rounded-2xl bg-slate-900/40 border border-slate-800 p-6 flex flex-col justify-between hover:bg-slate-900/80 hover:border-slate-700/80 hover:shadow-2xl hover:shadow-indigo-500/5 duration-300 overflow-hidden"
              >
                <div>
                  {/* Top Bar Card */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
                      <FolderGit2 className="w-5 h-5" />
                    </div>
                    
                    {/* GitHub link to Adarsha Kumar Parhi's profile */}
                    <a
                      id={`project-github-link-${idx}`}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/80 transition-all flex items-center justify-center"
                      title="View Code on GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>

                  {/* Text Content */}
                  <h4 className="font-display font-bold text-lg text-white mb-2 leading-snug group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h4>
                  <p className="font-sans text-slate-400 text-xs sm:text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="space-y-2 mb-6">
                    <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                      Key Highlights
                    </p>
                    {project.features.map((feature, ind) => (
                      <div key={ind} className="flex items-start text-[11px] text-slate-300">
                        <span className="text-indigo-400 font-bold mr-1.5">&bull;</span>
                        <span className="font-sans leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies Tag Group */}
                <div className="border-t border-slate-800/60 pt-4 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-slate-950 border border-slate-800 text-[10px] text-slate-400 font-mono font-medium rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
