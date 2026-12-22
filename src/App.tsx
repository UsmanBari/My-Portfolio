import React, { useState, useEffect, useRef } from "react";
import { 
  Award, 
  Sparkles, 
  Check, 
  ArrowUpRight, 
  Cpu, 
  Code,
  BookOpen,
  MessageSquare,
  Database,
  Eye,
  Github,
  Linkedin,
  Mail,
  X,
  Send,
  Loader2,
  Terminal as TerminalIcon,
  ShieldAlert,
  ArrowUp
} from "lucide-react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { HeroSection } from "./components/ui/galaxy-interactive-hero-section";
import Loader from "./components/Loader";
import CosmicSkills from "./components/CosmicSkills";
import NeuralBackground from "./components/NeuralBackground";
import { ReactLenis } from "lenis/react";
import AIAssistant from "./components/AIAssistant";
import Flagship from "./components/Flagship";
import { PROJECTS, MORE, EXPERIENCE, CERTS, GITHUB } from "./data";

import TiltCard from "./components/ui/TiltCard";
import TextScramble from "./components/ui/TextScramble";
import Magnetic from "./components/ui/Magnetic";
import CursorAura from "./components/ui/CursorAura";


export default function App() {
  const [loading, setLoading] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const footerVideoRef = useRef<HTMLVideoElement | null>(null);

  // Form states
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formSubject, setFormSubject] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formSending, setFormSending] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("usmanbari2005@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmitMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) return;

    setFormSending(true);

    setTimeout(() => {
      setFormSending(false);
      setFormSuccess(true);
      
      // Open default mail client pre-populated with form state
      const bodyText = `Hi Usman,\n\nMy name is ${formName} (Reply to: ${formEmail}).\n\nMessage body:\n${formMessage}\n\n---\nSent from your portfolio`;
      const mailtoUrl = `mailto:usmanbari2005@gmail.com?subject=${encodeURIComponent(formSubject || "Hello from your portfolio")}&body=${encodeURIComponent(bodyText)}`;
      window.location.href = mailtoUrl;

      // Resets after client opens
      setTimeout(() => {
        setFormName("");
        setFormEmail("");
        setFormSubject("");
        setFormMessage("");
        setFormSuccess(false);
      }, 5000);
    }, 1200);
  };

  // Scroll to Top visibility logic
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    if (loading) return;
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Play footer mirrored loop
  useEffect(() => {
    if (loading) return;
    const video = footerVideoRef.current;
    if (!video) return;
    video.play().catch((err) => console.log("Footer autoplay ignored:", err));
  }, [loading]);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <MotionConfig reducedMotion="user"><ReactLenis root>
          <motion.div 
            id="root-container" 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="min-h-screen selection:bg-white/10 selection:text-white min-w-full text-zinc-100 overflow-x-hidden font-sans relative [background:transparent]"
          >
          {/* Animated 3D spatial particle grid backdrop */}
          <NeuralBackground />

          {/* Premium HLS streaming cosmic hero section */}
          <HeroSection />

          <main className="w-full relative z-10">
            <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 py-12 space-y-36">

              {/* ================= SECTION 2: ABOUT THE CODER ================= */}
              <section id="about-us" className="pt-16 scroll-mt-24">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
                >
                  
                  <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
                    <div>
                      <span className="font-mono text-xs text-[#89AACC] tracking-[0.2em] block mb-3">01 // About</span>
                      <h2 className="text-4xl md:text-6xl font-display italic text-white tracking-tight leading-tight">
                        <TextScramble text="AI that holds up" /><br />
                        <TextScramble text="when you test it" delay={200} />
                      </h2>
                      <div className="w-16 h-[2px] glow-line mt-4 rounded-full" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        ["88%", "Mizan AI accuracy, against 58% for standard RAG"],
                        ["3 of 3", "emergencies caught by ChronicCare AI in synthetic tests"],
                        ["3,800+", "passing backend tests on ChronicCare AI"],
                        ["1st", "in the Rawalpindi Board, FSc Part 1, 2022"],
                      ].map(([v, l]) => (
                        <div key={l} className="glow-card p-5 rounded-2xl">
                          <span className="block text-3xl font-display italic text-white">{v}</span>
                          <span className="text-xs text-zinc-400 leading-snug block mt-1">{l}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-8">
                    <div className="bg-[#141416]/80 border border-white/5 rounded-2xl p-6 font-mono text-xs sm:text-[13px] text-zinc-400 shadow-2xl relative backdrop-blur-md">
                      <div className="flex items-center justify-between pb-3 border-b border-white/[0.05] mb-4 text-[11px] text-zinc-400">
                        <div className="flex gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                        </div>
                        <span>usman.json</span>
                      </div>
                      <p className="text-[#89AACC] font-bold mb-2">&gt; cat usman.json</p>
                      <div className="pl-2 sm:pl-4 space-y-1.5 text-zinc-300 break-words">
                        <p>{`{`}</p>
                        <p className="pl-4">"role": <span className="text-emerald-300">"AI Engineer at Acme One, part-time"</span>,</p>
                        <p className="pl-4">"studying": <span className="text-emerald-300">"BS Computer Science, FAST-NUCES"</span>,</p>
                        <p className="pl-4">"builds": <span className="text-emerald-300">["AI agents", "RAG", "healthcare AI"]</span>,</p>
                        <p className="pl-4">"top_project": <span className="text-emerald-300">"ChronicCare AI"</span>,</p>
                        <p className="pl-4">"rule": <span className="text-emerald-300">"Test it before you trust it"</span></p>
                        <p>{`}`}</p>
                      </div>
                      <p className="text-white font-bold mt-4">&gt; <span className="animate-pulse">_</span></p>
                    </div>
                    <p className="text-base md:text-lg text-zinc-200 font-light leading-relaxed">
                      I'm an <strong className="text-white font-semibold">AI engineer</strong> and final-year computer science student in Islamabad. I build agents, retrieval systems and healthcare AI, then measure them against a real baseline.
                    </p>
                    <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                      My usual approach is to let the model handle language and let plain code handle decisions and maths. It makes the system easier to test and much harder to fool.
                    </p>
                  </div>

                </motion.div>
              </section>



              <section id="experience" className="pt-16 scroll-mt-24 border-t border-white/5">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                    <div>
                      <span className="font-mono text-xs text-[#89AACC] tracking-[0.2em] block mb-3">02 // Experience</span>
                      <h2 className="text-4xl md:text-6xl font-display italic text-white leading-tight">
                        <TextScramble text="Where I've" /> <TextScramble text="worked" delay={150} />
                      </h2>
                      <div className="w-16 h-[2px] glow-line mt-4 rounded-full" />
                    </div>
                    <div className="glow-card p-6 rounded-3xl flex gap-4 items-start">
                      <Award className="w-6 h-6 text-white shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm text-white font-medium mb-2">Certificates</h3>
                        <ul className="text-sm text-zinc-400 font-light space-y-1.5">
                          {CERTS.map((c) => <li key={c}>{c}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="lg:col-span-7 text-left">
                    {EXPERIENCE.map((e, i) => (
                      <motion.div key={e.role} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6 }} className="relative pl-8 pb-10 border-l border-dashed border-white/15 group">
                        <span className={`absolute left-0 -translate-x-1/2 top-1.5 w-3.5 h-3.5 rounded-full border ${i === 0 ? "bg-white border-white shadow-[0_0_18px_rgba(137,170,204,0.9)]" : "bg-black border-[#89AACC] group-hover:bg-[#89AACC]"} transition-all`} />
                        <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-2">
                          <div>
                            <h3 className="text-xl font-bold tracking-tight text-white">{e.role}</h3>
                            <span className="text-sm text-[#89AACC]">{e.org}</span>
                          </div>
                          <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-mono text-zinc-300 border border-white/5 whitespace-nowrap">{e.dates}</span>
                        </div>
                        <p className="text-sm text-zinc-400 font-light leading-relaxed">{e.text}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              <Flagship />

              {/* ================= SECTION 4: SELECTED WORKS (ALTERNATING CHRONO TIMELINE) ================= */}
              <section id="education-center" className="pt-16 scroll-mt-24 border-t border-white/5">
                
                {/* Section header */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6"
                >
                  <div>
                    <span className="font-mono text-xs text-brand-green tracking-[0.3em] uppercase block mb-3">
                      04 // Projects
                    </span>
                    <h2 className="text-4xl md:text-6xl font-display italic text-white">
                      <TextScramble text="Selected" /> <TextScramble text="work" delay={150} />
                    </h2>
                    <p className="text-zinc-400 font-light text-sm mt-2">
                      Every card links to the code, and to the live app or demo where there is one.
                    </p>
                  </div>

                  <a 
                    href={GITHUB}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest px-5 py-3 rounded-full border border-white/10 hover:border-brand-green/30 hover:bg-white/5 transition-all text-zinc-300 shrink-0 self-start md:self-end"
                  >
                    All my repositories
                    <ArrowUpRight className="w-3.5 h-3.5 text-brand-green" />
                  </a>
                </motion.div>

                {/* Alternating Centered Timeline for ALL projects */}
                <div className="relative w-full">
                  
                  {/* Real vertical ruler line down the center (desktop) / left margin (mobile) */}
                  <div className="absolute left-[8px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-brand-green via-[#89AACC]/40 to-transparent pointer-events-none z-10" />

                  <div>
                    {PROJECTS.map((proj, idx) => {
                      const isEven = idx % 2 === 0;
                      
                      return (
                        <div 
                          key={proj.id} 
                          className={`relative w-full ${idx ? "mt-12 md:-mt-40" : ""} flex flex-col md:flex-row items-stretch justify-between ${
                            isEven ? "flex-row" : "md:flex-row-reverse"
                          }`}
                        >
                          {/* Pulsing focal timeline dot element */}
                          <div className="absolute left-[8px] md:left-1/2 md:-translate-x-1/2 top-8 z-20">
                            <div className="w-4 h-4 rounded-full bg-[#0a0a0a] border-2 border-brand-green flex items-center justify-center relative shadow-[0_0_15px_var(--color-brand-green)]">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
                            </div>
                          </div>

                          {/* Content block aligned on left or right */}
                          <div className={`w-full md:w-[46%] pl-8 md:pl-0 ${isEven ? "md:pr-10 text-left" : "md:pl-10 text-left"}`}>
                            <TiltCard className="h-full w-full">
                              <motion.div
                                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                                className="group relative h-full bg-[#141416]/50 backdrop-blur-[12px] border border-white/10 hover:border-brand-green/50 hover:bg-[#141416]/75 hover:shadow-[0_20px_50px_rgba(0,210,255,0.06)] rounded-3xl p-6 sm:p-8 overflow-hidden flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
                              >
                                {/* Glowing Accent Corner Overlay */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green/5 blur-3xl rounded-full group-hover:bg-brand-green/10 transition-all duration-500 pointer-events-none" />
                                
                                {/* Horizontal Laser Border */}
                                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-brand-green to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 pointer-events-none" />

                                {/* Generic Halftone Grid Backdrop Overlay */}
                                <div className="absolute inset-0 halftone-grid opacity-15 pointer-events-none" />

                                <div className="relative z-10 space-y-5">
                                  {proj.image && (
                                    <a href={proj.live} target="_blank" rel="noopener noreferrer" className="block rounded-2xl overflow-hidden border border-white/10">
                                      <img src={proj.image} alt={proj.imageAlt} loading="lazy" width={1280} height={760} className="w-full h-auto group-hover:scale-[1.03] transition-transform duration-700" />
                                    </a>
                                  )}
                                  
                                  {/* Status info pills */}
                                  <div className={`flex flex-wrap gap-2 justify-start`}>
                                    <span className="text-[11px] font-mono text-brand-green uppercase tracking-wider px-3 py-1 bg-black/80 rounded-full border border-brand-green/20 shadow-[0_0_10px_rgba(0,210,255,0.08)]">
                                      {proj.subtitle}
                                    </span>
                                    <span className="text-[11px] font-mono text-zinc-300 uppercase tracking-widest px-3 py-1 bg-[#141416]/90 rounded-full border border-white/10">
                                      {proj.scope}
                                    </span>
                                  </div>

                                  {/* Texts */}
                                  <div className="space-y-3">
                                    <h3 className="text-2xl sm:text-3xl font-display italic text-white group-hover:text-brand-green transition-colors leading-tight relative inline-block pb-1">
                                      {proj.title}
                                      <span className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-green scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${"origin-left"}`} />
                                    </h3>
                                    <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed ">
                                      {proj.description}
                                    </p>

                                    {proj.result && (
                                      <div className={`pt-1 `}>
                                        <span className="block text-4xl font-display italic text-white glow-text">{proj.result.value}</span>
                                        <span className="text-xs text-zinc-400">{proj.result.label}</span>
                                      </div>
                                    )}

                                    {/* Key highlights bullets */}
                                    {proj.highlights && (
                                      <ul className="text-xs text-zinc-400 space-y-1.5 my-4 pl-0 list-none text-left">
                                        {proj.highlights.map((h, i) => (
                                          <li key={i} className="flex items-start gap-2 text-left justify-start">
                                            <span className="text-brand-green shrink-0">•</span>
                                            <span>{h}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </div>

                                  {/* Tech labels stack */}
                                  <div className={`flex flex-wrap gap-1.5 pt-1 justify-start`}>
                                    {proj.tech.map((t) => (
                                      <span key={t} className="text-[11px] font-mono px-2.5 py-1 bg-black/60 text-zinc-300 rounded-lg border border-white/5 group-hover:border-white/10 transition-colors">
                                        {t}
                                      </span>
                                    ))}
                                  </div>

                                  {/* Footer link */}
                                  <div className={`pt-4 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-zinc-400 ${
                                    "flex-row"
                                  }`}>
                                    <div className="flex flex-wrap gap-4 items-center">
                                      {[["Live app", proj.live], ["Demo", proj.demo], ["Paper", proj.paper], ["GitHub", proj.github]].filter((l) => l[1]).map(([label, href]) => (
                                        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${proj.title}`} className="text-white flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/15 hover:bg-white hover:text-black transition-colors">
                                          {label}
                                          <ArrowUpRight className="w-3.5 h-3.5" />
                                        </a>
                                      ))}
                                    </div>
                                  </div>

                                </div>
                              </motion.div>
                            </TiltCard>
                          </div>

                          {/* Empty visual column on desktop to offset items symmetrically */}
                          <div className="hidden md:block w-[46%]" />

                        </div>
                      );
                    })}
                  </div>

                </div>

              </section>

              {/* More builds */}
              <section aria-labelledby="more-title">
                <h2 id="more-title" className="text-3xl md:text-4xl font-display italic text-white mb-8">More things I've built</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {MORE.map((m) => (
                    <div key={m.title} className="glow-card rounded-2xl p-5 flex flex-col gap-2">
                      <h3 className="text-white font-medium">{m.title}</h3>
                      <p className="text-sm text-zinc-400 font-light leading-relaxed">{m.text}</p>
                      <p className="text-xs font-mono text-[#89AACC]">{m.tech}</p>
                      <div className="mt-auto pt-3 flex gap-4 text-xs text-white">
                        <a href={m.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub: ${m.title}`} className="flex items-center gap-1 hover:text-[#89AACC]">GitHub <ArrowUpRight className="w-3.5 h-3.5" /></a>
                        {m.live && <a href={m.live} target="_blank" rel="noopener noreferrer" aria-label={`Live app: ${m.title}`} className="flex items-center gap-1 hover:text-[#89AACC]">Live app <ArrowUpRight className="w-3.5 h-3.5" /></a>}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ================= SECTION 3: RECTIFIED UNIFIED SKILLS CARD ================= */}
              <section id="service" className="pt-8 scroll-mt-24 border-t border-white/5">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-12"
                >
                  <div className="max-w-xl">
                    <span className="font-mono text-xs text-[#89AACC] tracking-[0.3em] uppercase block mb-3">
                      05 // Skills
                    </span>
                    <h2 className="text-4xl md:text-6xl font-display italic text-white tracking-tight">
                      <TextScramble text="What I" /> <TextScramble text="work with" delay={150} />
                    </h2>
                    <p className="text-zinc-400 font-light text-sm mt-4">
                      The tools I use, and where I have used them.
                    </p>
                  </div>

                  <CosmicSkills />
                </motion.div>
              </section>

              <section id="resume" className="pt-16 scroll-mt-24 border-t border-white/5">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-5 space-y-6">
                    <div>
                      <span className="font-mono text-xs text-[#89AACC] tracking-[0.2em] block mb-3">06 // Resume</span>
                      <h2 className="text-4xl md:text-6xl font-display italic text-white leading-tight">
                        <TextScramble text="All of it" /> <TextScramble text="on one page" delay={150} />
                      </h2>
                      <div className="w-16 h-[2px] glow-line mt-4 rounded-full" />
                    </div>
                    <p className="text-base text-zinc-300 font-light leading-relaxed">
                      My experience, projects, results and skills, ready to read or forward to your team.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a href="/Usman_Bari_CV.pdf" download="Usman_Bari_CV.pdf" className="inline-flex items-center gap-1.5 px-6 py-3 bg-white text-black rounded-full text-sm font-medium hover:shadow-[0_0_40px_rgba(137,170,204,0.5)] transition-shadow">Download PDF</a>
                      <a href="/Usman_Bari_CV.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full text-sm text-white border border-white/20 hover:bg-white hover:text-black transition-colors">Open in browser <ArrowUpRight className="w-4 h-4" /></a>
                    </div>
                  </div>
                  <a href="/Usman_Bari_CV.pdf" target="_blank" rel="noopener noreferrer" className="lg:col-span-7 block group">
                    <div className="glow-card rounded-3xl p-3 sm:p-5 max-w-xl lg:ml-auto">
                      <img src="/resume.jpg" alt="First page of Usman Bari's resume" loading="lazy" width={1000} height={1414} className="w-full h-auto rounded-xl group-hover:scale-[1.01] transition-transform duration-500" />
                    </div>
                  </a>
                </div>
              </section>

              {/* ================= SECTION 7: CONTACT DIRECT MAIL SYSTEM ================= */}
              <section id="contact" className="pt-8 scroll-mt-24">
                <motion.div
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#141416]/40 border border-white/5 shadow-3xl rounded-3xl p-6 sm:p-10 md:p-14 relative overflow-hidden backdrop-blur-xl"
                >
                  {/* Subtle background gradient flare */}
                  <div className="absolute right-0 bottom-0 w-96 h-96 bg-gradient-radial from-brand-green/[0.03] to-transparent pointer-events-none" />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10 items-stretch">
                    
                    {/* Left Grid: Contact Meta Channels & Direct Routing Links */}
                    <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
                      <div className="space-y-4">
                        <span className="font-mono text-xs text-brand-green tracking-[0.3em] uppercase block">
                          07 // Contact
                        </span>
                        <h2 className="text-4xl md:text-5xl font-display italic text-white leading-tight">
                          <TextScramble text="Let's build" /> <TextScramble text="something" delay={150} />
                        </h2>
                        <p className="text-zinc-400 font-light text-xs sm:text-sm leading-relaxed max-w-sm">
                          Hiring for an AI role, or have something you want built? Send me a message.
                        </p>
                      </div>

                      {/* Stacked quick link panels */}
                      <div className="space-y-3">
                        
                        {/* Direct Email copied status triggers */}
                        <div role="button" tabIndex={0} aria-label="Copy email address" onKeyDown={(e) => e.key === "Enter" && handleCopyEmail()}
                          onClick={handleCopyEmail}
                          className="bg-black/50 hover:bg-black/80 border border-white/5 hover:border-brand-green/30 p-4 rounded-xl cursor-pointer transition-all duration-300 group flex justify-between items-center"
                        >
                          <div className="min-w-0 mr-2">
                            <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">Email, click to copy</span>
                            <span className="text-xs font-semibold text-zinc-300 font-mono break-all group-hover:text-brand-green transition-colors">
                              usmanbari2005@gmail.com
                            </span>
                          </div>
                          <div className="text-brand-green shrink-0">
                            {copiedEmail ? (
                              <Check className="w-4 h-4 text-emerald-400 animate-bounce" />
                            ) : (
                              <Check className="w-4 h-4 opacity-0 group-hover:opacity-45 transition-opacity" />
                            )}
                          </div>
                        </div>

                        {/* GitHub channel */}
                        <a 
                          href={GITHUB}
                          target="_blank"
                          referrerPolicy="no-referrer"
                          rel="noopener noreferrer"
                          className="bg-black/50 hover:bg-black/80 border border-white/5 hover:border-brand-green/30 p-4 rounded-xl transition-all duration-300 flex justify-between items-center group"
                        >
                          <div>
                            <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">GitHub</span>
                            <span className="text-xs font-semibold text-zinc-300 font-mono group-hover:text-[#89AACC] transition-colors">
                              github.com/UsmanBari
                            </span>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#89AACC] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0" />
                        </a>

                        {/* LinkedIn channel */}
                        <a 
                          href="https://www.linkedin.com/in/usman-bari-0b6806279/"
                          target="_blank"
                          referrerPolicy="no-referrer"
                          rel="noopener noreferrer"
                          className="bg-black/50 hover:bg-black/80 border border-white/5 hover:border-[#89AACC]/30 p-4 rounded-xl transition-all duration-300 flex justify-between items-center group"
                        >
                          <div>
                            <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">LinkedIn</span>
                            <span className="text-xs font-semibold text-zinc-300 font-mono group-hover:text-brand-green transition-colors">
                              linkedin.com/in/usman-bari-0b6806279/
                            </span>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#89AACC] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0" />
                        </a>

                        {/* Signal Status block */}
                        <div className="bg-black/20 border border-white/5 p-4 rounded-xl flex justify-between items-center">
                          <div>
                            <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">Status</span>
                            <span className="text-xs text-brand-green font-mono font-medium flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              Open to AI and ML work
                            </span>
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Right Grid: Beautiful Contact Form Dispatcher */}
                    <div className="lg:col-span-7 bg-black/40 border border-white/5 hover:border-brand-green/10 rounded-2xl p-6 sm:p-8 space-y-6 flex flex-col justify-between text-left relative backdrop-blur-md">
                      
                      {/* Active transmission visual logs panel */}
                      <AnimatePresence>
                        {formSuccess && (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-50 bg-black/95 rounded-2xl flex flex-col items-center justify-center p-6 text-center space-y-4"
                          >
                            <div className="w-12 h-12 rounded-full bg-brand-green/10 border border-brand-green flex items-center justify-center text-brand-green">
                              <Check className="w-6 h-6 animate-bounce" />
                            </div>
                            <div className="font-mono text-xs text-zinc-400 space-y-1">
                              <p className="text-brand-green font-bold">Message ready</p>
                              <p className="text-[11px]">Opening your email app</p>
                            </div>
                            <p className="text-zinc-400 text-[11px] max-w-xs">
                              Press send there and it will reach me. If nothing opens, email usmanbari2005@gmail.com.
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <form onSubmit={handleSubmitMessage} className="space-y-4">
                        
                        {/* Title header inside the form */}
                        <div className="flex items-center justify-between pb-3 border-b border-white/[0.05] text-[11px] font-mono text-zinc-400 select-none">
                          <span>message.txt</span>
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-ping" />
                            Opens in your email app
                          </span>
                        </div>

                        {/* Staggered double column fields */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label htmlFor="cf-name" className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block pl-1">
                              Your name
                            </label>
                            <input 
                              type="text" 
                              required
                              placeholder="e.g. Sara Ahmed"
                              id="cf-name"
                              value={formName}
                              onChange={(e) => setFormName(e.target.value)}
                              className="w-full bg-[#141416]/45 border border-white/10 rounded-xl px-4 py-3 text-xs font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-brand-green/60 focus:ring-1 focus:ring-brand-green/40 transition-all duration-300"
                            />
                          </div>

                          <div className="space-y-1">
                            <label htmlFor="cf-email" className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block pl-1">
                              Your email
                            </label>
                            <input 
                              type="email" 
                              required
                              placeholder="e.g. sara@company.com"
                              id="cf-email"
                              value={formEmail}
                              onChange={(e) => setFormEmail(e.target.value)}
                              className="w-full bg-[#141416]/45 border border-white/10 rounded-xl px-4 py-3 text-xs font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-brand-green/60 focus:ring-1 focus:ring-brand-green/40 transition-all duration-300"
                            />
                          </div>
                        </div>

                        {/* Subject */}
                        <div className="space-y-1">
                          <label htmlFor="cf-subject" className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block pl-1">
                            Subject
                          </label>
                          <input 
                            type="text" 
                            placeholder="e.g. AI engineer role"
                            id="cf-subject"
                              value={formSubject}
                            onChange={(e) => setFormSubject(e.target.value)}
                            className="w-full bg-[#141416]/45 border border-white/10 rounded-xl px-4 py-3 text-xs font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-brand-green/60 focus:ring-1 focus:ring-brand-green/40 transition-all duration-300"
                          />
                        </div>

                        {/* Message */}
                        <div className="space-y-1">
                          <label htmlFor="cf-msg" className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block pl-1">
                            Message
                          </label>
                          <textarea 
                            rows={4}
                            required
                            placeholder="What are you working on?"
                            id="cf-msg"
                              value={formMessage}
                            onChange={(e) => setFormMessage(e.target.value)}
                            className="w-full bg-[#141416]/45 border border-white/10 rounded-xl px-4 py-3 text-xs font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-brand-green/60 focus:ring-1 focus:ring-brand-green/40 resize-none transition-all duration-300"
                          />
                        </div>

                        {/* Transmit Trigger submit CTA button */}
                        <button
                          type="submit"
                          disabled={formSending}
                          className="w-full group relative inline-flex items-center justify-center p-[1px] rounded-xl overflow-hidden font-mono font-medium text-xs transition-all duration-300 disabled:opacity-50 cursor-pointer"
                        >
                          <span className="absolute inset-0 bg-gradient-to-r from-brand-green to-[#89AACC] rounded-xl group-hover:rotate-180 transition-all duration-1000" />
                          <span className="relative w-full px-6 py-3.5 bg-[#0a0a0a] rounded-[11px] text-zinc-300 group-hover:text-white transition-all flex items-center justify-center gap-2">
                            {formSending ? (
                              <>
                                <Loader2 className="w-4 h-4 text-brand-green animate-spin" />
                                Opening...
                              </>
                            ) : (
                              <>
                                <Send className="w-3.5 h-3.5 text-brand-green" />
                                Send message
                              </>
                            )}
                          </span>
                        </button>

                      </form>
                      
                    </div>

                  </div>
                </motion.div>
              </section>

            </div>
          </main>

          {/* ================= FOOTER LANDSCAPE MARQUEE & DETAILS ================= */}
          <footer className="relative w-full border-t border-white/5 bg-black/90 backdrop-blur-md pt-16 pb-12 overflow-hidden z-20">
            
            {/* Embedded space loop mirrored in background */}
            <div className="absolute inset-0 z-0 opacity-15 overflow-hidden pointer-events-none">
              <video
                ref={footerVideoRef}
                src="https://assets.mixkit.co/videos/preview/mixkit-starry-outer-space-background-loop-23214-large.mp4"
                muted
                loop
                playsInline
                autoPlay
                className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 transform scale-y-[-1]"
              />
              <div className="absolute inset-0 bg-black/85" />
            </div>

            {/* Marquee Loop (Repeated across background screen) */}
            <div className="relative z-10 w-full overflow-hidden border-b border-white/[0.05] pb-8 mb-8 select-none">
              <div className="flex whitespace-nowrap gap-12 text-zinc-400 text-3xl md:text-5xl font-display italic tracking-[0.1em] lowercase py-2 animate-pulse">
                <span className="flex-shrink-0">ai agents •</span>
                <span className="flex-shrink-0">retrieval systems •</span>
                <span className="flex-shrink-0">healthcare ai •</span>
                <span className="flex-shrink-0">tested before trusted •</span>
                <span className="flex-shrink-0">built in islamabad •</span>
              </div>
            </div>

            {/* Main credentials block */}
            <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-6 text-[11px] font-mono text-zinc-400">
              <div className="space-y-1.5 font-mono">
                <p className="uppercase tracking-widest text-[#89AACC]">
                  Muhammad Usman Bari
                </p>
                <p className="text-[11px] text-zinc-400">
                  AI engineer, Islamabad
                </p>
              </div>

              <div className="text-center md:text-right space-y-1 font-mono">
                <p>© {new Date().getFullYear()} Usman Bari</p>
                <p className="text-[11px] uppercase tracking-wider text-brand-green">
                  Built with React and Motion
                </p>
              </div>
            </div>

          </footer>

          {/* Floating Back to Top Button */}
          <AnimatePresence>
            {showScrollTop && (
              <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50">
                <Magnetic>
                  <motion.button
                    onClick={scrollToTop}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3.5 bg-zinc-950/80 text-white border border-white/10 hover:border-white/20 rounded-full backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.8)] cursor-pointer transition-colors hover:bg-white hover:text-black flex items-center justify-center"
                    title="Scroll to Top"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </motion.button>
                </Magnetic>
              </div>
            )}
          </AnimatePresence>

          {/* Floating AI Assistant Chat Bot */}
          <AIAssistant />

          {/* Trailing Cursor Aura spotlight tracking */}
          <CursorAura />

          </motion.div>
        </ReactLenis></MotionConfig>
      )}
    </>
  );
}
