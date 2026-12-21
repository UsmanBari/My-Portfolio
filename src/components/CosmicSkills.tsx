import { motion } from "motion/react";
import { Cpu, Code, Terminal, Database, HeartPulse, Rocket } from "lucide-react";

interface SkillItem {
  name: string;
  info: string;
}

interface SkillGroup {
  id: string;
  name: string;
  icon: any;
  skills: SkillItem[];
  color: string;
}

const SKILL_GROUPS: SkillGroup[] = [
  { id: "ai", name: "AI engineering", icon: Cpu, color: "from-cyan-400 to-indigo-500", skills: [
    { name: "Agents and tool calling", info: "LangGraph, multi-agent checks. ChronicCare AI, Admission Advisor" },
    { name: "Retrieval (RAG)", info: "ChromaDB, citations. Enterprise RAG Assistant, ChronicCare AI" },
    { name: "Evaluation", info: "Benchmarks against a baseline. Mizan AI" },
    { name: "Fine-tuning", info: "PyTorch, Transformers, LoRA. Clinical Trial Screener" },
  ] },
  { id: "health", name: "Healthcare AI", icon: HeartPulse, color: "from-rose-400 to-purple-500", skills: [
    { name: "FHIR R4", info: "Patient records in a sandbox. ChronicCare AI" },
    { name: "Clinical safety rules", info: "Triage decided in code. ChronicCare AI" },
    { name: "Voice input", info: "Whisper, English and Urdu. ChronicCare AI" },
  ] },
  { id: "backend", name: "Backend", icon: Database, color: "from-emerald-400 to-cyan-500", skills: [
    { name: "Python and FastAPI", info: "Mizan AI, Cutroom, ChronicCare AI" },
    { name: "ASP.NET Core and C#", info: "Employee Portal" },
    { name: "SQL and Firebase", info: "SQL Server, SQLite. QueryMind, Socially" },
  ] },
  { id: "frontend", name: "Frontend", icon: Code, color: "from-blue-400 to-cyan-400", skills: [
    { name: "React and Next.js", info: "Mizan AI, ChronicCare AI, this site" },
    { name: "Angular", info: "Employee Portal" },
    { name: "TypeScript and Tailwind CSS", info: "This site" },
  ] },
  { id: "languages", name: "Languages", icon: Terminal, color: "from-indigo-400 to-fuchsia-500", skills: [
    { name: "Python, TypeScript, JavaScript", info: "Daily use" },
    { name: "Java", info: "Android. Socially, SmartBus" },
    { name: "C++", info: "Xonix Game, Game Boy Console" },
  ] },
  { id: "delivery", name: "Delivery", icon: Rocket, color: "from-amber-400 to-rose-500", skills: [
    { name: "Docker and GitHub Actions", info: "Builds and automated checks" },
    { name: "pytest", info: "More than 3,800 tests on ChronicCare AI" },
    { name: "Netlify and Render", info: "Mizan AI, Baseerah, this site" },
  ] },
];

export default function CosmicSkills() {
  return (
    <div className="space-y-12 w-full">
      {/* Unified Bento-Starlight Grid Layout displaying ALL SKILLS on the screen at once! */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {SKILL_GROUPS.map((group, gIdx) => {
          const GroupIcon = group.icon;
          
          return (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: gIdx * 0.1 }}
              key={group.id}
              className="glow-card p-6 rounded-3xl relative overflow-hidden transition-all duration-300 flex flex-col justify-between group  backdrop-blur-md"
            >
              {/* Subtle top brand-tint block */}
              <div className="absolute top-0 inset-x-0 h-[1.5px] bg-white/5" />
              
              <div className="space-y-6">
                
                {/* Group Title and Icon */}
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-white/5 border border-white/5 rounded-xl text-zinc-300 group-hover:text-brand-green transition-colors">
                      <GroupIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-black text-white tracking-tight">{group.name}</h3>
                    </div>
                  </div>
                </div>

                {/* Subskill list with high-end progress bars */}
                <div className="space-y-5">
                  {group.skills.map((skill, sIdx) => (
                    <div key={skill.name} className="space-y-1.5 min-w-0">
                      
                      <div className="flex justify-between items-end gap-2 text-xs">
                        <div className="min-w-0">
                          <h4 className="font-bold text-zinc-200 group-hover:text-white transition-colors">
                            {skill.name}
                          </h4>
                          <p className="text-xs text-zinc-400 font-light mt-0.5 leading-relaxed">
                            {skill.info}
                          </p>
                        </div>
                      </div>

                      {/* Dark progress bar */}
                      <div className="h-px w-full bg-white/5">
                        <motion.div
                          initial={{ width: "0%" }}
                          whileInView={{ width: "100%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: sIdx * 0.1, ease: "easeOut" }}
                          className={`h-full shadow-[0_0_10px_rgba(120,180,255,0.6)] rounded-full bg-gradient-to-r ${group.color}`}
                        />
                      </div>

                    </div>
                  ))}
                </div>

              </div>

            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
