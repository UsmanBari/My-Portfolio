export const EMAIL = "usmanbari2005@gmail.com";
export const GITHUB = "https://github.com/UsmanBari";
export const LINKEDIN = "https://www.linkedin.com/in/usman-bari-0b6806279/";
const gh = (r: string) => `${GITHUB}/${r}`;

export interface Project {
  id: string; title: string; subtitle: string; scope: string; description: string;
  highlights: string[]; tech: string[]; github: string; live?: string; demo?: string; paper?: string;
  image?: string; imageAlt?: string; result?: { value: string; label: string };
}

export const PROJECTS: Project[] = [
  {
    id: "mizan", title: "Mizan AI", subtitle: "AI agent", scope: "Team of two",
    description: "Ask a question about a Pakistan Stock Exchange report and get an answer that cites the page it came from.",
    result: { value: "88%", label: "correct on 243 questions. Standard RAG with the same model got 58%." },
    highlights: ["The model picks the figures and code does every calculation", "Benchmark of 243 questions built from nine annual reports", "Knows when to refuse a question it can't answer"],
    tech: ["Python", "FastAPI", "Next.js", "Gemini", "Langfuse"],
    github: gh("mizan-ai"), live: "https://mmizan-ai.netlify.app/", paper: gh("mizan-ai/blob/main/paper/mizan_paper.pdf"),
    image: "/mizan.jpg", imageAlt: "Mizan AI screen where you ask a question about a company report",
  },
  {
    id: "trials", title: "Clinical Trial Screener", subtitle: "Fine-tuned model", scope: "Healthcare",
    description: "Reads a patient note and decides whether it meets each entry rule of a clinical trial.",
    result: { value: "17% to 72%", label: "test accuracy after fine-tuning, on 206 held-out criteria." },
    highlights: ["Qwen2.5-1.5B fine-tuned with LoRA", "Patients kept separate between training and testing", "Highlights the sentence behind each decision"],
    tech: ["PyTorch", "Transformers", "LoRA", "FastAPI"],
    github: gh("trial-eligibility-transformer"), demo: "https://youtu.be/yTGi0hUCeyk",
  },
  {
    id: "baseerah", title: "Baseerah", subtitle: "Live product", scope: "Built at Acme One",
    description: "A Quran, prayer and Hadith app that helps people understand the Quran one word at a time.",
    highlights: ["Web app, Android app and mosque kiosk from one codebase", "The kiosk works fully offline", "Recitation highlights each word as it plays"],
    tech: ["JavaScript", "PWA", "Android", "Netlify"],
    github: gh("Baseerah-"), live: "https://basseerah.netlify.app/",
    image: "/baseerah.jpg", imageAlt: "Baseerah home screen with prayer times and the opening verse of the Quran",
  },
  {
    id: "cutroom", title: "Cutroom", subtitle: "AI pipeline", scope: "Built at Acme One",
    description: "Turns written content into a 30 to 60 second narrated video.",
    highlights: ["An AI director writes the story and picks from designed scenes", "Every number on screen must exist in the source content", "A critic step reviews the script before rendering"],
    tech: ["Python", "FastAPI", "Manim", "HyperFrames"],
    github: gh("Cutroom"),
  },
  {
    id: "grants", title: "Grant Disbursement Agents", subtitle: "Multi-agent", scope: "Agent challenge",
    description: "Two agents process household support grants. One checks each case and the other pays it.",
    highlights: ["No single agent can approve and pay", "Policy and payments are decided in code", "Backed by 70 automated tests"],
    tech: ["Python", "FastAPI", "Llama 3.3", "Groq"],
    github: gh("nhsg-cash-disbursement-ai-2"),
  },
  {
    id: "rag", title: "Enterprise RAG Assistant", subtitle: "RAG", scope: "Document search",
    description: "Upload PDFs, ask questions, and get answers with page citations.",
    highlights: ["Searches across several documents at once", "Shows the page and passage behind each answer"],
    tech: ["Python", "FastAPI", "ChromaDB", "React"],
    github: gh("Enterprise-RAG-Knowledge-Assistant"), live: "https://usman-enterprise-rag-knowledge-model.netlify.app/",
  },
  {
    id: "querymind", title: "QueryMind", subtitle: "Text to SQL", scope: "Data tools",
    description: "Ask a database a question in plain English and get the SQL, the results and a chart.",
    highlights: ["Fixes and retries failed queries by itself", "Draws the database structure as a diagram"],
    tech: ["Python", "SQLite", "Llama 3"],
    github: gh("QueryMind"), live: "https://querymindd.netlify.app/",
  },
  {
    id: "restoration", title: "Image Restoration Studio", subtitle: "Generative AI", scope: "Computer vision",
    description: "Repairs damaged images and turns face photos into sketches.",
    highlights: ["Compares three approaches, including a mixture of experts", "Pix2pix GAN for photo to sketch", "Exported to ONNX, so it serves without PyTorch"],
    tech: ["PyTorch", "ONNX", "FastAPI", "React"],
    github: gh("genai-restoration-studio"), demo: "https://youtu.be/AfU6j4_NIp0",
  },
];

export const MORE: { title: string; text: string; tech: string; github: string; live?: string }[] = [
  { title: "Admission Advisor", text: "Agents work out university merit, and a checker reviews the advice.", tech: "Python, Groq", github: gh("AdmissionAdvisor-MultiAgent-") },
  { title: "Reading Comprehension System", text: "Writes quiz questions and wrong answers from a passage.", tech: "Python, scikit-learn", github: gh("Intelligent-reading-comprehension-system") },
  { title: "AI Chatbot", text: "Full-stack chat app on the Gemini API.", tech: "React, Node.js, Express", github: gh("Chatbot-App"), live: "https://chatbot-frontend-tawny-iota.vercel.app/" },
  { title: "Employee Portal", text: "Employee management system from my AKSA-SDS internship.", tech: "ASP.NET Core, Angular", github: gh("EmployeePortal") },
  { title: "Socially", text: "Android social app with messaging, stories, calls and offline mode.", tech: "Java, Firebase, Agora", github: gh("23i-0680_23i-0536_SMD_Asignment3") },
  { title: "SmartBus", text: "Manages bus routes, schedules and transport records.", tech: "Java, SQL", github: gh("SmartBus-Transport-System") },
  { title: "Xonix Game", text: "The classic arcade game, rebuilt with data structures.", tech: "C++, SFML", github: gh("Xonix-Game-") },
  { title: "Game Boy Console", text: "A console with Hangman, Wordle and Snake.", tech: "C++, OOP, SFML", github: gh("GameBoy---Console") },
];

export const STEPS = [
  { name: "Check in", text: "Text or voice, in English or Urdu", by: "AI" },
  { name: "Compare", text: "Answers against the patient record", by: "Rules" },
  { name: "Decide", text: "Routine, or all the way to emergency", by: "Rules" },
  { name: "Verify", text: "Against the record and guidelines", by: "Rules" },
  { name: "Explain", text: "The reason, in plain words", by: "AI" },
  { name: "Review", text: "Risky and unclear cases", by: "Doctor" },
];

export const EXPERIENCE = [
  { role: "AI Engineer (part-time)", org: "Acme One", dates: "Nov 2026 to now", text: "I test AI agents, design multi-agent evaluation challenges and build AI products. Recent ones are Cutroom and Baseerah." },
  { role: "AI Engineering Intern", org: "Acme One", dates: "Jul to Nov 2026", text: "Built a multi-agent admission advisor with a checking step and an automated test suite, and designed AI assessment challenges." },
  { role: "Full Stack Developer Intern", org: "AKSA-SDS, Islamabad", dates: "Jun to Aug 2026", text: "Built an employee portal with ASP.NET Core, Angular and SQL Server." },
  { role: "Web Development Intern", org: "CodeAlpha", dates: "Jul to Aug 2025", text: "Built responsive web pages with HTML, CSS and JavaScript." },
  { role: "BS Computer Science", org: "FAST-NUCES, Islamabad", dates: "2023 to 2027", text: "Final year. My final year project is ChronicCare AI, where I lead a team of three." },
];

export const CERTS = [
  "Anthropic API Fundamentals", "Anthropic Prompt Engineering", "Python for Data Science, AI and Development, IBM",
  "Google Data Analytics", "Meta Front-End Developer",
];
