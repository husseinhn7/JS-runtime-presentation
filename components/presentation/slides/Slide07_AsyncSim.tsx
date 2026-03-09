"use client";
import { useState, useEffect, useRef } from "react";

const experiments = [
  {
    name: "Promises",
    desc: "How Promises flow through microtask queue",
    color: "#a78bfa",
    code: `console.log("1: Sync");
Promise.resolve()
  .then(() => console.log("2: Promise 1"))
  .then(() => console.log("3: Promise 2"));
setTimeout(() => console.log("4: Timeout"), 0);
console.log("5: End Sync");`,
    output: [
      "1: Sync",
      "5: End Sync",
      "2: Promise 1",
      "3: Promise 2",
      "4: Timeout",
    ],
    explanation:
      "All synchronous code runs first. Then all microtasks (promises) run. Finally, macrotasks (setTimeout) run.",
  },
  {
    name: "Async/Await",
    desc: "await pauses execution, returns control to event loop",
    color: "#f472b6",
    code: `async function asyncFunc() {
  console.log("2: Inside async");
  await Promise.resolve();
  console.log("4: After await");
}
console.log("1: Before async");
asyncFunc();
console.log("3: After function call");`,
    output: [
      "1: Before async",
      "2: Inside async",
      "3: After function call",
      "4: After await",
    ],
    explanation:
      "await is syntactic sugar for .then(). After await, execution returns control to the event loop before continuing.",
  },
  {
    name: "Mixed: Promises + setTimeout",
    desc: "Microtasks always beat macrotasks",
    color: "#34d399",
    code: `setTimeout(() => console.log("1: T-out 1"), 0);
Promise.resolve()
  .then(() => {
    console.log("2: Micro-task");
    setTimeout(() => console.log("3: T-out 2"), 0);
  });
console.log("4: Sync");`,
    output: ["4: Sync", "2: Micro-task", "1: T-out 1", "3: T-out 2"],
    explanation:
      "Sync runs first. Then microtasks run (even though setTimeout was called first!). Then macrotasks run in order.",
  },
];

export default function Slide07_AsyncSim() {
  const [active, setActive] = useState(0);
  const [executing, setExecuting] = useState(false);
  const [executed, setExecuted] = useState<string[]>([]);
  const [speed, setSpeed] = useState(300);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const exp = experiments[active];

  function runExperiment() {
    setExecuting(true);
    setExecuted([]);
    let outputIdx = 0;

    const runNext = () => {
      if (outputIdx < exp.output.length) {
        setExecuted((prev) => [...prev, exp.output[outputIdx]]);
        outputIdx++;
        timeoutRef.current = setTimeout(runNext, speed);
      } else {
        setExecuting(false);
      }
    };

    timeoutRef.current = setTimeout(runNext, speed);
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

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
              color: "#a78bfa",
              border: "1px solid rgba(167,139,250,0.3)",
              padding: "3px 10px",
              borderRadius: 2,
              textTransform: "uppercase",
            }}
          >
            Section 07
          </span>
          <span style={{ color: "rgba(255,255,255,0.12)", fontSize: 11 }}>
            // async-experiments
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
          Async Simulation{" "}
          <span style={{ color: "rgba(255,255,255,0.2)" }}>Lab</span>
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
          Run live experiments to see how code executes through the event loop.
        </p>
      </div>

      {/* Body */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 18,
          padding: "20px 48px 24px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Left: Code */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Tabs */}
          <div
            style={{
              display: "flex",
              gap: 6,
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              paddingBottom: 12,
            }}
          >
            {experiments.map((e, i) => (
              <button
                key={e.name}
                onClick={() => {
                  setActive(i);
                  setExecuted([]);
                  setExecuting(false);
                }}
                style={{
                  padding: "7px 12px",
                  borderRadius: 0,
                  borderBottom: `2px solid ${active === i ? e.color : "transparent"}`,
                  background: "transparent",
                  color: active === i ? e.color : "rgba(255,255,255,0.3)",
                  fontSize: 11,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  fontFamily: "inherit",
                  letterSpacing: "0.04em",
                }}
              >
                {e.name}
              </button>
            ))}
          </div>

          {/* Code display */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 8,
              padding: "12px 14px",
              background: "rgba(0,0,0,0.4)",
              overflow: "auto",
              flex: 1,
            }}
          >
            <pre
              style={{
                fontSize: 11,
                lineHeight: 1.7,
                margin: 0,
                color: "rgba(255,255,255,0.55)",
              }}
            >
              {exp.code}
            </pre>
          </div>

          {/* Description */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8,
              padding: "10px 12px",
              background: "rgba(255,255,255,0.01)",
            }}
          >
            <div
              style={{
                fontSize: 9,
                letterSpacing: "0.12em",
                color: "rgba(255,255,255,0.2)",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              What happens?
            </div>
            <p
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              {exp.explanation}
            </p>
          </div>

          {/* Controls */}
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}
          >
            <button
              onClick={() => {
                setExecuted([]);
                setExecuting(false);
              }}
              disabled={executed.length === 0}
              style={{
                padding: "9px 12px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 6,
                color:
                  executed.length === 0
                    ? "rgba(255,255,255,0.2)"
                    : "rgba(255,255,255,0.4)",
                cursor: executed.length === 0 ? "not-allowed" : "pointer",
                fontSize: 11,
                fontFamily: "inherit",
              }}
            >
              Clear
            </button>
            <button
              onClick={runExperiment}
              disabled={executing}
              style={{
                padding: "9px 12px",
                background: executing
                  ? "rgba(167,139,250,0.06)"
                  : "rgba(167,139,250,0.1)",
                border: `1px solid ${executing ? "rgba(167,139,250,0.2)" : "rgba(167,139,250,0.4)"}`,
                borderRadius: 6,
                color: "#a78bfa",
                cursor: executing ? "not-allowed" : "pointer",
                fontSize: 11,
                fontWeight: 700,
                fontFamily: "inherit",
              }}
            >
              {executing ? "Running..." : "▶ Run"}
            </button>
          </div>

          {/* Speed control */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 6,
              padding: "10px 12px",
              background: "rgba(255,255,255,0.01)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <span
                style={{
                  fontSize: 9,
                  letterSpacing: "0.12em",
                  color: "rgba(255,255,255,0.2)",
                  textTransform: "uppercase",
                }}
              >
                Speed
              </span>
              <span style={{ fontSize: 10, color: "rgba(255,255,255,0.3)" }}>
                {Math.round((1000 - speed) / (10 - 1))}%
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="1000"
              value={speed}
              onChange={(e) => setSpeed(parseInt(e.target.value))}
              style={{
                width: "100%",
                cursor: "pointer",
                accentColor: "#a78bfa",
              }}
            />
          </div>
        </div>

        {/* Right: Output visualization */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Output console */}
          <div
            style={{
              border: "1px solid rgba(167,139,250,0.18)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(167,139,250,0.04)",
              flex: 1,
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.15em",
                color: "#a78bfa",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Console Output
            </div>
            <div
              style={{
                background: "rgba(0,0,0,0.4)",
                borderRadius: 6,
                padding: "12px 14px",
                minHeight: 200,
                fontFamily: "'JetBrains Mono',monospace",
              }}
            >
              {executed.length === 0 ? (
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.15)" }}>
                  &gt; _
                </div>
              ) : (
                executed.map((line, i) => (
                  <div
                    key={i}
                    style={{
                      fontSize: 12,
                      color: "#34d399",
                      marginBottom: 4,
                      animation: "slideIn 0.3s ease-out",
                    }}
                  >
                    {">"} {line}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Event loop explanation cards */}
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
                marginBottom: 10,
              }}
            >
              Event Loop Flow
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                {
                  step: 1,
                  label: "Call Stack",
                  color: "#f472b6",
                  icon: "📚",
                  desc: "Sync code executes first",
                },
                {
                  step: 2,
                  label: "Microtask Queue",
                  color: "#a78bfa",
                  icon: "🎯",
                  desc: "Promises drain completely",
                },
                {
                  step: 3,
                  label: "Render (if needed)",
                  color: "#34d399",
                  icon: "🎨",
                  desc: "Browser updates DOM",
                },
                {
                  step: 4,
                  label: "Macrotask Queue",
                  color: "#fb923c",
                  icon: "⏱",
                  desc: "One setTimeout at a time",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "flex-start",
                    padding: "8px 10px",
                    background: `rgba(${hexRgb(item.color)},0.05)`,
                    borderRadius: 5,
                    border: `1px solid rgba(${hexRgb(item.color)},0.15)`,
                  }}
                >
                  <span style={{ fontSize: 14, marginTop: 2 }}>
                    {item.icon}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: item.color,
                      }}
                    >
                      {item.step}. {item.label}
                    </div>
                    <div
                      style={{ fontSize: 9, color: "rgba(255,255,255,0.4)" }}
                    >
                      {item.desc}
                    </div>
                  </div>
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
          07 / 07
        </span>
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

function hexRgb(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16),
    g = parseInt(hex.slice(3, 5), 16),
    b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}
