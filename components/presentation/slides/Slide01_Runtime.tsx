"use client";
import { useState } from "react";

const runtimes = [
  {
    name: "Browser",
    icon: "🌐",
    color: "#38bdf8",
    examples: ["Chrome", "Firefox", "Safari"],
    desc: "Runs JS in web pages. Provides DOM, fetch, timers.",
  },
  {
    name: "Node.js",
    icon: "⬡",
    color: "#4ade80",
    examples: ["v18", "v20", "v22"],
    desc: "Runs JS on servers. Provides fs, http, process.",
  },
  // { name: "Deno", icon: "🦕", color: "#a78bfa", examples: ["v1", "v2"], desc: "Secure TypeScript runtime. Web-standard APIs." },
  // { name: "Bun", icon: "🍞", color: "#fb923c", examples: ["v1.x"], desc: "Ultra-fast runtime. Built-in bundler & test runner." },
];

const components = [
  {
    id: "engine",
    label: "JS Engine",
    icon: "⚙️",
    color: "#f472b6",
    desc: "The core interpreter. Parses your code, compiles it to bytecode, and executes it. Examples: V8 (Chrome/Node), SpiderMonkey (Firefox).",
    children: ["Memory Heap", "Call Stack"],
    childColors: ["#fb7185", "#e879f9"],
  },
  {
    id: "hostapis",
    label: "Host APIs",
    icon: "🔌",
    color: "#34d399",
    desc: "Capabilities added by the environment — not part of JS itself. They run outside the engine and push callbacks to queues when complete.",
    children: [
      "setTimeout/setInterval",
      "fetch / XMLHttpRequest",
      "DOM Events",
      "fs / http (Node)",
    ],
    childColors: ["#6ee7b7", "#6ee7b7", "#6ee7b7", "#6ee7b7"],
  },
  {
    id: "eventloop",
    label: "Event Loop",
    icon: "↻",
    color: "#fbbf24",
    desc: "The orchestrator. Continuously checks if the Call Stack is empty, then moves callbacks from queues into the stack.",
    children: ["Check Stack", "Drain Microtasks", "Pick Macro-task"],
    childColors: ["#fde68a", "#fde68a", "#fde68a"],
  },
  {
    id: "queues",
    label: "Queues",
    icon: "▦",
    color: "#818cf8",
    desc: "Holding areas for callbacks waiting to be executed. Microtask Queue has higher priority than the Task (Macro) Queue.",
    children: ["Microtask Queue (Promises)", "Task Queue (Timers, I/O)"],
    childColors: ["#a5b4fc", "#c4b5fd"],
  },
];

export default function Slide01_Runtime() {
  const [active, setActive] = useState<string | null>(null);
  const [hoveredRuntime, setHoveredRuntime] = useState<string | null>(null);
  const activeComp = components.find((c) => c.id === active);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#060609",
        color: "#e2e8f0",
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid bg */}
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
          top: -200,
          left: "50%",
          transform: "translateX(-50%)",
          width: 900,
          height: 400,
          background:
            "radial-gradient(ellipse,rgba(251,191,36,0.06) 0%,transparent 70%)",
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
            Section 01
          </span>
          <span style={{ color: "rgba(255,255,255,0.12)", fontSize: 11 }}>
            // javascript-runtime-explained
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
          The JavaScript{" "}
          <span
            style={{
              background: "linear-gradient(90deg,#fbbf24,#f472b6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Runtime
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
          The complete environment where your JavaScript code lives and executes
          — far more than just the language itself.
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
        {/* Left col */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Definition */}
          <div
            style={{
              border: "1px solid rgba(251,191,36,0.18)",
              borderRadius: 8,
              padding: "16px 20px",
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
              What is a Runtime?
            </div>
            <p
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              A <span style={{ color: "#fbbf24" }}>JavaScript Runtime</span> is
              the environment that provides everything needed to execute JS
              code. It wraps the{" "}
              <span style={{ color: "#f472b6" }}>JS Engine</span> with Host
              APIs, an Event Loop, and task queues — enabling capabilities the
              language spec alone doesn't define.
            </p>
          </div>

          {/* Runtime examples */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(255,255,255,0.015)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.3)",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Runtime Environments
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
              }}
            >
              {runtimes.map((r) => (
                <div
                  key={r.name}
                  onMouseEnter={() => setHoveredRuntime(r.name)}
                  onMouseLeave={() => setHoveredRuntime(null)}
                  style={{
                    border: `1px solid ${hoveredRuntime === r.name ? r.color : "rgba(255,255,255,0.07)"}`,
                    borderRadius: 6,
                    padding: "10px 12px",
                    background:
                      hoveredRuntime === r.name
                        ? `rgba(${hexRgb(r.color)},0.07)`
                        : "rgba(0,0,0,0.3)",
                    transition: "all 0.2s",
                    cursor: "default",
                  }}
                >
                  <div style={{ fontSize: 20, marginBottom: 4 }}>{r.icon}</div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: hoveredRuntime === r.name ? r.color : "#e2e8f0",
                      marginBottom: 2,
                    }}
                  >
                    {r.name}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: "rgba(255,255,255,0.35)",
                      lineHeight: 1.45,
                    }}
                  >
                    {r.desc}
                  </div>
                  {hoveredRuntime === r.name && (
                    <div
                      style={{
                        marginTop: 6,
                        display: "flex",
                        gap: 4,
                        flexWrap: "wrap",
                      }}
                    >
                      {r.examples.map((e) => (
                        <span
                          key={e}
                          style={{
                            fontSize: 9,
                            padding: "1px 6px",
                            background: `rgba(${hexRgb(r.color)},0.15)`,
                            border: `1px solid rgba(${hexRgb(r.color)},0.3)`,
                            borderRadius: 2,
                            color: r.color,
                          }}
                        >
                          {e}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Architecture diagram */}
          <div
            style={{
              flex: 1,
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(255,255,255,0.01)",
              position: "relative",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.2)",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Runtime Architecture
            </div>
            {/* Nested boxes diagram */}
            <div
              style={{
                position: "relative",
                border: "1px dashed rgba(255,255,255,0.1)",
                borderRadius: 8,
                padding: "12px",
                minHeight: 160,
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: 6,
                  left: 10,
                  fontSize: 9,
                  color: "rgba(255,255,255,0.15)",
                  letterSpacing: "0.1em",
                }}
              >
                RUNTIME ENVIRONMENT
              </span>
              <div
                style={{
                  border: "1px dashed rgba(251,191,36,0.25)",
                  borderRadius: 6,
                  padding: "10px",
                  marginTop: 10,
                }}
              >
                <span
                  style={{
                    fontSize: 9,
                    color: "rgba(251,191,36,0.4)",
                    letterSpacing: "0.1em",
                  }}
                >
                  JS ENGINE
                </span>
                <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                  <div
                    style={{
                      flex: 1,
                      border: "1px solid rgba(244,114,182,0.3)",
                      borderRadius: 4,
                      padding: "6px 8px",
                      background: "rgba(244,114,182,0.05)",
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontSize: 9, color: "#f472b6" }}>
                      Memory Heap
                    </div>
                    <div
                      style={{
                        fontSize: 8,
                        color: "rgba(255,255,255,0.3)",
                        marginTop: 2,
                      }}
                    >
                      allocations
                    </div>
                  </div>
                  <div
                    style={{
                      flex: 1,
                      border: "1px solid rgba(244,114,182,0.3)",
                      borderRadius: 4,
                      padding: "6px 8px",
                      background: "rgba(244,114,182,0.05)",
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontSize: 9, color: "#f472b6" }}>
                      Call Stack
                    </div>
                    <div
                      style={{
                        fontSize: 8,
                        color: "rgba(255,255,255,0.3)",
                        marginTop: 2,
                      }}
                    >
                      execution
                    </div>
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <div
                  style={{
                    flex: 1,
                    border: "1px solid rgba(52,211,153,0.25)",
                    borderRadius: 4,
                    padding: "6px 8px",
                    background: "rgba(52,211,153,0.04)",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 9, color: "#34d399" }}>Host APIs</div>
                  <div
                    style={{
                      fontSize: 8,
                      color: "rgba(255,255,255,0.3)",
                      marginTop: 2,
                    }}
                  >
                    timers, fetch, DOM
                  </div>
                </div>
                <div
                  style={{
                    flex: 1,
                    border: "1px solid rgba(129,140,248,0.25)",
                    borderRadius: 4,
                    padding: "6px 8px",
                    background: "rgba(129,140,248,0.04)",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 9, color: "#818cf8" }}>
                    Task Queue
                  </div>
                  <div
                    style={{
                      fontSize: 8,
                      color: "rgba(255,255,255,0.3)",
                      marginTop: 2,
                    }}
                  >
                    macro-tasks
                  </div>
                </div>
                <div
                  style={{
                    flex: 1,
                    border: "1px solid rgba(167,139,250,0.25)",
                    borderRadius: 4,
                    padding: "6px 8px",
                    background: "rgba(167,139,250,0.04)",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 9, color: "#a78bfa" }}>
                    Microtask Q
                  </div>
                  <div
                    style={{
                      fontSize: 8,
                      color: "rgba(255,255,255,0.3)",
                      marginTop: 2,
                    }}
                  >
                    promises
                  </div>
                </div>
                <div
                  style={{
                    flex: 1,
                    border: "1px solid rgba(251,191,36,0.25)",
                    borderRadius: 4,
                    padding: "6px 8px",
                    background: "rgba(251,191,36,0.04)",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 9, color: "#fbbf24" }}>
                    Event Loop
                  </div>
                  <div
                    style={{
                      fontSize: 8,
                      color: "rgba(255,255,255,0.3)",
                      marginTop: 2,
                    }}
                  >
                    orchestrator
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right col — components */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              fontSize: 10,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.25)",
              textTransform: "uppercase",
              marginBottom: 2,
            }}
          >
            Runtime Components — click to explore
          </div>
          {components.map((c) => (
            <div
              key={c.id}
              onClick={() => setActive(active === c.id ? null : c.id)}
              style={{
                border: `1px solid ${active === c.id ? c.color : "rgba(255,255,255,0.07)"}`,
                borderRadius: 8,
                padding: "14px 16px",
                background:
                  active === c.id
                    ? `rgba(${hexRgb(c.color)},0.07)`
                    : "rgba(255,255,255,0.02)",
                cursor: "pointer",
                transition: "all 0.25s",
                boxShadow:
                  active === c.id
                    ? `0 0 20px rgba(${hexRgb(c.color)},0.2)`
                    : "none",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: active === c.id ? 10 : 0,
                }}
              >
                <span style={{ fontSize: 20 }}>{c.icon}</span>
                <div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: active === c.id ? c.color : "#e2e8f0",
                    }}
                  >
                    {c.label}
                  </div>
                </div>
                <span
                  style={{
                    marginLeft: "auto",
                    fontSize: 12,
                    color: "rgba(255,255,255,0.2)",
                  }}
                >
                  {active === c.id ? "▲" : "▼"}
                </span>
              </div>
              {active === c.id && (
                <>
                  <p
                    style={{
                      fontSize: 12,
                      color: "rgba(255,255,255,0.65)",
                      lineHeight: 1.7,
                      margin: "0 0 10px",
                    }}
                  >
                    {c.desc}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {c.children.map((ch, i) => (
                      <span
                        key={ch}
                        style={{
                          fontSize: 10,
                          padding: "3px 10px",
                          borderRadius: 4,
                          background: `rgba(${hexRgb(c.childColors[i])},0.1)`,
                          border: `1px solid rgba(${hexRgb(c.childColors[i])},0.25)`,
                          color: c.childColors[i],
                        }}
                      >
                        {ch}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}

          {/* Key insight */}
          <div
            style={{
              marginTop: "auto",
              border: "1px solid rgba(56,189,248,0.2)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(56,189,248,0.04)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.15em",
                color: "#38bdf8",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              💡 Key Insight
            </div>
            <p
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              JavaScript the <em>language</em> only defines the engine behavior.
              Everything else — timers, network calls, file I/O — comes from the
              runtime host. This is why the same JS code can behave slightly
              differently across runtimes.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "0 48px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          paddingTop: 12,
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
          01 / 07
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
