import { useEffect, useRef, useState } from "react";

interface Spark {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  shape: "star" | "heart" | "circle";
}

const COLORS = [
  "#FFD700", "#FF85A1", "#FFC0CB", "#FFB347", "#E8B4F8",
  "#FF69B4", "#FFFACD", "#FFA07A", "#F8C8D4", "#FFE4E1",
];

const SHAPES = ["star", "heart", "circle"] as const;

let sparkId = 0;

export function SparkCursor() {
  const [sparks, setSparks] = useState<Spark[]>([]);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const animFrameRef = useRef<number>(0);
  const sparksRef = useRef<Spark[]>([]);
  const lastEmit = useRef(0);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      setCursorPos({ x: e.clientX, y: e.clientY });
      if (now - lastEmit.current > 40) {
        lastEmit.current = now;
        const count = Math.floor(Math.random() * 2) + 2;
        for (let i = 0; i < count; i++) {
          sparksRef.current.push({
            id: sparkId++,
            x: e.clientX + (Math.random() - 0.5) * 10,
            y: e.clientY + (Math.random() - 0.5) * 10,
            size: Math.random() * 10 + 6,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            vx: (Math.random() - 0.5) * 2.5,
            vy: Math.random() * -2 - 1,
            life: 1,
            maxLife: 1,
            shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
          });
        }
      }
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  useEffect(() => {
    const animate = () => {
      sparksRef.current = sparksRef.current
        .map((s) => ({
          ...s,
          x: s.x + s.vx,
          y: s.y + s.vy,
          vy: s.vy + 0.08,
          life: s.life - 0.025,
        }))
        .filter((s) => s.life > 0);
      setSparks([...sparksRef.current]);
      animFrameRef.current = requestAnimationFrame(animate);
    };
    animFrameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, []);

  return (
    <>
      {/* Custom cursor dot */}
      <div
        style={{
          position: "fixed",
          left: cursorPos.x,
          top: cursorPos.y,
          width: 14,
          height: 14,
          borderRadius: "50%",
          background: "radial-gradient(circle, #FFD700, #FF85A1)",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex: 99999,
          boxShadow: "0 0 8px 3px rgba(255,215,0,0.6)",
          mixBlendMode: "screen",
        }}
      />
      {/* Outer ring */}
      <div
        style={{
          position: "fixed",
          left: cursorPos.x,
          top: cursorPos.y,
          width: 30,
          height: 30,
          borderRadius: "50%",
          border: "1.5px solid rgba(255,215,0,0.5)",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex: 99998,
          transition: "left 0.08s ease, top 0.08s ease",
        }}
      />
      {/* Sparks canvas */}
      <svg
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: 99997,
          overflow: "visible",
        }}
      >
        {sparks.map((s) => {
          const opacity = s.life;
          const scale = s.life;
          if (s.shape === "star") {
            return (
              <text
                key={s.id}
                x={s.x}
                y={s.y}
                fontSize={s.size}
                fill={s.color}
                opacity={opacity}
                textAnchor="middle"
                dominantBaseline="central"
                style={{ transform: `scale(${scale})`, transformOrigin: `${s.x}px ${s.y}px` }}
              >
                ✦
              </text>
            );
          } else if (s.shape === "heart") {
            return (
              <text
                key={s.id}
                x={s.x}
                y={s.y}
                fontSize={s.size}
                fill={s.color}
                opacity={opacity}
                textAnchor="middle"
                dominantBaseline="central"
              >
                ♥
              </text>
            );
          } else {
            return (
              <circle
                key={s.id}
                cx={s.x}
                cy={s.y}
                r={s.size / 2}
                fill={s.color}
                opacity={opacity}
              />
            );
          }
        })}
      </svg>
    </>
  );
}
