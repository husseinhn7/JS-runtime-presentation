"use client";
import { useState } from "react";

const eventLoopPseudocode = `while (eventLoop.waitForTask()) {
  // 1. Execute synchronous task
  const macrotask = taskQueue.pop();
  execute(macrotask);

  // 2. Drain ALL microtasks
  while (microtaskQueue.hasTasks()) {
    const microtask = microtaskQueue.pop();
    execute(microtask);
  }

  // 3. If needed: Render
  if (isRepaintTime()) {
    doRender();
  }
}`;

const goldenRules = [
  {
    rule: "Microtasks Before Macrotasks",
    color: "#818cf8",
    icon: "🏃",
    desc: "After every macrotask, ALL queued microtasks run before the next macrotask. Even if new microtasks are added during draining, they process immediately.",
    example:
      "setTimeout fires → then all Promises resolve → then next setTimeout",
  },
  {
    rule: "Call Stack Blocks Event Loop",
    color: "#f472b6",
    icon: "🚫",
    desc: "The event loop can't push anything to the Call Stack until it's completely empty. Long-running sync code freezes the entire app.",
    example: "while(true) {} = browser frozen forever",
  },
  {
    rule: "One Macrotask Per Tick",
    color: "#fb923c",
    icon: "1️⃣",
    desc: "Only ONE task from the Task Queue per event loop iteration. Remaining tasks wait. This is what makes setTimeout(f, 0) different from f().",
    example:
      "Two setTimeouts don't run back-to-back; they're separated by rendering",
  },
  {
    rule: "Rendering Happens Between Ticks",
    color: "#34d399",
    icon: "🎨",
    desc: "The browser renders (if needed) after ALL microtasks drain but before the next macrotask. This is why requestAnimationFrame is special.",
    example: "DOM changes → render → then macrotask → then render",
  },
  {
    rule: "Promises Bypass the Task Queue",
    color: "#a78bfa",
    icon: "⚡",
    desc: "Promises skip the Task Queue entirely — their .then() callbacks go straight to the Microtask Queue with highest priority.",
    example: "Promise.resolve().then(f) runs before setTimeout(f, 0)",
  },
  {
    rule: "async/await = Promise Syntax Sugar",
    color: "#38bdf8",
    icon: "🍯",
    desc: "await is just .then() + return control to event loop. The code after await runs as a microtask, not in the same function call.",
    example: "await x makes async stop; later resumes as microtask",
  },
];

export default function Slide09_EventLoop() {
  const [selectedRule, setSelectedRule] = useState(0);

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
          top: 0,
          right: -200,
          width: 600,
          height: 300,
          background:
            "radial-gradient(ellipse,rgba(129,140,248,0.08) 0%,transparent 70%)",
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
              color: "#818cf8",
              border: "1px solid rgba(129,140,248,0.3)",
              padding: "3px 10px",
              borderRadius: 2,
              textTransform: "uppercase",
            }}
          >
            Advanced
          </span>
          <span style={{ color: "rgba(255,255,255,0.12)", fontSize: 11 }}>
            // event-loop-deep-dive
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
          Event Loop{" "}
          <span
            style={{
              background: "linear-gradient(90deg,#818cf8,#a78bfa)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Deep Dive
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
          The algorithm that powers JavaScript's non-blocking async model.
        </p>
      </div>

      {/* Body */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1.2fr",
          gap: 20,
          padding: "20px 48px 24px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Left: Pseudocode */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 8,
              overflow: "hidden",
              flex: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                padding: "10px 14px",
                background: "rgba(255,255,255,0.03)",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                fontSize: 10,
                letterSpacing: "0.15em",
                color: "rgba(255,255,255,0.3)",
                textTransform: "uppercase",
              }}
            >
              Event Loop Algorithm (Pseudocode)
            </div>
            <div
              style={{
                flex: 1,
                padding: "12px 14px",
                background: "rgba(0,0,0,0.4)",
                overflow: "auto",
              }}
            >
              <pre
                style={{
                  fontSize: 10,
                  lineHeight: 1.7,
                  margin: 0,
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                {eventLoopPseudocode}
              </pre>
            </div>
          </div>

          {/* Key concept */}
          <div
            style={{
              border: "1px solid rgba(251,191,36,0.18)",
              borderRadius: 8,
              padding: "12px 14px",
              background: "rgba(251,191,36,0.04)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.12em",
                color: "#fbbf24",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              🔑 The Infinite Loop
            </div>
            <p
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              The event loop runs continuously. Each iteration: grab a
              macrotask, execute it, drain microtasks, render if needed, repeat.
              This loop never exits (until the page closes).
            </p>
          </div>
        </div>

        {/* Right: Golden rules */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Rule selector */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 8,
              maxHeight: 180,
              overflowY: "auto",
            }}
          >
            {goldenRules.map((r, i) => (
              <button
                key={r.rule}
                onClick={() => setSelectedRule(i)}
                style={{
                  padding: "10px 12px",
                  borderRadius: 6,
                  border: `1px solid ${selectedRule === i ? r.color : "rgba(255,255,255,0.06)"}`,
                  background:
                    selectedRule === i
                      ? `rgba(${hexRgb(r.color)},0.08)`
                      : "rgba(255,255,255,0.01)",
                  color: selectedRule === i ? r.color : "rgba(255,255,255,0.4)",
                  cursor: "pointer",
                  fontSize: 10,
                  transition: "all 0.2s",
                  textAlign: "left",
                  fontFamily: "inherit",
                }}
              >
                <div
                  style={{
                    fontWeight: selectedRule === i ? 700 : 400,
                    fontSize: 10,
                  }}
                >
                  {r.icon} {r.rule}
                </div>
              </button>
            ))}
          </div>

          {/* Selected rule detail */}
          {(() => {
            const r = goldenRules[selectedRule];
            return (
              <div
                style={{
                  border: `1px solid rgba(${hexRgb(r.color)},0.25)`,
                  borderRadius: 8,
                  padding: "16px 18px",
                  background: `rgba(${hexRgb(r.color)},0.04)`,
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ fontSize: 16, marginBottom: 6 }}>{r.icon}</div>
                  <h3
                    style={{
                      margin: "0 0 6px",
                      fontSize: 14,
                      fontWeight: 700,
                      color: r.color,
                    }}
                  >
                    {r.rule}
                  </h3>
                  <p
                    style={{
                      fontSize: 12,
                      color: "rgba(255,255,255,0.6)",
                      lineHeight: 1.7,
                      margin: 0,
                    }}
                  >
                    {r.desc}
                  </p>
                </div>

                {/* Example code */}
                <div>
                  <div
                    style={{
                      fontSize: 9,
                      letterSpacing: "0.12em",
                      color: "rgba(255,255,255,0.2)",
                      textTransform: "uppercase",
                      marginBottom: 6,
                    }}
                  >
                    Example
                  </div>
                  <div
                    style={{
                      background: "rgba(0,0,0,0.5)",
                      borderRadius: 5,
                      padding: "8px 12px",
                      border: `1px solid rgba(${hexRgb(r.color)},0.15)`,
                      fontSize: 11,
                      color: `rgba(${hexRgb(r.color)},0.8)`,
                      lineHeight: 1.6,
                      fontStyle: "italic",
                    }}
                  >
                    {r.example}
                  </div>
                </div>

                {/* Tips for this rule */}
                <div
                  style={{
                    padding: "10px 12px",
                    background: `rgba(${hexRgb(r.color)},0.06)`,
                    borderRadius: 5,
                    border: `1px solid rgba(${hexRgb(r.color)},0.12)`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 9,
                      letterSpacing: "0.1em",
                      color: `rgba(${hexRgb(r.color)},0.7)`,
                      textTransform: "uppercase",
                      marginBottom: 4,
                    }}
                  >
                    💡 Pro Tip
                  </div>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: 16,
                      fontSize: 10,
                      color: "rgba(255,255,255,0.5)",
                      lineHeight: 1.6,
                    }}
                  >
                    {selectedRule === 0 && (
                      <>
                        <li>Use this to debug race conditions</li>
                        <li>Promises ALWAYS beat setTimeout</li>
                      </>
                    )}
                    {selectedRule === 1 && (
                      <>
                        <li>Break heavy work into chunks</li>
                        <li>Use requestIdleCallback for offscreen work</li>
                      </>
                    )}
                    {selectedRule === 2 && (
                      <>
                        <li>Why many setTimeouts don't overlap</li>
                        <li>Browser repaints between them</li>
                      </>
                    )}
                    {selectedRule === 3 && (
                      <>
                        <li>Only rendering-related code can use RAF</li>
                        <li>Non-visual work: use macrotasks</li>
                      </>
                    )}
                    {selectedRule === 4 && (
                      <>
                        <li>The fastest async primitive</li>
                        <li>No travel time to other queues</li>
                      </>
                    )}
                    {selectedRule === 5 && (
                      <>
                        <li>Under the hood: compiled to .then()</li>
                        <li>Very slow compared to sync code</li>
                      </>
                    )}
                  </ul>
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Bottom: Quick reference */}
      <div
        style={{
          padding: "12px 48px",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          background: "rgba(0,0,0,0.3)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 14,
            fontSize: 10,
          }}
        >
          {[
            { label: "Fastest Callback", value: "Synchronous (blocking!)" },
            { label: "Fast Async", value: "Promise / async-await (microtask)" },
            { label: "Slower Async", value: "setTimeout (macrotask)" },
            {
              label: "Slowest Async",
              value: "requestIdleCallback (when browser idle)",
            },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 8,
                paddingBottom: 12,
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <span style={{ color: "rgba(255,255,255,0.3)" }}>
                {item.label}
              </span>
              <span
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontWeight: 700,
                  textAlign: "right",
                }}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          padding: "0 48px 14px",
          display: "flex",
          justifyContent: "space-between",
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
          DEEP DIVE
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
