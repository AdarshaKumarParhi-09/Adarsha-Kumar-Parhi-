import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Github, Linkedin, ArrowUpRight, Copy, Check, Send, CheckCircle2 } from "lucide-react";
import { contactInfo, personalData } from "../data";

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Form states
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formSubject, setFormSubject] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const copyToClipboard = (type: "email" | "phone", value: string) => {
    navigator.clipboard.writeText(value);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) return;

    setIsSubmitting(true);

    // Simulate sending time
    setTimeout(() => {
      // Save simulated message to local storage for realistic client-side tracking
      const existingMessages = JSON.parse(localStorage.getItem("portfolio_messages") || "[]");
      const newMessage = {
        name: formName,
        email: formEmail,
        subject: formSubject,
        message: formMessage,
        date: new Date().toISOString(),
      };
      existingMessages.push(newMessage);
      localStorage.setItem("portfolio_messages", JSON.stringify(existingMessages));

      setIsSubmitting(false);
      setShowSuccessToast(true);

      // Reset fields
      setFormName("");
      setFormEmail("");
      setFormSubject("");
      setFormMessage("");

      // Hide success banner after 4 seconds
      setTimeout(() => setShowSuccessToast(false), 4000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 text-white relative border-t border-slate-900">
      <div className="absolute top-[30%] left-[-10%] w-72 h-72 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Title Group */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-400">
            Initiate Contact
          </h2>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-white mt-1">
            Let&apos;s Build Something Together
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full" />
          <p className="font-sans text-slate-450 mt-4 text-sm sm:text-base">
            I am actively exploring full-time graduate engineering positions, internships, and full-stack collaborative tasks. Reach out, I respond fast!
          </p>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Block - Quick details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Contact Panel Card */}
            <div className="rounded-2xl bg-slate-900/40 border border-slate-800 p-6 sm:p-8 space-y-8 flex-1 flex flex-col justify-between shadow-xl">
              <div className="space-y-6">
                <h4 className="font-display font-semibold text-lg text-white">Direct Channels</h4>
                <p className="font-sans text-slate-400 text-xs sm:text-sm leading-normal">
                  Click on email or phone fields below to copy the credentials directly into your clipboard.
                </p>

                <div className="space-y-4">
                  {/* Email block */}
                  <div className="group relative bg-slate-950/80 border border-slate-800/80 rounded-xl p-4 flex items-center justify-between hover:border-indigo-500/40 hover:bg-slate-900/40 duration-300">
                    <div className="flex items-center space-x-3.5 min-w-0">
                      <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-lg group-hover:bg-indigo-500/20 duration-300">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] text-slate-500 uppercase tracking-wider font-bold">Email Address</span>
                        <a href={`mailto:${contactInfo.email}`} className="block font-sans text-white hover:text-indigo-300 font-medium text-sm sm:text-base mt-0.5 truncate select-all">
                          {contactInfo.email}
                        </a>
                      </div>
                    </div>

                    <button
                      id="copy-email-btn"
                      onClick={() => copyToClipboard("email", contactInfo.email)}
                      className="p-2 text-slate-500 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Copy Email Address"
                    >
                      {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Phone block */}
                  <div className="group relative bg-slate-950/80 border border-slate-800/80 rounded-xl p-4 flex items-center justify-between hover:border-purple-500/40 hover:bg-slate-900/40 duration-300">
                    <div className="flex items-center space-x-3.5 min-w-0">
                      <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-lg group-hover:bg-purple-500/20 duration-300">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] text-slate-500 uppercase tracking-wider font-bold">Phone Number</span>
                        <a href={`tel:${contactInfo.phone}`} className="block font-sans text-white hover:text-purple-300 font-medium text-sm sm:text-base mt-0.5 select-all">
                          {contactInfo.phone}
                        </a>
                      </div>
                    </div>

                    <button
                      id="copy-phone-btn"
                      onClick={() => copyToClipboard("phone", contactInfo.phone)}
                      className="p-2 text-slate-500 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Copy Phone Number"
                    >
                      {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Location mock */}
                  <div className="bg-slate-950/40 border border-slate-800/50 rounded-xl p-4 flex items-center space-x-3.5">
                    <div className="p-2.5 bg-slate-800 text-slate-400 rounded-lg">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] text-slate-505 uppercase tracking-wider font-bold">Base Location</span>
                      <span className="block font-sans text-white font-medium text-sm sm:text-base mt-0.5">Odisha / Bangalore, India</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social networking anchors */}
              <div className="pt-6 border-t border-slate-800/60">
                <p className="font-mono text-[10px] text-slate-550 uppercase tracking-widest font-bold mb-4">
                  Professional Networks
                </p>
                <div id="contact-social-grid" className="grid grid-cols-2 gap-4">
                  <a
                    id="contact-github"
                    href={contactInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700/80 rounded-xl flex items-center justify-between transition-all group"
                  >
                    <div className="flex items-center space-x-2 text-slate-300 group-hover:text-white">
                      <Github className="w-5 h-5 text-indigo-400" />
                      <span className="font-sans text-xs font-semibold">GitHub ID</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-550 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>

                  <a
                    id="contact-linkedin"
                    href={contactInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700/80 rounded-xl flex items-center justify-between transition-all group"
                  >
                    <div className="flex items-center space-x-2 text-slate-300 group-hover:text-white">
                      <Linkedin className="w-5 h-5 text-purple-400" />
                      <span className="font-sans text-xs font-semibold">LinkedIn ID</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-550 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Block - Simulated active contact form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-slate-900/40 border border-slate-800 p-6 sm:p-8 shadow-xl relative h-full flex flex-col justify-between">
              
              {/* Active message toast inside the form container */}
              <AnimatePresence>
                {showSuccessToast && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-4 left-4 right-4 z-20 p-4 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 rounded-xl flex items-start gap-3 shadow-lg"
                  >
                    <CheckCircle2 className="w-5.5 h-5.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display font-bold text-sm">Message Sent Successfully!</p>
                      <p className="font-sans text-[11px] text-slate-300 mt-0.5 leading-normal">
                        Thank you! Your simulated message has been captured into Local Storage of the web browser.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form id="contact-form" onSubmit={handleFormSubmit} className="space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <h4 className="font-display font-semibold text-lg text-white">Send a Message</h4>
                  
                  {/* Name & Email row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="form-name" className="block font-mono text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Your Name <span className="text-red-500">*</span></label>
                      <input
                        id="form-name"
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 font-sans text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="form-email" className="block font-mono text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Email Address <span className="text-red-500">*</span></label>
                      <input
                        id="form-email"
                        type="email"
                        required
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 font-sans text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-subject" className="block font-mono text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Subject</label>
                    <input
                      id="form-subject"
                      type="text"
                      value={formSubject}
                      onChange={(e) => setFormSubject(e.target.value)}
                      placeholder="Opportunity / Collaboration / Question"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 font-sans text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>

                  {/* Message body */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-message" className="block font-mono text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Your Message <span className="text-red-500">*</span></label>
                    <textarea
                      id="form-message"
                      required
                      rows={5}
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder="Hi Adarsha, I reviewed your professional portfolio and was hoping to connect with you regarding..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 font-sans text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                    />
                  </div>
                </div>

                <button
                  id="form-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-sans text-sm font-semibold rounded-xl flex items-center justify-center space-x-2 shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/25 transition-all mt-4 cursor-pointer disabled:opacity-75 disabled:pointer-events-none"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
