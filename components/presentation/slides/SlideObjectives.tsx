"use client";

const objectives = [
  {
    emoji: "🧠",
    num: 1,
    title: "Call Stack Mastery",
    desc: "Understand how functions push/pop, why recursion limits exist, and how to avoid stack overflow.",
    color: "#f472b6",
  },
  {
    emoji: "⏱",
    num: 2,
    title: "Async Fundamentals",
    desc: "Grasp why JS is single-threaded yet non-blocking. Know the difference between async API types.",
    color: "#fbbf24",
  },
  {
    emoji: "🔄",
    num: 3,
    title: "Event Loop Architecture",
    desc: "Visualize how the event loop continuously checks queues and executes code in priority order.",
    color: "#818cf8",
  },
  {
    emoji: "🎯",
    num: 4,
    title: "Queue Priorities",
    desc: "Master Microtask vs Task Queue. Predict execution order of Promises, setTimeouts, and RAF.",
    color: "#34d399",
  },
  {
    emoji: "🐛",
    num: 5,
    title: "Debugging Async Issues",
    desc: "Identify and fix race conditions, stale closures, timing bugs, and callback hell with confidence.",
    color: "#38bdf8",
  },
  {
    emoji: "⚡",
    num: 6,
    title: "Performance Optimization",
    desc: "Write efficient async code. Know when to use Promises, async/await, Workers, and requestAnimationFrame.",
    color: "#fb923c",
  },
];

export default function SlideObjectives() {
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
      {[
        "rgba(244,114,182,0.06)",
        "rgba(251,191,36,0.05)",
        "rgba(129,140,248,0.06)",
        "rgba(52,211,153,0.05)",
        "rgba(56,189,248,0.06)",
        "rgba(251,146,60,0.05)",
      ].map((color, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: "80%",
            height: 2,
            background: color,
            top: `${15 + i * 14}%`,
            left: 0,
            pointerEvents: "none",
            opacity: 0.3,
          }}
        />
      ))}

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
          What You'll Master
        </h1>
        <p
          style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: 14,
            marginTop: 12,
            maxWidth: 600,
            lineHeight: 1.7,
          }}
        >
          Six key concepts to become fluent in JavaScript's async runtime
          architecture. After this presentation, you'll deeply understand how
          your code actually executes.
        </p>
      </div>

      {/* Grid */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 18,
          padding: "32px 48px 32px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {objectives.map((obj, i) => (
          <div
            key={obj.num}
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 12,
              padding: "20px 22px",
              background: "rgba(0,0,0,0.3)",
              position: "relative",
              overflow: "hidden",
              transition: "all 0.3s",
              cursor: "pointer",
            }}
            onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => {
              e.currentTarget.style.border = `1px solid ${obj.color}`;
              e.currentTarget.style.background = `rgba(${hexRgb(obj.color)}, 0.05)`;
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = `0 10px 24px rgba(${hexRgb(obj.color)}, 0.15)`;
            }}
            onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => {
              e.currentTarget.style.border = "1px solid rgba(255,255,255,0.06)";
              e.currentTarget.style.background = "rgba(0,0,0,0.3)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {/* Background accent */}
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: 80,
                height: 80,
                background: `radial-gradient(circle, ${obj.color} 0%, transparent 70%)`,
                opacity: 0.08,
                pointerEvents: "none",
              }}
            />

            {/* Content */}
            <div style={{ position: "relative", zIndex: 2 }}>
              <div style={{ fontSize: 40, marginBottom: 10 }}>{obj.emoji}</div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    color: obj.color,
                    textTransform: "uppercase",
                  }}
                >
                  Objective {obj.num}
                </div>
                <div
                  style={{
                    width: 24,
                    height: 1,
                    background: obj.color,
                    opacity: 0.3,
                  }}
                />
              </div>
              <h2
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: "rgba(255,255,255,0.95)",
                  margin: "0 0 10px",
                  lineHeight: 1.3,
                }}
              >
                {obj.title}
              </h2>
              <p
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.65,
                  margin: 0,
                }}
              >
                {obj.desc}
              </p>
            </div>

            {/* Number circle */}
            <div
              style={{
                position: "absolute",
                bottom: 16,
                right: 16,
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: `rgba(${hexRgb(obj.color)},0.1)`,
                border: `1px solid rgba(${hexRgb(obj.color)},0.25)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                fontWeight: 700,
                color: obj.color,
              }}
            >
              {obj.num}
            </div>
          </div>
        ))}
      </div>

      {/* Footer motivational message */}
      <div
        style={{
          padding: "20px 48px 24px",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(90deg, rgba(129,140,248,0.08), rgba(52,211,153,0.08), rgba(251,191,36,0.08))",
            borderRadius: 8,
            padding: "16px 20px",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <p
            style={{
              fontSize: 13,
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            <span style={{ color: "rgba(255,255,255,0.85)", fontWeight: 700 }}>
              🚀 By the end,
            </span>{" "}
            you'll have a mental model of the JavaScript runtime that actually
            matches how engines work internally. You'll stop guessing about
            async behavior and start knowing exactly what happens when code
            runs.
          </p>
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
