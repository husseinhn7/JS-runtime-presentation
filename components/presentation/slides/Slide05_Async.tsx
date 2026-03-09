"use client";
import { useState } from "react";

const syncIssues = [
  {
    code: `console.log("A");
console.log("B");
console.log("C");`,
    output: ["A", "B", "C"],
    label: "Sequential — predictable",
    color: "#34d399",
    good: true,
  },
  {
    code: `function heavyTask() {
  // loops 1 billion times
  for(let i=0;i<1e9;i++) {}
}
console.log("Before");
heavyTask(); // ← BLOCKS!
console.log("After");`,
    output: ["Before", "... (browser frozen)", "After"],
    label: "Blocking — UI freezes!",
    color: "#ff5757",
    good: false,
  },
];

const asyncApis = [
  {
    name: "setTimeout / setInterval",
    icon: "⏱",
    color: "#fbbf24",
    category: "Timer APIs",
    desc: "Schedule callbacks after a delay. Provided by Browser/Node, not the JS spec.",
    example: "setTimeout(() => {...}, 1000)",
  },
  {
    name: "fetch / XMLHttpRequest",
    icon: "🌐",
    color: "#38bdf8",
    category: "Network APIs",
    desc: "Make HTTP requests. The JS engine hands off to the runtime and continues.",
    example: "fetch(url).then(res => {...})",
  },
  {
    name: "Promises",
    icon: "🤝",
    color: "#a78bfa",
    category: "Async Primitives",
    desc: "Represent a future value. .then() callbacks go to the Microtask Queue.",
    example: "Promise.resolve().then(() => {...})",
  },
  {
    name: "async / await",
    icon: "⚡",
    color: "#f472b6",
    category: "Syntax Sugar",
    desc: "Makes async code look synchronous. Built on top of Promises under the hood.",
    example: "const data = await fetch(url)",
  },
  {
    name: "DOM Events",
    icon: "🖱",
    color: "#34d399",
    category: "Browser APIs",
    desc: "User interactions trigger callbacks via the event system — fully async.",
    example: "el.addEventListener('click', cb)",
  },
  {
    name: "fs / http (Node)",
    icon: "📁",
    color: "#fb923c",
    category: "Node APIs",
    desc: "File and network operations in Node.js are async by default.",
    example: "fs.readFile(path, cb)",
  },
];

export default function Slide05_Async() {
  const [activeSync, setActiveSync] = useState(0);
  const [activeApi, setActiveApi] = useState<string | null>(null);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#060609",
        color: "#e2e8f0",
        fontFamily: "'JetBrains Mono','Fira Code',monospace",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)",
          backgroundSize: "40px 40px",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -100,
          left: "50%",
          transform: "translateX(-50%)",
          width: 800,
          height: 300,
          background:
            "radial-gradient(ellipse,rgba(56,189,248,0.05) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Header */}
      <div style={{ padding: "32px 48px 0", position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 8,
          }}
        >
          <span
            style={{
              fontSize: 10,
              letterSpacing: "0.2em",
              color: "#38bdf8",
              border: "1px solid rgba(56,189,248,0.3)",
              padding: "3px 10px",
              borderRadius: 2,
              textTransform: "uppercase",
            }}
          >
            Section 05
          </span>
          <span style={{ color: "rgba(255,255,255,0.12)", fontSize: 11 }}>
            // sync-vs-async
          </span>
        </div>
        <h1
          style={{
            fontSize: "clamp(28px,4vw,52px)",
            fontWeight: 800,
            margin: 0,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          Sync <span style={{ color: "rgba(255,255,255,0.2)" }}>&</span>{" "}
          <span
            style={{
              background: "linear-gradient(90deg,#38bdf8,#a78bfa)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Async
          </span>
        </h1>
        <p
          style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: 13,
            marginTop: 8,
            maxWidth: 560,
            lineHeight: 1.65,
          }}
        >
          JS is single-threaded and synchronous by nature — but the runtime
          unlocks async superpowers.
        </p>
      </div>

      {/* Body */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          padding: "20px 48px 32px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Left: Synchronous */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Key fact */}
          <div
            style={{
              border: "1px solid rgba(56,189,248,0.18)",
              borderRadius: 8,
              padding: "14px 18px",
              background: "rgba(56,189,248,0.04)",
              display: "flex",
              gap: 14,
              alignItems: "flex-start",
            }}
          >
            <span style={{ fontSize: 28, flexShrink: 0 }}>🧵</span>
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#38bdf8",
                  marginBottom: 4,
                }}
              >
                Single-Threaded & Synchronous
              </div>
              <p
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,0.6)",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                JavaScript has{" "}
                <span style={{ color: "#38bdf8" }}>one Call Stack</span>. It can
                only do{" "}
                <span style={{ color: "#fbbf24" }}>one thing at a time</span>.
                Code runs top-to-bottom, line-by-line. A function must complete
                before the next one starts.
              </p>
            </div>
          </div>

          {/* Toggle examples */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 8,
              overflow: "hidden",
              flex: 1,
            }}
          >
            <div
              style={{
                display: "flex",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {syncIssues.map((s, i) => (
                <button
                  key={s.label}
                  onClick={() => setActiveSync(i)}
                  style={{
                    flex: 1,
                    padding: "9px 10px",
                    background:
                      activeSync === i
                        ? "rgba(255,255,255,0.04)"
                        : "transparent",
                    border: "none",
                    borderBottom:
                      activeSync === i
                        ? `2px solid ${s.color}`
                        : "2px solid transparent",
                    color: activeSync === i ? s.color : "rgba(255,255,255,0.3)",
                    fontSize: 10,
                    cursor: "pointer",
                    letterSpacing: "0.05em",
                    transition: "all 0.2s",
                    fontFamily: "inherit",
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div
              style={{ padding: "14px 16px", background: "rgba(0,0,0,0.4)" }}
            >
              <pre
                style={{
                  fontSize: 11,
                  lineHeight: 1.7,
                  margin: "0 0 12px",
                  color: "rgba(255,255,255,0.55)",
                  background: "rgba(0,0,0,0.4)",
                  padding: "10px 12px",
                  borderRadius: 6,
                  border: "1px solid rgba(255,255,255,0.06)",
                  overflow: "auto",
                }}
              >
                {syncIssues[activeSync].code}
              </pre>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: "0.12em",
                  color: "rgba(255,255,255,0.2)",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                Output
              </div>
              {syncIssues[activeSync].output.map((line, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: 11,
                    color: syncIssues[activeSync].color,
                    padding: "2px 0",
                  }}
                >
                  {">"} {line}
                </div>
              ))}
            </div>
          </div>

          {/* The problem */}
          <div
            style={{
              border: "1px solid rgba(255,87,87,0.18)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(255,87,87,0.04)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.15em",
                color: "#ff5757",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              ⚠ The Problem
            </div>
            <p
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              If JS is purely synchronous, how can it do{" "}
              <em>network requests, timers, and file I/O</em> without completely
              blocking? The answer is: it{" "}
              <span style={{ color: "#fbbf24" }}>
                hands those tasks to the runtime
              </span>
              .
            </p>
          </div>
        </div>

        {/* Right: Runtime APIs */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              border: "1px solid rgba(167,139,250,0.18)",
              borderRadius: 8,
              padding: "14px 18px",
              background: "rgba(167,139,250,0.04)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.15em",
                color: "#a78bfa",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              The Solution: Runtime APIs
            </div>
            <p
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              The <span style={{ color: "#a78bfa" }}>runtime environment</span>{" "}
              (Browser/Node) provides{" "}
              <span style={{ color: "#34d399" }}>Host APIs</span> that run{" "}
              <em>outside</em> the JS engine — in separate threads managed by
              C++ under the hood. When they finish, they push callbacks to a
              queue for the Event Loop to pick up.
            </p>
          </div>

          {/* The flow diagram */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(255,255,255,0.01)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.15em",
                color: "rgba(255,255,255,0.2)",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              How Async Works
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                flexWrap: "wrap",
              }}
            >
              {[
                {
                  label: "JS Engine",
                  sub: "starts the task",
                  color: "#f472b6",
                },
                { arrow: "→" },
                {
                  label: "Host API",
                  sub: "handles it async",
                  color: "#34d399",
                },
                { arrow: "→" },
                { label: "Queue", sub: "callback waiting", color: "#818cf8" },
                { arrow: "→" },
                { label: "Event Loop", sub: "picks it up", color: "#fbbf24" },
                { arrow: "→" },
                {
                  label: "Call Stack",
                  sub: "executes callback",
                  color: "#38bdf8",
                },
              ].map((item: any, i) =>
                item.arrow ? (
                  <span
                    key={i}
                    style={{ color: "rgba(255,255,255,0.2)", fontSize: 14 }}
                  >
                    {item.arrow}
                  </span>
                ) : (
                  <div
                    key={i}
                    style={{
                      padding: "6px 10px",
                      background: `rgba(${hexRgb(item.color)},0.08)`,
                      border: `1px solid rgba(${hexRgb(item.color)},0.25)`,
                      borderRadius: 5,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: item.color,
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{ fontSize: 9, color: "rgba(255,255,255,0.3)" }}
                    >
                      {item.sub}
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>

          {/* API grid */}
          <div
            style={{
              flex: 1,
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(255,255,255,0.01)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.15em",
                color: "rgba(255,255,255,0.2)",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Async Runtime APIs — click to explore
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
              }}
            >
              {asyncApis.map((api) => (
                <div
                  key={api.name}
                  onClick={() =>
                    setActiveApi(activeApi === api.name ? null : api.name)
                  }
                  style={{
                    border: `1px solid ${activeApi === api.name ? api.color : "rgba(255,255,255,0.07)"}`,
                    borderRadius: 6,
                    padding: "10px 12px",
                    cursor: "pointer",
                    background:
                      activeApi === api.name
                        ? `rgba(${hexRgb(api.color)},0.08)`
                        : "rgba(0,0,0,0.2)",
                    transition: "all 0.2s",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      marginBottom: activeApi === api.name ? 6 : 0,
                    }}
                  >
                    <span style={{ fontSize: 16 }}>{api.icon}</span>
                    <div>
                      <div
                        style={{
                          fontSize: 10,
                          fontWeight: 700,
                          color:
                            activeApi === api.name
                              ? api.color
                              : "rgba(255,255,255,0.6)",
                        }}
                      >
                        {api.name}
                      </div>
                      <div
                        style={{ fontSize: 9, color: "rgba(255,255,255,0.25)" }}
                      >
                        {api.category}
                      </div>
                    </div>
                  </div>
                  {activeApi === api.name && (
                    <>
                      <p
                        style={{
                          fontSize: 10,
                          color: "rgba(255,255,255,0.5)",
                          lineHeight: 1.6,
                          margin: "0 0 6px",
                        }}
                      >
                        {api.desc}
                      </p>
                      <code
                        style={{
                          fontSize: 9,
                          color: api.color,
                          background: "rgba(0,0,0,0.4)",
                          padding: "3px 6px",
                          borderRadius: 3,
                          display: "block",
                        }}
                      >
                        {api.example}
                      </code>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          padding: "0 48px 16px",
          display: "flex",
          justifyContent: "space-between",
          paddingTop: 12,
          borderTop: "1px solid rgba(255,255,255,0.04)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontSize: 9,
            color: "rgba(255,255,255,0.12)",
            letterSpacing: "0.12em",
          }}
        >
          JS RUNTIME INTERNALS
        </span>
        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.12)" }}>
          05 / 07
        </span>
      </div>
    </div>
  );
}

function hexRgb(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16),
    g = parseInt(hex.slice(3, 5), 16),
    b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}
