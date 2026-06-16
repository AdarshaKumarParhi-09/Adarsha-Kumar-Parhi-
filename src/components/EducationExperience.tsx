import React from "react";
import { motion } from "motion/react";
import { GraduationCap, Award, Calendar, MapPin, Briefcase, ExternalLink, Download } from "lucide-react";
import { educationInfo, experienceInfo } from "../data";

export default function EducationExperience() {
  // Radial path representing Adarsha's 7.63 CGPA
  // CGPA is out of 10. We represent this as 76.3% of circular circumference.
  const circumference = 2 * Math.PI * 40; // R=40
  const percentageOffset = circumference - (7.63 / 10) * circumference;

  return (
    <section id="internship" className="py-24 bg-slate-950 text-white relative">
      <div className="absolute top-[20%] right-[-10%] w-80 h-80 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#6366f1]">
            Journey Timeline
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-white mt-1">
            Education & Industry Experience
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Education Block (Left side - 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div id="education-card" className="rounded-2xl bg-slate-900/40 border border-slate-800/80 p-6 sm:p-8 relative overflow-hidden backdrop-blur shadow-xl">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-indigo-500 to-purple-500" />
              
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
                  <GraduationCap className="w-5.5 h-5.5" />
                </div>
                <h4 className="font-display font-bold text-xl text-white">Academic Credentials</h4>
              </div>

              <div className="space-y-6">
                <div>
                  <h5 className="font-display font-semibold text-lg text-white">
                    {educationInfo.degree}
                  </h5>
                  <p className="font-sans text-indigo-400 font-medium text-sm mt-0.5">
                    {educationInfo.major}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-between bg-slate-950/60 p-4 border border-slate-800/60 rounded-xl">
                  <div className="flex items-center space-x-2 text-slate-400 text-xs">
                    <Calendar className="w-4 h-4 text-purple-400" />
                    <span className="font-mono font-medium">{educationInfo.year}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-400 text-xs">
                    <MapPin className="w-4 h-4 text-pink-400" />
                    <span className="font-sans">India</span>
                  </div>
                </div>

                {/* CGPA Elegant Radial Meter */}
                <div className="flex items-center justify-between gap-6 border-t border-slate-800/60 pt-6">
                  <div className="flex-1">
                    <p className="font-display font-bold text-sm text-white">High Academic Record</p>
                    <p className="font-sans text-slate-450 text-xs mt-1 leading-normal">
                      Maintained an exceptional cumulative grade point average of 7.63 on a standard 10-point scale.
                    </p>
                  </div>

                  <div className="relative w-24 h-24 flex items-center justify-center flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90">
                      {/* Gray track ring */}
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        className="stroke-slate-800"
                        strokeWidth="8"
                        fill="transparent"
                      />
                      {/* Gradient Active progress circle */}
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        className="stroke-indigo-500 transition-all duration-1000"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={percentageOffset}
                        strokeLinecap="round"
                      />
                    </svg>
                    {/* Centered CGPA text */}
                    <div className="absolute flex flex-col items-center">
                      <span className="font-display font-bold text-base text-white leading-none">
                        7.63
                      </span>
                      <span className="font-mono text-[9px] text-slate-450 mt-0.5 font-medium">
                        /10 CGPA
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Internship Block (Right side - 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div id="experience-card" className="rounded-2xl bg-slate-900/40 border border-slate-800/80 p-6 sm:p-8 relative overflow-hidden backdrop-blur shadow-xl">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-purple-500/10 to-transparent blur-xl" />
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800/60">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
                    <Briefcase className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xl text-white">Professional Internship</h4>
                    <p className="font-sans text-purple-400 font-medium text-xs mt-0.5">{experienceInfo.period}</p>
                  </div>
                </div>
                
                <span className="px-3 py-1 bg-slate-950 border border-slate-800 text-slate-300 font-mono text-xs rounded-full inline-flex self-start sm:self-center">
                  Full Stack
                </span>
              </div>

              <div className="space-y-6">
                <div>
                  <h5 className="font-display font-bold text-lg text-white">
                    {experienceInfo.role}
                  </h5>
                  <p className="font-sans text-slate-350 text-sm mt-0.5">
                    Company: <span className="text-white font-medium">{experienceInfo.company}</span> &bull; {experienceInfo.location}
                  </p>
                </div>

                <div className="space-y-3.5">
                  {experienceInfo.description.map((bullet, index) => (
                    <div key={index} className="flex items-start space-x-3 text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                      <p className="font-sans text-sm leading-relaxed">{bullet}</p>
                    </div>
                  ))}
                </div>

                {/* Certificate Action */}
                <div className="pt-4 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center space-x-2 text-slate-400">
                    <Award className="w-5 h-5 text-indigo-400" />
                    <span className="font-sans text-xs">Credential verified and certified by Infotact.</span>
                  </div>

                  <a
                    id="experience-certificate-link"
                    href={experienceInfo.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-5 py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-white font-sans text-xs font-semibold rounded-xl shadow-lg transition-all group"
                  >
                    <Download className="w-4 h-4 text-indigo-400 group-hover:translate-y-0.5 transition-transform" />
                    <span>View Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
