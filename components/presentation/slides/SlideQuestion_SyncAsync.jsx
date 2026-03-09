"use client";
import { useState } from "react";

const options = [
  {
    id: "sync",
    label: "Synchronous",
    icon: "↓",
    color: "#38bdf8",
    teaser: "One thing at a time, in order",
  },
  {
    id: "async",
    label: "Asynchronous",
    icon: "⚡",
    color: "#fb923c",
    teaser: "Multiple things happening at once",
  },
  {
    id: "both",
    label: "Both",
    icon: "◈",
    color: "#a78bfa",
    teaser: "Sync language, async runtime",
  },
];

const answer = {
  headline: "JavaScript itself is Synchronous.",
  subheadline: "But the Runtime makes it feel Asynchronous.",
  points: [
    {
      icon: "🧵",
      color: "#38bdf8",
      title: "Single-threaded",
      body: "JS has exactly one Call Stack. It can only execute one piece of code at a time — no parallel execution within the JS engine.",
    },
    {
      icon: "↓",
      color: "#34d399",
      title: "Synchronous by default",
      body: "Every line of JS executes in sequence. A function must complete and be popped off the stack before the next one starts.",
    },
    {
      icon: "🔌",
      color: "#fb923c",
      title: "Async via the Runtime",
      body: "Timers, network calls, and I/O are handled by Host APIs outside the JS engine. They run in parallel and push callbacks to queues.",
    },
    {
      icon: "↻",
      color: "#fbbf24",
      title: "Event Loop bridges both",
      body: "The Event Loop picks callbacks from queues and feeds them back to the Call Stack — making async code look and feel seamless.",
    },
  ],
};

export default function SlideQuestion() {
  const [choice, setChoice] = useState(null);
  const [revealed, setRevealed] = useState(false);

  function handleChoice(id) {
    setChoice(id);
    setTimeout(() => setRevealed(true), 600);
  }

  return (
    <div style={{
      minHeight: "100vh",
      width: "100%",
      background: "#060609",
      color: "#e2e8f0",
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)", backgroundSize:"48px 48px", pointerEvents:"none" }} />

      {!revealed ? (
        /* ── QUESTION PHASE ────────────────────────────────────── */
        <>
          <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:800, height:400, background:"radial-gradient(ellipse,rgba(167,139,250,0.07) 0%,transparent 70%)", pointerEvents:"none" }} />

          <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", position:"relative", zIndex:2, padding:"40px 56px" }}>
            {/* Badge */}
            <div style={{ fontSize:10, letterSpacing:"0.25em", color:"rgba(255,255,255,0.2)", border:"1px solid rgba(255,255,255,0.07)", padding:"4px 16px", borderRadius:2, textTransform:"uppercase", marginBottom:32 }}>
              Quick Check
            </div>

            {/* Question */}
            <h1 style={{ fontSize:"clamp(28px,5vw,64px)", fontWeight:800, textAlign:"center", margin:"0 0 10px", lineHeight:1.1, letterSpacing:"-0.03em" }}>
              Is JavaScript
            </h1>
            <h1 style={{ fontSize:"clamp(28px,5vw,64px)", fontWeight:800, textAlign:"center", margin:"0 0 16px", lineHeight:1.1, letterSpacing:"-0.03em", background:"linear-gradient(90deg,#38bdf8,#a78bfa,#fb923c)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
              Sync or Async?
            </h1>
            <p style={{ fontSize:14, color:"rgba(255,255,255,0.3)", marginBottom:56, textAlign:"center", lineHeight:1.6 }}>
              Based on what you've learned so far — pick your answer.
            </p>

            {/* Options */}
            <div style={{ display:"flex", gap:16 }}>
              {options.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => !choice && handleChoice(opt.id)}
                  style={{
                    width:200, padding:"24px 20px", borderRadius:10, cursor: choice ? "default" : "pointer",
                    border:`2px solid ${choice===opt.id ? opt.color : "rgba(255,255,255,0.08)"}`,
                    background: choice===opt.id ? `rgba(${hexRgb(opt.color)},0.1)` : "rgba(255,255,255,0.02)",
                    transition:"all 0.25s",
                    boxShadow: choice===opt.id ? `0 0 28px rgba(${hexRgb(opt.color)},0.25)` : "none",
                    display:"flex", flexDirection:"column", alignItems:"center", gap:10,
                    fontFamily:"inherit",
                    transform: choice===opt.id ? "scale(1.04)" : "scale(1)",
                  }}
                >
                  <span style={{ fontSize:32 }}>{opt.icon}</span>
                  <span style={{ fontSize:14, fontWeight:700, color: choice===opt.id ? opt.color : "rgba(255,255,255,0.6)" }}>{opt.label}</span>
                  <span style={{ fontSize:10, color:"rgba(255,255,255,0.3)", lineHeight:1.4, textAlign:"center" }}>{opt.teaser}</span>
                </button>
              ))}
            </div>

            {choice && !revealed && (
              <div style={{ marginTop:32, fontSize:13, color:"rgba(255,255,255,0.3)", animation:"pulse 0.5s ease infinite alternate" }}>
                Revealing answer…
              </div>
            )}
          </div>
        </>
      ) : (
        /* ── ANSWER PHASE ──────────────────────────────────────── */
        <>
          <div style={{ position:"absolute", top:-100, left:"50%", transform:"translateX(-50%)", width:800, height:400, background:"radial-gradient(ellipse,rgba(251,191,36,0.06) 0%,transparent 70%)", pointerEvents:"none" }} />

          <div style={{ padding:"32px 56px 0", position:"relative", zIndex:2 }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
              <span style={{ fontSize:10, letterSpacing:"0.2em", color:"#fbbf24", border:"1px solid rgba(251,191,36,0.25)", padding:"3px 12px", borderRadius:2, textTransform:"uppercase" }}>Answer</span>
            </div>
            <h1 style={{ fontSize:"clamp(22px,3.5vw,44px)", fontWeight:800, margin:"0 0 6px", lineHeight:1.1, letterSpacing:"-0.03em" }}>
              {answer.headline}
            </h1>
            <p style={{ fontSize:15, color:"rgba(255,255,255,0.4)", margin:0, lineHeight:1.6 }}>
              {answer.subheadline}
            </p>
          </div>

          {/* Answer grid */}
          <div style={{ flex:1, display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, padding:"20px 56px 0", position:"relative", zIndex:2 }}>
            {answer.points.map((pt, i) => (
              <div key={pt.title} style={{
                border:`1px solid rgba(${hexRgb(pt.color)},0.2)`,
                borderRadius:8, padding:"18px 20px",
                background:`rgba(${hexRgb(pt.color)},0.04)`,
                display:"flex", flexDirection:"column", gap:8,
              }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <span style={{ fontSize:22 }}>{pt.icon}</span>
                  <span style={{ fontSize:13, fontWeight:700, color:pt.color }}>{pt.title}</span>
                </div>
                <p style={{ fontSize:12, color:"rgba(255,255,255,0.55)", lineHeight:1.75, margin:0 }}>{pt.body}</p>
              </div>
            ))}
          </div>

          {/* The real answer callout */}
          <div style={{ margin:"14px 56px 0", border:"1px solid rgba(251,191,36,0.3)", borderRadius:8, padding:"14px 20px", background:"rgba(251,191,36,0.05)", position:"relative", zIndex:2, display:"flex", alignItems:"center", gap:16 }}>
            <span style={{ fontSize:24, flexShrink:0 }}>🎯</span>
            <div>
              <span style={{ fontSize:13, color:"rgba(255,255,255,0.7)", lineHeight:1.7 }}>
                <span style={{ color:"#fbbf24", fontWeight:700 }}>The correct answer is "Both" — but precisely: </span>
                the JS <em>language</em> is synchronous &amp; single-threaded. The async behavior you rely on every day comes entirely from the <span style={{ color:"#34d399" }}>runtime environment</span> — via Host APIs, queues, and the Event Loop.
              </span>
            </div>
            <button
              onClick={() => { setChoice(null); setRevealed(false); }}
              style={{ marginLeft:"auto", padding:"6px 14px", borderRadius:5, border:"1px solid rgba(255,255,255,0.1)", background:"rgba(255,255,255,0.03)", color:"rgba(255,255,255,0.35)", fontSize:10, cursor:"pointer", flexShrink:0, fontFamily:"inherit" }}
            >
              ↺ Reset
            </button>
          </div>

          <div style={{ padding:"12px 56px 16px", display:"flex", justifyContent:"space-between", paddingTop:12, borderTop:"1px solid rgba(255,255,255,0.04)", marginTop:10, position:"relative", zIndex:2 }}>
            <span style={{ fontSize:9, color:"rgba(255,255,255,0.12)", letterSpacing:"0.12em" }}>JS RUNTIME INTERNALS</span>
            <span style={{ fontSize:9, color:"rgba(255,255,255,0.12)" }}>08 / 12</span>
          </div>
        </>
      )}
    </div>
  );
}

function hexRgb(hex) {
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}
