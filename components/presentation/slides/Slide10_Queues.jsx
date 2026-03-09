"use client";
import { useState } from "react";

const queues = [
  {
    id: "microtask",
    name: "Microtask Queue",
    alias: "Job Queue",
    icon: "⚡",
    color: "#818cf8",
    priority: "1 — Highest",
    drainRule: "ALL drained before any macro-task",
    sources: [
      { name: "Promise.then()", code: "Promise.resolve().then(cb)" },
      { name: "Promise.catch()", code: "promise.catch(cb)" },
      { name: "Promise.finally()", code: "promise.finally(cb)" },
      { name: "async/await", code: "await somePromise" },
      { name: "queueMicrotask()", code: "queueMicrotask(cb)" },
      { name: "MutationObserver", code: "new MutationObserver(cb)" },
    ],
    behavior: "The event loop drains this queue completely before ever looking at the Task Queue. If a microtask schedules another microtask, that new one also runs before any macro-task.",
    danger: "Infinite microtask loops will starve the Task Queue — the browser may freeze.",
  },
  {
    id: "task",
    name: "Task Queue",
    alias: "Macro-task Queue / Callback Queue",
    icon: "▦",
    color: "#fb923c",
    priority: "2 — Lower",
    drainRule: "ONE task per event loop tick",
    sources: [
      { name: "setTimeout()", code: "setTimeout(cb, delay)" },
      { name: "setInterval()", code: "setInterval(cb, interval)" },
      { name: "I/O callbacks", code: "fs.readFile(path, cb)" },
      { name: "UI rendering", code: "// browser repaint" },
      { name: "MessageChannel", code: "port.onmessage = cb" },
      { name: "setImmediate (Node)", code: "setImmediate(cb)" },
    ],
    behavior: "Only ONE macro-task is processed per event loop iteration. After it runs, the event loop goes back to drain all microtasks before picking the next macro-task.",
    danger: "Heavy or slow macro-tasks block the UI thread — keep them short.",
  },
];

const demoCode = `console.log("1 — sync");

setTimeout(() => console.log("2 — macro"), 0);

Promise.resolve()
  .then(() => console.log("3 — micro"))
  .then(() => console.log("4 — micro 2"));

console.log("5 — sync");

// Output order:
// 1 — sync
// 5 — sync
// 3 — micro      ← microtasks first!
// 4 — micro 2    ← all microtasks drain
// 2 — macro      ← only then macro-task`;

const demoSteps = [
  { out:["1 — sync"], micro:[], macro:[], desc:`console.log("1") runs synchronously` },
  { out:["1 — sync"], micro:[], macro:["setTimeout cb"], desc:"setTimeout → Web API → callback enters Task Queue" },
  { out:["1 — sync"], micro:["then: '3'"], macro:["setTimeout cb"], desc:"Promise resolves instantly → .then() enters Microtask Queue" },
  { out:["1 — sync","5 — sync"], micro:["then: '3'"], macro:["setTimeout cb"], desc:`console.log("5") runs synchronously` },
  { out:["1 — sync","5 — sync","3 — micro"], micro:["then: '4'"], macro:["setTimeout cb"], desc:"Stack empty → Microtask Queue drains → '3' runs, schedules another microtask" },
  { out:["1 — sync","5 — sync","3 — micro","4 — micro 2"], micro:[], macro:["setTimeout cb"], desc:"Second microtask '4' runs — queue is now empty" },
  { out:["1 — sync","5 — sync","3 — micro","4 — micro 2","2 — macro"], micro:[], macro:[], desc:"Only now does the macro-task run. Stack empty, microtasks empty → pick from Task Queue" },
];

export default function Slide10_Queues() {
  const [activeQueue, setActiveQueue] = useState(0);
  const [demoStep, setDemoStep] = useState(0);
  const q = queues[activeQueue];
  const ds = demoSteps[demoStep];

  return (
    <div style={{
      minHeight:"100vh", background:"#060609", color:"#e2e8f0",
      fontFamily:"'JetBrains Mono','Fira Code',monospace",
      display:"flex", flexDirection:"column", position:"relative", overflow:"hidden",
    }}>
      <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)", backgroundSize:"48px 48px", pointerEvents:"none" }} />
      <div style={{ position:"absolute", top:-100, right:"5%", width:500, height:300, background:`radial-gradient(ellipse,rgba(${hexRgb(q.color)},0.05) 0%,transparent 70%)`, pointerEvents:"none", transition:"background 0.4s" }} />

      {/* Header */}
      <div style={{ padding:"32px 56px 0", position:"relative", zIndex:2 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
          <span style={{ fontSize:10, letterSpacing:"0.2em", color:"#818cf8", border:"1px solid rgba(129,140,248,0.25)", padding:"3px 12px", borderRadius:2, textTransform:"uppercase" }}>Section 08</span>
          <span style={{ fontSize:11, color:"rgba(255,255,255,0.1)" }}>// task-queues</span>
        </div>
        <h1 style={{ fontSize:"clamp(28px,4vw,52px)", fontWeight:800, margin:"0 0 8px", lineHeight:1.05, letterSpacing:"-0.03em" }}>
          The{" "}
          <span style={{ background:"linear-gradient(90deg,#818cf8,#fb923c)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Task Queues</span>
        </h1>
        <p style={{ color:"rgba(255,255,255,0.4)", fontSize:13, margin:0, maxWidth:560, lineHeight:1.65 }}>
          Two queues. Different priorities. One rule: microtasks always go first.
        </p>
      </div>

      {/* Body */}
      <div style={{ flex:1, display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, padding:"20px 56px 20px", position:"relative", zIndex:2 }}>

        {/* Left: Queue explorer */}
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {/* Toggle */}
          <div style={{ display:"flex", gap:8 }}>
            {queues.map((queue, i) => (
              <button key={queue.id} onClick={() => setActiveQueue(i)} style={{
                flex:1, padding:"10px 12px", borderRadius:6, cursor:"pointer",
                border:`1px solid ${activeQueue===i ? queue.color : "rgba(255,255,255,0.07)"}`,
                background: activeQueue===i ? `rgba(${hexRgb(queue.color)},0.1)` : "rgba(0,0,0,0.3)",
                color: activeQueue===i ? queue.color : "rgba(255,255,255,0.35)",
                fontSize:11, fontWeight: activeQueue===i ? 700 : 400,
                transition:"all 0.22s", fontFamily:"inherit",
                display:"flex", alignItems:"center", gap:8,
              }}>
                <span style={{ fontSize:18 }}>{queue.icon}</span>
                <div style={{ textAlign:"left" }}>
                  <div>{queue.name}</div>
                  <div style={{ fontSize:9, opacity:0.6 }}>Priority: {queue.priority.split("—")[0].trim()}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Detail */}
          <div style={{ flex:1, border:`1px solid rgba(${hexRgb(q.color)},0.25)`, borderRadius:8, padding:"16px 18px", background:`rgba(${hexRgb(q.color)},0.04)`, display:"flex", flexDirection:"column", gap:12, transition:"all 0.3s" }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                <span style={{ fontSize:22 }}>{q.icon}</span>
                <div>
                  <div style={{ fontSize:14, fontWeight:700, color:q.color }}>{q.name}</div>
                  <div style={{ fontSize:10, color:"rgba(255,255,255,0.3)" }}>aka {q.alias}</div>
                </div>
              </div>
              <div style={{ display:"flex", gap:8, marginTop:6 }}>
                <span style={{ fontSize:10, padding:"2px 8px", border:`1px solid rgba(${hexRgb(q.color)},0.25)`, borderRadius:3, color:q.color }}>Priority: {q.priority}</span>
                <span style={{ fontSize:10, padding:"2px 8px", border:"1px solid rgba(255,255,255,0.1)", borderRadius:3, color:"rgba(255,255,255,0.4)" }}>Drain: {q.drainRule}</span>
              </div>
            </div>

            <div>
              <div style={{ fontSize:9, letterSpacing:"0.15em", color:"rgba(255,255,255,0.2)", textTransform:"uppercase", marginBottom:8 }}>Sources</div>
              <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
                {q.sources.map(src => (
                  <div key={src.name} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"5px 8px", borderRadius:4, background:"rgba(0,0,0,0.3)", border:"1px solid rgba(255,255,255,0.04)" }}>
                    <span style={{ fontSize:10, color:q.color, fontWeight:600 }}>{src.name}</span>
                    <code style={{ fontSize:10, color:"rgba(255,255,255,0.3)" }}>{src.code}</code>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize:9, letterSpacing:"0.15em", color:"rgba(255,255,255,0.2)", textTransform:"uppercase", marginBottom:6 }}>Behavior</div>
              <p style={{ fontSize:11, color:"rgba(255,255,255,0.55)", lineHeight:1.7, margin:0 }}>{q.behavior}</p>
            </div>

            <div style={{ border:`1px solid rgba(255,87,87,0.15)`, borderRadius:5, padding:"8px 10px", background:"rgba(255,87,87,0.04)" }}>
              <div style={{ fontSize:9, color:"#ff8a8a", letterSpacing:"0.1em", marginBottom:3 }}>⚠ Watch out</div>
              <p style={{ fontSize:10, color:"rgba(255,255,255,0.4)", lineHeight:1.55, margin:0 }}>{q.danger}</p>
            </div>
          </div>
        </div>

        {/* Right: Live demo */}
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          <div style={{ border:"1px solid rgba(255,255,255,0.06)", borderRadius:8, overflow:"hidden" }}>
            <div style={{ padding:"8px 14px", background:"rgba(255,255,255,0.025)", borderBottom:"1px solid rgba(255,255,255,0.06)", fontSize:9, letterSpacing:"0.15em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase" }}>Priority Demo</div>
            <pre style={{ padding:"12px 14px", fontSize:10, lineHeight:1.75, margin:0, color:"rgba(255,255,255,0.45)", background:"rgba(0,0,0,0.5)", overflow:"auto", maxHeight:200 }}>{demoCode}</pre>
          </div>

          {/* Step simulation */}
          <div style={{ flex:1, border:"1px solid rgba(255,255,255,0.06)", borderRadius:8, overflow:"hidden", display:"flex", flexDirection:"column" }}>
            <div style={{ padding:"8px 14px", background:"rgba(255,255,255,0.025)", borderBottom:"1px solid rgba(255,255,255,0.06)", fontSize:9, letterSpacing:"0.15em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", display:"flex", justifyContent:"space-between" }}>
              <span>Step-through</span>
              <span>{demoStep+1}/{demoSteps.length}</span>
            </div>
            <div style={{ flex:1, padding:"12px 14px", display:"flex", flexDirection:"column", gap:10, background:"rgba(0,0,0,0.3)" }}>
              {/* Description */}
              <div style={{ padding:"8px 12px", border:"1px solid rgba(255,255,255,0.06)", borderRadius:5, background:"rgba(255,255,255,0.02)", fontSize:11, color:"rgba(255,255,255,0.6)", lineHeight:1.55 }}>
                {ds.desc}
              </div>

              {/* Queues state */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                <div style={{ border:`1px solid rgba(129,140,248,${ds.micro.length?0.5:0.15})`, borderRadius:5, padding:"8px 10px", background:`rgba(129,140,248,${ds.micro.length?0.08:0.03})`, transition:"all 0.3s" }}>
                  <div style={{ fontSize:9, letterSpacing:"0.1em", color:"#818cf8", marginBottom:5 }}>⚡ MICROTASK Q</div>
                  {ds.micro.length===0 ? (
                    <div style={{ fontSize:10, color:"rgba(255,255,255,0.15)" }}>empty</div>
                  ) : ds.micro.map((m,i) => (
                    <div key={m+i} style={{ fontSize:10, padding:"3px 7px", background:"rgba(129,140,248,0.1)", border:"1px solid rgba(129,140,248,0.25)", borderRadius:3, color:"#818cf8", marginBottom:3 }}>⚡ {m}</div>
                  ))}
                </div>
                <div style={{ border:`1px solid rgba(251,146,60,${ds.macro.length?0.5:0.15})`, borderRadius:5, padding:"8px 10px", background:`rgba(251,146,60,${ds.macro.length?0.08:0.03})`, transition:"all 0.3s" }}>
                  <div style={{ fontSize:9, letterSpacing:"0.1em", color:"#fb923c", marginBottom:5 }}>▦ TASK Q</div>
                  {ds.macro.length===0 ? (
                    <div style={{ fontSize:10, color:"rgba(255,255,255,0.15)" }}>empty</div>
                  ) : ds.macro.map((m,i) => (
                    <div key={m+i} style={{ fontSize:10, padding:"3px 7px", background:"rgba(251,146,60,0.1)", border:"1px solid rgba(251,146,60,0.25)", borderRadius:3, color:"#fb923c", marginBottom:3 }}>{m}</div>
                  ))}
                </div>
              </div>

              {/* Console */}
              <div style={{ border:"1px solid rgba(52,211,153,0.15)", borderRadius:5, padding:"8px 10px", background:"rgba(0,0,0,0.4)", flex:1 }}>
                <div style={{ fontSize:9, letterSpacing:"0.1em", color:"rgba(52,211,153,0.5)", marginBottom:5 }}>Console</div>
                {ds.out.map((line, i) => (
                  <div key={i} style={{ fontSize:11, color:"#34d399", lineHeight:1.6 }}>{'>'} {line}</div>
                ))}
              </div>

              {/* Controls */}
              <div style={{ display:"flex", gap:6 }}>
                <button onClick={() => setDemoStep(s=>Math.max(0,s-1))} disabled={demoStep===0} style={{ flex:1, padding:"7px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:4, color: demoStep===0?"rgba(255,255,255,0.15)":"rgba(255,255,255,0.5)", cursor:demoStep===0?"not-allowed":"pointer", fontSize:10, fontFamily:"inherit" }}>← Prev</button>
                <button onClick={() => setDemoStep(0)} style={{ padding:"7px 12px", background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:4, color:"rgba(255,255,255,0.25)", cursor:"pointer", fontSize:10, fontFamily:"inherit" }}>↺</button>
                <button onClick={() => setDemoStep(s=>Math.min(demoSteps.length-1,s+1))} disabled={demoStep===demoSteps.length-1} style={{ flex:1, padding:"7px", background:"rgba(129,140,248,0.1)", border:"1px solid rgba(129,140,248,0.3)", borderRadius:4, color:"#818cf8", cursor:demoStep===demoSteps.length-1?"not-allowed":"pointer", fontSize:10, fontWeight:700, fontFamily:"inherit" }}>Next →</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding:"0 56px 16px", display:"flex", justifyContent:"space-between", paddingTop:12, borderTop:"1px solid rgba(255,255,255,0.04)", position:"relative", zIndex:2 }}>
        <span style={{ fontSize:9, color:"rgba(255,255,255,0.12)", letterSpacing:"0.12em" }}>JS RUNTIME INTERNALS</span>
        <span style={{ fontSize:9, color:"rgba(255,255,255,0.12)" }}>10 / 12</span>
      </div>
    </div>
  );
}

function hexRgb(hex) {
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}
