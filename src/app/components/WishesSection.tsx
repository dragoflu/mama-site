import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const wishes = [
  {
    icon: "🌹",
    title: "Здоровья",
    text: "Пусть каждый день будет наполнен силой и радостью, а здоровье никогда тебя не подводит.",
    color: "#FF85A1",
  },
  {
    icon: "✨",
    title: "Счастья",
    text: "Пусть улыбка никогда не сходит с твоего лица, а счастье живёт в сердце каждую минуту.",
    color: "#FFD700",
  },
  {
    icon: "💜",
    title: "Любви",
    text: "Пусть тебя окружают люди, которые ценят и любят тебя так же сильно, как мы.",
    color: "#A78BFA",
  },
  {
    icon: "🌸",
    title: "Мечты",
    text: "Пусть все твои мечты сбываются, а жизнь приносит только приятные сюрпризы.",
    color: "#F4A0B5",
  },
];

export function WishesSection() {
  const [activeWish, setActiveWish] = useState<number | null>(null);

  return (
    <section style={{ padding: "80px 20px", position: "relative" }}>
      {/* Background glow */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "60%",
        height: "60%",
        background: "radial-gradient(ellipse, rgba(167,139,250,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: "center", marginBottom: "3.5rem" }}
      >
        <h2 style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          color: "#FFD700",
          textShadow: "0 0 30px rgba(255,215,0,0.5)",
          marginBottom: "0.5rem",
        }}>
          Наши пожелания тебе
        </h2>
        <p style={{
          color: "#f4c2c2",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.1rem",
        }}>
          наведи курсор на карточку, чтобы узнать пожелание 🌸
        </p>
      </motion.div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "1.5rem",
        maxWidth: 900,
        margin: "0 auto",
      }}>
        {wishes.map((wish, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            onHoverStart={() => setActiveWish(i)}
            onHoverEnd={() => setActiveWish(null)}
            style={{
              position: "relative",
              borderRadius: 16,
              overflow: "hidden",
              cursor: "pointer",
              minHeight: 200,
            }}
          >
            {/* Card background */}
            <motion.div
              animate={{
                background: activeWish === i
                  ? `linear-gradient(135deg, ${wish.color}22, ${wish.color}11)`
                  : "linear-gradient(135deg, rgba(30,10,40,0.8), rgba(20,5,30,0.9))",
              }}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 16,
                border: activeWish === i
                  ? `1px solid ${wish.color}66`
                  : "1px solid rgba(255,255,255,0.08)",
                transition: "background 0.4s, border 0.4s",
              }}
            />

            {/* Glow */}
            <AnimatePresence>
              {activeWish === i && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(ellipse at center, ${wish.color}15 0%, transparent 70%)`,
                    pointerEvents: "none",
                  }}
                />
              )}
            </AnimatePresence>

            <div style={{
              position: "relative",
              zIndex: 1,
              padding: "2rem 1.5rem",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}>
              <motion.div
                animate={activeWish === i ? {
                  scale: [1, 1.3, 1],
                  rotate: [0, 10, -10, 0],
                } : { scale: 1 }}
                transition={{ duration: 0.5 }}
                style={{ fontSize: "3rem", marginBottom: "1rem" }}
              >
                {wish.icon}
              </motion.div>

              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                color: wish.color,
                fontSize: "1.4rem",
                marginBottom: "0.75rem",
                textShadow: `0 0 20px ${wish.color}44`,
              }}>
                {wish.title}
              </h3>

              <AnimatePresence>
                {activeWish === i && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontStyle: "italic",
                      color: "#f4c2c2",
                      fontSize: "1rem",
                      lineHeight: 1.7,
                    }}
                  >
                    {wish.text}
                  </motion.p>
                )}
              </AnimatePresence>

              {activeWish !== i && (
                <p style={{
                  color: "rgba(244,194,194,0.4)",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "0.85rem",
                  fontStyle: "italic",
                }}>
                  наведи курсор...
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
