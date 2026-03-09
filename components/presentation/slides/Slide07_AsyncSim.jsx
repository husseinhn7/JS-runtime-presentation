"use client";
import { useState, useEffect, useRef } from "react";

// ─── EXPERIMENT DEFINITIONS ───────────────────────────────────────────────────

const EXPERIMENTS = [
  {
    id: "exp1",
    label: "Exp 1",
    title: "Synchronous Flow",
    desc: "Pure sync code — functions simply push and pop on the Call Stack.",
    code: [
      { id:0, text:"function greet() {" },
      { id:1, text:'  console.log("Hello");' },
      { id:2, text:"}" },
      { id:3, text:"" },
      { id:4, text:"function start() {" },
      { id:5, text:"  greet();" },
      { id:6, text:'  console.log("Done");' },
      { id:7, text:"}" },
      { id:8, text:"" },
      { id:9, text:"start();" },
    ],
    steps: [
      { highlight:[9,4], stack:[{fn:"start()",color:"#fbbf24"}], webapis:[], taskQueue:[], microtaskQueue:[], console:[], loop:"idle", action:"▲ start() pushed", desc:"start() is called — pushed to Call Stack" },
      { highlight:[5,0], stack:[{fn:"start()",color:"#fbbf24"},{fn:"greet()",color:"#f472b6"}], webapis:[], taskQueue:[], microtaskQueue:[], console:[], loop:"idle", action:"▲ greet() pushed", desc:"greet() called inside start() — pushed on top" },
      { highlight:[1], stack:[{fn:"start()",color:"#fbbf24"},{fn:"greet()",color:"#f472b6"}], webapis:[], taskQueue:[], microtaskQueue:[], console:["Hello"], loop:"idle", action:"📟 console.log()", desc:'console.log("Hello") executes — "Hello" printed' },
      { highlight:[2], stack:[{fn:"start()",color:"#fbbf24"}], webapis:[], taskQueue:[], microtaskQueue:[], console:["Hello"], loop:"idle", action:"▼ greet() popped", desc:"greet() returns — Execution Context destroyed (GC)" },
      { highlight:[6], stack:[{fn:"start()",color:"#fbbf24"}], webapis:[], taskQueue:[], microtaskQueue:[], console:["Hello","Done"], loop:"idle", action:"📟 console.log()", desc:'"Done" printed' },
      { highlight:[7], stack:[], webapis:[], taskQueue:[], microtaskQueue:[], console:["Hello","Done"], loop:"idle", action:"▼ start() popped", desc:"start() returns — Call Stack empty! ✅" },
    ],
  },
  {
    id: "exp2",
    label: "Exp 2",
    title: "setTimeout (Macro-task)",
    desc: "setTimeout delegates to Web APIs. Callback enters Task Queue, Event Loop delivers it.",
    code: [
      { id:0, text:'console.log("Start");' },
      { id:1, text:"" },
      { id:2, text:"setTimeout(() => {" },
      { id:3, text:'  console.log("Timer finished");' },
      { id:4, text:"}, 0);" },
      { id:5, text:"" },
      { id:6, text:'console.log("End");' },
    ],
    steps: [
      { highlight:[0], stack:[{fn:"main()",color:"#fbbf24"}], webapis:[], taskQueue:[], microtaskQueue:[], console:["Start"], loop:"idle", action:"📟 console.log()", desc:'"Start" logged synchronously' },
      { highlight:[2,4], stack:[{fn:"main()",color:"#fbbf24"},{fn:"setTimeout(cb,0)",color:"#34d399"}], webapis:[], taskQueue:[], microtaskQueue:[], console:["Start"], loop:"idle", action:"▲ setTimeout called", desc:"setTimeout called — pushed to Call Stack" },
      { highlight:[2,4], stack:[{fn:"main()",color:"#fbbf24"}], webapis:[{name:"Timer (0ms)",color:"#34d399",progress:80}], taskQueue:[], microtaskQueue:[], console:["Start"], loop:"checking", action:"🔌 Handed to Web API", desc:"setTimeout returns — timer starts in Web API environment (outside JS engine)" },
      { highlight:[6], stack:[{fn:"main()",color:"#fbbf24"}], webapis:[{name:"Timer (0ms)",color:"#34d399",progress:100}], taskQueue:[], microtaskQueue:[], console:["Start","End"], loop:"checking", action:"📟 console.log()", desc:'"End" logged — JS continues, timer runs in background' },
      { highlight:[], stack:[], webapis:[], taskQueue:[{fn:"timer callback",color:"#fb923c"}], microtaskQueue:[], console:["Start","End"], loop:"checking", action:"📥 Callback → Task Queue", desc:"Timer finishes → callback pushed to Task Queue. Call Stack is empty." },
      { highlight:[3], stack:[{fn:"timer callback()",color:"#fb923c"}], webapis:[], taskQueue:[], microtaskQueue:[], console:["Start","End"], loop:"delivering", action:"↺ Event Loop delivers", desc:"Event Loop sees empty stack → picks callback from Task Queue → pushes to stack" },
      { highlight:[3], stack:[], webapis:[], taskQueue:[], microtaskQueue:[], console:["Start","End","Timer finished"], loop:"idle", action:"📟 'Timer finished'", desc:'"Timer finished" logged. Stack empty again ✅' },
    ],
  },
  {
    id: "exp3",
    label: "Exp 3",
    title: "Promise + setTimeout",
    desc: "Microtasks (Promises) have priority over macro-tasks (setTimeout).",
    code: [
      { id:0, text:'console.log("Start");' },
      { id:1, text:"" },
      { id:2, text:"setTimeout(() => {" },
      { id:3, text:'  console.log("Timer");' },
      { id:4, text:"}, 0);" },
      { id:5, text:"" },
      { id:6, text:"Promise.resolve().then(() => {" },
      { id:7, text:'  console.log("Promise");' },
      { id:8, text:"});" },
      { id:9, text:"" },
      { id:10, text:'console.log("End");' },
    ],
    steps: [
      { highlight:[0], stack:[{fn:"main()",color:"#fbbf24"}], webapis:[], taskQueue:[], microtaskQueue:[], console:["Start"], loop:"idle", action:"📟 'Start'", desc:'"Start" logged synchronously' },
      { highlight:[2,4], stack:[{fn:"main()",color:"#fbbf24"}], webapis:[{name:"Timer (0ms)",color:"#34d399",progress:60}], taskQueue:[], microtaskQueue:[], console:["Start"], loop:"idle", action:"🔌 setTimeout → Web API", desc:"setTimeout registered — callback sent to Web API timer" },
      { highlight:[6,8], stack:[{fn:"main()",color:"#fbbf24"}], webapis:[{name:"Timer (0ms)",color:"#34d399",progress:100}], taskQueue:[], microtaskQueue:[{fn:"Promise.then cb",color:"#818cf8"}], console:["Start"], loop:"idle", action:"⚡ Promise → Microtask Q", desc:"Promise.resolve() resolves immediately — .then() callback queued in Microtask Queue" },
      { highlight:[10], stack:[{fn:"main()",color:"#fbbf24"}], webapis:[], taskQueue:[{fn:"timer callback",color:"#fb923c"}], microtaskQueue:[{fn:"Promise.then cb",color:"#818cf8"}], console:["Start","End"], loop:"checking", action:"📟 'End' — timer fires", desc:'"End" logged. Timer also fires → callback enters Task Queue' },
      { highlight:[], stack:[], webapis:[], taskQueue:[{fn:"timer callback",color:"#fb923c"}], microtaskQueue:[{fn:"Promise.then cb",color:"#818cf8"}], console:["Start","End"], loop:"checking", action:"⚠️ Stack empty — loop checks", desc:"Call Stack is empty. Event Loop checks: Microtask Queue first!" },
      { highlight:[7], stack:[{fn:"Promise.then cb()",color:"#818cf8"}], webapis:[], taskQueue:[{fn:"timer callback",color:"#fb923c"}], microtaskQueue:[], console:["Start","End","Promise"], loop:"delivering", action:"↺ Microtask runs FIRST", desc:"Event Loop drains Microtask Queue first — 'Promise' logged. Timer still waiting." },
      { highlight:[3], stack:[{fn:"timer callback()",color:"#fb923c"}], webapis:[], taskQueue:[], microtaskQueue:[], console:["Start","End","Promise","Timer"], loop:"delivering", action:"↺ Now Macro-task runs", desc:"Microtask Queue empty → Event Loop picks from Task Queue. 'Timer' logged. ✅" },
    ],
  },
];

export default function Slide07_AsyncSim() {
  const [expIdx, setExpIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [isAuto, setIsAuto] = useState(false);
  const autoRef = useRef(null);
  const exp = EXPERIMENTS[expIdx];
  const current = exp.steps[step];

  function goNext() {
    if (step < exp.steps.length - 1) setStep(s => s + 1);
    else setIsAuto(false);
  }
  function goPrev() { setIsAuto(false); setStep(s => Math.max(0,s-1)); }
  function reset() { setIsAuto(false); setStep(0); }
  function switchExp(i) { setIsAuto(false); setExpIdx(i); setStep(0); }

  useEffect(() => {
    if (isAuto) {
      autoRef.current = setInterval(() => {
        setStep(s => {
          if (s < exp.steps.length - 1) return s + 1;
          setIsAuto(false);
          clearInterval(autoRef.current);
          return s;
        });
      }, 1100);
    } else clearInterval(autoRef.current);
    return () => clearInterval(autoRef.current);
  }, [isAuto, exp]);

  const loopColor = current.loop === "delivering" ? "#34d399" : current.loop === "checking" ? "#fbbf24" : "rgba(255,255,255,0.15)";

  return (
    <div style={{
      minHeight: "100vh", background: "#060609", color: "#e2e8f0",
      width:"100%", padding:"20px 0",
      fontFamily:"'JetBrains Mono','Fira Code',monospace",
      display:"flex", flexDirection:"column", position:"relative", overflow:"hidden",
    }}>
      <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)", backgroundSize:"40px 40px", pointerEvents:"none" }} />

      {/* Header */}
      <div style={{ padding:"20px 48px 0", position:"relative", zIndex:2 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:6 }}>
          <span style={{ fontSize:10, letterSpacing:"0.2em", color:"#34d399", border:"1px solid rgba(52,211,153,0.3)", padding:"3px 10px", borderRadius:2, textTransform:"uppercase" }}>Section 07</span>
          <span style={{ color:"rgba(255,255,255,0.12)", fontSize:11 }}>// interactive-async</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <h1 style={{ fontSize:"clamp(22px,3vw,36px)", fontWeight:800, margin:0, lineHeight:1.1, letterSpacing:"-0.03em" }}>
            Async{" "}
            <span style={{ background:"linear-gradient(90deg,#34d399,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Simulation</span>
          </h1>
          {/* Experiment tabs */}
          <div style={{ display:"flex", gap:6 }}>
            {EXPERIMENTS.map((e,i) => (
              <button key={e.id} onClick={() => switchExp(i)} style={{ padding:"7px 16px", borderRadius:5, border:`1px solid ${expIdx===i ? "#34d399" : "rgba(255,255,255,0.1)"}`, background: expIdx===i ? "rgba(52,211,153,0.1)" : "transparent", color: expIdx===i ? "#34d399" : "rgba(255,255,255,0.35)", fontSize:11, cursor:"pointer", transition:"all 0.2s", fontFamily:"inherit", fontWeight: expIdx===i ? 700 : 400 }}>
                {e.label}
              </button>
            ))}
          </div>
        </div>
        <p style={{ color:"rgba(255,255,255,0.4)", fontSize:11, marginTop:4, marginBottom:0 }}>
          <span style={{ color:"#34d399" }}>{exp.title}</span> — {exp.desc}
        </p>
        {/* Progress bar */}
        <div style={{ height:2, background:"rgba(255,255,255,0.05)", borderRadius:1, overflow:"hidden", marginTop:8 }}>
          <div style={{ height:"100%", width:`${((step+1)/exp.steps.length)*100}%`, background:"linear-gradient(90deg,#34d399,#818cf8)", transition:"width 0.35s", borderRadius:1 }} />
        </div>
      </div>

      {/* Top 3 columns */}
      <div style={{ display:"grid", gridTemplateColumns:"1.3fr 1fr 1fr", gap:12, padding:"12px 48px 0", position:"relative", zIndex:2 }}>

        {/* Code */}
        <div style={{ border:"1px solid rgba(255,255,255,0.07)", borderRadius:7, overflow:"hidden" }}>
          <div style={{ padding:"7px 12px", background:"rgba(255,255,255,0.03)", borderBottom:"1px solid rgba(255,255,255,0.06)", fontSize:9, letterSpacing:"0.15em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ width:7, height:7, borderRadius:"50%", background:"#ff5f57", display:"inline-block" }} />
            <span style={{ width:7, height:7, borderRadius:"50%", background:"#febc2e", display:"inline-block" }} />
            <span style={{ width:7, height:7, borderRadius:"50%", background:"#28c840", display:"inline-block" }} />
            <span style={{ marginLeft:4 }}>{exp.id}.js</span>
            <span style={{ marginLeft:"auto", color:"rgba(255,255,255,0.2)", fontSize:9 }}>step {step+1}/{exp.steps.length}</span>
          </div>
          <div style={{ padding:"10px 0", background:"rgba(0,0,0,0.55)" }}>
            {exp.code.map(line => {
              const isHL = current.highlight.includes(line.id);
              return (
                <div key={line.id} style={{ display:"flex", background: isHL ? "rgba(52,211,153,0.1)" : "transparent", borderLeft: isHL ? "2px solid #34d399" : "2px solid transparent", transition:"all 0.3s", padding:"1px 0" }}>
                  <span style={{ fontSize:9, color:"rgba(255,255,255,0.12)", minWidth:28, textAlign:"right", paddingRight:10, userSelect:"none" }}>{line.id+1}</span>
                  <span style={{ fontSize:11, lineHeight:1.75, color: isHL ? "#34d399" : "rgba(255,255,255,0.5)", fontWeight: isHL ? 700 : 400, transition:"color 0.3s" }}>{line.text || "\u00A0"}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call Stack */}
        <div style={{ border:"1px solid rgba(255,255,255,0.07)", borderRadius:7, overflow:"hidden", display:"flex", flexDirection:"column" }}>
          <div style={{ padding:"7px 12px", background:"rgba(255,255,255,0.03)", borderBottom:"1px solid rgba(255,255,255,0.06)", fontSize:9, letterSpacing:"0.15em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase" }}>Call Stack</div>
          <div style={{ flex:1, padding:"8px 10px", background:"rgba(0,0,0,0.4)", display:"flex", flexDirection:"column" }}>
            <div style={{ fontSize:8, color:"rgba(255,255,255,0.12)", marginBottom:4 }}>↑ TOP</div>
            <div style={{ flex:1, display:"flex", flexDirection:"column", gap:5 }}>
              {[...current.stack].reverse().map((frame, i) => (
                <div key={frame.fn+i} style={{
                  padding:"7px 10px", borderRadius:5,
                  border:`1px solid rgba(${hexRgb(frame.color)},${i===0?0.7:0.25})`,
                  background:`rgba(${hexRgb(frame.color)},${i===0?0.12:0.04})`,
                  boxShadow: i===0 ? `0 0 12px rgba(${hexRgb(frame.color)},0.2)` : "none",
                  transition:"all 0.3s",
                }}>
                  <span style={{ fontSize:10, color: i===0?frame.color:"rgba(255,255,255,0.4)", fontWeight: i===0?700:400 }}>{frame.fn}</span>
                </div>
              ))}
              {current.stack.length===0 && (
                <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", border:"1px dashed rgba(255,255,255,0.06)", borderRadius:5, color:"rgba(255,255,255,0.15)", fontSize:10 }}>empty</div>
              )}
            </div>
            <div style={{ fontSize:8, color:"rgba(255,255,255,0.12)", marginTop:4 }}>↓ BOTTOM</div>
          </div>
        </div>

        {/* Web APIs */}
        <div style={{ border:"1px solid rgba(255,255,255,0.07)", borderRadius:7, overflow:"hidden", display:"flex", flexDirection:"column" }}>
          <div style={{ padding:"7px 12px", background:"rgba(255,255,255,0.03)", borderBottom:"1px solid rgba(255,255,255,0.06)", fontSize:9, letterSpacing:"0.15em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase" }}>Web APIs</div>
          <div style={{ flex:1, padding:"8px 10px", background:"rgba(0,0,0,0.4)", display:"flex", flexDirection:"column", gap:6 }}>
            {current.webapis.length===0 ? (
              <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", border:"1px dashed rgba(255,255,255,0.06)", borderRadius:5, color:"rgba(255,255,255,0.15)", fontSize:10 }}>idle</div>
            ) : current.webapis.map((api,i) => (
              <div key={api.name+i} style={{ padding:"8px 10px", borderRadius:5, border:`1px solid rgba(${hexRgb(api.color)},0.4)`, background:`rgba(${hexRgb(api.color)},0.08)` }}>
                <div style={{ fontSize:10, color:api.color, marginBottom:4 }}>{api.name}</div>
                <div style={{ height:3, background:"rgba(255,255,255,0.06)", borderRadius:2 }}>
                  <div style={{ height:"100%", width:`${api.progress||50}%`, background:api.color, borderRadius:2, transition:"width 0.5s" }} />
                </div>
                <div style={{ fontSize:8, color:"rgba(255,255,255,0.25)", marginTop:3 }}>running outside JS engine</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row: queues + event loop + console */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 0.8fr 1fr", gap:12, padding:"10px 48px 0", position:"relative", zIndex:2 }}>

        {/* Task Queue */}
        <div style={{ border:"1px solid rgba(255,255,255,0.07)", borderRadius:7, overflow:"hidden" }}>
          <div style={{ padding:"7px 12px", background:"rgba(251,146,60,0.06)", borderBottom:"1px solid rgba(251,146,60,0.12)", fontSize:9, letterSpacing:"0.15em", color:"#fb923c", textTransform:"uppercase" }}>
            Task Queue <span style={{ color:"rgba(255,255,255,0.2)", fontWeight:400 }}>(macro)</span>
          </div>
          <div style={{ padding:"8px 10px", background:"rgba(0,0,0,0.35)", minHeight:60, display:"flex", flexDirection:"column", gap:5 }}>
            {current.taskQueue.length===0 ? (
              <div style={{ textAlign:"center", color:"rgba(255,255,255,0.12)", fontSize:10, padding:"8px" }}>empty</div>
            ) : current.taskQueue.map((item,i) => (
              <div key={item.fn+i} style={{ padding:"5px 8px", borderRadius:4, border:`1px solid rgba(${hexRgb(item.color)},0.4)`, background:`rgba(${hexRgb(item.color)},0.08)`, fontSize:10, color:item.color }}>
                {item.fn}
              </div>
            ))}
          </div>
        </div>

        {/* Microtask Queue */}
        <div style={{ border:"1px solid rgba(255,255,255,0.07)", borderRadius:7, overflow:"hidden" }}>
          <div style={{ padding:"7px 12px", background:"rgba(129,140,248,0.06)", borderBottom:"1px solid rgba(129,140,248,0.15)", fontSize:9, letterSpacing:"0.15em", color:"#818cf8", textTransform:"uppercase" }}>
            Microtask Queue <span style={{ color:"rgba(255,255,255,0.2)", fontWeight:400 }}>(priority)</span>
          </div>
          <div style={{ padding:"8px 10px", background:"rgba(0,0,0,0.35)", minHeight:60, display:"flex", flexDirection:"column", gap:5 }}>
            {current.microtaskQueue.length===0 ? (
              <div style={{ textAlign:"center", color:"rgba(255,255,255,0.12)", fontSize:10, padding:"8px" }}>empty</div>
            ) : current.microtaskQueue.map((item,i) => (
              <div key={item.fn+i} style={{ padding:"5px 8px", borderRadius:4, border:`1px solid rgba(${hexRgb(item.color)},0.5)`, background:`rgba(${hexRgb(item.color)},0.1)`, fontSize:10, color:item.color }}>
                ⚡ {item.fn}
              </div>
            ))}
          </div>
        </div>

        {/* Event Loop */}
        <div style={{ border:`1px solid rgba(${hexRgb(loopColor !== "rgba(255,255,255,0.15)" ? loopColor : "#ffffff")},${current.loop!=="idle"?0.4:0.07})`, borderRadius:7, overflow:"hidden", background:`rgba(${hexRgb(current.loop!=="idle" ? loopColor : "#ffffff")},${current.loop!=="idle"?0.06:0.01})`, transition:"all 0.4s", boxShadow: current.loop!=="idle" ? `0 0 16px rgba(${hexRgb(loopColor)},0.2)` : "none" }}>
          <div style={{ padding:"7px 12px", fontSize:9, letterSpacing:"0.15em", color: current.loop!=="idle" ? loopColor : "rgba(255,255,255,0.25)", textTransform:"uppercase", borderBottom:`1px solid rgba(${hexRgb(current.loop!=="idle"?loopColor:"#ffffff")},${current.loop!=="idle"?0.2:0.06})`, transition:"all 0.4s" }}>Event Loop</div>
          <div style={{ padding:"10px", textAlign:"center" }}>
            <div style={{ fontSize:26, marginBottom:6, filter: current.loop!=="idle" ? `drop-shadow(0 0 8px ${loopColor})` : "none", transition:"filter 0.4s" }}>↻</div>
            <div style={{ fontSize:10, fontWeight:700, color: loopColor, transition:"color 0.4s" }}>
              {current.loop==="idle" ? "idle" : current.loop==="checking" ? "checking..." : "delivering!"}
            </div>
            <div style={{ fontSize:9, color:"rgba(255,255,255,0.25)", marginTop:4, lineHeight:1.5 }}>
              {current.loop==="idle" ? "stack not empty" : current.loop==="checking" ? "stack empty\n→ checking queues" : "→ pushing callback"}
            </div>
          </div>
        </div>

        {/* Console + Controls */}
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {/* Console */}
          <div style={{ border:"1px solid rgba(255,255,255,0.07)", borderRadius:7, overflow:"hidden", flex:1 }}>
            <div style={{ padding:"7px 12px", background:"rgba(255,255,255,0.03)", borderBottom:"1px solid rgba(255,255,255,0.06)", fontSize:9, letterSpacing:"0.15em", color:"rgba(255,255,255,0.25)", textTransform:"uppercase" }}>Console</div>
            <div style={{ padding:"8px 10px", background:"rgba(0,0,0,0.55)", minHeight:50 }}>
              {current.console.length===0 ? (
                <span style={{ fontSize:10, color:"rgba(255,255,255,0.15)" }}>{'>'} _</span>
              ) : current.console.map((line,i) => (
                <div key={i} style={{ fontSize:11, color:"#34d399" }}>{'>'} {line}</div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div style={{ border:"1px solid rgba(255,255,255,0.07)", borderRadius:7, padding:"8px", background:"rgba(0,0,0,0.3)" }}>
            <div style={{ fontSize:9, color:"rgba(255,255,255,0.2)", marginBottom:6, letterSpacing:"0.1em" }}>
              {current.action}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:5, marginBottom:5 }}>
              <button onClick={goPrev} disabled={step===0} style={{ padding:"6px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:4, color: step===0?"rgba(255,255,255,0.15)":"rgba(255,255,255,0.5)", cursor: step===0?"not-allowed":"pointer", fontSize:10 }}>← Prev</button>
              <button onClick={goNext} disabled={step===exp.steps.length-1} style={{ padding:"6px", background:"rgba(52,211,153,0.08)", border:"1px solid rgba(52,211,153,0.25)", borderRadius:4, color: step===exp.steps.length-1?"rgba(255,255,255,0.2)":"#34d399", cursor: step===exp.steps.length-1?"not-allowed":"pointer", fontSize:10, fontWeight:700 }}>Next →</button>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:5 }}>
              <button onClick={reset} style={{ padding:"6px", background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:4, color:"rgba(255,255,255,0.3)", cursor:"pointer", fontSize:10 }}>↺ Reset</button>
              <button onClick={() => setIsAuto(a=>!a)} style={{ padding:"6px", background: isAuto?"rgba(251,191,36,0.1)":"rgba(251,191,36,0.05)", border:`1px solid rgba(251,191,36,${isAuto?0.4:0.15})`, borderRadius:4, color:"#fbbf24", cursor:"pointer", fontSize:10, fontWeight: isAuto?700:400 }}>
                {isAuto?"⏸ Pause":"▶ Auto"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Step description */}
      <div style={{ margin:"8px 48px 0", padding:"8px 14px", border:"1px solid rgba(255,255,255,0.06)", borderRadius:6, background:"rgba(0,0,0,0.3)", position:"relative", zIndex:2 }}>
        <span style={{ fontSize:11, color:"rgba(255,255,255,0.55)", lineHeight:1.5 }}>
          <span style={{ color: current.loop==="delivering" ? "#34d399" : current.loop==="checking" ? "#fbbf24" : "rgba(255,255,255,0.3)", fontWeight:700 }}>{current.action}</span>
          {" — "}{current.desc}
        </span>
      </div>

      <div style={{ padding:"8px 48px 14px", display:"flex", justifyContent:"space-between", borderTop:"1px solid rgba(255,255,255,0.04)", marginTop:8, position:"relative", zIndex:2 }}>
        <span style={{ fontSize:9, color:"rgba(255,255,255,0.12)", letterSpacing:"0.12em" }}>JS RUNTIME INTERNALS</span>
        <span style={{ fontSize:9, color:"rgba(255,255,255,0.12)" }}>07 / 07</span>
      </div>
    </div>
  );
}

function hexRgb(hex) {
  if (!hex || hex.startsWith("rgba") || hex.startsWith("rgb")) return "255,255,255";
  const h = hex.replace("#","");
  if (h.length < 6) return "255,255,255";
  const r = parseInt(h.slice(0,2),16), g = parseInt(h.slice(2,4),16), b = parseInt(h.slice(4,6),16);
  return `${r},${g},${b}`;
}
