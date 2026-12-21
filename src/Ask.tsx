import { useState, type FormEvent } from "react";
import { EMAIL } from "./data";

const EXAMPLES = ["What has he built with FHIR?", "How does he test his AI?", "What does he do at Acme One?"];

export default function Ask() {
  const [question, setQuestion] = useState("");
  const [state, setState] = useState<{ status: "idle" | "loading" | "done" | "error"; asked?: string; answer?: string }>({
    status: "idle",
  });

  const ask = async (q: string) => {
    const text = q.trim();
    if (!text || state.status === "loading") return;
    setQuestion(text);
    setState({ status: "loading", asked: text });
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setState({ status: "done", asked: text, answer: data.answer });
    } catch {
      setState({ status: "error", asked: text });
    }
  };

  return (
    <section className="ask" aria-labelledby="ask-title">
      <div className="wrap ask-grid">
        <div>
          <h2 id="ask-title">Ask about my work</h2>
          <p>An assistant answers from the facts on this page. For anything important, please email me.</p>
        </div>
        <div>
          <form
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              ask(question);
            }}
          >
            <label htmlFor="q" className="sr">Your question</label>
            <input id="q" value={question} maxLength={300} onChange={(e) => setQuestion(e.target.value)} placeholder="Type a question" />
            <button type="submit" disabled={state.status === "loading"}>
              {state.status === "loading" ? "Asking" : "Ask"}
            </button>
          </form>
          <div className="examples">
            {EXAMPLES.map((e) => (
              <button key={e} type="button" onClick={() => ask(e)}>{e}</button>
            ))}
          </div>
          <div className="answer" aria-live="polite">
            {state.status === "done" && <p>{state.answer}</p>}
            {state.status === "error" && (
              <p>The assistant isn't available right now. Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and I'll reply.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
