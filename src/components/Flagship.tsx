import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import TextScramble from "./ui/TextScramble";
import { EMAIL, STEPS } from "../data";

const TONE: Record<string, string> = {
  AI: "text-violet-300 border-violet-400/40 shadow-[0_0_28px_rgba(167,139,250,0.25)]",
  Rules: "text-cyan-200 border-cyan-300/40 shadow-[0_0_28px_rgba(103,232,249,0.2)]",
  Doctor: "text-emerald-300 border-emerald-400/40 shadow-[0_0_28px_rgba(52,211,153,0.25)]",
};

const BARS = [
  { label: "ChronicCare AI", value: 100, text: "3 of 3" },
  { label: "Single language model", value: 11, text: "1 of 9 runs" },
];

export default function Flagship() {
  return (
    <section id="flagship" className="pt-16 scroll-mt-24 border-t border-white/5">
      <span className="font-mono text-xs text-[#89AACC] tracking-[0.2em] block mb-3">02 // Top project</span>
      <div className="flagship-frame rounded-[2rem] p-px">
        <div className="relative rounded-[2rem] bg-[#08080b]/95 p-6 sm:p-10 lg:p-14 overflow-hidden">
          <div className="absolute -top-32 -right-24 w-96 h-96 rounded-full bg-violet-500/20 blur-[120px] pointer-events-none" />
          <div className="absolute -bottom-40 -left-24 w-96 h-96 rounded-full bg-cyan-500/15 blur-[120px] pointer-events-none" />

          <div className="relative grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-5xl md:text-7xl font-display italic text-white glow-text leading-none">
                <TextScramble text="ChronicCare AI" />
              </h2>
              <p className="text-base md:text-lg text-zinc-200 font-light leading-relaxed">
                Clinical check-in and triage for people with diabetes or high blood pressure. It compares what a patient says with their medical record, sets an urgency level, and sends risky or unclear cases to a doctor.
              </p>
              <p className="text-sm text-zinc-400 font-light leading-relaxed">
                My final year project. I lead a team of three. AI can raise an urgency level but never lower one, and three doctors reviewed the triage rules.
              </p>
              <p className="font-mono text-xs text-[#89AACC] leading-relaxed">LangGraph, FastAPI, FHIR R4, Whisper, RAG, scikit-learn, Next.js</p>
              <a href={`mailto:${EMAIL}?subject=ChronicCare%20AI%20demo`} className="inline-flex items-center gap-1.5 px-6 py-3 bg-white text-black rounded-full text-sm font-medium hover:shadow-[0_0_40px_rgba(167,139,250,0.55)] transition-shadow">
                Ask for a demo <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6 space-y-5">
              <h3 className="text-white font-medium">Emergencies caught</h3>
              {BARS.map((b, i) => (
                <div key={b.label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-zinc-300">{b.label}</span>
                    <span className="text-white font-mono">{b.text}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${b.value}%` }} viewport={{ once: true }} transition={{ duration: 1.4, delay: i * 0.2, ease: "easeOut" }}
                      className={`h-full rounded-full ${i === 0 ? "bg-gradient-to-r from-cyan-300 to-violet-400 shadow-[0_0_18px_rgba(150,180,255,0.8)]" : "bg-zinc-500"}`} />
                  </div>
                </div>
              ))}
              <p className="text-xs text-zinc-400 leading-relaxed">
                Synthetic patients only. The single model was run nine times. Across 51 check-ins, ChronicCare AI set the right level 92% of the time.
              </p>
            </div>
          </div>

          <ol className="relative mt-12 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <span className="hidden lg:block absolute top-6 left-[8%] right-[8%] h-px pipeline-line" aria-hidden="true" />
            {STEPS.map((s, i) => (
              <motion.li key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.5 }} className="relative flex sm:flex-col sm:text-center items-center gap-4 sm:gap-3">
                <span className={`relative z-10 shrink-0 w-12 h-12 rounded-full border bg-[#0b0b10] flex items-center justify-center font-mono text-sm ${TONE[s.by]}`}>{i + 1}</span>
                <div>
                  <p className="text-white font-medium text-sm">{s.name}</p>
                  <p className="text-xs text-zinc-400 leading-snug mt-0.5">{s.text}</p>
                  <p className={`text-xs mt-1 ${TONE[s.by].split(" ")[0]}`}>{s.by}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
