import React from "react";
import { motion } from "motion/react";
import { Terminal, Lightbulb, Compass, Award, Database, RefreshCw, Cpu } from "lucide-react";
import { personalData, contactInfo, educationInfo } from "../data";

export default function About() {
  const highlights = [
    {
      icon: <Terminal className="w-5 h-5 text-indigo-400" />,
      title: "Strong Foundations",
      text: "Rigorous curriculum covering Data Structures, Algorithms, Databases, and Core Software Architectures.",
    },
    {
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
      title: "Full-Stack Prowess",
      text: "Capable of designing modular Java Spring Boot server-architectures as well as interactive single-page engines.",
    },
    {
      icon: <Lightbulb className="w-5 h-5 text-amber-400" />,
      title: "Problem Solver",
      text: "Passionate about building production-grade scripts, inspecting network footprints, and optimizing query delays.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-slate-950 text-white relative border-t border-slate-900">
      <div className="absolute top-[40%] left-[5%] w-60 h-60 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Developer Board Vector Illustration */}
          <div className="lg:col-span-5 flex justify-center">
            <div id="about-graphic-card" className="relative w-full max-w-sm rounded-2xl bg-slate-905 border border-slate-800 p-8 shadow-2xl relative overflow-hidden group">
              {/* Background gradient grid */}
              <div className="absolute inset-0 bg-slate-900/60 opacity-20" />
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-505/10 rounded-full filter blur-xl group-hover:scale-110 duration-500" />
              
              {/* Geometric Emblem */}
              <div className="relative z-10 flex flex-col items-center text-center space-y-6">
                <div className="relative">
                  {/* Outer spinning ring */}
                  <div className="w-24 h-24 rounded-full border-2 border-dashed border-indigo-500/40 animate-[spin_12s_linear_infinite]" />
                  {/* Inner spinning ring (opposite) */}
                  <div className="absolute inset-2 rounded-full border border-dashed border-purple-500/40 animate-[spin_8s_linear_infinite_reverse]" />
                  {/* Deep core icon display */}
                  <div className="absolute inset-4 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center p-4">
                    <Database className="w-8 h-8 text-indigo-400 animate-pulse" />
                  </div>
                </div>

                {/* Info Badges */}
                <div className="space-y-1.5 w-full">
                  <h4 className="font-display font-bold text-lg text-white">Full Stack CSE Student</h4>
                  <p className="font-mono text-[11px] text-indigo-400 font-bold uppercase tracking-wider">Passionate Build Architect</p>
                </div>

                <div className="w-full bg-slate-950/80 border border-slate-850 p-4 rounded-xl space-y-2.5 font-mono text-left">
                  <div className="flex items-center justify-between text-[11px] border-b border-slate-900 pb-1.5 text-slate-400">
                    <span>ROLE</span>
                    <span className="text-white hover:text-indigo-300 transition-colors font-semibold">CSE GRADUATE</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] border-b border-slate-900 pb-1.5 text-slate-400">
                    <span>YEAR</span>
                    <span className="text-white font-semibold">2026 PASSOUT</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>CURRENT CGPA</span>
                    <span className="text-indigo-400 font-bold">7.63 / 10.0</span>
                  </div>
                </div>

                {/* Minor Tech Icon Carousel representer */}
                <div className="flex gap-2.5 pt-2">
                  <span className="px-2 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded text-[10px] font-mono">React</span>
                  <span className="px-2 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded text-[10px] font-mono">Spring Boot</span>
                  <span className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-[10px] font-mono">MySQL</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Statement & Core highlights */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#6366f1]">
                Professional Bio
              </h2>
              <h3 className="font-display font-bold text-3xl sm:text-4xl text-white">
                Designing End-To-End Backends & Fluent Frontends
              </h3>
              <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
            </div>

            <p className="font-sans text-slate-300 text-sm sm:text-base leading-relaxed">
              {personalData.aboutText}
            </p>

            {/* Highlights bullet cards */}
            <div className="space-y-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 rounded-xl bg-slate-900/30 border border-slate-850 hover:border-slate-800 duration-300"
                >
                  <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg flex-shrink-0 self-start">
                    {item.icon}
                  </div>
                  <div>
                    <h5 className="font-display font-bold text-sm text-white mb-0.5">{item.title}</h5>
                    <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
