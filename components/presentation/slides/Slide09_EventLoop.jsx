"use client";
import { useState, useEffect, useRef } from "react";

const loopSteps = [
  { label: "Start", desc: "The event loop begins. It runs continuously for the entire lifetime of your JS program.", color: "#fbbf24", zone: "loop" },
  { label: "Call Stack empty?", desc: "The first check: is the JS engine currently executing code? If the Call Stack has frames, the loop waits.", color: "#38bdf8", zone: "loop" },
  { label: "No → wait", desc: "Stack is busy. The engine is running synchronous code. The loop simply waits — it never interrupts JS execution.", color: "#ff5757", zone: "stack" },
  { label: "Yes → check Microtasks", desc: "Stack is clear! Before doing anything else, the Event Loop checks the Microtask Queue.", color: "#818cf8", zone: "microtask" },
  { label: "Drain Microtask Queue", desc: "Run ALL microtasks (Promises, queueMicrotask). If new microtasks are added while draining, run those too. Don't stop until empty.", color: "#818cf8", zone: "microtask" },
  { label: "Check Task Queue", desc: "Microtask Queue is empty. Now look at the Task (macro) Queue.", color: "#fb923c", zone: "task" },
  { label: "Pick ONE task", desc: "Dequeue the oldest macro-task (one only). Push its callback onto the Call Stack.", color: "#fb923c", zone: "task" },
  { label: "Execute task", desc: "The callback runs on the Call Stack. It may push more frames, generate promises, etc.", color: "#34d399", zone: "stack" },
  { label: "Loop again ↻", desc: "After the task completes, go back to step 1 — forever. This is why it's called a 'loop'.", color: "#fbbf24", zone: "loop" },
];

const zoneColors = {
  loop: "#fbbf24",
  stack: "#f472b6",
  microtask: "#818cf8",
  task: "#fb923c",
};

export default function Slide09_EventLoop() {
  const [step, setStep] = useState(0);
  const [isAuto, setIsAuto] = useState(false);
  const autoRef = useRef(null);
  const current = loopSteps[step];

  useEffect(() => {
    if (isAuto) {
      autoRef.current = setInterval(() => {
        setStep(s => {
          if (s < loopSteps.length - 1) return s + 1;
          setIsAuto(false);
          clearInterval(autoRef.current);
          return s;
        });
      }, 1400);
    } else clearInterval(autoRef.current);
    return () => clearInterval(autoRef.current);
  }, [isAuto]);

  return (
    <div style={{
      minHeight:"100vh", background:"#060609", color:"#e2e8f0",
      fontFamily:"'JetBrains Mono','Fira Code',monospace",
      display:"flex", flexDirection:"column", position:"relative", overflow:"hidden",
    }}>
      <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)", backgroundSize:"48px 48px", pointerEvents:"none" }} />
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:600, height:400, background:"radial-gradient(ellipse,rgba(251,191,36,0.06) 0%,transparent 70%)", pointerEvents:"none" }} />

      {/* Header */}
      <div style={{ padding:"32px 56px 0", position:"relative", zIndex:2 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
          <span style={{ fontSize:10, letterSpacing:"0.2em", color:"#fbbf24", border:"1px solid rgba(251,191,36,0.25)", padding:"3px 12px", borderRadius:2, textTransform:"uppercase" }}>Section 07</span>
          <span style={{ fontSize:11, color:"rgba(255,255,255,0.1)" }}>// event-loop</span>
        </div>
        <h1 style={{ fontSize:"clamp(28px,4vw,52px)", fontWeight:800, margin:"0 0 8px", lineHeight:1.05, letterSpacing:"-0.03em" }}>
          The{" "}
          <span style={{ background:"linear-gradient(90deg,#fbbf24,#34d399)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Event Loop</span>
        </h1>
        <p style={{ color:"rgba(255,255,255,0.4)", fontSize:13, margin:0, maxWidth:560, lineHeight:1.65 }}>
          The infinite loop that bridges synchronous JS with the async world.
        </p>
      </div>

      {/* Body */}
      <div style={{ flex:1, display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16, padding:"20px 56px 20px", position:"relative", zIndex:2 }}>

        {/* Col 1: Definition + diagram */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div style={{ border:"1px solid rgba(251,191,36,0.18)", borderRadius:8, padding:"16px 18px", background:"rgba(251,191,36,0.04)" }}>
            <div style={{ fontSize:10, letterSpacing:"0.18em", color:"#fbbf24", textTransform:"uppercase", marginBottom:8 }}>What is it?</div>
            <p style={{ fontSize:12, color:"rgba(255,255,255,0.65)", lineHeight:1.75, margin:0 }}>
              The <span style={{ color:"#fbbf24" }}>Event Loop</span> is a single-threaded loop built into the JS runtime that continuously monitors the Call Stack and queues, moving callbacks into the engine when the stack is clear.
            </p>
          </div>

          {/* Visual architecture */}
          <div style={{ border:"1px solid rgba(255,255,255,0.06)", borderRadius:8, padding:"14px", background:"rgba(0,0,0,0.3)", flex:1 }}>
            <div style={{ fontSize:9, letterSpacing:"0.15em", color:"rgba(255,255,255,0.15)", textTransform:"uppercase", marginBottom:12 }}>System View</div>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {/* Call stack */}
              <div style={{ border:`1px solid rgba(${hexRgb(zoneColors.stack)},${current.zone==="stack"?0.7:0.2})`, borderRadius:6, padding:"8px 12px", background:`rgba(${hexRgb(zoneColors.stack)},${current.zone==="stack"?0.1:0.03})`, transition:"all 0.3s" }}>
                <div style={{ fontSize:10, color: current.zone==="stack" ? zoneColors.stack : "rgba(255,255,255,0.4)", fontWeight: current.zone==="stack" ? 700 : 400 }}>Call Stack</div>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.25)", marginTop:2 }}>JS engine execution</div>
              </div>

              {/* Event Loop arrow */}
              <div style={{ textAlign:"center", fontSize:11, color:`rgba(${hexRgb(zoneColors.loop)},0.6)` }}>↑ Event Loop delivers ↑</div>

              {/* Event loop */}
              <div style={{ border:`2px solid rgba(${hexRgb(zoneColors.loop)},${current.zone==="loop"?0.8:0.3})`, borderRadius:50, padding:"10px 12px", background:`rgba(${hexRgb(zoneColors.loop)},${current.zone==="loop"?0.1:0.04})`, textAlign:"center", boxShadow: current.zone==="loop" ? `0 0 20px rgba(${hexRgb(zoneColors.loop)},0.2)` : "none", transition:"all 0.3s" }}>
                <div style={{ fontSize:18 }}>↻</div>
                <div style={{ fontSize:11, fontWeight:700, color: current.zone==="loop" ? zoneColors.loop : "rgba(255,255,255,0.5)" }}>Event Loop</div>
              </div>

              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
                {/* Microtask */}
                <div style={{ border:`1px solid rgba(${hexRgb(zoneColors.microtask)},${current.zone==="microtask"?0.7:0.2})`, borderRadius:5, padding:"7px 10px", background:`rgba(${hexRgb(zoneColors.microtask)},${current.zone==="microtask"?0.1:0.03})`, textAlign:"center", transition:"all 0.3s" }}>
                  <div style={{ fontSize:10, color: current.zone==="microtask" ? zoneColors.microtask : "rgba(255,255,255,0.35)", fontWeight: current.zone==="microtask" ? 700 : 400 }}>Microtask Q</div>
                  <div style={{ fontSize:8, color:"rgba(255,255,255,0.2)", marginTop:2 }}>⚡ priority</div>
                </div>
                {/* Task */}
                <div style={{ border:`1px solid rgba(${hexRgb(zoneColors.task)},${current.zone==="task"?0.7:0.2})`, borderRadius:5, padding:"7px 10px", background:`rgba(${hexRgb(zoneColors.task)},${current.zone==="task"?0.1:0.03})`, textAlign:"center", transition:"all 0.3s" }}>
                  <div style={{ fontSize:10, color: current.zone==="task" ? zoneColors.task : "rgba(255,255,255,0.35)", fontWeight: current.zone==="task" ? 700 : 400 }}>Task Queue</div>
                  <div style={{ fontSize:8, color:"rgba(255,255,255,0.2)", marginTop:2 }}>macro-tasks</div>
                </div>
              </div>

              {/* Host APIs */}
              <div style={{ border:"1px solid rgba(52,211,153,0.2)", borderRadius:5, padding:"7px 10px", background:"rgba(52,211,153,0.03)", textAlign:"center" }}>
                <div style={{ fontSize:10, color:"rgba(52,211,153,0.6)" }}>Host APIs</div>
                <div style={{ fontSize:8, color:"rgba(255,255,255,0.2)", marginTop:1 }}>timers · fetch · I/O</div>
              </div>
            </div>
          </div>
        </div>

        {/* Col 2: Step-through walkthrough */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div style={{ border:"1px solid rgba(255,255,255,0.06)", borderRadius:8, overflow:"hidden", flex:1 }}>
            <div style={{ padding:"10px 14px", background:"rgba(255,255,255,0.025)", borderBottom:"1px solid rgba(255,255,255,0.06)", fontSize:9, letterSpacing:"0.15em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", display:"flex", justifyContent:"space-between" }}>
              <span>Algorithm Walkthrough</span>
              <span style={{ color:`rgba(${hexRgb(current.color)},0.8)` }}>step {step+1}/{loopSteps.length}</span>
            </div>
            <div style={{ padding:"12px 14px", flex:1 }}>
              {/* Current step highlight */}
              <div style={{ border:`1px solid rgba(${hexRgb(current.color)},0.5)`, borderRadius:7, padding:"14px 16px", background:`rgba(${hexRgb(current.color)},0.08)`, marginBottom:14, boxShadow:`0 0 16px rgba(${hexRgb(current.color)},0.15)` }}>
                <div style={{ fontSize:12, fontWeight:800, color:current.color, marginBottom:6 }}>{current.label}</div>
                <p style={{ fontSize:12, color:"rgba(255,255,255,0.65)", lineHeight:1.7, margin:0 }}>{current.desc}</p>
              </div>

              {/* Step list */}
              <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
                {loopSteps.map((s, i) => (
                  <div key={i} onClick={() => setStep(i)} style={{
                    display:"flex", gap:8, alignItems:"center", padding:"5px 8px",
                    borderRadius:4, cursor:"pointer",
                    background: i===step ? "rgba(255,255,255,0.04)" : "transparent",
                    opacity: i===step ? 1 : i<step ? 0.55 : 0.3,
                    transition:"all 0.2s",
                  }}>
                    <div style={{ width:5, height:5, borderRadius:"50%", background: s.color, flexShrink:0, boxShadow: i===step ? `0 0 6px ${s.color}` : "none" }} />
                    <span style={{ fontSize:10, color: i===step ? s.color : "rgba(255,255,255,0.5)" }}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div style={{ padding:"10px 12px", borderTop:"1px solid rgba(255,255,255,0.05)", display:"grid", gridTemplateColumns:"1fr auto 1fr 1fr", gap:6 }}>
              <button onClick={() => setStep(s => Math.max(0,s-1))} disabled={step===0} style={{ padding:"7px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:4, color: step===0?"rgba(255,255,255,0.15)":"rgba(255,255,255,0.5)", cursor:step===0?"not-allowed":"pointer", fontSize:10, fontFamily:"inherit" }}>← Prev</button>
              <button onClick={() => setStep(0)} style={{ padding:"7px 10px", background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:4, color:"rgba(255,255,255,0.25)", cursor:"pointer", fontSize:10, fontFamily:"inherit" }}>↺</button>
              <button onClick={() => setStep(s => Math.min(loopSteps.length-1,s+1))} disabled={step===loopSteps.length-1} style={{ padding:"7px", background:`rgba(${hexRgb(current.color)},0.1)`, border:`1px solid rgba(${hexRgb(current.color)},0.3)`, borderRadius:4, color:current.color, cursor:step===loopSteps.length-1?"not-allowed":"pointer", fontSize:10, fontWeight:700, fontFamily:"inherit" }}>Next →</button>
              <button onClick={() => setIsAuto(a=>!a)} style={{ padding:"7px", background: isAuto?"rgba(251,191,36,0.1)":"rgba(251,191,36,0.05)", border:`1px solid rgba(251,191,36,${isAuto?0.4:0.15})`, borderRadius:4, color:"#fbbf24", cursor:"pointer", fontSize:10, fontFamily:"inherit" }}>
                {isAuto?"⏸":"▶ Auto"}
              </button>
            </div>
          </div>
        </div>

        {/* Col 3: Key rules + pseudocode */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {/* Pseudocode */}
          <div style={{ border:"1px solid rgba(255,255,255,0.07)", borderRadius:8, overflow:"hidden" }}>
            <div style={{ padding:"8px 14px", background:"rgba(255,255,255,0.025)", borderBottom:"1px solid rgba(255,255,255,0.06)", fontSize:9, letterSpacing:"0.15em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase" }}>Pseudocode</div>
            <pre style={{ padding:"12px 14px", fontSize:10, lineHeight:1.8, margin:0, color:"rgba(255,255,255,0.45)", background:"rgba(0,0,0,0.5)", overflow:"auto" }}>{`while (true) {
  if (callStack.isEmpty()) {
    // Priority 1: Microtasks
    while (microtaskQueue.length) {
      callStack.push(
        microtaskQueue.dequeue()
      );
    }
    // Priority 2: One macro-task
    if (taskQueue.length) {
      callStack.push(
        taskQueue.dequeue()
      );
    }
  }
}`}</pre>
          </div>

          {/* Rules */}
          <div style={{ border:"1px solid rgba(255,255,255,0.06)", borderRadius:8, padding:"14px 16px", background:"rgba(255,255,255,0.01)", flex:1 }}>
            <div style={{ fontSize:9, letterSpacing:"0.15em", color:"rgba(255,255,255,0.2)", textTransform:"uppercase", marginBottom:12 }}>Golden Rules</div>
            {[
              { rule:"JS never interrupts itself", detail:"The loop only runs when the stack is empty", color:"#38bdf8" },
              { rule:"Microtasks before Macro-tasks", detail:"All promises resolve before the next timer fires", color:"#818cf8" },
              { rule:"One macro-task per tick", detail:"After each task, the loop re-checks microtasks", color:"#fb923c" },
              { rule:"New microtasks run immediately", detail:"Even if added during the drain cycle", color:"#34d399" },
            ].map(item => (
              <div key={item.rule} style={{ marginBottom:10, paddingBottom:10, borderBottom:"1px solid rgba(255,255,255,0.04)" }}>
                <div style={{ fontSize:11, fontWeight:700, color:item.color, marginBottom:2 }}>{item.rule}</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.35)", lineHeight:1.5 }}>{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding:"0 56px 16px", display:"flex", justifyContent:"space-between", paddingTop:12, borderTop:"1px solid rgba(255,255,255,0.04)", position:"relative", zIndex:2 }}>
        <span style={{ fontSize:9, color:"rgba(255,255,255,0.12)", letterSpacing:"0.12em" }}>JS RUNTIME INTERNALS</span>
        <span style={{ fontSize:9, color:"rgba(255,255,255,0.12)" }}>09 / 12</span>
      </div>
    </div>
  );
}

function hexRgb(hex) {
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}
