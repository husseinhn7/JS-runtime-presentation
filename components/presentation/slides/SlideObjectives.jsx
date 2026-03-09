"use client";
import { useState } from "react";

const objectives = [
  {
    num: "01",
    title: "Understand the Runtime",
    desc: "Learn what a JavaScript runtime is, why it exists, and how environments like the Browser and Node.js differ.",
    color: "#fbbf24",
    icon: "🌐",
    section: "Section 01–02",
  },
  {
    num: "02",
    title: "Master the Call Stack",
    desc: "See exactly how function calls are tracked using a LIFO stack and what an Execution Context really contains.",
    color: "#f472b6",
    icon: "📚",
    section: "Section 03–04",
  },
  {
    num: "03",
    title: "Explore Execution Contexts",
    desc: "Understand this binding, scope chains, and variable environments — and step through a live simulation.",
    color: "#818cf8",
    icon: "⚙️",
    section: "Section 04",
  },
  {
    num: "04",
    title: "Understand Async Behavior",
    desc: "Discover why JS can handle timers and network calls despite being single-threaded — and where that power really comes from.",
    color: "#34d399",
    icon: "⚡",
    section: "Section 05–06",
  },
  {
    num: "05",
    title: "See the Event Loop in Action",
    desc: "Visualize how the Event Loop connects the Call Stack, Web APIs, and queues to enable non-blocking execution.",
    color: "#38bdf8",
    icon: "↻",
    section: "Section 07–08",
  },
  {
    num: "06",
    title: "Simulate Real Async Code",
    desc: "Step through live examples of setTimeout, Promises, and mixed async code — watching every piece move in real time.",
    color: "#fb923c",
    icon: "▶",
    section: "Section 09",
  },
];

export default function SlideObjectives() {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#060609",
      color: "#e2e8f0",
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Grid */}
      <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)", backgroundSize:"48px 48px", pointerEvents:"none" }} />
      <div style={{ position:"absolute", top:-100, right:"5%", width:500, height:400, background:"radial-gradient(ellipse,rgba(251,191,36,0.05) 0%,transparent 70%)", pointerEvents:"none" }} />

      {/* Header */}
      <div style={{ padding:"36px 56px 0", position:"relative", zIndex:2 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
          <span style={{ fontSize:10, letterSpacing:"0.2em", color:"#fbbf24", border:"1px solid rgba(251,191,36,0.25)", padding:"3px 12px", borderRadius:2, textTransform:"uppercase" }}>
            What You'll Learn
          </span>
        </div>
        <h1 style={{ fontSize:"clamp(28px,4vw,52px)", fontWeight:800, margin:"0 0 6px", lineHeight:1.05, letterSpacing:"-0.03em" }}>
          Learning{" "}
          <span style={{ background:"linear-gradient(90deg,#fbbf24,#f472b6)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Objectives</span>
        </h1>
        <p style={{ color:"rgba(255,255,255,0.35)", fontSize:13, margin:0, lineHeight:1.6 }}>
          A high-level map of how JavaScript executes your code — from a single function call to complex async flows.
        </p>
      </div>

      {/* Objectives grid */}
      <div style={{ flex:1, display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, padding:"24px 56px 0", position:"relative", zIndex:2 }}>
        {objectives.map((obj, i) => (
          <div
            key={obj.num}
            onMouseEnter={() => setHovered(obj.num)}
            onMouseLeave={() => setHovered(null)}
            style={{
              border:`1px solid ${hovered===obj.num ? obj.color : "rgba(255,255,255,0.06)"}`,
              borderRadius:10,
              padding:"18px 20px",
              background: hovered===obj.num ? `rgba(${hexRgb(obj.color)},0.06)` : "rgba(255,255,255,0.015)",
              transition:"all 0.25s",
              cursor:"default",
              boxShadow: hovered===obj.num ? `0 0 20px rgba(${hexRgb(obj.color)},0.12)` : "none",
              display:"flex", flexDirection:"column", gap:10,
            }}
          >
            {/* Top row */}
            <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between" }}>
              <span style={{
                fontSize:11, fontWeight:700, color: hovered===obj.num ? obj.color : "rgba(255,255,255,0.15)",
                letterSpacing:"0.1em", transition:"color 0.25s",
              }}>{obj.num}</span>
              <span style={{ fontSize:9, padding:"2px 8px", border:`1px solid rgba(${hexRgb(obj.color)},0.2)`, borderRadius:2, color:`rgba(${hexRgb(obj.color)},0.7)`, letterSpacing:"0.08em" }}>
                {obj.section}
              </span>
            </div>

            {/* Icon + Title */}
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ fontSize:22 }}>{obj.icon}</span>
              <div style={{ fontSize:13, fontWeight:700, color: hovered===obj.num ? obj.color : "#e2e8f0", lineHeight:1.3, transition:"color 0.25s" }}>
                {obj.title}
              </div>
            </div>

            {/* Desc */}
            <p style={{ fontSize:11, color:"rgba(255,255,255,0.45)", lineHeight:1.7, margin:0 }}>
              {obj.desc}
            </p>

            {/* Progress bar accent */}
            <div style={{ height:2, background:"rgba(255,255,255,0.05)", borderRadius:1, overflow:"hidden", marginTop:"auto" }}>
              <div style={{ height:"100%", width: hovered===obj.num ? "100%" : "0%", background:obj.color, borderRadius:1, transition:"width 0.4s ease" }} />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom — flow hint */}
      <div style={{ padding:"16px 56px 20px", position:"relative", zIndex:2 }}>
        <div style={{ border:"1px solid rgba(255,255,255,0.05)", borderRadius:8, padding:"12px 18px", background:"rgba(255,255,255,0.01)", display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
          <span style={{ fontSize:10, color:"rgba(255,255,255,0.2)", letterSpacing:"0.1em", flexShrink:0 }}>PRESENTATION FLOW</span>
          {[
            { label:"Runtime", color:"#fbbf24" },
            { label:"Call Stack", color:"#f472b6" },
            { label:"Exec Context", color:"#818cf8" },
            { label:"Simulation", color:"#34d399" },
            { label:"Sync vs Async", color:"#38bdf8" },
            { label:"Event Loop", color:"#fb923c" },
            { label:"Queues", color:"#a78bfa" },
            { label:"Live Async", color:"#34d399" },
          ].map((step, i, arr) => (
            <div key={step.label} style={{ display:"flex", alignItems:"center", gap:6 }}>
              <span style={{ fontSize:10, padding:"2px 8px", border:`1px solid rgba(${hexRgb(step.color)},0.25)`, borderRadius:3, color:step.color, background:`rgba(${hexRgb(step.color)},0.06)` }}>
                {step.label}
              </span>
              {i < arr.length-1 && <span style={{ color:"rgba(255,255,255,0.12)", fontSize:12 }}>→</span>}
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding:"0 56px 16px", display:"flex", justifyContent:"space-between", paddingTop:10, borderTop:"1px solid rgba(255,255,255,0.04)", position:"relative", zIndex:2 }}>
        <span style={{ fontSize:9, color:"rgba(255,255,255,0.12)", letterSpacing:"0.12em" }}>JS RUNTIME INTERNALS</span>
        <span style={{ fontSize:9, color:"rgba(255,255,255,0.12)" }}>00 / 12</span>
      </div>
    </div>
  );
}

function hexRgb(hex) {
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}
