export const EMAIL = "usmanbari2005@gmail.com";
export const GITHUB = "https://github.com/UsmanBari";
export const LINKEDIN = "https://www.linkedin.com/in/usman-bari-0b6806279/";

export interface Bar { label: string; value: number; display: string; mine?: boolean }
export interface Project {
  name: string;
  kind: string;
  summary: string;
  details: string[];
  stack: string;
  links: { label: string; href: string }[];
  note?: string;
  chart?: { title: string; bars: Bar[]; caption: string };
  image?: { src: string; alt: string };
  steps?: { name: string; text: string; by: "ai" | "rules" | "doctor" }[];
}

export const projects: Project[] = [
  {
    name: "ChronicCare AI",
    kind: "Clinical check-in and triage system. I lead a team of three.",
    summary:
      "People with diabetes or high blood pressure check in each day by text or voice. The system compares their answers with their medical record, sets an urgency level and sends risky or unclear cases to a doctor.",
    details: [
      "Orchestrated with LangGraph. AI can raise an urgency level but never lower one.",
      "Reads patient records through FHIR R4 in a sandbox, and speaks English and Urdu.",
      "Explanations are grounded in retrieved clinical guidelines and checked before anyone sees them.",
      "More than 3,800 passing backend tests. Three doctors reviewed the triage rules.",
    ],
    stack: "LangGraph, FastAPI, FHIR R4, Whisper, RAG, scikit-learn, Next.js",
    links: [{ label: "Request a demo", href: `mailto:${EMAIL}?subject=ChronicCare%20AI%20demo` }],
    note: "Final year project. The code is private, and it has been tested on synthetic patients only.",
    chart: {
      title: "Emergencies caught",
      bars: [
        { label: "ChronicCare AI", value: 100, display: "3 of 3", mine: true },
        { label: "Single language model", value: 11, display: "1 of 9" },
      ],
      caption: "Synthetic patients. The single model was run nine times. Across 51 check-ins, ChronicCare AI set the right level 92% of the time.",
    },
    steps: [
      { name: "Check-in", text: "Text or voice, in English or Urdu", by: "ai" },
      { name: "Compare", text: "Answers against the patient record", by: "rules" },
      { name: "Decide", text: "Urgency level: routine to emergency", by: "rules" },
      { name: "Verify", text: "Every output against record and guidelines", by: "rules" },
      { name: "Explain", text: "The reason, in plain words", by: "ai" },
      { name: "Review", text: "Risky and unclear cases", by: "doctor" },
    ],
  },
  {
    name: "Mizan AI",
    kind: "Agent for company filings, built by a team of two",
    summary:
      "Ask a question about a Pakistan Stock Exchange report and get an answer that cites the page it came from.",
    details: [
      "The model chooses the figures. Code does every calculation, so arithmetic mistakes are designed out.",
      "We built a 243-question benchmark from nine annual reports to test it, including questions it should refuse.",
    ],
    stack: "Python, FastAPI, Next.js, Gemini, Langfuse",
    links: [
      { label: "Open the live app", href: "https://mmizan-ai.netlify.app/" },
      { label: "GitHub", href: "https://github.com/UsmanBari/mizan-ai" },
      { label: "Research paper", href: "https://github.com/UsmanBari/mizan-ai/blob/main/paper/mizan_paper.pdf" },
    ],
    image: { src: "/mizan.jpg", alt: "Mizan AI screen where you ask a question about a company report" },
    note: "Runs on a free server. The first load can take a minute.",
    chart: {
      title: "Questions answered correctly",
      bars: [
        { label: "Mizan AI agent", value: 88, display: "88%", mine: true },
        { label: "Standard RAG", value: 58, display: "58%" },
      ],
      caption: "243 questions, same language model in both.",
    },
  },
  {
    name: "Clinical trial screener",
    kind: "Fine-tuned open-source model",
    summary: "Reads a patient note and decides whether it meets each entry rule of a clinical trial.",
    details: [
      "Fine-tuned Qwen2.5-1.5B with LoRA, with patients kept separate between training and testing.",
      "Highlights the sentence behind each decision, so a person can check it.",
    ],
    stack: "PyTorch, Transformers, LoRA, FastAPI",
    links: [
      { label: "Watch the demo", href: "https://youtu.be/yTGi0hUCeyk" },
      { label: "GitHub", href: "https://github.com/UsmanBari/trial-eligibility-transformer" },
    ],
    chart: {
      title: "Test accuracy",
      bars: [
        { label: "After fine-tuning", value: 72, display: "72%", mine: true },
        { label: "Before", value: 17, display: "17%" },
      ],
      caption: "206 held-out trial criteria.",
    },
  },
  {
    name: "Baseerah",
    kind: "Quran, prayer and Hadith app, built at Acme One",
    summary: "Helps people understand the Quran one word at a time, on their phone or on a tablet in a mosque.",
    details: [
      "One codebase ships as a web app, an Android app and a kiosk that works fully offline.",
      "Word-by-word meanings, recitation that highlights each word, and prayer notifications.",
    ],
    stack: "JavaScript, progressive web app, Netlify",
    links: [
      { label: "Open the live app", href: "https://basseerah.netlify.app/" },
      { label: "GitHub", href: "https://github.com/UsmanBari/Baseerah-" },
    ],
    image: { src: "/baseerah.jpg", alt: "Baseerah home screen with prayer times and the opening verse of the Quran" },
  },
];

export const moreProjects = [
  { name: "Cutroom", text: "Turns written content into short, narrated explainer videos.", stack: "Python, FastAPI, Manim", href: "https://github.com/UsmanBari/Cutroom" },
  { name: "Enterprise RAG Assistant", text: "Answers questions about uploaded PDFs, with page citations.", stack: "FastAPI, ChromaDB, React", href: "https://github.com/UsmanBari/Enterprise-RAG-Knowledge-Assistant" },
  { name: "Grant disbursement agents", text: "A verifier agent and a disbursing agent process grant cases, with policy decided in code.", stack: "Python, Llama 3.3, Groq", href: "https://github.com/UsmanBari/nhsg-cash-disbursement-ai-2" },
  { name: "Image restoration studio", text: "Autoencoders, a mixture of experts and a GAN that restore images and turn faces into sketches.", stack: "PyTorch, ONNX, FastAPI, React", href: "https://github.com/UsmanBari/genai-restoration-studio" },
  { name: "QueryMind", text: "Turns plain English questions into SQL, charts and diagrams.", stack: "Python, SQLite, Llama 3", href: "https://github.com/UsmanBari/QueryMind" },
  { name: "Admission Advisor", text: "Several agents work out university merit, and a checker reviews the advice.", stack: "Python, Groq", href: "https://github.com/UsmanBari/AdmissionAdvisor-MultiAgent-" },
  { name: "Employee Portal", text: "Employee management system built during my AKSA-SDS internship.", stack: "ASP.NET Core, Angular, SQL Server", href: "https://github.com/UsmanBari/EmployeePortal" },
  { name: "Reading comprehension system", text: "Writes quiz questions and wrong answers from a passage.", stack: "Python, scikit-learn, Streamlit", href: "https://github.com/UsmanBari/Intelligent-reading-comprehension-system" },
];

export const experience = [
  {
    role: "AI Engineer (part-time)",
    org: "Acme One",
    dates: "Nov 2026 to present",
    text: "I test AI agents, design multi-agent evaluation challenges, and build AI products. Recent ones are Cutroom, a text-to-video pipeline, and Baseerah, a Quran learning app.",
  },
  {
    role: "AI Engineering Intern",
    org: "Acme One",
    dates: "Jul to Nov 2026",
    text: "Built a multi-agent admission advisor with a checking step and an automated test suite, and designed AI assessment challenges.",
  },
  {
    role: "Full Stack Developer Intern",
    org: "AKSA-SDS, Islamabad",
    dates: "Jun to Aug 2026",
    text: "Built an employee portal with ASP.NET Core, Angular and SQL Server.",
  },
  {
    role: "Web Development Intern",
    org: "CodeAlpha",
    dates: "Jul to Aug 2025",
    text: "Built responsive web pages with HTML, CSS and JavaScript.",
  },
];

export const skills = [
  { group: "AI", items: "LangGraph, agents and tool calling, RAG, LLM evaluation, LoRA fine-tuning, Whisper, ChromaDB" },
  { group: "Backend", items: "Python, FastAPI, ASP.NET Core, SQL, Firebase, REST APIs" },
  { group: "Frontend", items: "TypeScript, React, Next.js, Angular, Tailwind CSS" },
  { group: "Delivery", items: "Docker, GitHub Actions, pytest, Netlify, Render" },
  { group: "Healthcare", items: "FHIR R4, SMART on FHIR sandbox, SOAP notes" },
];

export const certificates = [
  "Anthropic API Fundamentals",
  "Anthropic Prompt Engineering",
  "Python for Data Science, AI and Development, IBM",
  "Google Data Analytics",
  "Meta Front-End Developer",
];
