import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const rosesUrl = "https://images.unsplash.com/photo-1461146957876-c16e4f1adc4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwcm9zZXMlMjBmbG93ZXJzJTIwcm9tYW50aWN8ZW58MXx8fHwxNzcyMzYwODM5fDA&ixlib=rb-4.1.0&q=80&w=1080";

const greetingWords = ["С", "Днём", "Рождения,"];

function FloatingHearts() {
  const hearts = ["♥", "♡", "❤", "🌹", "✿", "★", "♥", "♡"];
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {hearts.map((h, i) => (
        <motion.span
          key={i}
          animate={{
            y: [0, -30, 0],
            x: [0, (i % 2 === 0 ? 1 : -1) * 10, 0],
            opacity: [0.2, 0.7, 0.2],
            rotate: [0, (i % 2 === 0 ? 15 : -15), 0],
          }}
          transition={{
            duration: 3 + i * 0.5,
            delay: i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            left: `${8 + i * 11.5}%`,
            top: `${20 + (i % 3) * 20}%`,
            fontSize: `${1 + (i % 3) * 0.5}rem`,
            color: ["#FF85A1", "#FFD700", "#f4c2c2", "#E8B4F8"][i % 4],
            filter: "blur(0.5px)",
          }}
        >
          {h}
        </motion.span>
      ))}
    </div>
  );
}

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const [textVisible, setTextVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setTextVisible(true), 300);
    return () => clearTimeout(t);
  }, []);

  const parallaxY = scrollY * 0.4;

  return (
    <section
      ref={containerRef}
      style={{
        position: "relative",
        height: "100vh",
        minHeight: 600,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Background image with parallax */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${parallaxY}px)`,
          transition: "transform 0.05s linear",
        }}
      >
        <img
          src={rosesUrl}
          alt="roses"
          style={{
            width: "100%",
            height: "110%",
            objectFit: "cover",
            filter: "brightness(0.25) saturate(0.8)",
          }}
        />
      </div>

      {/* Gradient overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse at center, rgba(60,0,30,0.3) 0%, rgba(10,0,20,0.85) 100%)",
      }} />

      {/* Vignette */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.8) 100%)",
      }} />

      <FloatingHearts />

      {/* Main content */}
      <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 20px" }}>
        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          style={{
            height: 1,
            background: "linear-gradient(to right, transparent, #FFD700, transparent)",
            margin: "0 auto 2rem",
            width: "min(400px, 80vw)",
          }}
        />

        {/* "С Днём Рождения" */}
        <div style={{ marginBottom: "0.5rem" }}>
          {greetingWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: -20 }}
              animate={textVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.2 }}
              style={{
                display: "inline-block",
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                fontSize: "clamp(1.5rem, 4vw, 2.8rem)",
                color: "#f4c2c2",
                letterSpacing: "0.15em",
                marginRight: "0.4em",
                textShadow: "0 2px 20px rgba(255,130,160,0.4)",
              }}
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Mom's name - big */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.7 }}
          animate={textVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.9, type: "spring", bounce: 0.35 }}
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(4rem, 14vw, 10rem)",
            lineHeight: 1,
            background: "linear-gradient(135deg, #FFD700 0%, #FFF0A0 30%, #FFD700 60%, #E8A000 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textShadow: "none",
            filter: "drop-shadow(0 0 30px rgba(255,215,0,0.4))",
            margin: "0.1em 0 0.3em",
          }}
        >
          Мамочка!
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={textVisible ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.3 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: "clamp(1rem, 2.5vw, 1.5rem)",
            color: "#f4c2c2",
            letterSpacing: "0.1em",
            marginBottom: "2.5rem",
          }}
        >
          Ты самая лучшая на свете ✨
        </motion.p>

        {/* Decorative line bottom */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.5 }}
          style={{
            height: 1,
            background: "linear-gradient(to right, transparent, #FFD700, transparent)",
            margin: "0 auto",
            width: "min(400px, 80vw)",
          }}
        />

        {/* Scroll hint */}
        <motion.div
          animate={{ y: [0, 10, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            marginTop: "3rem",
            color: "#f4c2c2",
            fontSize: "0.85rem",
            fontFamily: "'Cormorant Garamond', serif",
            letterSpacing: "0.15em",
          }}
        >
          ↓ листай вниз ↓
        </motion.div>
      </div>
    </section>
  );
}
