"use client";
import { useState } from "react";

const resources = [
  {
    category: "Official Specs & Docs",
    color: "#fbbf24",
    icon: "📜",
    items: [
      {
        title: "ECMAScript Specification",
        author: "ECMA International",
        url: "https://tc39.es/ecma262/",
        desc: "The official JS language spec. Defines execution contexts, the job queue, and the memory model.",
        type: "Spec",
      },
      {
        title: "HTML Living Standard — Event Loop",
        author: "WHATWG",
        url: "https://html.spec.whatwg.org/multipage/webappapis.html#event-loops",
        desc: "The authoritative definition of the browser event loop, task queues, and microtask checkpoints.",
        type: "Spec",
      },
      {
        title: "Node.js Event Loop Docs",
        author: "Node.js Foundation",
        url: "https://nodejs.org/en/docs/guides/event-loop-timers-and-nexttick",
        desc: "Official guide to Node's libuv-based event loop, phases, timers, and process.nextTick.",
        type: "Docs",
      },
    ],
  },
  {
    category: "Deep Dives & Articles",
    color: "#38bdf8",
    icon: "📖",
    items: [
      {
        title: "What the heck is the event loop anyway?",
        author: "Philip Roberts — JSConf EU 2014",
        url: "https://www.youtube.com/watch?v=8aGhZQkoFbQ",
        desc: "The definitive talk on the event loop. Introduced the Loupe visualizer. Watch this first.",
        type: "Talk",
      },
      {
        title: "Jake Archibald: In The Loop",
        author: "Jake Archibald — JSConf Asia 2018",
        url: "https://www.youtube.com/watch?v=cCOL7MC4Pl0",
        desc: "Goes deeper into microtasks, rendering, and requestAnimationFrame within the loop.",
        type: "Talk",
      },
      {
        title: "Tasks, microtasks, queues and schedules",
        author: "Jake Archibald",
        url: "https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/",
        desc: "Interactive article with step-through diagrams explaining task vs microtask priority.",
        type: "Article",
      },
      {
        title: "JavaScript Visualized — Event Loop",
        author: "Lydia Hallie",
        url: "https://dev.to/lydiahallie/javascript-visualized-event-loop-3dif",
        desc: "Beautifully animated GIF explanations of the event loop. Great for visual learners.",
        type: "Article",
      },
    ],
  },
  {
    category: "MDN Web Docs",
    color: "#34d399",
    icon: "🦊",
    items: [
      {
        title: "Concurrency model and Event Loop",
        author: "MDN Web Docs",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop",
        desc: "Clear explanation of the heap, stack, queue, and run-to-completion model with diagrams.",
        type: "Docs",
      },
      {
        title: "Using Promises",
        author: "MDN Web Docs",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises",
        desc: "Comprehensive guide to the Promise API, chaining, and microtask timing.",
        type: "Docs",
      },
      {
        title: "Execution context",
        author: "MDN Web Docs",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Execution_context",
        desc: "Definition and explanation of execution contexts, the call stack, and scope chains.",
        type: "Docs",
      },
    ],
  },
  {
    category: "Tools & Visualizers",
    color: "#a78bfa",
    icon: "🛠",
    items: [
      {
        title: "Loupe",
        author: "Philip Roberts",
        url: "http://latentflip.com/loupe/",
        desc: "Interactive visualizer for the call stack, Web APIs, callback queue, and event loop in real time.",
        type: "Tool",
      },
      {
        title: "JavaScript Visualizer 9000",
        author: "Tyler McGinnis",
        url: "https://www.jsv9000.app/",
        desc: "Step-through async code visualization with call stack, task queue, microtask queue, and console.",
        type: "Tool",
      },
      {
        title: "V8 — The JavaScript Engine",
        author: "Google V8 Team",
        url: "https://v8.dev/",
        desc: "Official site for V8, the JS engine powering Chrome, Node.js, and Deno. Blog posts on JIT & GC.",
        type: "Tool",
      },
    ],
  },
];

const typeColors = {
  Spec: {
    bg: "rgba(251,191,36,0.08)",
    border: "rgba(251,191,36,0.3)",
    text: "#fbbf24",
  },
  Docs: {
    bg: "rgba(52,211,153,0.07)",
    border: "rgba(52,211,153,0.25)",
    text: "#34d399",
  },
  Talk: {
    bg: "rgba(244,114,182,0.07)",
    border: "rgba(244,114,182,0.25)",
    text: "#f472b6",
  },
  Article: {
    bg: "rgba(56,189,248,0.07)",
    border: "rgba(56,189,248,0.25)",
    text: "#38bdf8",
  },
  Tool: {
    bg: "rgba(167,139,250,0.07)",
    border: "rgba(167,139,250,0.25)",
    text: "#a78bfa",
  },
};

export default function SlideResources() {
  const [hovered, setHovered] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  const displayed = activeCategory
    ? resources.filter((r) => r.category === activeCategory)
    : resources;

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
        overflow: "auto",
        paddingTop: 40,
      }}
    >
      {/* Grid */}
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
          bottom: -120,
          left: "50%",
          transform: "translateX(-50%)",
          width: 800,
          height: 300,
          background:
            "radial-gradient(ellipse,rgba(167,139,250,0.05) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Header */}
      <div style={{ padding: "28px 56px 0", position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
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
                  border: "1px solid rgba(167,139,250,0.25)",
                  padding: "3px 12px",
                  borderRadius: 2,
                  textTransform: "uppercase",
                }}
              >
                12 / 12
              </span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.1)" }}>
                // resources
              </span>
            </div>
            <h1
              style={{
                fontSize: "clamp(24px,3.5vw,44px)",
                fontWeight: 800,
                margin: "0 0 4px",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
              }}
            >
              Further{" "}
              <span
                style={{
                  background: "linear-gradient(90deg,#a78bfa,#38bdf8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Reading
              </span>
            </h1>
            <p
              style={{
                color: "rgba(255,255,255,0.35)",
                fontSize: 12,
                margin: 0,
              }}
            >
              The sources, specs, and tools that power this presentation.
            </p>
          </div>

          {/* Category filter pills */}
          <div
            style={{
              display: "flex",
              gap: 6,
              flexWrap: "wrap",
              justifyContent: "flex-end",
              maxWidth: 420,
            }}
          >
            <button
              onClick={() => setActiveCategory(null)}
              style={{
                padding: "5px 12px",
                borderRadius: 4,
                cursor: "pointer",
                fontFamily: "inherit",
                border: `1px solid ${!activeCategory ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.08)"}`,
                background: !activeCategory
                  ? "rgba(255,255,255,0.06)"
                  : "transparent",
                color: !activeCategory
                  ? "rgba(255,255,255,0.8)"
                  : "rgba(255,255,255,0.3)",
                fontSize: 10,
                transition: "all 0.2s",
              }}
            >
              All
            </button>
            {resources.map((r) => (
              <button
                key={r.category}
                onClick={() =>
                  setActiveCategory(
                    activeCategory === r.category ? null : r.category,
                  )
                }
                style={{
                  padding: "5px 12px",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  border: `1px solid ${activeCategory === r.category ? r.color : "rgba(255,255,255,0.08)"}`,
                  background:
                    activeCategory === r.category
                      ? `rgba(${hexRgb(r.color)},0.08)`
                      : "transparent",
                  color:
                    activeCategory === r.category
                      ? r.color
                      : "rgba(255,255,255,0.3)",
                  fontSize: 10,
                  transition: "all 0.2s",
                }}
              >
                {r.icon} {r.category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Resource grid */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "16px 56px 16px",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {displayed.map((section) => (
            <div key={section.category}>
              {/* Section label */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 10,
                }}
              >
                <span style={{ fontSize: 14 }}>{section.icon}</span>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: section.color,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  {section.category}
                </span>
                <div
                  style={{
                    flex: 1,
                    height: 1,
                    background: `rgba(${hexRgb(section.color)},0.15)`,
                  }}
                />
                <span style={{ fontSize: 9, color: "rgba(255,255,255,0.2)" }}>
                  {section.items.length} resources
                </span>
              </div>

              {/* Cards row */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${section.items.length}, 1fr)`,
                  gap: 10,
                }}
              >
                {section.items.map((item, i) => {
                  const key = `${section.category}-${i}`;
                  const tc = typeColors[item.type]  || typeColors.Docs;
                  const isHov = hovered === key;
                  return (
                    <a
                      key={key}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setHovered(key)}
                      onMouseLeave={() => setHovered(null)}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                        padding: "14px 16px",
                        borderRadius: 7,
                        textDecoration: "none",
                        border: `1px solid ${isHov ? section.color : "rgba(255,255,255,0.06)"}`,
                        background: isHov
                          ? `rgba(${hexRgb(section.color)},0.06)`
                          : "rgba(255,255,255,0.015)",
                        boxShadow: isHov
                          ? `0 0 18px rgba(${hexRgb(section.color)},0.12)`
                          : "none",
                        transition: "all 0.22s",
                        cursor: "pointer",
                      }}
                    >
                      {/* Type badge + external link hint */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span
                          style={{
                            fontSize: 9,
                            padding: "2px 7px",
                            borderRadius: 3,
                            background: tc.bg,
                            border: `1px solid ${tc.border}`,
                            color: tc.text,
                            letterSpacing: "0.08em",
                          }}
                        >
                          {item.type}
                        </span>
                        {isHov && (
                          <span
                            style={{
                              fontSize: 10,
                              color: "rgba(255,255,255,0.25)",
                            }}
                          >
                            ↗
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <div
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: isHov
                            ? section.color
                            : "rgba(255,255,255,0.75)",
                          lineHeight: 1.35,
                          transition: "color 0.2s",
                        }}
                      >
                        {item.title}
                      </div>

                      {/* Author */}
                      <div
                        style={{ fontSize: 10, color: "rgba(255,255,255,0.3)" }}
                      >
                        {item.author}
                      </div>

                      {/* Desc */}
                      <p
                        style={{
                          fontSize: 10,
                          color: "rgba(255,255,255,0.4)",
                          lineHeight: 1.6,
                          margin: 0,
                        }}
                      >
                        {item.desc}
                      </p>

                      {/* URL */}
                      <div
                        style={{
                          fontSize: 9,
                          color: isHov
                            ? section.color
                            : "rgba(255,255,255,0.15)",
                          marginTop: "auto",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          transition: "color 0.2s",
                        }}
                      >
                        {item.url}
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "10px 56px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <div
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: "#a78bfa",
              boxShadow: "0 0 8px #a78bfa",
            }}
          />
          <span
            style={{
              fontSize: 9,
              color: "rgba(255,255,255,0.12)",
              letterSpacing: "0.12em",
            }}
          >
            JS RUNTIME INTERNALS
          </span>
        </div>
        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.12)" }}>
          12 / 12
        </span>
      </div>
    </div>
  );
}

function hexRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16),
    g = parseInt(hex.slice(3, 5), 16),
    b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}
