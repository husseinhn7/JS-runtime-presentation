"use client";
import { useState } from "react";

const runtimes = [
  {
    name: "Browser",
    icon: "🌐",
    color: "#38bdf8",
    engines: [
      "V8 (Chrome)",
      "SpiderMonkey (Firefox)",
      "JavaScriptCore (Safari)",
    ],
    hostApis: [
      "DOM API",
      "fetch / XHR",
      "setTimeout",
      "localStorage",
      "Canvas",
      "WebSockets",
    ],
    desc: "Executes JS inside web pages. Provides DOM manipulation, user events, and network calls.",
    example: `// Browser-only API
document.querySelector("#btn")
  .addEventListener("click", () => {
    fetch("/api/data").then(...)
  });`,
  },
  {
    name: "Node.js",
    icon: "⬡",
    color: "#4ade80",
    engines: ["V8 (Google)"],
    hostApis: [
      "fs (file system)",
      "http / https",
      "process",
      "Buffer",
      "child_process",
      "streams",
    ],
    desc: "Executes JS on servers and build tools. No DOM — instead provides file and network I/O.",
    example: `// Node.js-only API
const fs = require('fs');
fs.readFile('./data.json', (err, data) => {
  console.log(JSON.parse(data));
});`,
  },
  {
    name: "Deno",
    icon: "🦕",
    color: "#a78bfa",
    engines: ["V8 (Google)"],
    hostApis: [
      "Deno.readFile",
      "Web Fetch API",
      "WebSocket",
      "Deno.serve",
      "Web Crypto",
    ],
    desc: "Modern secure runtime. TypeScript-first, uses web-standard APIs, permissions-based security.",
    example: `// Deno — TypeScript native
const data = await Deno.readTextFile("./data.json");
const json = JSON.parse(data);
console.log(json);`,
  },
  {
    name: "Bun",
    icon: "🍞",
    color: "#fb923c",
    engines: ["JavaScriptCore (Apple)"],
    hostApis: ["Bun.serve", "Bun.file", "SQLite", "bun:test", "Bun.build"],
    desc: "Ultra-fast all-in-one runtime. Built-in bundler, test runner, and package manager.",
    example: `// Bun — ultra fast server
Bun.serve({
  port: 3000,
  fetch(req) {
    return new Response("Hello!");
  }
});`,
  },
];

export default function Slide01_RuntimeEnvs() {
  const [active, setActive] = useState<number>(0);
  const rt = runtimes[active];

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
          top: -150,
          left: "50%",
          transform: "translateX(-50%)",
          width: 700,
          height: 350,
          background: `radial-gradient(ellipse,rgba(${hexRgb(rt.color)},0.06) 0%,transparent 70%)`,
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
              color: "#fbbf24",
              border: "1px solid rgba(251,191,36,0.25)",
              padding: "3px 12px",
              borderRadius: 2,
              textTransform: "uppercase",
            }}
          >
            Section 01
          </span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.1)" }}>
            // what-is-a-runtime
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
          JavaScript{" "}
          <span
            style={{
              background: "linear-gradient(90deg,#fbbf24,#38bdf8)",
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
            margin: 0,
            maxWidth: 600,
            lineHeight: 1.65,
          }}
        >
          The complete environment that executes your JavaScript — far more than
          the language itself.
        </p>
      </div>

      {/* Body */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr",
          gap: 20,
          padding: "20px 56px 24px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Left: Definition + simple diagram */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Definition */}
          <div
            style={{
              border: "1px solid rgba(251,191,36,0.18)",
              borderRadius: 8,
              padding: "18px 20px",
              background: "rgba(251,191,36,0.04)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.2em",
                color: "#fbbf24",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Definition
            </div>
            <p
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              A <span style={{ color: "#fbbf24" }}>JavaScript Runtime</span> is
              the environment that provides everything JavaScript needs to
              execute — the <span style={{ color: "#f472b6" }}>engine</span>{" "}
              that runs JS code, plus all the extra{" "}
              <span style={{ color: "#34d399" }}>capabilities</span> provided by
              the host (timers, file I/O, network, DOM…).
            </p>
          </div>

          {/* What it wraps */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8,
              padding: "16px 18px",
              background: "rgba(255,255,255,0.01)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.2em",
                color: "rgba(255,255,255,0.25)",
                textTransform: "uppercase",
                marginBottom: 14,
              }}
            >
              Every Runtime Bundles
            </div>
            {[
              {
                label: "JS Engine",
                icon: "⚙️",
                color: "#f472b6",
                desc: "Parses, compiles & executes JS. e.g. V8, SpiderMonkey",
              },
              {
                label: "Host APIs",
                icon: "🔌",
                color: "#34d399",
                desc: "Extra powers from the host — timers, fetch, DOM, fs…",
              },
              {
                label: "Event Loop",
                icon: "↻",
                color: "#fbbf24",
                desc: "Orchestrates when callbacks run",
              },
              {
                label: "Task Queues",
                icon: "▦",
                color: "#818cf8",
                desc: "Hold callbacks waiting to be executed",
              },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "center",
                  padding: "8px 10px",
                  borderRadius: 5,
                  marginBottom: 6,
                  border: "1px solid rgba(255,255,255,0.04)",
                  background: "rgba(0,0,0,0.2)",
                }}
              >
                <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
                <div>
                  <div
                    style={{ fontSize: 11, fontWeight: 700, color: item.color }}
                  >
                    {item.label}
                  </div>
                  <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)" }}>
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Key insight */}
          <div
            style={{
              border: "1px solid rgba(56,189,248,0.18)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(56,189,248,0.04)",
              marginTop: "auto",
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
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              The JS <em>language spec</em> only defines the engine. Everything
              else — <code style={{ color: "#34d399" }}>setTimeout</code>,{" "}
              <code style={{ color: "#34d399" }}>fetch</code>,{" "}
              <code style={{ color: "#34d399" }}>fs.readFile</code> — is
              provided by the runtime host. That's why the same JS behaves
              slightly differently across runtimes.
            </p>
          </div>
        </div>

        {/* Right: Runtime explorer */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              fontSize: 10,
              letterSpacing: "0.2em",
              color: "rgba(255,255,255,0.2)",
              textTransform: "uppercase",
            }}
          >
            Runtime Environments — click to explore
          </div>

          {/* Tab row */}
          <div style={{ display: "flex", gap: 8 }}>
            {runtimes.map((r, i) => (
              <button
                key={r.name}
                onClick={() => setActive(i)}
                style={{
                  flex: 1,
                  padding: "9px 8px",
                  borderRadius: 6,
                  cursor: "pointer",
                  border: `1px solid ${active === i ? r.color : "rgba(255,255,255,0.07)"}`,
                  background:
                    active === i
                      ? `rgba(${hexRgb(r.color)},0.1)`
                      : "rgba(0,0,0,0.3)",
                  color: active === i ? r.color : "rgba(255,255,255,0.35)",
                  fontSize: 11,
                  fontWeight: active === i ? 700 : 400,
                  transition: "all 0.2s",
                  fontFamily: "inherit",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <span style={{ fontSize: 20 }}>{r.icon}</span>
                <span>{r.name}</span>
              </button>
            ))}
          </div>

          {/* Detail card */}
          <div
            style={{
              flex: 1,
              border: `1px solid rgba(${hexRgb(rt.color)},0.3)`,
              borderRadius: 8,
              padding: "18px 20px",
              background: `rgba(${hexRgb(rt.color)},0.04)`,
              boxShadow: `0 0 24px rgba(${hexRgb(rt.color)},0.1)`,
              display: "flex",
              flexDirection: "column",
              gap: 14,
              transition: "all 0.3s",
            }}
          >
            <div>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{rt.icon}</div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: rt.color,
                  marginBottom: 4,
                }}
              >
                {rt.name}
              </div>
              <p
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {rt.desc}
              </p>
            </div>

            {/* Engine */}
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
                JS Engine
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {rt.engines.map((e) => (
                  <span
                    key={e}
                    style={{
                      fontSize: 10,
                      padding: "3px 10px",
                      border: `1px solid rgba(244,114,182,0.3)`,
                      borderRadius: 3,
                      color: "#f472b6",
                      background: "rgba(244,114,182,0.06)",
                    }}
                  >
                    {e}
                  </span>
                ))}
              </div>
            </div>

            {/* Host APIs */}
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
                Host APIs Provided
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {rt.hostApis.map((api) => (
                  <span
                    key={api}
                    style={{
                      fontSize: 10,
                      padding: "3px 10px",
                      border: `1px solid rgba(${hexRgb(rt.color)},0.2)`,
                      borderRadius: 3,
                      color: rt.color,
                      background: `rgba(${hexRgb(rt.color)},0.07)`,
                    }}
                  >
                    {api}
                  </span>
                ))}
              </div>
            </div>

            {/* Code example */}
            <div style={{ flex: 1 }}>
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
                  fontSize: 11,
                  lineHeight: 1.75,
                  margin: 0,
                  color: `rgba(${hexRgb(rt.color)},0.85)`,
                  background: "rgba(0,0,0,0.5)",
                  padding: "12px 14px",
                  borderRadius: 6,
                  border: `1px solid rgba(${hexRgb(rt.color)},0.1)`,
                  overflow: "auto",
                }}
              >
                {rt.example}
              </pre>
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
          01 / 12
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
