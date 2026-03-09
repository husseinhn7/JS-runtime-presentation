"use client";
import { useState, useEffect } from "react";

export default function Slide00_Title() {
  const [tick, setTick] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const t = setInterval(() => setTick((n) => n + 1), 60);
    return () => clearInterval(t);
  }, []);

  // Animated call stack frames for decoration
  const frames = ["main()", "add(5,10)", "multiply(2,3)"];
  const stackStep = Math.floor(tick / 28) % 8;
  const stackFrames =
    stackStep < 3
      ? frames.slice(0, stackStep + 1)
      : stackStep < 6
        ? frames.slice(0, 6 - stackStep)
        : [];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#060609",
        width: "100%",
        padding: 48,
        color: "#e2e8f0",
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        // overflow: "hidden",
      }}
    >
      {/* Animated grid */}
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

      {/* Large center glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 700,
          height: 400,
          background:
            "radial-gradient(ellipse, rgba(251,191,36,0.07) 0%, rgba(244,114,182,0.04) 40%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Decorative floating tokens — left side */}
      <div
        style={{
          position: "absolute",
          left: 48,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: 10,
          opacity: 0.35,
        }}
      >
        {[
          "setTimeout(cb, 0)",
          "Promise.resolve()",
          "fetch(url)",
          "console.log()",
          "async/await",
        ].map((token, i) => (
          <div
            key={token}
            style={{
              fontSize: 10,
              color: "rgba(52,211,153,0.6)",
              padding: "4px 10px",
              border: "1px solid rgba(52,211,153,0.15)",
              borderRadius: 4,
              background: "rgba(52,211,153,0.04)",
              transform: `translateX(${Math.sin(tick * 0.018 + i) * 6}px)`,
              transition: "transform 0.1s",
            }}
          >
            {token}
          </div>
        ))}
      </div>

      {/* Decorative animated call stack — right side */}
      <div
        style={{
          position: "absolute",
          right: 64,
          top: "50%",
          transform: "translateY(-50%)",
          width: 160,
          opacity: 0.4,
        }}
      >
        <div
          style={{
            fontSize: 9,
            color: "rgba(255,255,255,0.2)",
            letterSpacing: "0.15em",
            marginBottom: 8,
          }}
        >
          CALL STACK
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column-reverse",
            gap: 5,
            minHeight: 120,
          }}
        >
          {stackFrames.map((f, i) => (
            <div
              key={f + i}
              style={{
                padding: "5px 8px",
                borderRadius: 4,
                fontSize: 10,
                border: `1px solid rgba(244,114,182,${i === stackFrames.length - 1 ? 0.7 : 0.2})`,
                background: `rgba(244,114,182,${i === stackFrames.length - 1 ? 0.12 : 0.04})`,
                color:
                  i === stackFrames.length - 1
                    ? "#f472b6"
                    : "rgba(255,255,255,0.35)",
              }}
            >
              {f}
            </div>
          ))}
        </div>
        <div
          style={{
            fontSize: 9,
            color: "rgba(251,191,36,0.4)",
            marginTop: 8,
            textAlign: "center",
          }}
        >
          ↻ event loop
        </div>
      </div>

      {/* Main content — centered */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 2,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            fontSize: 10,
            letterSpacing: "0.3em",
            color: "rgba(255,255,255,0.25)",
            textTransform: "uppercase",
            marginBottom: 24,
            border: "1px solid rgba(255,255,255,0.07)",
            padding: "5px 18px",
            borderRadius: 2,
          }}
        >
          Interactive Deep Dive
        </div>

        {/* Main title */}
        <h1
          style={{
            fontSize: "clamp(42px, 7vw, 86px)",
            fontWeight: 800,
            margin: "0 0 8px",
            lineHeight: 1.0,
            letterSpacing: "-0.04em",
            textAlign: "center",
          }}
        >
          JavaScript
        </h1>
        <h1
          style={{
            fontSize: "clamp(42px, 7vw, 86px)",
            fontWeight: 800,
            margin: "0 0 32px",
            lineHeight: 1.0,
            letterSpacing: "-0.04em",
            textAlign: "center",
            background:
              "linear-gradient(90deg, #fbbf24 0%, #f472b6 50%, #818cf8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Under the Hood
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 15,
            color: "rgba(255,255,255,0.4)",
            lineHeight: 1.7,
            textAlign: "center",
            maxWidth: 480,
            margin: "0 0 40px",
          }}
        >
          How the Runtime, Call Stack, Event Loop,
          <br />
          and Queues make JavaScript work.
        </p>

        {/* Tag row */}
        <div
          style={{
            display: "flex",
            gap: 10,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[
            { label: "JS Engine", color: "#f472b6" },
            { label: "Call Stack", color: "#fbbf24" },
            { label: "Event Loop", color: "#34d399" },
            { label: "Promises", color: "#818cf8" },
            { label: "Async/Await", color: "#38bdf8" },
            { label: "Task Queues", color: "#fb923c" },
          ].map((tag) => (
            <span
              key={tag.label}
              style={{
                fontSize: 11,
                padding: "4px 12px",
                border: `1px solid rgba(${hexRgb(tag.color)}, 0.3)`,
                background: `rgba(${hexRgb(tag.color)}, 0.07)`,
                borderRadius: 4,
                color: tag.color,
                letterSpacing: "0.04em",
              }}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          padding: "0 48px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
          zIndex: 2,
          borderTop: "1px solid rgba(255,255,255,0.04)",
          paddingTop: 16,
          opacity: visible ? 1 : 0,
          transition: "opacity 1.2s ease",
        }}
      >
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#fbbf24",
              boxShadow: "0 0 8px #fbbf24",
            }}
          />
          <span
            style={{
              fontSize: 10,
              color: "rgba(255,255,255,0.2)",
              letterSpacing: "0.15em",
            }}
          >
            JS RUNTIME INTERNALS
          </span>
        </div>
        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.15)" }}>
          00 / 12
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
