"use client";

const resources = [
  {
    category: "Specifications & Standards",
    color: "#818cf8",
    icon: "📋",
    items: [
      {
        name: "ECMAScript Specification (ECMA-262)",
        url: "https://tc39.es/ecma262/",
        desc: "The official JS standard. Defines Call Stack, Event Loop, and execution model.",
      },
      {
        name: "HTML Living Standard - Event Loop",
        url: "https://html.spec.whatwg.org/multipage/webappapis.html#event-loop",
        desc: "How browsers implement the event loop. Deep technical reference.",
      },
      {
        name: "Web APIs Specification",
        url: "https://www.w3.org/TR/",
        desc: "Defines Promises, fetc, timers, and DOM APIs.",
      },
    ],
  },
  {
    category: "Article & Blogs",
    color: "#34d399",
    icon: "📝",
    items: [
      {
        name: "Jake Archibald: In Search of Render Time",
        url: "https://www.youtube.com/watch?v=cCOL7MC4Pl0",
        desc: "Excellent talk on animation frames, microtasks, and scheduling.",
      },
      {
        name: "Philip Roberts: What the heck is the event loop anyway?",
        url: "https://www.youtube.com/watch?v=8aGhZQkoFbQ",
        desc: "Classic visual explanation of the event loop. Perfect introduction.",
      },
      {
        name: "JavaScript Visualized: Event Loop",
        url: "https://dev.to/lydiahallie/javascript-visualized-event-loop-3dif",
        desc: "Lydia Hallie's brilliant visual guide with animated gifs.",
      },
      {
        name: "Microtasks and Macrotasks",
        url: "https://javascript.info/event-loop#macrotasks-and-microtasks",
        desc: "JavaScript.info's in-depth explanation.",
      },
    ],
  },
  {
    category: "Interactive Tools",
    color: "#fb923c",
    icon: "🛠",
    items: [
      {
        name: "Loupe - Event Loop Visualizer",
        url: "http://latentflip.com/loupe",
        desc: "Run JS code and watch the call stack, event loop, and queues in real-time.",
      },
      {
        name: "JavaScript.info - Promise",
        url: "https://javascript.info/promise",
        desc: "Interactive tutorial on Promises with runnable examples.",
      },
      {
        name: "Async/Await Playground",
        url: "https://jsoncrack.com/editor",
        desc: "Visualize and debug async code flow.",
      },
    ],
  },
  {
    category: "MDN Documentation",
    color: "#f472b6",
    icon: "📚",
    items: [
      {
        name: "MDN: JavaScript Event Loop",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop",
        desc: "Official MDN reference on the event loop.",
      },
      {
        name: "MDN: Promise",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
        desc: "Complete Promise API documentation.",
      },
      {
        name: "MDN: async/await",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
        desc: "Async/await syntax and examples.",
      },
      {
        name: "MDN: Call Stack",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Call_stack",
        desc: "Quick reference on call stack mechanics.",
      },
    ],
  },
  {
    category: "Deep Technical Content",
    color: "#38bdf8",
    icon: "🔬",
    items: [
      {
        name: "V8 Blog: Understanding the Event Loop",
        url: "https://v8.dev/blog/posts",
        desc: "Chrome's V8 team explains internals. For advanced learners.",
      },
      {
        name: "System Design Interview - JavaScript Runtime",
        url: "https://www.frontendinterviewhandbook.com/javascript-questions/",
        desc: "JavaScript event loop in interview context.",
      },
      {
        name: "Jake Archibald: Scheduling and Event Loop in Depth",
        url: "https://www.youtube.com/watch?v=cCOL7MC4Pl0",
        desc: "Advanced patterns for scheduling and performance.",
      },
    ],
  },
  {
    category: "Practice & Problems",
    color: "#fbbf24",
    icon: "🎯",
    items: [
      {
        name: "LeetCode - Event Loop Problems",
        url: "https://leetcode.com/",
        desc: "Real interview questions about async and event loop.",
      },
      {
        name: "Frontend Masters Courses",
        url: "https://frontendmasters.com/",
        desc: "In-depth courses on JS runtime and architecture.",
      },
      {
        name: "JavaScript Visualized Series",
        url: "https://dev.to/lydiahallie",
        desc: "Visual guides by Lydia Hallie covering many runtime topics.",
      },
    ],
  },
];

export default function Slideresources() {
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
      <div style={{ padding: "40px 48px 0", position: "relative", zIndex: 2 }}>
        <h1
          style={{
            fontSize: "clamp(32px,5vw,56px)",
            fontWeight: 800,
            margin: 0,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
          }}
        >
          Further Learning
        </h1>
        <p
          style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: 14,
            marginTop: 12,
            maxWidth: 700,
            lineHeight: 1.7,
          }}
        >
          Continue your journey into JavaScript internals with these curated
          resources. From official specs to interactive visualizers, everything
          you need to deepen your understanding.
        </p>
      </div>

      {/* Resources grid */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 18,
          padding: "28px 48px 24px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {resources.map((section) => (
          <div
            key={section.category}
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 10,
              padding: "18px 20px",
              background: "rgba(0,0,0,0.2)",
              overflow: "hidden",
            }}
          >
            {/* Section header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 14,
                paddingBottom: 12,
                borderBottom: `1px solid rgba(${hexRgb(section.color)},0.2)`,
              }}
            >
              <span style={{ fontSize: 24 }}>{section.icon}</span>
              <h2
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: section.color,
                  margin: 0,
                  letterSpacing: "0.05em",
                }}
              >
                {section.category}
              </h2>
            </div>

            {/* Items */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {section.items.map((item, i) => (
                <a
                  key={i}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    textDecoration: "none",
                    cursor: "pointer",
                    display: "block",
                    padding: "10px 12px",
                    borderRadius: 6,
                    background: `rgba(${hexRgb(section.color)},0.05)`,
                    border: `1px solid rgba(${hexRgb(section.color)},0.15)`,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `rgba(${hexRgb(section.color)},0.12)`;
                    e.currentTarget.style.borderColor = `rgba(${hexRgb(section.color)},0.4)`;
                    e.currentTarget.style.transform = "translateX(4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = `rgba(${hexRgb(section.color)},0.05)`;
                    e.currentTarget.style.borderColor = `rgba(${hexRgb(section.color)},0.15)`;
                    e.currentTarget.style.transform = "translateX(0)";
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 10,
                        color: section.color,
                        marginTop: 1,
                        flexShrink: 0,
                      }}
                    >
                      →
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: section.color,
                          marginBottom: 3,
                        }}
                      >
                        {item.name}
                      </div>
                      <div
                        style={{
                          fontSize: 10,
                          color: "rgba(255,255,255,0.4)",
                          lineHeight: 1.5,
                        }}
                      >
                        {item.desc}
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom callout */}
      <div
        style={{
          padding: "16px 48px 20px",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(90deg, rgba(129,140,248,0.04), rgba(52,211,153,0.04))",
            borderRadius: 8,
            padding: "14px 18px",
            border: "1px solid rgba(255,255,255,0.06)",
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            gap: 12,
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 24 }}>🎓</span>
          <div>
            <p
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.75)",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              <span style={{ fontWeight: 700 }}>Recommendation:</span> Start
              with "Loupe" to visualize the concepts, then read Jake Archibald's
              talk, and finally dig into the specs when you're ready for the
              deep end.
            </p>
          </div>
        </div>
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
