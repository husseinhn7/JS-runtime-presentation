"use client";
import { useState } from "react";

const contexts = [
  {
    name: "Global Execution Context",
    phase: "Global",
    color: "#fbbf24",
    code: `// Top-level code
const name = "JS";
const version = 2024;`,
    thisBinding: "window (browser) / global (Node)",
    scopeChain: ["Global Scope"],
    variables: [
      { name: "name", value: '"JS"', type: "string" },
      { name: "version", value: "2024", type: "number" },
    ],
    desc: "Created when the JS engine starts. There is always exactly one global execution context.",
  },
  {
    name: "add() Execution Context",
    phase: "Function",
    color: "#f472b6",
    code: `function add(x, y) {
  const result = x + y;
  return result;
}
add(5, 10);`,
    thisBinding: "undefined (strict) / window (sloppy)",
    scopeChain: ["add() Scope", "Global Scope"],
    variables: [
      { name: "x", value: "5", type: "number (param)" },
      { name: "y", value: "10", type: "number (param)" },
      { name: "result", value: "15", type: "number" },
    ],
    desc: "Created each time add() is invoked. Has its own scope, variables, and this binding.",
  },
  {
    name: "inner() Execution Context",
    phase: "Nested Function",
    color: "#34d399",
    code: `function outer() {
  const x = 10;
  function inner() {
    return x * 2; // closure
  }
  return inner();
}`,
    thisBinding: "undefined (strict) / window (sloppy)",
    scopeChain: ["inner() Scope", "outer() Scope", "Global Scope"],
    variables: [
      { name: "x", value: "10 (via closure)", type: "number (outer)" },
    ],
    desc: "Nested function context. Scope chain reaches up to outer() and global — this is how closures work.",
  },
];

const phases = [
  {
    name: "Creation Phase",
    color: "#818cf8",
    steps: [
      "this binding is determined",
      "Scope chain is established",
      "Variable Environment is created",
      "Variables are set to undefined (hoisting)",
      "Function declarations are fully hoisted",
    ],
  },
  {
    name: "Execution Phase",
    color: "#34d399",
    steps: [
      "Code runs line by line",
      "Variables are assigned their values",
      "Functions are called (new contexts created)",
      "Expressions are evaluated",
      "Context is popped when function returns",
    ],
  },
];

export default function Slide03_ExecutionContext() {
  const [activeCtx, setActiveCtx] = useState(0);
  const [activePhase, setActivePhase] = useState(0);
  const ctx = contexts[activeCtx];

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
          right: "10%",
          width: 500,
          height: 300,
          background:
            "radial-gradient(ellipse,rgba(129,140,248,0.06) 0%,transparent 70%)",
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
            Section 03
          </span>
          <span style={{ color: "rgba(255,255,255,0.12)", fontSize: 11 }}>
            // execution-context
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
          Execution{" "}
          <span
            style={{
              background: "linear-gradient(90deg,#818cf8,#34d399)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Context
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
          The environment in which JavaScript code is evaluated and executed.
        </p>
      </div>

      {/* Body */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1.2fr 1fr",
          gap: 18,
          padding: "20px 48px 24px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Col 1: What is it + phases */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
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
              Definition
            </div>
            <p
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              Every time a function is called (or the script starts), the JS
              engine creates an{" "}
              <span style={{ color: "#818cf8" }}>Execution Context</span> — a
              self-contained environment pushed onto the Call Stack.
            </p>
          </div>

          {/* 3 components */}
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 8,
              padding: "14px 16px",
              background: "rgba(255,255,255,0.015)",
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
              Contains
            </div>
            {[
              {
                label: "this binding",
                color: "#fbbf24",
                icon: "🎯",
                desc: "Points to the object that owns the current execution",
              },
              {
                label: "Scope Chain",
                color: "#f472b6",
                icon: "🔗",
                desc: "Chain of variable environments up to the global scope",
              },
              {
                label: "Variable Environment",
                color: "#34d399",
                icon: "📦",
                desc: "All variables and function declarations in this context",
              },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "flex-start",
                  marginBottom: 10,
                  paddingBottom: 10,
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <span style={{ fontSize: 16, flexShrink: 0 }}>{item.icon}</span>
                <div>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: item.color,
                      marginBottom: 2,
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: "rgba(255,255,255,0.35)",
                      lineHeight: 1.5,
                    }}
                  >
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Phases */}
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
                marginBottom: 10,
              }}
            >
              Two Phases
            </div>
            <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
              {phases.map((p, i) => (
                <button
                  key={p.name}
                  onClick={() => setActivePhase(i)}
                  style={{
                    flex: 1,
                    padding: "6px 8px",
                    borderRadius: 4,
                    border: `1px solid ${activePhase === i ? p.color : "rgba(255,255,255,0.08)"}`,
                    background:
                      activePhase === i
                        ? `rgba(${hexRgb(p.color)},0.1)`
                        : "transparent",
                    color:
                      activePhase === i ? p.color : "rgba(255,255,255,0.35)",
                    fontSize: 10,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    fontFamily: "inherit",
                  }}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <div>
              {phases[activePhase].steps.map((s, i) => (
                <div
                  key={s}
                  style={{
                    display: "flex",
                    gap: 8,
                    alignItems: "flex-start",
                    marginBottom: 6,
                  }}
                >
                  <div
                    style={{
                      width: 4,
                      height: 4,
                      borderRadius: "50%",
                      background: phases[activePhase].color,
                      marginTop: 5,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.5)",
                      lineHeight: 1.5,
                    }}
                  >
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Col 2: Interactive context viewer */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              fontSize: 10,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.2)",
              textTransform: "uppercase",
              marginBottom: 2,
            }}
          >
            Explore Execution Contexts
          </div>
          {/* Tabs */}
          <div style={{ display: "flex", gap: 6 }}>
            {contexts.map((c, i) => (
              <button
                key={c.phase}
                onClick={() => setActiveCtx(i)}
                style={{
                  flex: 1,
                  padding: "7px 4px",
                  borderRadius: 4,
                  border: `1px solid ${activeCtx === i ? c.color : "rgba(255,255,255,0.08)"}`,
                  background:
                    activeCtx === i
                      ? `rgba(${hexRgb(c.color)},0.1)`
                      : "transparent",
                  color: activeCtx === i ? c.color : "rgba(255,255,255,0.3)",
                  fontSize: 9,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  letterSpacing: "0.05em",
                  fontFamily: "inherit",
                }}
              >
                {c.phase}
              </button>
            ))}
          </div>

          {/* Context card */}
          <div
            style={{
              flex: 1,
              border: `1px solid rgba(${hexRgb(ctx.color)},0.3)`,
              borderRadius: 8,
              padding: "16px 18px",
              background: `rgba(${hexRgb(ctx.color)},0.04)`,
              boxShadow: `0 0 24px rgba(${hexRgb(ctx.color)},0.1)`,
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: ctx.color,
                marginBottom: 4,
              }}
            >
              {ctx.name}
            </div>
            <p
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.6,
                marginBottom: 14,
                marginTop: 0,
              }}
            >
              {ctx.desc}
            </p>

            {/* Code */}
            <div
              style={{
                background: "rgba(0,0,0,0.5)",
                borderRadius: 6,
                padding: "10px 12px",
                marginBottom: 12,
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <pre
                style={{
                  fontSize: 10,
                  lineHeight: 1.7,
                  margin: 0,
                  color: "rgba(255,255,255,0.5)",
                  overflow: "auto",
                }}
              >
                {ctx.code}
              </pre>
            </div>

            {/* this binding */}
            <div style={{ marginBottom: 10 }}>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: "0.15em",
                  color: "#fbbf24",
                  textTransform: "uppercase",
                  marginBottom: 5,
                }}
              >
                🎯 this binding
              </div>
              <div
                style={{
                  fontSize: 11,
                  padding: "5px 10px",
                  background: "rgba(251,191,36,0.07)",
                  border: "1px solid rgba(251,191,36,0.2)",
                  borderRadius: 4,
                  color: "rgba(255,255,255,0.6)",
                }}
              >
                {ctx.thisBinding}
              </div>
            </div>

            {/* Scope chain */}
            <div style={{ marginBottom: 10 }}>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: "0.15em",
                  color: "#f472b6",
                  textTransform: "uppercase",
                  marginBottom: 5,
                }}
              >
                🔗 Scope Chain
              </div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {ctx.scopeChain.map((s, i) => (
                  <div
                    key={s}
                    style={{ display: "flex", alignItems: "center", gap: 3 }}
                  >
                    <span
                      style={{
                        fontSize: 10,
                        padding: "3px 8px",
                        background: "rgba(244,114,182,0.07)",
                        border: "1px solid rgba(244,114,182,0.2)",
                        borderRadius: 3,
                        color: "rgba(255,255,255,0.55)",
                      }}
                    >
                      {s}
                    </span>
                    {i < ctx.scopeChain.length - 1 && (
                      <span
                        style={{ color: "rgba(255,255,255,0.2)", fontSize: 10 }}
                      >
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Variables */}
            <div>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: "0.15em",
                  color: "#34d399",
                  textTransform: "uppercase",
                  marginBottom: 5,
                }}
              >
                📦 Variable Environment
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {ctx.variables.map((v) => (
                  <div
                    key={v.name}
                    style={{
                      display: "flex",
                      gap: 6,
                      alignItems: "center",
                      padding: "4px 8px",
                      background: "rgba(52,211,153,0.05)",
                      border: "1px solid rgba(52,211,153,0.12)",
                      borderRadius: 4,
                    }}
                  >
                    <span
                      style={{ fontSize: 10, color: "#34d399", minWidth: 60 }}
                    >
                      {v.name}
                    </span>
                    <span
                      style={{ fontSize: 10, color: "rgba(255,255,255,0.2)" }}
                    >
                      →
                    </span>
                    <span
                      style={{ fontSize: 10, color: "rgba(255,255,255,0.6)" }}
                    >
                      {v.value}
                    </span>
                    <span
                      style={{
                        fontSize: 9,
                        color: "rgba(255,255,255,0.2)",
                        marginLeft: "auto",
                      }}
                    >
                      {v.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Col 3: Stack visual */}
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
              Call Stack View
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column-reverse",
                gap: 6,
              }}
            >
              {[...contexts].slice(0, activeCtx + 1).map((c, i) => (
                <div
                  key={c.name}
                  style={{
                    padding: "10px 14px",
                    borderRadius: 6,
                    background: `rgba(${hexRgb(c.color)},${i === activeCtx ? 0.12 : 0.05})`,
                    border: `1px solid rgba(${hexRgb(c.color)},${i === activeCtx ? 0.7 : 0.2})`,
                    boxShadow:
                      i === activeCtx
                        ? `0 0 16px rgba(${hexRgb(c.color)},0.25)`
                        : "none",
                    transition: "all 0.3s",
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color:
                        i === activeCtx ? c.color : "rgba(255,255,255,0.4)",
                    }}
                  >
                    {c.name}
                  </div>
                  {i === activeCtx && (
                    <div
                      style={{
                        fontSize: 9,
                        color: "rgba(255,255,255,0.3)",
                        marginTop: 3,
                      }}
                    >
                      ← currently executing
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 16,
                padding: "10px 12px",
                background: "rgba(0,0,0,0.4)",
                borderRadius: 6,
                border: "1px dashed rgba(255,255,255,0.06)",
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  color: "rgba(255,255,255,0.2)",
                  letterSpacing: "0.1em",
                  marginBottom: 4,
                }}
              >
                LIFECYCLE
              </div>
              {[
                "Function called → Context Created",
                "Context pushed to Call Stack",
                "Code executes line by line",
                "Function returns → Context destroyed",
                "GC reclaims memory",
              ].map((step, i) => (
                <div
                  key={step}
                  style={{ display: "flex", gap: 6, marginBottom: 4 }}
                >
                  <span
                    style={{
                      fontSize: 9,
                      color: "rgba(129,140,248,0.5)",
                      minWidth: 14,
                    }}
                  >
                    {i + 1}.
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      color: "rgba(255,255,255,0.35)",
                      lineHeight: 1.4,
                    }}
                  >
                    {step}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 12,
                border: "1px solid rgba(255,87,87,0.15)",
                borderRadius: 6,
                padding: "10px 12px",
                background: "rgba(255,87,87,0.04)",
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: "0.1em",
                  color: "#ff8a8a",
                  marginBottom: 4,
                }}
              >
                🗑 GARBAGE COLLECTION
              </div>
              <p
                style={{
                  fontSize: 10,
                  color: "rgba(255,255,255,0.4)",
                  lineHeight: 1.55,
                  margin: 0,
                }}
              >
                When a context is popped off the stack and no references remain,
                the JS engine's garbage collector reclaims its memory
                automatically.
              </p>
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
          03 / 07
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
