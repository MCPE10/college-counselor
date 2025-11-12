"use client";
import "../globals.css";
import { useState, useEffect } from "react";
import { useRef } from "react";


type Msg = { role: "user" | "assistant"; text: string };

export default function HomePage() {
  const [text, setText] = useState(""), [loading, setLoading] = useState(false);
  const [hist, setHist] = useState<Msg[]>([]);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [hist]);
useEffect(() => {
  document.body.style.cssText =
    "margin:0;padding:0;color:#F9FAFB;"; // removed dark background so your image shows
  const s = localStorage.getItem("counselor_history");
  if (s) try { setHist(JSON.parse(s)); } catch {}
}, []);

useEffect(() => {
  bottomRef.current?.scrollIntoView({ behavior: "smooth" });
}, [hist]);


  async function onSubmit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true);
    const newHist = [...hist, { role: "user", text }];
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ history: newHist, model: "gpt-4o" }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d?.error || "Request failed");
      const h = [
        ...newHist,
        { role: "assistant", text: d?.text || "Sorry, I couldn't generate a response." },
      ];
      setHist(h); localStorage.setItem("counselor_history", JSON.stringify(h));
    } catch (err: any) {
      alert(err.message);
    } finally {
      setText(""); setLoading(false);
    }
  }

  return (
    <main style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
      <header style={{ textAlign: "center", padding: 32 }}>
        <h1 style={{ fontSize: 32, color: "#fff" }}>College Counselor</h1>
        <p style={{ color: "#9CA3AF" }}>Top-level insights for aspiring students.</p>
      </header>

      <section style={{ flex: 1, overflowY: "auto", padding: "0 24px 140px", maxWidth: 1000, margin: "0 auto" }}>
        <h2 style={{ fontSize: 20, marginBottom: 12 }}>Conversation</h2>
        {hist.map((m, i) => (
          <div key={i} style={{
            marginTop: 10, padding: 12, borderRadius: 10, marginBottom:20,
            border: `1px solid ${m.role === "user" ? "#3B82F6" : "#4B5563"}`,
            background: m.role === "user" ? "#1E3A8A" : "#1F2937"
          }}>
            <strong>{m.role === "user" ? "You" : "Counselor"}:</strong>
            <p style={{ marginTop: 6, whiteSpace: "pre-wrap" }}>{m.text}</p>
          </div>
        ))}
          <div ref={bottomRef} />

      </section>
























      <form
  onSubmit={onSubmit}
  style={{
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    background: "#111827",
    borderTop: "1px solid #374151",
    display: "flex",
    justifyContent: "center",
    padding: 16,
    boxShadow: "0 -2px 10px rgba(0,0,0,.3)",
  }}
>
  <div
    style={{
      display: "flex",
      alignItems: "center",
      height:120,
      width: "100%",
      maxWidth: 1500,
      justifyContent: "space-between",
      position: "relative",
    }}
  >
    {/* Left side — text input and send button */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        flexGrow: 1,
        marginRight: 20,
      }}
    >
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            (e.currentTarget.form)?.requestSubmit();
          }
        }}
        placeholder="Ask your college counselor..."
        required
        style={{
          flex: 1,
          border: "1px solid #4B5563",
          background: "#0F172A",
          color: "#F9FAFB",
          borderRadius: 12,
          marginLeft: 120,
          padding: 16,
          fontSize: 16,
          height: 100,
          resize: "none",
          overflowY: "auto",
          outline: "none",
          boxShadow: "inset 0 0 5px rgba(0,0,0,.5)",
        }}
      />
      <button
        type="submit"
        disabled={loading}
        style={{
          marginLeft: 12,
          padding: "14px 24px",
          borderRadius: 10,
          background: "#2563EB",
          color: "#fff",
          fontSize: 16,
          opacity: loading ? 0.6 : 1,
          cursor: "pointer",
          boxShadow: "0 2px 8px rgba(37,99,235,.4)",
        }}
      >
        {loading ? "Thinking..." : "Send"}
      </button>
    </div>

    {/* Right side — fixed width buttons */}
    <div
      style={{
        display: "flex",
        gap: 20,
        height: 100,
        flexShrink: 0, // prevents shrinking
      }}
    >
      {[
        ["What are good extracurriculars?", "How do I improve my essay?", "Which colleges fit my GPA?", "How to prepare for interviews?"],
        ["What scholarships can I apply for?", "How do I ask for recommendations?", "What’s a strong college resume?", "How do I pick a major?"],
      ].map((g, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
          {g.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setText((p) => (p ? p + " " + q : q))}
              style={{
                flex: 1,
                background: "#1E3A8A",
                color: "#fff",
                border: "1px solid #3B82F6",
                borderRadius: 8,
                marginBottom: 6,
                fontSize: 13,
                cursor: "pointer",
                width: 260,
              }}
            >
              {q}
            </button>
          ))}
        </div>
      ))}
    </div>
  </div>
</form>


      <button onClick={() => { setHist([]); localStorage.removeItem("counselor_history"); }}
        style={{
          position: "fixed", bottom: 20, left: 20, background: "#B91C1C",
          color: "#fff", border: "none", padding: "8px 16px", borderRadius: 8,
          fontSize: 10, cursor: "pointer"
        }}>Reset History</button>
    </main>
  );
}
