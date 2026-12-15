import { quickAnswer } from "@/lib/quick-answers";
import { useState, useRef, useEffect } from "react";
import { profile as p, samples } from "@/content/profile";
import Modal from "./modal";
import type { Comparison } from "@/lib/comparison";
import "./comparison.css";

const verdicts = {
  strong: "Strong fit",
  partial: "Partial fit",
  limited: "Limited fit",
  unclear: "More detail needed",
};

export default function Drawer({
  question,
  initial,
  close,
}: {
  question: string;
  initial: string;
  close: () => void;
}) {
  const [tab, setTab] = useState(initial);
  // Render a preset exchange on the first frame so a follow-up can't be
  // overwritten by the delayed initial request.
  const initialAnswer = question && quickAnswer(question);
  const [messages, setMessages] = useState<{ role: string; content: string }[]>(
    () =>
      initialAnswer
        ? [
            { role: "user", content: question },
            { role: "assistant", content: initialAnswer },
          ]
        : [],
  );
  const [input, setInput] = useState(initialAnswer ? "" : question);
  const [jd, setJD] = useState("");
  const [result, setResult] = useState<Comparison>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const report = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (tab === "compare" && result && !busy && !error) {
      report.current?.focus({ preventScroll: true });
      report.current?.closest("dialog")?.scrollTo(0, 0);
    } else end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, busy, result, tab, error]);
  async function send(question?: string) {
    if (busy) return;
    setError("");

    const history = [...messages, { role: "user", content: question || "" }];
    const answer = question && quickAnswer(question);
    if (answer) {
      setMessages([...history, { role: "assistant", content: answer }]);
      setInput("");
      return;
    }
    setBusy(true);
    try {
      if (question) setMessages(history);
      const res = await fetch(question ? "/api/chat" : "/api/compare-jd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(question ? { messages: history } : { jd }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      if (question) {
        setMessages([...history, { role: "assistant", content: data.reply }]);
        setInput("");
      } else setResult(data);
    } catch (err) {
      if (question) {
        setMessages(messages);
        setInput(question);
      }
      setError(err instanceof Error ? err.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  const initialSend = useRef(send);
  useEffect(() => {
    if (!question || initialAnswer) return;
    // Cancel the first scheduled send during Strict Mode’s mount check.
    const timer = setTimeout(() => initialSend.current(question), 0);
    return () => clearTimeout(timer);
  }, [question, initialAnswer]);
  if (tab === "samples")
    return (
      <Modal title="Work samples" close={close}>
        {samples.map(([name, url]) => (
          <a
            className="sample"
            key={name}
            href={url}
            target="_blank"
            rel="noreferrer"
          >
            {name} ↗
          </a>
        ))}
      </Modal>
    );
  return (
    <Modal title={p.ask} close={close}>
      <div className="tabs">
        {["ask", "compare"].map((key, i) => (
          <button
            key={key}
            disabled={busy}
            aria-pressed={tab === key}
            onClick={() => {
              setTab(key);
              setError("");
            }}
          >
            {i ? p.compare : "Ask"}
          </button>
        ))}
      </div>
      {tab === "ask" ? (
        <>
          {!messages.length &&
            !question &&
            p.prompts.map((group) => (
              <div key={group.label}>
                <h3 className="label">{group.label}</h3>
                {group.items.map((q) => (
                  <button
                    className="prompt"
                    key={q}
                    disabled={busy}
                    onClick={() => send(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            ))}
          <div aria-live="polite">
            {messages.map((m, i) => (
              <p className={m.role} key={i}>
                {m.content}
              </p>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (input.trim()) send(input.trim());
            }}
          >
            <input
              aria-label="Question about Adrian"
              placeholder="Ask about Adrian…"
              disabled={busy}
              value={busy ? "" : input}
              maxLength={1500}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="btn primary" disabled={busy || !input.trim()}>
              Send
            </button>
          </form>
        </>
      ) : result ? (
        <div
          className="report"
          ref={report}
          tabIndex={-1}
          aria-label="Job comparison"
        >
          <div className="verdict" data-direct={result.fit === "strong"}>
            <h3>{verdicts[result.fit]}</h3>
            <p>{result.summary}</p>
          </div>
          {result.themes.map((theme) => (
            <div
              key={theme.title}
              className="fit-theme"
              data-direct={theme.direct}
            >
              <h4>
                {theme.title}
                <span>{theme.badge}</span>
              </h4>
              <p>{theme.example}</p>
            </div>
          ))}
          <button className="btn" onClick={() => setResult(undefined)}>
            ← Edit job description
          </button>
        </div>
      ) : (
        <>
          <label htmlFor="jd">Paste a job description</label>
          <textarea
            id="jd"
            disabled={busy}
            maxLength={12000}
            rows={8}
            value={jd}
            onChange={(e) => {
              setJD(e.target.value);
              setError("");
              setResult(undefined);
            }}
          />
          <small className="comparison-note">
            {jd.length} / 12,000 · Sent to Groq for analysis. This site doesn’t
            save your text.
          </small>
          <button
            className="btn primary"
            disabled={!jd.trim() || busy}
            onClick={() => send()}
          >
            Compare with Adrian’s experience
          </button>
        </>
      )}
      <div ref={end} role="status">
        {busy ? "Working…" : error}
      </div>
    </Modal>
  );
}
