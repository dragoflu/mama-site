import { useEffect, useRef } from "react";

interface Petal {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  angle: number;
  rotSpeed: number;
  rot: number;
  sway: number;
  swaySpeed: number;
  swayOffset: number;
  opacity: number;
  color: string;
  type: number;
}

const PETAL_COLORS = [
  "#FFB7C5", "#FF85A1", "#FFC0CB", "#FFADC5",
  "#F4A0B5", "#FFD1DC", "#E8B4C8", "#FF9EBC",
];

const PETAL_PATHS = [
  // Rose petal shape 1
  "M10,0 C15,5 20,10 10,20 C0,10 5,5 10,0 Z",
  // Oval petal
  "M10,0 C18,3 18,17 10,20 C2,17 2,3 10,0 Z",
  // Asymmetric petal
  "M10,0 C20,5 18,15 8,20 C2,15 0,5 10,0 Z",
];

let petalIdCounter = 0;

function createPetal(windowWidth: number): Petal {
  return {
    id: petalIdCounter++,
    x: Math.random() * windowWidth,
    y: -30,
    size: Math.random() * 16 + 10,
    speed: Math.random() * 1.5 + 0.8,
    angle: 0,
    rotSpeed: (Math.random() - 0.5) * 3,
    rot: Math.random() * 360,
    sway: Math.random() * 40 + 20,
    swaySpeed: Math.random() * 0.02 + 0.01,
    swayOffset: Math.random() * Math.PI * 2,
    opacity: Math.random() * 0.5 + 0.5,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    type: Math.floor(Math.random() * PETAL_PATHS.length),
  };
}

export function FallingPetals() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const petalsRef = useRef<Petal[]>([]);
  const animRef = useRef<number>(0);
  const tickRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Spawn initial petals
    for (let i = 0; i < 20; i++) {
      const p = createPetal(canvas.width);
      p.y = Math.random() * canvas.height;
      petalsRef.current.push(p);
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const animate = () => {
      tickRef.current++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Spawn new petals occasionally
      if (tickRef.current % 30 === 0 && petalsRef.current.length < 40) {
        petalsRef.current.push(createPetal(canvas.width));
      }

      petalsRef.current = petalsRef.current.filter((p) => p.y < canvas.height + 50);

      petalsRef.current.forEach((p) => {
        p.y += p.speed;
        p.x += Math.sin(tickRef.current * p.swaySpeed + p.swayOffset) * 0.6;
        p.rot += p.rotSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;

        // Draw petal as ellipse
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.5, p.size, 0, 0, Math.PI * 2);
        
        // Gradient fill
        const grad = ctx.createRadialGradient(0, -p.size * 0.3, 0, 0, 0, p.size);
        grad.addColorStop(0, "#fff0f3");
        grad.addColorStop(0.5, p.color);
        grad.addColorStop(1, p.color + "88");
        ctx.fillStyle = grad;
        ctx.fill();

        // Subtle stroke
        ctx.strokeStyle = p.color + "44";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        ctx.restore();
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 10,
      }}
    />
  );
}
