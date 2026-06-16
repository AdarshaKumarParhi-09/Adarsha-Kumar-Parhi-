import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, Flame, ArrowUpRight, Code, FileText, Database, Sparkles } from "lucide-react";
import { personalData, contactInfo, educationInfo } from "../data";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<"java" | "tsx">("java");

  const javaCode = `package com.adarsha;

@RestController
@RequestMapping("/api/v1/developer")
public class AdarshaParhiController {

    @GetMapping("/profile")
    public Developer getProfile() {
        return Developer.builder()
            .name("${personalData.name}")
            .collegeMajor("B.Tech CSE")
            .passoutYear(2026)
            .currentCgpa(${educationInfo.cgpa}f)
            .primaryFocus("Full-Stack Web Dev")
            .currentStatus("Ready To Cooperate")
            .build();
    }
}`;

  const tsxCode = `import React from "react";
import { Developer } from "@/types";

export const ProfileCard: React.FC = () => {
  const developer: Developer = {
    name: "${personalData.name}",
    education: "B.Tech CSE 2026",
    cgpa: ${educationInfo.cgpa},
    passions: [
      "Reactive Architectures",
      "Robust Spring Boot APIs",
      "Stunning Responsive UIs"
    ]
  };

  return <Card data={developer} glow={true} />;
};`;

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      const offset = 85;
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

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden bg-slate-950 text-white"
    >
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[15%] left-[10%] w-72 h-72 rounded-full bg-indigo-500/10 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 rounded-full bg-purple-500/10 blur-3xl animate-pulse-slow" style={{ animationDelay: "4s" }} />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Core Content */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono text-xs font-semibold rounded-full"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Available for Full-time Roles & Internships</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-2"
            >
              <h2 className="font-sans font-medium text-slate-400 text-lg md:text-xl tracking-tight">
                Hey there! I am
              </h2>
              <h1 id="hero-name" className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-tight">
                {personalData.name}
              </h1>
              <h3 className="font-display font-semibold text-xl sm:text-2xl md:text-3xl bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mt-2">
                {personalData.title}
              </h3>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-sans text-slate-300 text-base md:text-lg leading-relaxed max-w-xl"
            >
              {personalData.subTitle}. Specializing in building modular enterprise architectures with <span className="text-indigo-400 font-medium">Java Spring Boot</span>, and beautiful interactive interfaces with <span className="text-purple-400 font-medium">React & Angular</span>.
            </motion.p>

            {/* Quick Stats Banner */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="grid grid-cols-3 gap-4 border-y border-slate-800/80 py-4 w-full max-w-lg mt-2"
            >
              <div className="flex flex-col">
                <span className="font-display font-bold text-2xl text-white">{educationInfo.cgpa}</span>
                <span className="font-mono text-[11px] text-slate-400 tracking-wider uppercase mt-1">B.Tech CGPA</span>
              </div>
              <div className="flex flex-col border-l border-slate-800/80 pl-4">
                <span className="font-display font-bold text-2xl text-white">2026</span>
                <span className="font-mono text-[11px] text-slate-400 tracking-wider uppercase mt-1">Year of Passing</span>
              </div>
              <div className="flex flex-col border-l border-slate-800/80 pl-4">
                <span className="font-display font-bold text-2xl text-white">100%</span>
                <span className="font-mono text-[11px] text-slate-400 tracking-wider uppercase mt-1">Hands-On Dev</span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 mt-2 w-full sm:w-auto"
            >
              <a
                id="hero-download-cv"
                href={contactInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-sans text-sm font-semibold rounded-xl shadow-lg shadow-indigo-505/20 hover:shadow-indigo-505/35 flex items-center space-x-2 transition-all transform hover:-translate-y-0.5"
              >
                <FileText className="w-4.5 h-4.5" />
                <span>View & Download CV</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                id="hero-contact-trigger"
                onClick={scrollToContact}
                className="px-6 py-3.5 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/80 text-white font-sans text-sm font-bold rounded-xl flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Get in Touch</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </button>
            </motion.div>
          </div>

          {/* Interactive Screen Code Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 w-full flex flex-col relative"
          >
            {/* Visual backdrop glow */}
            <div className="absolute inset-0 bg-indigo-500/5 rounded-2xl filter blur-xl" />

            {/* IDE Shell Container */}
            <div id="simulated-ide" className="relative w-full rounded-2xl bg-slate-900 border border-slate-800/90 shadow-2xl overflow-hidden self-stretch flex flex-col">
              {/* Header macOS Dots & Tabs */}
              <div className="w-full bg-slate-950/80 border-b border-slate-800/60 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/90 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/90 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/90 inline-block" />
                </div>

                <div className="flex space-x-1.5 font-mono text-xs">
                  <button
                    id="ide-tab-java"
                    onClick={() => setActiveTab("java")}
                    className={`px-3 py-1 rounded transition-colors flex items-center space-x-1.5 cursor-pointer ${
                      activeTab === "java"
                        ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-semibold"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    <Code className="w-3.5 h-3.5 text-amber-500" />
                    <span>Adarsha.java</span>
                  </button>
                  <button
                    id="ide-tab-tsx"
                    onClick={() => setActiveTab("tsx")}
                    className={`px-3 py-1 rounded transition-colors flex items-center space-x-1.5 cursor-pointer ${
                      activeTab === "tsx"
                        ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-semibold"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    <Code className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Portfolio.tsx</span>
                  </button>
                </div>

                <div className="hidden sm:flex items-center text-[10px] font-mono text-slate-500">
                  UTF-8
                </div>
              </div>

              {/* Code Body */}
              <div className="p-4 sm:p-5 font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto text-slate-300 bg-slate-900/95 flex-1 min-h-[300px]">
                <pre id="ide-code-display"><code className="language-typescript block whitespace-pre">
                  {activeTab === "java" ? (
                    <div>
                      <span className="text-pink-500">package</span> <span className="text-cyan-400">com.adarsha;</span><br /><br />
                      <span className="text-indigo-400">@RestController</span><br />
                      <span className="text-indigo-400">@RequestMapping</span>(<span className="text-emerald-400">"/api/v1/developer"</span>)<br />
                      <span className="text-pink-500">public class</span> <span className="text-amber-400">AdarshaParhiController</span> &#123;<br />
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-indigo-400">@GetMapping</span>(<span className="text-emerald-400">"/profile"</span>)<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-pink-500">public</span> <span className="text-teal-400">Developer</span> <span className="text-cyan-400">getProfile</span>() &#123;<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-pink-500">return</span> <span className="text-teal-400">Developer</span>.<span className="text-cyan-400">builder</span>()<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.<span className="text-cyan-400">name</span>(<span className="text-emerald-400">"{personalData.name}"</span>)<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.<span className="text-cyan-400">collegeMajor</span>(<span className="text-emerald-400">"B.Tech CSE"</span>)<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.<span className="text-cyan-400">passoutYear</span>(<span className="text-emerald-400">2026</span>)<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.<span className="text-cyan-400">currentCgpa</span>(<span className="text-emerald-400">{educationInfo.cgpa}f</span>)<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.<span className="text-cyan-400">primaryFocus</span>(<span className="text-emerald-400">"Full-Stack Web Dev"</span>)<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.<span className="text-cyan-400">build</span>();<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&#125;<br />
                      &#125;
                    </div>
                  ) : (
                    <div>
                      <span className="text-pink-500">import</span> <span className="text-emerald-400">React</span> <span className="text-pink-500">from</span> <span className="text-emerald-400">"react"</span>;<br />
                      <span className="text-pink-500">import</span> &#123; <span className="text-teal-400">Developer</span> &#125; <span className="text-pink-500">from</span> <span className="text-emerald-400">"@/types"</span>;<br /><br />
                      <span className="text-pink-500">export const</span> <span className="text-amber-400">ProfileCard</span>: <span className="text-teal-400">React.FC</span> = () =&gt; &#123;<br />
                      &nbsp;&nbsp;<span className="text-pink-500">const</span> <span className="text-cyan-400">developer</span>: <span className="text-teal-400">Developer</span> = &#123;<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-450">name</span>: <span className="text-emerald-400">"{personalData.name}"</span>,<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-450">education</span>: <span className="text-emerald-400">"B.Tech CSE 2026"</span>,<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-450">cgpa</span>: <span className="text-amber-400">{educationInfo.cgpa}</span>,<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-450">passions</span>: [<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-emerald-400">"Reactive Frontends"</span>,<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-emerald-400">"Robust Spring Boot APIs"</span><br />
                      &nbsp;&nbsp;&nbsp;&nbsp;]<br />
                      &nbsp;&nbsp;&#125;;<br /><br />
                      &nbsp;&nbsp;<span className="text-pink-500">return</span> &lt;<span className="text-teal-400">Card</span> <span className="text-cyan-450">data</span>=&#123;<span className="text-cyan-400">developer</span>&#125; <span className="text-cyan-450">glow</span>=&#123;<span className="text-pink-500">true</span>&#125; /&gt;;<br />
                      &#125;;
                    </div>
                  )}
                </code></pre>
              </div>

              {/* IDE Footer Status Bar */}
              <div className="bg-slate-950 border-t border-slate-800/60 px-4 py-2 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping inline-block" />
                    <span>Live preview</span>
                  </span>
                  <span>Ln 12, Col 34</span>
                </div>
                <div>
                  <span>Indent: 4 Spaces</span>
                </div>
              </div>
            </div>
            
            {/* Ambient Floating Mini Widget */}
            <div className="absolute -bottom-5 -right-3 sm:-right-5 bg-slate-900/90 backdrop-blur-md border border-slate-800 p-3 rounded-xl shadow-xl flex items-center gap-3 animate-bounce" style={{ animationDuration: "3s" }}>
              <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <p className="font-sans text-[10px] text-slate-400 leading-none">PRIMARY STACK</p>
                <p className="font-display font-semibold text-xs text-white mt-0.5">Java + React / Angular</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
