"use client";
import { useState } from "react";

const queueTypes = [
  {
    name: "Microtask Queue a.k.a. Job Queue",
    color: "#818cf8",
    priority: "FIRST",
    sources: [
      "Promise callbacks (.then, .catch, .finally)",
      "async/await continuation",
      "queueMicrotask()",
      "MutationObserver",
      "getComputedStyle() in some browsers",
    ],
    characteristics: [
      "Completely drained before next macrotask",
      "New microtasks added during drain execute immediately",
      "Fastest callback type (shortest queue)",
      "No browser render between microtasks",
    ],
    example: `const p1 = Promise.resolve().then(() => "A");
const p2 = Promise.resolve().then(() => "B");
// A and B run IMMEDIATELY without waiting
// Much faster than two setTimeouts`,
  },
  {
    name: "Task Queue a.k.a. Macrotask Queue",
    color: "#fb923c",
    priority: "SECOND",
    sources: [
      "setTimeout() callback",
      "setInterval() callback",
      "setImmediate() (Node only)",
      "I/O operations (Node)",
      "UI events (if coalesced)",
      "DOM manipulation",
    ],
    characteristics: [
      "ONE task per event loop iteration",
      "Remaining tasks wait for next tick",
      "Browser CAN render between tasks",
      "This is where most async code ends up",
    ],
    example: `setTimeout(() => "A", 0);
setTimeout(() => "B", 0);
// A runs on tick 1
// B waits until tick 2
// Browser can render in between`,
  },
  {
    name: "RAF Queue a.k.a. Animation Frame Queue",
    color: "#34d399",
    priority: "VISUAL",
    sources: [
      "requestAnimationFrame() callback",
      "Runs before browser paint",
      "Designed for visual updates",
    ],
    characteristics: [
      "Special queue for rendering-related code",
      "Runs BEFORE browser paints screen",
      "Between macrotask and render",
      "Most efficient for animations",
    ],
    example: `requestAnimationFrame(() => {
  // Update DOM here
  // Browser paints after
  // ~60/120 fps depending on display
});`,
  },
];

const queuePriorities = [
  { step: 1, name: "Call Stack", color: "#f472b6", icon: "📚" },
  { step: 2, name: "Microtask Queue", color: "#818cf8", icon: "⚡" },
  { step: 3, name: "RAF Queue", color: "#34d399", icon: "🎨" },
  { step: 4, name: "Browser Paint", color: "#38bdf8", icon: "🖼" },
  { step: 5, name: "Task Queue", color: "#fb923c", icon: "⏱" },
  {
    step: 6,
    name: "(back to step 1)",
    color: "rgba(255,255,255,0.2)",
    icon: "🔄",
  },
];

export default function Slide10_Queues() {
  const [activeQueue, setActiveQueue] = useState(0);

  const q = queueTypes[activeQueue];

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
            // queue-priorities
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
          Queue Priorities &{" "}
          <span
            style={{
              background: "linear-gradient(90deg,#818cf8,#fb923c)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Types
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
          Not all async queues are created equal. Understanding priority is key
          to debugging.
        </p>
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
        {/* Left: Queue types */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Queue selector */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {queueTypes.map((queue, i) => (
              <button
                key={queue.name}
                onClick={() => setActiveQueue(i)}
                style={{
                  padding: "10px 14px",
                  borderRadius: 6,
                  textAlign: "left",
                  border: `1px solid ${activeQueue === i ? queue.color : "rgba(255,255,255,0.07)"}`,
                  background:
                    activeQueue === i
                      ? `rgba(${hexRgb(queue.color)},0.08)`
                      : "rgba(0,0,0,0.2)",
                  color:
                    activeQueue === i ? queue.color : "rgba(255,255,255,0.3)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  fontSize: 11,
                  fontFamily: "inherit",
                }}
              >
                <div
                  style={{
                    fontWeight: activeQueue === i ? 700 : 400,
                    fontSize: 11,
                  }}
                >
                  {queue.name}
                </div>
                <div
                  style={{
                    fontSize: 9,
                    color:
                      activeQueue === i
                        ? `rgba(${hexRgb(queue.color)},0.6)`
                        : "rgba(255,255,255,0.2)",
                    marginTop: 2,
                  }}
                >
                  Priority: {queue.priority}
                </div>
              </button>
            ))}
          </div>

          {/* Queue explanation */}
          <div
            style={{
              border: `1px solid rgba(${hexRgb(q.color)},0.25)`,
              borderRadius: 8,
              padding: "14px 16px",
              background: `rgba(${hexRgb(q.color)},0.04)`,
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.15em",
                color: q.color,
                textTransform: "uppercase",
                fontWeight: 700,
              }}
            >
              → Sources
            </div>
            {q.sources.map((src, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 8,
                  fontSize: 11,
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                <span style={{ color: q.color, minWidth: 20 }}>•</span>
                <span>{src}</span>
              </div>
            ))}

            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.15em",
                color: q.color,
                textTransform: "uppercase",
                fontWeight: 700,
                marginTop: 8,
              }}
            >
              → Characteristics
            </div>
            {q.characteristics.map((char, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 8,
                  fontSize: 11,
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                <span style={{ color: q.color, minWidth: 20 }}>✓</span>
                <span>{char}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Example + Priority diagram */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Code example */}
          <div
            style={{
              border: `1px solid rgba(${hexRgb(q.color)},0.2)`,
              borderRadius: 8,
              padding: "12px 14px",
              background: "rgba(0,0,0,0.4)",
            }}
          >
            <div
              style={{
                fontSize: 9,
                letterSpacing: "0.12em",
                color: "rgba(255,255,255,0.2)",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Example Code
            </div>
            <pre
              style={{
                fontSize: 10,
                lineHeight: 1.7,
                margin: 0,
                color: `rgba(${hexRgb(q.color)},0.8)`,
              }}
            >
              {q.example}
            </pre>
          </div>

          {/* Priority order */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(255,255,255,0.01)",
              flex: 1,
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
              Event Loop Execution Order
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {queuePriorities.map((item, i) => (
                <div
                  key={item.name}
                  style={{ display: "flex", gap: 10, alignItems: "center" }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 6,
                      background: `rgba(${hexRgb(item.color)},0.1)`,
                      border: `1px solid rgba(${hexRgb(item.color)},0.25)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                      color: item.color,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: item.color,
                      }}
                    >
                      {item.step}. {item.name}
                    </div>
                  </div>
                  {i < queuePriorities.length - 1 && (
                    <div
                      style={{
                        fontSize: 10,
                        color: "rgba(255,255,255,0.1)",
                        marginLeft: 8,
                      }}
                    >
                      ↓
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div
              style={{
                fontSize: 10,
                color: "rgba(255,255,255,0.3)",
                lineHeight: 1.7,
                marginTop: 12,
                padding: "10px 12px",
                background: "rgba(255,255,255,0.01)",
                borderRadius: 5,
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <strong>In Plain English:</strong> Every event loop iteration
              processes code in this strict order. Only when the Call Stack is
              empty can the event loop move to Microtasks. Only when all
              Microtasks are drained can it render. Only then can it grab
              another Macrotask.
            </div>
          </div>

          {/* Common pitfall */}
          <div
            style={{
              border: "1px solid rgba(255,87,87,0.18)",
              borderRadius: 8,
              padding: "10px 12px",
              background: "rgba(255,87,87,0.04)",
            }}
          >
            <div
              style={{
                fontSize: 9,
                letterSpacing: "0.1em",
                color: "#ff8a8a",
                textTransform: "uppercase",
                marginBottom: 4,
                fontWeight: 700,
              }}
            >
              ⚠ Common Pitfall
            </div>
            <p
              style={{
                fontSize: 10,
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              Assuming setTimeouts run at predictable times. They don't — they
              depend on when the event loop gets to the Task Queue. Heavy
              microtasks will delay them!
            </p>
          </div>
        </div>
      </div>

      {/* Bottom learning summary */}
      <div
        style={{
          padding: "12px 48px 14px",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          background: "rgba(0,0,0,0.2)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 16,
            fontSize: 10,
          }}
        >
          {[
            {
              label: "Blocking",
              desc: "Sync code ≈ 0-1ms (usually instant)",
              color: "#f472b6",
            },
            {
              label: "Microtasks",
              desc: "Promise ≈ <1ms (very fast)",
              color: "#818cf8",
            },
            {
              label: "Animation",
              desc: "requestAnimationFrame ≈16-40ms",
              color: "#34d399",
            },
            {
              label: "Macrotasks",
              desc: "setTimeout ≈ 4ms minimum delay",
              color: "#fb923c",
            },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                paddingBottom: 10,
                borderBottom: `1px solid rgba(${hexRgb(item.color)},0.2)`,
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  color: item.color,
                  fontWeight: 700,
                  marginBottom: 4,
                }}
              >
                {item.label}
              </div>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)" }}>
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          padding: "0 48px 12px",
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
          QUEUES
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
