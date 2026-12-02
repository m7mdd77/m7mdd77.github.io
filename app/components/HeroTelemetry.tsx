"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";

const CONTOUR_LINES = Array.from({ length: 18 }, (_, i) => {
  const y = 30 + i * 16;
  return {
    id: i,
    accent: i % 5 === 0,
    warm: i === 7,
    d: `M -20 ${y} C 95 ${y + 42 - i * 1.3}, 180 ${y - 48 + i * 1.9}, 275 ${y + 14} S 415 ${y + 48 - i * 1.2}, 525 ${y - 10}`,
  };
});

const POINTS: [number, number][] = [
  [92, 212],
  [188, 152],
  [290, 178],
  [396, 102],
];

export function HeroTelemetry() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 70, gy: 30 });

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 8,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 70, gy: 30 });
  };

  return (
    <figure
      className="telemetry-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--rx": `${tilt.rx.toFixed(2)}deg`,
          "--ry": `${tilt.ry.toFixed(2)}deg`,
          "--gx": `${tilt.gx}%`,
          "--gy": `${tilt.gy}%`,
        } as CSSProperties
      }
    >
      <div className="telemetry-visual">
        <svg
          viewBox="0 0 500 320"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <pattern id="atlas-grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 H 0 V 30" fill="none" stroke="rgba(167, 243, 208, 0.07)" strokeWidth="1" />
            </pattern>
            <radialGradient id="atlas-orb" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f5b971" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#34d399" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#071310" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="signal-path" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="55%" stopColor="#a7f3d0" />
              <stop offset="100%" stopColor="#f5b971" />
            </linearGradient>
          </defs>

          <rect width="500" height="320" fill="#071310" />
          <rect width="500" height="320" fill="url(#atlas-grid)" />
          <circle cx="378" cy="102" r="98" fill="url(#atlas-orb)" className="atlas-orb" />

          <g className="contour-drift">
            {CONTOUR_LINES.map((line) => (
              <path
                key={line.id}
                d={line.d}
                fill="none"
                stroke={
                  line.warm
                    ? "rgba(245, 185, 113, 0.42)"
                    : line.accent
                      ? "rgba(52, 211, 153, 0.48)"
                      : "rgba(110, 231, 183, 0.16)"
                }
                strokeWidth={line.accent ? 1.5 : 0.9}
              />
            ))}
          </g>

          <path
            d="M 92 212 L 188 152 L 290 178 L 396 102"
            fill="none"
            stroke="url(#signal-path)"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="signal-dash"
          />

          {POINTS.map(([x, y], idx) => (
            <g key={x}>
              <circle
                cx={x}
                cy={y}
                r={idx === 3 ? 12 : 8}
                fill="none"
                stroke={idx === 3 ? "rgba(245, 185, 113, 0.45)" : "rgba(52, 211, 153, 0.35)"}
                strokeWidth="1.2"
                className="waypoint-ring"
              />
              <circle
                cx={x}
                cy={y}
                r="4"
                fill={idx === 3 ? "#fde68a" : "#ecfdf5"}
                stroke="#071310"
                strokeWidth="2"
              />
            </g>
          ))}
        </svg>
        <div className="telemetry-scan" aria-hidden="true" />
      </div>

      <figcaption className="telemetry-caption">
        <span>Bahrain</span>
        <span>UTC+3</span>
      </figcaption>
    </figure>
  );
}
