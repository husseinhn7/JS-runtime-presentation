"use client";
import { useState } from "react";

const lifoSteps = [
  {
    action: "push",
    fn: "main()",
    color: "#fbbf24",
    desc: "main() is called — pushed onto the stack",
  },
  {
    action: "push",
    fn: "add(5, 10)",
    color: "#f472b6",
    desc: "add() is called inside main() — pushed on top",
  },
  {
    action: "push",
    fn: "multiply(2, 3)",
    color: "#34d399",
    desc: "multiply() is called inside add() — pushed on top",
  },
  {
    action: "pop",
    fn: "multiply(2, 3)",
    color: "#34d399",
    desc: "multiply() returns 6 — popped off (LIFO: last in, first out)",
  },
  {
    action: "pop",
    fn: "add(5, 10)",
    color: "#f472b6",
    desc: "add() returns 21 — popped off",
  },
  {
    action: "pop",
    fn: "main()",
    color: "#fbbf24",
    desc: "main() returns — stack is now empty",
  },
];

export default function Slide02_CallStack() {
  const [step, setStep] = useState(0);

  const stack: typeof lifoSteps = [];
  for (let i = 0; i <= step; i++) {
    const s = lifoSteps[i];
    if (s.action === "push") stack.push(s);
    else stack.pop();
  }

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
          top: -150,
          left: "30%",
          width: 600,
          height: 300,
          background:
            "radial-gradient(ellipse,rgba(244,114,182,0.05) 0%,transparent 70%)",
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
              color: "#f472b6",
              border: "1px solid rgba(244,114,182,0.3)",
              padding: "3px 10px",
              borderRadius: 2,
              textTransform: "uppercase",
            }}
          >
            Section 02
          </span>
          <span style={{ color: "rgba(255,255,255,0.12)", fontSize: 11 }}>
            // call-stack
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
          The{" "}
          <span
            style={{
              background: "linear-gradient(90deg,#f472b6,#818cf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Call Stack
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
          A data structure that tracks where the JavaScript engine is in code
          execution.
        </p>
      </div>

      {/* Body */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 20,
          padding: "20px 48px 24px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Col 1: Explanation */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              border: "1px solid rgba(244,114,182,0.18)",
              borderRadius: 8,
              padding: "16px 18px",
              background: "rgba(244,114,182,0.04)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.18em",
                color: "#f472b6",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              What is it?
            </div>
            <p
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              The <span style={{ color: "#f472b6" }}>Call Stack</span> is a{" "}
              <span style={{ color: "#fbbf24" }}>LIFO</span> (Last In, First
              Out) data structure. It records every function that is currently
              running. When a function is called, it's <em>pushed</em> on top.
              When it returns, it's <em>popped</em> off.
            </p>
          </div>

          <div
            style={{
              border: "1px solid rgba(251,191,36,0.18)",
              borderRadius: 8,
              padding: "16px 18px",
              background: "rgba(251,191,36,0.04)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.18em",
                color: "#fbbf24",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              LIFO Principle
            </div>
            {/* Visual LIFO */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                marginBottom: 10,
              }}
            >
              {["C — last in, first out ↑", "B", "A — first in, last out"].map(
                (label, i) => (
                  <div
                    key={label}
                    style={{
                      padding: "6px 10px",
                      borderRadius: 4,
                      background: `rgba(251,191,36,${0.04 + i * 0.03})`,
                      border: `1px solid rgba(251,191,36,${0.15 + i * 0.08})`,
                      fontSize: 11,
                      color: `rgba(255,255,255,${0.4 + i * 0.2})`,
                    }}
                  >
                    {label}
                  </div>
                ),
              )}
            </div>
            <p
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.45)",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              Think of a stack of plates — you can only add or remove from the
              top.
            </p>
          </div>

          <div
            style={{
              border: "1px solid rgba(129,140,248,0.18)",
              borderRadius: 8,
              padding: "16px 18px",
              background: "rgba(129,140,248,0.04)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.18em",
                color: "#818cf8",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Execution Context
            </div>
            <p
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              Each entry on the stack is an{" "}
              <span style={{ color: "#818cf8" }}>Execution Context</span> — a
              wrapper holding everything about the function's current state:
              variables, <code style={{ color: "#f472b6" }}>this</code>, and the
              scope chain.
            </p>
          </div>

          <div
            style={{
              border: "1px solid rgba(255,87,87,0.2)",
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
              ⚠ Stack Overflow
            </div>
            <p
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              If functions call each other recursively without a base case, the
              stack fills up and throws a{" "}
              <code style={{ color: "#ff5757" }}>
                RangeError: Maximum call stack size exceeded
              </code>
              .
            </p>
          </div>
        </div>

        {/* Col 2: Live LIFO demo */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(255,255,255,0.015)",
              flex: 1,
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.25)",
                textTransform: "uppercase",
                marginBottom: 14,
              }}
            >
              Call Stack — Step {step + 1}/{lifoSteps.length}
            </div>

            {/* Stack visualization */}
            <div
              style={{
                display: "flex",
                flexDirection: "column-reverse",
                gap: 6,
                minHeight: 200,
                justifyContent: "flex-start",
                marginBottom: 16,
              }}
            >
              {stack.length === 0 ? (
                <div
                  style={{
                    border: "1px dashed rgba(255,255,255,0.1)",
                    borderRadius: 6,
                    padding: "16px",
                    textAlign: "center",
                    color: "rgba(255,255,255,0.2)",
                    fontSize: 12,
                  }}
                >
                  — empty —
                </div>
              ) : (
                stack.map((s, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "10px 14px",
                      borderRadius: 6,
                      background: `rgba(${hexRgb(s.color)},0.1)`,
                      border: `1px solid rgba(${hexRgb(s.color)},${i === stack.length - 1 ? 0.8 : 0.3})`,
                      boxShadow:
                        i === stack.length - 1
                          ? `0 0 14px rgba(${hexRgb(s.color)},0.3)`
                          : "none",
                      transition: "all 0.3s",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        color:
                          i === stack.length - 1
                            ? s.color
                            : "rgba(255,255,255,0.6)",
                        fontWeight: i === stack.length - 1 ? 700 : 400,
                      }}
                    >
                      {s.fn}
                    </span>
                    {i === stack.length - 1 && (
                      <span
                        style={{
                          fontSize: 9,
                          color: s.color,
                          letterSpacing: "0.1em",
                        }}
                      >
                        ← TOP
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Step description */}
            <div
              style={{
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 6,
                padding: "10px 12px",
                background: "rgba(0,0,0,0.3)",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: "rgba(255,255,255,0.3)",
                  marginBottom: 4,
                  letterSpacing: "0.1em",
                }}
              >
                CURRENT ACTION
              </div>
              <div
                style={{
                  fontSize: 12,
                  color:
                    lifoSteps[step].action === "push"
                      ? lifoSteps[step].color
                      : "#ff8a8a",
                  lineHeight: 1.6,
                }}
              >
                <span style={{ fontWeight: 700 }}>
                  {lifoSteps[step].action.toUpperCase()}
                </span>{" "}
                — {lifoSteps[step].desc}
              </div>
            </div>

            {/* Controls */}
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button
                onClick={() => setStep(Math.max(0, step - 1))}
                style={{
                  flex: 1,
                  padding: "8px",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 6,
                  color: "rgba(255,255,255,0.6)",
                  cursor: "pointer",
                  fontSize: 12,
                }}
              >
                ← Prev
              </button>
              <button
                onClick={() => setStep(0)}
                style={{
                  padding: "8px 14px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 6,
                  color: "rgba(255,255,255,0.3)",
                  cursor: "pointer",
                  fontSize: 12,
                }}
              >
                ↺
              </button>
              <button
                onClick={() =>
                  setStep(Math.min(lifoSteps.length - 1, step + 1))
                }
                style={{
                  flex: 1,
                  padding: "8px",
                  background: "rgba(244,114,182,0.1)",
                  border: "1px solid rgba(244,114,182,0.3)",
                  borderRadius: 6,
                  color: "#f472b6",
                  cursor: "pointer",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                Next →
              </button>
            </div>
          </div>
        </div>

        {/* Col 3: Code + steps */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(0,0,0,0.4)",
              flex: 1,
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.25)",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Code
            </div>
            <pre
              style={{
                fontSize: 11,
                lineHeight: 1.8,
                margin: 0,
                color: "rgba(255,255,255,0.6)",
                overflow: "auto",
              }}
            >{`function multiply(a, b) {
  return a * b;       // ← returns 6
}

function add(x, y) {
  const r = multiply(2, 3);
  return x + y + r;  // ← returns 21
}

function main() {
  const sum = add(5, 10);
  console.log(sum);   // ← 21
}

main();`}</pre>
          </div>

          {/* Steps list */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8,
              padding: "12px 14px",
              background: "rgba(255,255,255,0.01)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.2)",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              All Steps
            </div>
            {lifoSteps.map((s, i) => (
              <div
                key={i}
                onClick={() => setStep(i)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "5px 6px",
                  borderRadius: 4,
                  cursor: "pointer",
                  background:
                    i === step ? "rgba(255,255,255,0.05)" : "transparent",
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: i <= step ? s.color : "rgba(255,255,255,0.1)",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: 10,
                    color: i === step ? s.color : "rgba(255,255,255,0.3)",
                  }}
                >
                  {s.action === "push" ? "↑ push" : "↓ pop"} {s.fn}
                </span>
              </div>
            ))}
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
          02 / 07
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
