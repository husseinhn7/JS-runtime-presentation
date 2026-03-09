"use client";
import { useState } from "react";

const question = {
  title: "Which code runs first?",
  code: `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");`,
  options: [
    { letter: "A", text: "A, B, C, D" },
    { letter: "B", text: "A, D, B, C" },
    { letter: "C", text: "A, D, C, B", isCorrect: true },
    { letter: "D", text: "A, C, D, B" },
  ],
};

const explanation = {
  steps: [
    {
      line: 'console.log("A")',
      output: "A",
      reason: "Synchronous code runs first",
      color: "#f472b6",
    },
    {
      line: "setTimeout(..., 0)",
      output: "→ pushed to Task Queue",
      reason: "setTimeout callback goes to macrotask queue (NOT executed yet)",
      color: "#fb923c",
    },
    {
      line: "Promise.resolve().then(...)",
      output: "→ pushed to Microtask Queue",
      reason: "Promise .then() goes to microtask queue (NOT executed yet)",
      color: "#818cf8",
    },
    {
      line: 'console.log("D")',
      output: "D",
      reason: "More synchronous code",
      color: "#34d399",
    },
    {
      line: "(Call Stack now empty)",
      output: "C",
      reason:
        "Event Loop drains Microtask Queue completely before moving to Task Queue",
      color: "#a78bfa",
    },
    {
      line: "Event Loop checks Task Queue",
      output: "B",
      reason: "Now the Task Queue setTimeout callback finally runs",
      color: "#fb923c",
    },
  ],
};

export default function SlideQuestion_SyncAsync() {
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const isCorrect = selected === "C";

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
          bottom: -150,
          right: -100,
          width: 700,
          height: 400,
          background:
            "radial-gradient(ellipse,rgba(209,250,229,0.04) 0%,transparent 70%)",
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
              color: "#34d399",
              border: "1px solid rgba(52,211,153,0.3)",
              padding: "3px 10px",
              borderRadius: 2,
              textTransform: "uppercase",
            }}
          >
            Quiz
          </span>
          <span style={{ color: "rgba(255,255,255,0.12)", fontSize: 11 }}>
            // test-your-knowledge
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
          {question.title}
        </h1>
      </div>

      {/* Body */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          padding: "20px 48px 24px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Left: Question */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Code block */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(0,0,0,0.4)",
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
              {question.code}
            </pre>
          </div>

          {/* Options */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              flex: 1,
            }}
          >
            {question.options.map((opt) => (
              <button
                key={opt.letter}
                onClick={() => {
                  setSelected(opt.letter);
                  setRevealed(true);
                }}
                style={{
                  position: "relative",
                  padding: "12px 16px",
                  borderRadius: 8,
                  border: `2px solid ${selected === opt.letter ? (isCorrect ? "#34d399" : "#ff5757") : "rgba(255,255,255,0.1)"}`,
                  background:
                    selected === opt.letter
                      ? isCorrect
                        ? "rgba(52,211,153,0.08)"
                        : "rgba(255,87,87,0.08)"
                      : "rgba(255,255,255,0.02)",
                  color:
                    selected === opt.letter
                      ? isCorrect
                        ? "#34d399"
                        : "#ff5757"
                      : "rgba(255,255,255,0.6)",
                  cursor: "pointer",
                  fontSize: 13,
                  fontFamily: "inherit",
                  textAlign: "left",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  if (!selected) {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!selected) {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                  }
                }}
              >
                <span style={{ fontSize: 16, marginRight: 12 }}>
                  {opt.letter === "A"
                    ? "①"
                    : opt.letter === "B"
                      ? "②"
                      : opt.letter === "C"
                        ? "③"
                        : "④"}
                </span>
                <span>{opt.text}</span>
                {opt.isCorrect && selected && (
                  <span style={{ marginLeft: "auto", fontSize: 16 }}>✓</span>
                )}
              </button>
            ))}
          </div>

          {/* Submit or Continue */}
          {!revealed && (
            <button
              onClick={() => setRevealed(true)}
              style={{
                padding: "10px 16px",
                background: "rgba(129,140,248,0.1)",
                border: "1px solid rgba(129,140,248,0.3)",
                borderRadius: 8,
                color: "#818cf8",
                cursor: "pointer",
                fontSize: 12,
                fontFamily: "inherit",
                fontWeight: 700,
              }}
            >
              Reveal Answer
            </button>
          )}
        </div>

        {/* Right: Explanation */}
        {revealed && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              animation: "slideIn 0.3s ease",
            }}
          >
            {/* Result header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "14px 16px",
                borderRadius: 8,
                background: isCorrect
                  ? "rgba(52,211,153,0.08)"
                  : "rgba(255,87,87,0.08)",
                border: isCorrect
                  ? "1px solid rgba(52,211,153,0.25)"
                  : "1px solid rgba(255,87,87,0.25)",
              }}
            >
              <span style={{ fontSize: 28 }}>{isCorrect ? "🎉" : "🤔"}</span>
              <div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: isCorrect ? "#34d399" : "#ff5757",
                  }}
                >
                  {isCorrect ? "Correct!" : "Not quite"}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "rgba(255,255,255,0.4)",
                    marginTop: 2,
                  }}
                >
                  {isCorrect
                    ? "You understand the event loop!"
                    : "Review the explanation below"}
                </div>
              </div>
            </div>

            {/* Breakdown */}
            <div
              style={{
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 8,
                padding: "12px 0",
                background: "rgba(255,255,255,0.01)",
                flex: 1,
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: "0.12em",
                  color: "rgba(255,255,255,0.2)",
                  textTransform: "uppercase",
                  padding: "0 12px 8px",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                Execution Breakdown
              </div>
              <div style={{ overflowY: "auto", maxHeight: "100%" }}>
                {explanation.steps.map((step, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "10px 12px",
                      borderBottom: `1px solid rgba(255,255,255,0.03)`,
                      display: "flex",
                      gap: 12,
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 6,
                        background: `rgba(${hexRgb(step.color)},0.1)`,
                        border: `1px solid rgba(${hexRgb(step.color)},0.2)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 11,
                        fontWeight: 700,
                        color: step.color,
                        flexShrink: 0,
                      }}
                    >
                      {i + 1}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 10,
                          color: step.color,
                          fontFamily: "'JetBrains Mono','Fira Code',monospace",
                          marginBottom: 2,
                        }}
                      >
                        Output: {step.output}
                      </div>
                      <div
                        style={{
                          fontSize: 10,
                          color: "rgba(255,255,255,0.4)",
                          lineHeight: 1.5,
                        }}
                      >
                        {step.reason}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key lesson */}
            <div
              style={{
                border: "1px solid rgba(167,139,250,0.18)",
                borderRadius: 8,
                padding: "12px 14px",
                background: "rgba(167,139,250,0.04)",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: "0.12em",
                  color: "#a78bfa",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                💡 Key Lesson
              </div>
              <p
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.6)",
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                <span style={{ fontWeight: 700 }}>
                  Microtasks ALWAYS beat Macrotasks.
                </span>{" "}
                Even though setTimeout was called before Promise.then(),
                Promises run first because they use the higher-priority
                Microtask Queue.
              </p>
            </div>
          </div>
        )}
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
          QUIZ
        </span>
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(20px); }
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
