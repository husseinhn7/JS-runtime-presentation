"use client";
import { useState } from "react";

const components = [
  {
    id: "engine",
    label: "JS Engine",
    icon: "⚙️",
    color: "#f472b6",
    tagline: "The core executor",
    desc: "The JS engine is the heart of every runtime. It takes your source code, parses it into an AST, compiles it to bytecode (JIT), and executes it. It does NOT know about timers, the DOM, or network — those are provided by the host.",
    internals: [
      {
        name: "Parser",
        desc: "Reads source code → Abstract Syntax Tree (AST)",
      },
      {
        name: "Compiler (JIT)",
        desc: "Converts AST → optimized machine code at runtime",
      },
      {
        name: "Memory Heap",
        desc: "Where objects and variables are allocated",
      },
      {
        name: "Call Stack",
        desc: "Tracks execution — which function is running",
      },
    ],
    examples: [
      "V8 — Chrome, Node.js, Deno, Bun",
      "SpiderMonkey — Firefox",
      "JavaScriptCore — Safari, Bun",
    ],
  },
  {
    id: "hostapis",
    label: "Host APIs",
    icon: "🔌",
    color: "#34d399",
    tagline: "Runtime superpowers",
    desc: "Host APIs are capabilities that the environment adds on top of the JS engine. They are NOT defined in the ECMAScript spec — each runtime provides its own. When you call setTimeout(), the JS engine just hands the work to the host and moves on.",
    internals: [
      {
        name: "Timer APIs",
        desc: "setTimeout, setInterval — schedule future callbacks",
      },
      {
        name: "Network APIs",
        desc: "fetch, XMLHttpRequest — make HTTP requests",
      },
      { name: "DOM API (Browser)", desc: "Manipulate HTML, listen to events" },
      {
        name: "File System (Node)",
        desc: "fs.readFile, fs.writeFile — I/O operations",
      },
    ],
    examples: [
      "Browser: DOM, fetch, localStorage, WebSockets",
      "Node.js: fs, http, process, Buffer",
      "Deno: Deno.readFile, web-standard fetch",
    ],
  },
  {
    id: "eventloop",
    label: "Event Loop",
    icon: "↻",
    color: "#fbbf24",
    tagline: "The orchestrator",
    desc: "The Event Loop is an infinite loop that checks: is the Call Stack empty? If yes, it looks at the queues and picks the next callback to run. It's the bridge between synchronous JS execution and the async world of Host APIs.",
    internals: [
      { name: "Stack Check", desc: "Is the Call Stack currently empty?" },
      {
        name: "Microtask Drain",
        desc: "Empty the Microtask Queue completely first",
      },
      { name: "Task Pick", desc: "Pick ONE task from the Task Queue" },
      {
        name: "Repeat",
        desc: "Loop again — runs forever while the app is alive",
      },
    ],
    examples: [
      "Implemented in C++ inside V8/libuv",
      "Node.js uses libuv for its event loop",
      "Browser has its own event loop implementation",
    ],
  },
  {
    id: "queues",
    label: "Task Queues",
    icon: "▦",
    color: "#818cf8",
    tagline: "Callbacks waiting in line",
    desc: "When Host APIs finish their work (a timer fires, a fetch completes), they don't push directly to the stack. Instead, they push a callback to a queue. There are two queues with different priorities — microtasks run before macro-tasks.",
    internals: [
      {
        name: "Microtask Queue",
        desc: "Promise .then(), async/await, queueMicrotask() — PRIORITY",
      },
      {
        name: "Task Queue",
        desc: "setTimeout, setInterval, I/O callbacks — runs after microtasks",
      },
      {
        name: "FIFO Order",
        desc: "Each queue is First In, First Out within its own level",
      },
      {
        name: "Priority Rule",
        desc: "ALL microtasks drain before ANY macro-task runs",
      },
    ],
    examples: [
      "Microtask: Promise.resolve().then(cb)",
      "Macro-task: setTimeout(cb, 0)",
      "Microtask always runs first even with 0ms timer",
    ],
  },
];

export default function Slide02_RuntimeComponents() {
  const [active, setActive] = useState<number>(0);
  const comp = components[active];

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
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)",
          backgroundSize: "48px 48px",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -100,
          right: -100,
          width: 600,
          height: 400,
          background: `radial-gradient(ellipse,rgba(${hexRgb(comp.color)},0.05) 0%,transparent 70%)`,
          pointerEvents: "none",
          transition: "background 0.4s",
        }}
      />

      {/* Header */}
      <div style={{ padding: "32px 56px 0", position: "relative", zIndex: 2 }}>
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
              border: "1px solid rgba(244,114,182,0.25)",
              padding: "3px 12px",
              borderRadius: 2,
              textTransform: "uppercase",
            }}
          >
            Section 02
          </span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.1)" }}>
            // runtime-components
          </span>
        </div>
        <h1
          style={{
            fontSize: "clamp(28px,4vw,52px)",
            fontWeight: 800,
            margin: "0 0 8px",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          Runtime{" "}
          <span
            style={{
              background: "linear-gradient(90deg,#f472b6,#818cf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Components
          </span>
        </h1>
        <p
          style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: 13,
            margin: 0,
            maxWidth: 560,
            lineHeight: 1.65,
          }}
        >
          Every JS runtime is built from four key pieces working together.
        </p>
      </div>

      {/* Body */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "220px 1fr",
          gap: 16,
          padding: "20px 56px 24px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Left nav */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {components.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActive(i)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 14px",
                borderRadius: 7,
                cursor: "pointer",
                textAlign: "left",
                border: `1px solid ${active === i ? c.color : "rgba(255,255,255,0.06)"}`,
                background:
                  active === i
                    ? `rgba(${hexRgb(c.color)},0.09)`
                    : "rgba(255,255,255,0.01)",
                boxShadow:
                  active === i
                    ? `0 0 16px rgba(${hexRgb(c.color)},0.15)`
                    : "none",
                transition: "all 0.22s",
                fontFamily: "inherit",
              }}
            >
              <span style={{ fontSize: 20, flexShrink: 0 }}>{c.icon}</span>
              <div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: active === i ? c.color : "rgba(255,255,255,0.6)",
                  }}
                >
                  {c.label}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "rgba(255,255,255,0.25)",
                    marginTop: 1,
                  }}
                >
                  {c.tagline}
                </div>
              </div>
            </button>
          ))}

          {/* Architecture mini-diagram */}
          <div
            style={{
              marginTop: "auto",
              border: "1px solid rgba(255,255,255,0.05)",
              borderRadius: 7,
              padding: "12px",
              background: "rgba(0,0,0,0.3)",
            }}
          >
            <div
              style={{
                fontSize: 9,
                letterSpacing: "0.12em",
                color: "rgba(255,255,255,0.15)",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Architecture
            </div>
            {/* Nested visual */}
            <div
              style={{
                border: "1px dashed rgba(255,255,255,0.08)",
                borderRadius: 5,
                padding: "8px",
                fontSize: 9,
              }}
            >
              <div style={{ color: "rgba(255,255,255,0.15)", marginBottom: 6 }}>
                RUNTIME
              </div>
              <div
                style={{
                  border: "1px dashed rgba(244,114,182,0.25)",
                  borderRadius: 4,
                  padding: "6px",
                  marginBottom: 5,
                }}
              >
                <div
                  style={{ color: "rgba(244,114,182,0.5)", marginBottom: 4 }}
                >
                  JS ENGINE
                </div>
                <div style={{ display: "flex", gap: 4 }}>
                  <div
                    style={{
                      flex: 1,
                      padding: "3px 4px",
                      background: "rgba(244,114,182,0.06)",
                      border: "1px solid rgba(244,114,182,0.15)",
                      borderRadius: 3,
                      color: "rgba(244,114,182,0.6)",
                      textAlign: "center",
                    }}
                  >
                    Heap
                  </div>
                  <div
                    style={{
                      flex: 1,
                      padding: "3px 4px",
                      background: "rgba(244,114,182,0.06)",
                      border: "1px solid rgba(244,114,182,0.15)",
                      borderRadius: 3,
                      color: "rgba(244,114,182,0.6)",
                      textAlign: "center",
                    }}
                  >
                    Stack
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 4 }}>
                <div
                  style={{
                    flex: 1,
                    padding: "4px 3px",
                    background: "rgba(52,211,153,0.05)",
                    border: "1px solid rgba(52,211,153,0.15)",
                    borderRadius: 3,
                    color: "rgba(52,211,153,0.5)",
                    textAlign: "center",
                  }}
                >
                  APIs
                </div>
                <div
                  style={{
                    flex: 1,
                    padding: "4px 3px",
                    background: "rgba(129,140,248,0.05)",
                    border: "1px solid rgba(129,140,248,0.15)",
                    borderRadius: 3,
                    color: "rgba(129,140,248,0.5)",
                    textAlign: "center",
                  }}
                >
                  Q
                </div>
                <div
                  style={{
                    flex: 1,
                    padding: "4px 3px",
                    background: "rgba(251,191,36,0.05)",
                    border: "1px solid rgba(251,191,36,0.15)",
                    borderRadius: 3,
                    color: "rgba(251,191,36,0.5)",
                    textAlign: "center",
                  }}
                >
                  ↻
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right detail */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Header card */}
          <div
            style={{
              border: `1px solid rgba(${hexRgb(comp.color)},0.3)`,
              borderRadius: 8,
              padding: "18px 22px",
              background: `rgba(${hexRgb(comp.color)},0.05)`,
              boxShadow: `0 0 28px rgba(${hexRgb(comp.color)},0.1)`,
              transition: "all 0.3s",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 10,
              }}
            >
              <span style={{ fontSize: 28 }}>{comp.icon}</span>
              <div>
                <div
                  style={{ fontSize: 18, fontWeight: 800, color: comp.color }}
                >
                  {comp.label}
                </div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>
                  {comp.tagline}
                </div>
              </div>
            </div>
            <p
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.65)",
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              {comp.desc}
            </p>
          </div>

          {/* Internals grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              flex: 1,
            }}
          >
            {comp.internals.map((item, i) => (
              <div
                key={item.name}
                style={{
                  border: `1px solid rgba(${hexRgb(comp.color)},0.15)`,
                  borderRadius: 7,
                  padding: "12px 14px",
                  background: `rgba(${hexRgb(comp.color)},0.04)`,
                  transition: "all 0.3s",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginBottom: 5,
                  }}
                >
                  <div
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: comp.color,
                      flexShrink: 0,
                      boxShadow: `0 0 6px ${comp.color}`,
                    }}
                  />
                  <span
                    style={{ fontSize: 11, fontWeight: 700, color: comp.color }}
                  >
                    {item.name}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: 11,
                    color: "rgba(255,255,255,0.45)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Examples */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 7,
              padding: "12px 16px",
              background: "rgba(0,0,0,0.3)",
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
              Real-world examples
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              {comp.examples.map((ex) => (
                <div
                  key={ex}
                  style={{ display: "flex", gap: 8, alignItems: "flex-start" }}
                >
                  <div
                    style={{
                      width: 4,
                      height: 4,
                      borderRadius: "50%",
                      background: `rgba(${hexRgb(comp.color)},0.6)`,
                      marginTop: 5,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.45)",
                      lineHeight: 1.5,
                    }}
                  >
                    {ex}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          padding: "0 56px 16px",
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
          02 / 12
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
