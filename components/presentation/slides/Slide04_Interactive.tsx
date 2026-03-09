"use client";
import { useState, useEffect, useRef } from "react";

const CODE_LINES = [
  { id: 0, text: "function multiply(a, b) {", indent: 0 },
  { id: 1, text: "  return a * b;", indent: 1 },
  { id: 2, text: "}", indent: 0 },
  { id: 3, text: "", indent: 0 },
  { id: 4, text: "function add(x, y) {", indent: 0 },
  { id: 5, text: "  const result = multiply(2, 3);", indent: 1 },
  { id: 6, text: "  return x + y + result;", indent: 1 },
  { id: 7, text: "}", indent: 0 },
  { id: 8, text: "", indent: 0 },
  { id: 9, text: "function main() {", indent: 0 },
  { id: 10, text: "  const sum = add(5, 10);", indent: 1 },
  { id: 11, text: "  console.log(sum);", indent: 1 },
  { id: 12, text: "}", indent: 0 },
  { id: 13, text: "", indent: 0 },
  { id: 14, text: "main();", indent: 0 },
];

const STEPS = [
  {
    desc: "main() is invoked at line 14",
    highlight: [14, 9],
    stack: [{ fn: "main()", color: "#fbbf24", vars: ["sum → undefined"] }],
    console: [],
    action: "push",
    target: "main()",
  },
  {
    desc: "Inside main(), add(5, 10) is called",
    highlight: [10, 4],
    stack: [
      { fn: "main()", color: "#fbbf24", vars: ["sum → undefined"] },
      {
        fn: "add(5, 10)",
        color: "#f472b6",
        vars: ["x → 5", "y → 10", "result → undefined"],
      },
    ],
    console: [],
    action: "push",
    target: "add(5, 10)",
  },
  {
    desc: "Inside add(), multiply(2, 3) is called",
    highlight: [5, 0],
    stack: [
      { fn: "main()", color: "#fbbf24", vars: ["sum → undefined"] },
      {
        fn: "add(5, 10)",
        color: "#f472b6",
        vars: ["x → 5", "y → 10", "result → undefined"],
      },
      { fn: "multiply(2, 3)", color: "#34d399", vars: ["a → 2", "b → 3"] },
    ],
    console: [],
    action: "push",
    target: "multiply(2, 3)",
  },
  {
    desc: "multiply() returns 6 — Execution Context destroyed (Garbage Collected)",
    highlight: [1],
    stack: [
      { fn: "main()", color: "#fbbf24", vars: ["sum → undefined"] },
      {
        fn: "add(5, 10)",
        color: "#f472b6",
        vars: ["x → 5", "y → 10", "result → 6"],
      },
    ],
    console: [],
    action: "pop",
    target: "multiply(2, 3)",
    gcMessage: "Execution Context destroyed (Garbage Collected)",
  },
  {
    desc: "add() returns 5 + 10 + 6 = 21 — Execution Context destroyed (Garbage Collected)",
    highlight: [6],
    stack: [{ fn: "main()", color: "#fbbf24", vars: ["sum → 21"] }],
    console: [],
    action: "pop",
    target: "add(5, 10)",
    gcMessage: "Execution Context destroyed (Garbage Collected)",
  },
  {
    desc: "console.log(21) executes",
    highlight: [11],
    stack: [
      { fn: "main()", color: "#fbbf24", vars: ["sum → 21"] },
      { fn: "console.log(21)", color: "#38bdf8", vars: [] },
    ],
    console: ["21"],
    action: "push",
    target: "console.log(21)",
  },
  {
    desc: "console.log() returns — Execution Context destroyed",
    highlight: [11],
    stack: [{ fn: "main()", color: "#fbbf24", vars: ["sum → 21"] }],
    console: ["21"],
    action: "pop",
    target: "console.log(21)",
    gcMessage: "Execution Context destroyed (Garbage Collected)",
  },
  {
    desc: "main() returns — Call Stack is now empty! 🎉",
    highlight: [12],
    stack: [],
    console: ["21"],
    action: "pop",
    target: "main()",
    gcMessage: "Execution Context destroyed (Garbage Collected)",
  },
];

export default function Slide04_Interactive() {
  const [step, setStep] = useState(0);
  const [isAuto, setIsAuto] = useState(false);
  const [gcMsg, setGcMsg] = useState<string | null>(null);
  const autoRef = useRef<NodeJS.Timeout | null>(null);

  const current = STEPS[step];

  function goNext() {
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
      if (STEPS[step + 1]?.gcMessage) {
        setGcMsg(STEPS[step + 1].gcMessage as string);
        setTimeout(() => setGcMsg(null), 1500);
      }
    } else {
      setIsAuto(false);
    }
  }

  function goPrev() {
    setIsAuto(false);
    setStep((s) => Math.max(0, s - 1));
  }

  function reset() {
    setIsAuto(false);
    setStep(0);
    setGcMsg(null);
  }

  useEffect(() => {
    if (isAuto) {
      autoRef.current = setInterval(() => {
        setStep((s) => {
          if (s < STEPS.length - 1) {
            const next = s + 1;
            if (STEPS[next]?.gcMessage) {
              setGcMsg(STEPS[next].gcMessage);
              setTimeout(() => setGcMsg(null), 1400);
            }
            return next;
          } else {
            setIsAuto(false);
            clearInterval(autoRef.current!);
            return s;
          }
        });
      }, 1300);
    } else {
      clearInterval(autoRef.current!);
    }
    return () => clearInterval(autoRef.current!);
  }, [isAuto]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#060609",
        color: "#e2e8f0",
        width: "100%",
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

      {/* GC Toast */}
      {gcMsg && (
        <div
          style={{
            position: "fixed",
            top: 24,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 100,
            background: "rgba(255,87,87,0.15)",
            border: "1px solid rgba(255,87,87,0.5)",
            borderRadius: 8,
            padding: "10px 20px",
            fontSize: 12,
            color: "#ff8a8a",
            boxShadow: "0 0 24px rgba(255,87,87,0.2)",
            backdropFilter: "blur(10px)",
            animation: "fadeIn 0.2s ease",
          }}
        >
          🗑 {gcMsg}
        </div>
      )}

      {/* Header */}
      <div style={{ padding: "24px 48px 0", position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 6,
          }}
        >
          <span
            style={{
              fontSize: 10,
              letterSpacing: "0.2em",
              color: "#34d399",
              border: "1px solid rgba(52,211,153,0.3)",
              padding: "3px 10px",
              borderRadius: 2,
              textTransform: "uppercase",
            }}
          >
            Section 04
          </span>
          <span style={{ color: "rgba(255,255,255,0.12)", fontSize: 11 }}>
            // interactive-simulation
          </span>
          <span
            style={{
              marginLeft: "auto",
              fontSize: 11,
              color: "rgba(255,255,255,0.25)",
            }}
          >
            Step {step + 1} / {STEPS.length}
          </span>
        </div>
        <h1
          style={{
            fontSize: "clamp(22px,3vw,38px)",
            fontWeight: 800,
            margin: "0 0 6px",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          Call Stack{" "}
          <span
            style={{
              background: "linear-gradient(90deg,#34d399,#38bdf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Simulation
          </span>
        </h1>
        {/* Progress */}
        <div
          style={{
            height: 2,
            background: "rgba(255,255,255,0.05)",
            borderRadius: 1,
            overflow: "hidden",
            maxWidth: 400,
            marginTop: 6,
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${((step + 1) / STEPS.length) * 100}%`,
              background: "linear-gradient(90deg,#34d399,#38bdf8)",
              transition: "width 0.4s",
              borderRadius: 1,
            }}
          />
        </div>
      </div>

      {/* 3 columns */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr 0.8fr",
          gap: 16,
          padding: "14px 48px 12px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Col 1: Code */}
        <div
          style={{
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 8,
            overflow: "hidden",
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
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#ff5f57",
                display: "inline-block",
              }}
            />
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#febc2e",
                display: "inline-block",
              }}
            />
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#28c840",
                display: "inline-block",
              }}
            />
            <span style={{ marginLeft: 6 }}>simulation.js</span>
          </div>
          <div
            style={{
              flex: 1,
              padding: "12px 0",
              background: "rgba(0,0,0,0.5)",
              overflow: "auto",
            }}
          >
            {CODE_LINES.map((line) => {
              const isHighlighted = current.highlight.includes(line.id);
              return (
                <div
                  key={line.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0,
                    background: isHighlighted
                      ? "rgba(52,211,153,0.1)"
                      : "transparent",
                    borderLeft: isHighlighted
                      ? "2px solid #34d399"
                      : "2px solid transparent",
                    transition: "all 0.3s",
                    padding: "1px 0",
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      color: "rgba(255,255,255,0.15)",
                      minWidth: 32,
                      textAlign: "right",
                      paddingRight: 14,
                      userSelect: "none",
                    }}
                  >
                    {line.id + 1}
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      lineHeight: 1.7,
                      color: isHighlighted
                        ? "#34d399"
                        : "rgba(255,255,255,0.5)",
                      fontWeight: isHighlighted ? 700 : 400,
                      transition: "all 0.3s",
                    }}
                  >
                    {line.text || "\u00A0"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Col 2: Call Stack */}
        <div
          style={{
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 8,
            overflow: "hidden",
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
            Call Stack
          </div>
          <div
            style={{
              flex: 1,
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: 6,
              background: "rgba(0,0,0,0.3)",
            }}
          >
            {/* Stack top label */}
            <div
              style={{
                fontSize: 9,
                color: "rgba(255,255,255,0.15)",
                letterSpacing: "0.1em",
                marginBottom: 2,
              }}
            >
              ↑ TOP
            </div>

            {/* Frames — display reversed so top is at top */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                flex: 1,
              }}
            >
              {[...current.stack].reverse().map((frame, i) => (
                <div
                  key={frame.fn + i}
                  style={{
                    border: `1px solid rgba(${hexRgb(frame.color)},${i === 0 ? 0.7 : 0.25})`,
                    borderRadius: 6,
                    padding: "8px 12px",
                    background: `rgba(${hexRgb(frame.color)},${i === 0 ? 0.12 : 0.05})`,
                    boxShadow:
                      i === 0
                        ? `0 0 14px rgba(${hexRgb(frame.color)},0.25)`
                        : "none",
                    transition: "all 0.35s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: i === 0 ? frame.color : "rgba(255,255,255,0.45)",
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    {frame.fn}
                    {i === 0 && (
                      <span style={{ fontSize: 9, opacity: 0.7 }}>
                        ← executing
                      </span>
                    )}
                  </span>
                </div>
              ))}

              {current.stack.length === 0 && (
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px dashed rgba(255,255,255,0.08)",
                    borderRadius: 6,
                    color: "rgba(255,255,255,0.2)",
                    fontSize: 12,
                  }}
                >
                  — empty —<br />
                  <span style={{ fontSize: 10 }}>✅ execution complete</span>
                </div>
              )}
            </div>

            <div
              style={{
                fontSize: 9,
                color: "rgba(255,255,255,0.15)",
                letterSpacing: "0.1em",
              }}
            >
              ↓ BOTTOM
            </div>
          </div>

          {/* Step description */}
          <div
            style={{
              padding: "10px 12px",
              background: "rgba(0,0,0,0.4)",
              borderTop: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: current.action === "push" ? "#34d399" : "#ff8a8a",
                lineHeight: 1.55,
              }}
            >
              <span style={{ fontWeight: 700 }}>
                {current.action === "push" ? "▲ PUSH" : "▼ POP"}
              </span>
              {" — "}
              {current.desc}
            </div>
          </div>
        </div>

        {/* Col 3: Console + Controls */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Console */}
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
                padding: "10px 14px",
                background: "rgba(255,255,255,0.03)",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                fontSize: 10,
                letterSpacing: "0.15em",
                color: "rgba(255,255,255,0.3)",
                textTransform: "uppercase",
              }}
            >
              Console Output
            </div>
            <div
              style={{
                padding: "10px 12px",
                minHeight: 80,
                background: "rgba(0,0,0,0.5)",
              }}
            >
              {current.console.length === 0 ? (
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.15)" }}>
                  {">"} _
                </div>
              ) : (
                current.console.map((line, i) => (
                  <div
                    key={i}
                    style={{ fontSize: 12, color: "#34d399", marginBottom: 4 }}
                  >
                    {">"} {line}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Step list */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8,
              padding: "10px 12px",
              background: "rgba(255,255,255,0.01)",
              flex: 1,
              overflow: "auto",
            }}
          >
            <div
              style={{
                fontSize: 9,
                letterSpacing: "0.15em",
                color: "rgba(255,255,255,0.2)",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Steps
            </div>
            {STEPS.map((s, i) => (
              <div
                key={i}
                onClick={() => setStep(i)}
                style={{
                  display: "flex",
                  gap: 6,
                  alignItems: "flex-start",
                  marginBottom: 5,
                  cursor: "pointer",
                  opacity: i === step ? 1 : i < step ? 0.5 : 0.25,
                }}
              >
                <div
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: s.action === "push" ? "#34d399" : "#ff8a8a",
                    marginTop: 4,
                    flexShrink: 0,
                    boxShadow:
                      i === step
                        ? `0 0 6px ${s.action === "push" ? "#34d399" : "#ff8a8a"}`
                        : "none",
                  }}
                />
                <span
                  style={{
                    fontSize: 9,
                    color:
                      i === step
                        ? "rgba(255,255,255,0.8)"
                        : "rgba(255,255,255,0.4)",
                    lineHeight: 1.4,
                  }}
                >
                  {s.desc}
                </span>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 8,
              padding: "12px",
              background: "rgba(0,0,0,0.3)",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 6,
                marginBottom: 6,
              }}
            >
              <button
                onClick={goPrev}
                disabled={step === 0}
                style={{
                  padding: "8px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 5,
                  color:
                    step === 0
                      ? "rgba(255,255,255,0.2)"
                      : "rgba(255,255,255,0.6)",
                  cursor: step === 0 ? "not-allowed" : "pointer",
                  fontSize: 11,
                  fontFamily: "inherit",
                }}
              >
                ← Prev
              </button>
              <button
                onClick={() => goNext()}
                disabled={step === STEPS.length - 1}
                style={{
                  padding: "8px",
                  background: "rgba(52,211,153,0.1)",
                  border: "1px solid rgba(52,211,153,0.3)",
                  borderRadius: 5,
                  color:
                    step === STEPS.length - 1
                      ? "rgba(255,255,255,0.2)"
                      : "#34d399",
                  cursor: step === STEPS.length - 1 ? "not-allowed" : "pointer",
                  fontSize: 11,
                  fontWeight: 700,
                  fontFamily: "inherit",
                }}
              >
                Next →
              </button>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 6,
              }}
            >
              <button
                onClick={reset}
                style={{
                  padding: "8px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 5,
                  color: "rgba(255,255,255,0.3)",
                  cursor: "pointer",
                  fontSize: 11,
                  fontFamily: "inherit",
                }}
              >
                ↺ Reset
              </button>
              <button
                onClick={() => setIsAuto((a) => !a)}
                style={{
                  padding: "8px",
                  background: isAuto
                    ? "rgba(251,191,36,0.12)"
                    : "rgba(251,191,36,0.06)",
                  border: `1px solid rgba(251,191,36,${isAuto ? 0.5 : 0.2})`,
                  borderRadius: 5,
                  color: "#fbbf24",
                  cursor: "pointer",
                  fontSize: 11,
                  fontFamily: "inherit",
                  fontWeight: isAuto ? 700 : 400,
                }}
              >
                {isAuto ? "⏸ Pause" : "▶ Auto"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          padding: "0 48px 14px",
          display: "flex",
          justifyContent: "space-between",
          paddingTop: 10,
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
          04 / 07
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
