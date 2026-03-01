import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const stats = [
  { value: 1, suffix: "", label: "Самая лучшая мама", icon: "👑", color: "#FFD700" },
  { value: 365, suffix: "+", label: "дней любви в году", icon: "🌸", color: "#FF85A1" },
  { value: 999, suffix: "∞", label: "Объятий для тебя", icon: "🤗", color: "#A78BFA" },
  { value: 100, suffix: "%", label: "Гордость за тебя", icon: "✨", color: "#F4A0B5" },
];

function AnimatedNumber({ value, suffix, isVisible }: { value: number; suffix: string; isVisible: boolean }) {
  const [display, setDisplay] = useState(0);
  const animRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isVisible) return;
    if (suffix === "∞") {
      setDisplay(value);
      return;
    }
    let start = 0;
    const duration = 1800;
    const startTime = Date.now();

    const step = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        animRef.current = setTimeout(step, 16);
      }
    };
    step();
    return () => { if (animRef.current) clearTimeout(animRef.current); };
  }, [isVisible, value, suffix]);

  if (suffix === "∞") return <span>∞</span>;
  return <span>{display}{suffix}</span>;
}

export function StatsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} style={{ padding: "80px 20px", position: "relative" }}>
      {/* Decorative separator */}
      <div style={{
        textAlign: "center",
        marginBottom: "3.5rem",
      }}>
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          style={{
            height: 1,
            background: "linear-gradient(to right, transparent, #FFD70066, #FF85A1, #FFD70066, transparent)",
            maxWidth: 600,
            margin: "0 auto 2rem",
          }}
        />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            color: "#FFD700",
            textShadow: "0 0 30px rgba(255,215,0,0.5)",
            marginBottom: "0.5rem",
          }}
        >
          Ты — это целый мир
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            color: "#f4c2c2",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.1rem",
          }}
        >
          в цифрах, которые не умещаются в словах
        </motion.p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "1.5rem",
        maxWidth: 800,
        margin: "0 auto",
      }}>
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            style={{
              textAlign: "center",
              padding: "2rem 1rem",
              background: `linear-gradient(135deg, ${stat.color}14, ${stat.color}08)`,
              border: `1px solid ${stat.color}33`,
              borderRadius: 20,
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Background shimmer */}
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.5, ease: "linear" }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "40%",
                height: "100%",
                background: `linear-gradient(to right, transparent, ${stat.color}10, transparent)`,
                transform: "skewX(-20deg)",
              }}
            />

            <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>{stat.icon}</div>

            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 6vw, 3rem)",
              color: stat.color,
              textShadow: `0 0 20px ${stat.color}55`,
              fontWeight: 700,
              lineHeight: 1,
              marginBottom: "0.5rem",
            }}>
              <AnimatedNumber value={stat.value} suffix={stat.suffix} isVisible={visible} />
            </div>

            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#f4c2c2",
              fontSize: "0.95rem",
              fontStyle: "italic",
            }}>
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
