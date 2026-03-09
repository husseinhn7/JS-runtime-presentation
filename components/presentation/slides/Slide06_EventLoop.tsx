"use client";
import { useState } from "react";

const loopSteps = [
  "Is the Call Stack empty?",
  "If NO → wait for current code to finish",
  "Drain the entire Microtask Queue first",
  "Pick ONE task from the Task Queue",
  "Push it onto the Call Stack",
  "Execute it (may generate more microtasks)",
  "Drain Microtask Queue again",
  "Repeat forever (the 'loop')",
];

const queueComparison = [
  {
    name: "Microtask Queue",
    color: "#818cf8",
    priority: "HIGH — drained completely first",
    sources: [
      "Promise.then() / .catch() / .finally()",
      "async/await continuations",
      "queueMicrotask()",
      "MutationObserver callbacks",
    ],
    behavior:
      "All microtasks run before the next macro-task. New microtasks added during draining also run immediately.",
    example: `Promise.resolve()
  .then(() => console.log("Micro 1"))
  .then(() => console.log("Micro 2"))`,
  },
  {
    name: "Task Queue (Macro)",
    color: "#fb923c",
    priority: "LOWER — one task per loop tick",
    sources: [
      "setTimeout() callback",
      "setInterval() callback",
      "I/O callbacks (Node)",
      "UI rendering (Browser)",
      "MessageChannel",
    ],
    behavior:
      "Only ONE task is processed per event loop tick. Remaining tasks wait for the next iteration.",
    example: `setTimeout(() => console.log("Macro 1"), 0)
setTimeout(() => console.log("Macro 2"), 0)
// Each runs on a separate tick`,
  },
];

export default function Slide06_EventLoop() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeQueue, setActiveQueue] = useState(0);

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
              color: "#fbbf24",
              border: "1px solid rgba(251,191,36,0.3)",
              padding: "3px 10px",
              borderRadius: 2,
              textTransform: "uppercase",
            }}
          >
            Section 06
          </span>
          <span style={{ color: "rgba(255,255,255,0.12)", fontSize: 11 }}>
            // event-loop-and-queues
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
          Event Loop <span style={{ color: "rgba(255,255,255,0.2)" }}>&</span>{" "}
          <span
            style={{
              background: "linear-gradient(90deg,#fbbf24,#fb923c)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Queues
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
          The mechanism that gives JavaScript its non-blocking async behavior.
        </p>
      </div>

      {/* Body */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr 1fr",
          gap: 18,
          padding: "20px 48px 24px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Col 1: Visual loop diagram */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(255,255,255,0.01)",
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
              The Full Picture
            </div>

            {/* Architecture */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                position: "relative",
              }}
            >
              {/* Call Stack */}
              <div
                style={{
                  border: "1px solid rgba(244,114,182,0.35)",
                  borderRadius: 6,
                  padding: "10px 14px",
                  background: "rgba(244,114,182,0.06)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div
                    style={{ fontSize: 11, fontWeight: 700, color: "#f472b6" }}
                  >
                    Call Stack
                  </div>
                  <div style={{ fontSize: 9, color: "rgba(255,255,255,0.3)" }}>
                    single thread execution
                  </div>
                </div>
                <span style={{ fontSize: 18 }}>⚙️</span>
              </div>

              {/* Arrow down */}
              <div
                style={{
                  textAlign: "center",
                  color: "rgba(251,191,36,0.4)",
                  fontSize: 12,
                  letterSpacing: "0.1em",
                }}
              >
                ↑ Event Loop pushes here ↑
              </div>

              {/* Event loop circle */}
              <div
                style={{
                  border: "2px solid rgba(251,191,36,0.5)",
                  borderRadius: 50,
                  padding: "12px 14px",
                  background: "rgba(251,191,36,0.06)",
                  textAlign: "center",
                  boxShadow: "0 0 20px rgba(251,191,36,0.15)",
                }}
              >
                <div style={{ fontSize: 22 }}>↻</div>
                <div
                  style={{ fontSize: 12, fontWeight: 700, color: "#fbbf24" }}
                >
                  Event Loop
                </div>
                <div
                  style={{
                    fontSize: 9,
                    color: "rgba(255,255,255,0.3)",
                    marginTop: 2,
                  }}
                >
                  checking continuously
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 6,
                }}
              >
                {/* Microtask queue */}
                <div
                  style={{
                    border: "1px solid rgba(129,140,248,0.3)",
                    borderRadius: 6,
                    padding: "8px 10px",
                    background: "rgba(129,140,248,0.06)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      color: "#818cf8",
                      marginBottom: 2,
                    }}
                  >
                    Microtask Queue
                  </div>
                  <div style={{ fontSize: 8, color: "rgba(255,255,255,0.25)" }}>
                    Promises, async/await
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      padding: "2px 6px",
                      background: "rgba(129,140,248,0.15)",
                      borderRadius: 3,
                      fontSize: 8,
                      color: "#818cf8",
                    }}
                  >
                    PRIORITY 1
                  </div>
                </div>
                {/* Task queue */}
                <div
                  style={{
                    border: "1px solid rgba(251,146,60,0.3)",
                    borderRadius: 6,
                    padding: "8px 10px",
                    background: "rgba(251,146,60,0.06)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      color: "#fb923c",
                      marginBottom: 2,
                    }}
                  >
                    Task Queue
                  </div>
                  <div style={{ fontSize: 8, color: "rgba(255,255,255,0.25)" }}>
                    setTimeout, I/O
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      padding: "2px 6px",
                      background: "rgba(251,146,60,0.15)",
                      borderRadius: 3,
                      fontSize: 8,
                      color: "#fb923c",
                    }}
                  >
                    PRIORITY 2
                  </div>
                </div>
              </div>

              {/* Host APIs */}
              <div
                style={{
                  border: "1px solid rgba(52,211,153,0.25)",
                  borderRadius: 6,
                  padding: "8px 14px",
                  background: "rgba(52,211,153,0.04)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div
                    style={{ fontSize: 10, fontWeight: 700, color: "#34d399" }}
                  >
                    Host APIs
                  </div>
                  <div style={{ fontSize: 9, color: "rgba(255,255,255,0.3)" }}>
                    timers, fetch, DOM
                  </div>
                </div>
                <div
                  style={{
                    fontSize: 9,
                    color: "rgba(52,211,153,0.4)",
                    textAlign: "right",
                  }}
                >
                  runs outside
                  <br />
                  JS engine
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Col 2: Event loop steps */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              border: "1px solid rgba(251,191,36,0.18)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(251,191,36,0.03)",
              flex: 1,
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.18em",
                color: "#fbbf24",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Event Loop Algorithm
            </div>
            <p
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.65,
                marginBottom: 14,
                marginTop: 0,
              }}
            >
              The event loop runs in an infinite loop. Click each step to
              explore:
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {loopSteps.map((step, i) => (
                <div
                  key={step}
                  onClick={() => setActiveStep(i)}
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "flex-start",
                    padding: "8px 10px",
                    borderRadius: 5,
                    border: `1px solid ${activeStep === i ? "rgba(251,191,36,0.4)" : "rgba(255,255,255,0.05)"}`,
                    background:
                      activeStep === i
                        ? "rgba(251,191,36,0.07)"
                        : "rgba(0,0,0,0.2)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      color:
                        activeStep === i ? "#fbbf24" : "rgba(255,255,255,0.2)",
                      minWidth: 16,
                      marginTop: 1,
                    }}
                  >
                    {i + 1}.
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color:
                        activeStep === i
                          ? "rgba(255,255,255,0.85)"
                          : "rgba(255,255,255,0.4)",
                      lineHeight: 1.45,
                    }}
                  >
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key rule */}
          <div
            style={{
              border: "1px solid rgba(56,189,248,0.18)",
              borderRadius: 8,
              padding: "12px 14px",
              background: "rgba(56,189,248,0.04)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.12em",
                color: "#38bdf8",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              💡 Golden Rule
            </div>
            <p
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              <span style={{ color: "#818cf8" }}>Microtasks</span> always run
              before <span style={{ color: "#fb923c" }}>macro-tasks</span>. And
              all queued microtasks run before moving to the next macro-task —
              even if new microtasks are added during processing.
            </p>
          </div>
        </div>

        {/* Col 3: Queue deep dive */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", gap: 6 }}>
            {queueComparison.map((q, i) => (
              <button
                key={q.name}
                onClick={() => setActiveQueue(i)}
                style={{
                  flex: 1,
                  padding: "8px 6px",
                  borderRadius: 5,
                  border: `1px solid ${activeQueue === i ? q.color : "rgba(255,255,255,0.08)"}`,
                  background:
                    activeQueue === i
                      ? `rgba(${hexRgb(q.color)},0.1)`
                      : "transparent",
                  color: activeQueue === i ? q.color : "rgba(255,255,255,0.3)",
                  fontSize: 9,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  letterSpacing: "0.04em",
                  fontFamily: "inherit",
                }}
              >
                {i === 0 ? "Microtask" : "Task Queue"}
              </button>
            ))}
          </div>

          {(() => {
            const q = queueComparison[activeQueue];
            return (
              <div
                style={{
                  border: `1px solid rgba(${hexRgb(q.color)},0.25)`,
                  borderRadius: 8,
                  padding: "14px 16px",
                  background: `rgba(${hexRgb(q.color)},0.04)`,
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div>
                  <div
                    style={{ fontSize: 13, fontWeight: 700, color: q.color }}
                  >
                    {q.name}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: "rgba(255,255,255,0.3)",
                      marginTop: 2,
                    }}
                  >
                    Priority: {q.priority}
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: 9,
                      letterSpacing: "0.15em",
                      color: "rgba(255,255,255,0.2)",
                      textTransform: "uppercase",
                      marginBottom: 6,
                    }}
                  >
                    Sources
                  </div>
                  {q.sources.map((s) => (
                    <div
                      key={s}
                      style={{ display: "flex", gap: 6, marginBottom: 4 }}
                    >
                      <div
                        style={{
                          width: 4,
                          height: 4,
                          borderRadius: "50%",
                          background: q.color,
                          marginTop: 5,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontSize: 10,
                          color: "rgba(255,255,255,0.5)",
                          lineHeight: 1.4,
                        }}
                      >
                        {s}
                      </span>
                    </div>
                  ))}
                </div>

                <div>
                  <div
                    style={{
                      fontSize: 9,
                      letterSpacing: "0.15em",
                      color: "rgba(255,255,255,0.2)",
                      textTransform: "uppercase",
                      marginBottom: 6,
                    }}
                  >
                    Behavior
                  </div>
                  <p
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.55)",
                      lineHeight: 1.65,
                      margin: 0,
                    }}
                  >
                    {q.behavior}
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: 9,
                      letterSpacing: "0.15em",
                      color: "rgba(255,255,255,0.2)",
                      textTransform: "uppercase",
                      marginBottom: 6,
                    }}
                  >
                    Example
                  </div>
                  <pre
                    style={{
                      fontSize: 10,
                      lineHeight: 1.6,
                      margin: 0,
                      color: `rgba(${hexRgb(q.color)},0.8)`,
                      background: "rgba(0,0,0,0.4)",
                      padding: "8px 10px",
                      borderRadius: 5,
                      border: `1px solid rgba(${hexRgb(q.color)},0.12)`,
                      overflow: "auto",
                    }}
                  >
                    {q.example}
                  </pre>
                </div>

                {/* Visual queue */}
                <div>
                  <div
                    style={{
                      fontSize: 9,
                      letterSpacing: "0.15em",
                      color: "rgba(255,255,255,0.15)",
                      textTransform: "uppercase",
                      marginBottom: 6,
                    }}
                  >
                    Queue visualization
                  </div>
                  <div
                    style={{ display: "flex", gap: 4, alignItems: "center" }}
                  >
                    <span
                      style={{ fontSize: 9, color: "rgba(255,255,255,0.2)" }}
                    >
                      FRONT
                    </span>
                    {[1, 2, 3].map((n) => (
                      <div
                        key={n}
                        style={{
                          padding: "4px 8px",
                          background: `rgba(${hexRgb(q.color)},0.1)`,
                          border: `1px solid rgba(${hexRgb(q.color)},0.2)`,
                          borderRadius: 3,
                          fontSize: 9,
                          color: q.color,
                        }}
                      >
                        cb{n}
                      </div>
                    ))}
                    <span
                      style={{ fontSize: 9, color: "rgba(255,255,255,0.2)" }}
                    >
                      BACK
                    </span>
                    <span
                      style={{
                        fontSize: 9,
                        color: "rgba(255,255,255,0.15)",
                        marginLeft: "auto",
                      }}
                    >
                      → Loop picks {activeQueue === 0 ? "all" : "one"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })()}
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
          06 / 07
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
