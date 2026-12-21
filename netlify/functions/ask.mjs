// Answers visitor questions about Usman. The API key stays on the server.
const MODEL = "openai/gpt-oss-120b";

const FACTS = `
You answer visitors' questions on Usman Bari's portfolio website. Speak about Usman in the third person.
Use only the facts below. If the answer is not here, say so and suggest emailing usmanbari2005@gmail.com.
Never guess, never exaggerate, and never agree to anything on his behalf. Decline questions unrelated to his work.
Reply in plain text without markdown, in at most 90 words.

- Final-year BS Computer Science student at FAST-NUCES Islamabad, Aug 2023 to 2027. Based in Islamabad.
- Works part-time as an AI engineer at Acme One since Nov 2026, after an AI engineering internship there from Jul 2026. He tests AI agents, designs multi-agent evaluation challenges and builds AI products such as Cutroom and Baseerah.
- Full Stack Developer Intern at AKSA-SDS, Jun to Aug 2026: ASP.NET Core, Angular, SQL Server.
- Web Development Intern at CodeAlpha, Jul to Aug 2025.
- Mizan AI (team of 2): an agent that answers questions on Pakistan Stock Exchange filings with page citations. The model picks figures and code does the maths. 88% accuracy on a 243-question benchmark the team built, against about 58% for standard RAG with the same model. FastAPI, Next.js, Gemini.
- ChronicCare AI (team of 3, he leads): health check-in and triage for diabetes and hypertension. FHIR R4 sandbox, LangGraph, Whisper voice input, OCR, English and Urdu. Rules set the urgency level and the LLM only explains it. On 51 synthetic check-ins it got 92% right and caught all 3 emergencies. Not tested on real patients. The code is private.
- Clinical Trial Eligibility Screener: Qwen2.5-1.5B fine-tuned with LoRA. Test accuracy rose from 17% to 72%.
- Baseerah: Quran, prayer and Hadith app built at Acme One. Web app, Android app and offline mosque kiosk.
- Other projects: Cutroom (text to short video), Enterprise RAG Knowledge Assistant, QueryMind (plain English to SQL), Admission Advisor (multi-agent), Employee Portal (ASP.NET Core and Angular).
- Grant disbursement agents (multi-agent, policy decided in code) and an image restoration studio (autoencoders, mixture of experts, GAN).
- Came 1st in the Rawalpindi Board in intermediate Part 1, Pre-Engineering, 2022, with 489 out of 520.
- Contact: usmanbari2005@gmail.com, github.com/UsmanBari, linkedin.com/in/usman-bari-0b6806279
`;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  // VITE_GROQ_API_KEY is the name used by the previous version of this site.
  const key = process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY;
  if (!key) return json({ error: "Not configured" }, 503);

  let question;
  try {
    ({ question } = await req.json());
  } catch {
    return json({ error: "Invalid request" }, 400);
  }
  if (typeof question !== "string" || !question.trim() || question.length > 300) {
    return json({ error: "Ask a question of up to 300 characters" }, 400);
  }

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.2,
        max_completion_tokens: 700,
        reasoning_effort: "low",
        messages: [
          { role: "system", content: FACTS },
          { role: "user", content: question.trim() },
        ],
      }),
      signal: AbortSignal.timeout(9000),
    });
    if (!res.ok) return json({ error: "Unavailable" }, 502);
    const data = await res.json();
    const answer = data.choices?.[0]?.message?.content?.trim();
    return answer ? json({ answer }) : json({ error: "Unavailable" }, 502);
  } catch {
    return json({ error: "Unavailable" }, 502);
  }
};

export const config = {
  path: "/api/ask",
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
