import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Candle {
  id: number;
  lit: boolean;
  color: string;
  flickerSeed: number;
}

const CANDLE_COLORS = ["#FF6B9D", "#FFD700", "#A78BFA"];
const INITIAL_CANDLES: Candle[] = [
  { id: 0, lit: true, color: CANDLE_COLORS[0], flickerSeed: 0.3 },
  { id: 1, lit: true, color: CANDLE_COLORS[1], flickerSeed: 0.7 },
  { id: 2, lit: true, color: CANDLE_COLORS[2], flickerSeed: 0.5 },
];

function FlameAnimation({ seed }: { seed: number }) {
  return (
    <div style={{ position: "relative", width: 24, height: 40, margin: "0 auto" }}>
      {/* Outer glow */}
      <motion.div
        animate={{
          scale: [1, 1.15, 0.95, 1.1, 1],
          opacity: [0.4, 0.6, 0.35, 0.55, 0.4],
        }}
        transition={{ duration: 1.5 + seed, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: -8,
          left: "50%",
          transform: "translateX(-50%)",
          width: 40,
          height: 48,
          borderRadius: "50% 50% 30% 30%",
          background: "radial-gradient(ellipse, rgba(255,200,50,0.3) 0%, transparent 70%)",
          filter: "blur(6px)",
        }}
      />
      {/* Main flame */}
      <motion.div
        animate={{
          scaleX: [1, 0.85, 1.1, 0.9, 1],
          scaleY: [1, 1.08, 0.95, 1.05, 1],
          x: [0, 1, -1, 0.5, 0],
        }}
        transition={{ duration: 0.8 + seed * 0.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          transformOrigin: "bottom center",
          width: 14,
          height: 34,
          borderRadius: "50% 50% 20% 20%",
          background: "linear-gradient(to top, #FF4500, #FF8C00, #FFD700, #FFFDE7)",
          filter: "blur(1px)",
        }}
      />
      {/* Inner core */}
      <motion.div
        animate={{
          scaleX: [1, 0.8, 1.05, 0.85, 1],
          scaleY: [1, 1.1, 0.9, 1.05, 1],
        }}
        transition={{ duration: 0.6 + seed * 0.3, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          bottom: 2,
          left: "50%",
          transform: "translateX(-50%)",
          transformOrigin: "bottom center",
          width: 7,
          height: 20,
          borderRadius: "50% 50% 20% 20%",
          background: "linear-gradient(to top, #fff, #ffe066)",
          filter: "blur(0.5px)",
        }}
      />
    </div>
  );
}

function Candle({ candle, onBlow }: { candle: Candle; onBlow: (id: number) => void }) {
  const candleColors: Record<string, { body: string; top: string }> = {
    "#FF6B9D": { body: "linear-gradient(to right, #ff4d8d, #ff8fba, #ff4d8d)", top: "#ff4d8d" },
    "#FFD700": { body: "linear-gradient(to right, #e6c200, #ffe066, #e6c200)", top: "#e6c200" },
    "#A78BFA": { body: "linear-gradient(to right, #7c3aed, #c4b5fd, #7c3aed)", top: "#7c3aed" },
  };

  const colors = candleColors[candle.color] || candleColors["#FFD700"];

  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: candle.lit ? "pointer" : "default" }}
      onClick={() => candle.lit && onBlow(candle.id)}
      title={candle.lit ? "Нажми, чтобы задуть!" : ""}
    >
      {/* Flame */}
      <div style={{ height: 50, display: "flex", alignItems: "flex-end" }}>
        <AnimatePresence>
          {candle.lit ? (
            <motion.div
              key="flame"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <FlameAnimation seed={candle.flickerSeed} />
            </motion.div>
          ) : (
            <motion.div
              key="smoke"
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 0, y: -30 }}
              transition={{ duration: 1.5 }}
              style={{ fontSize: 18, filter: "blur(2px)", color: "#aaa" }}
            >
              〰️
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Wick */}
      <div style={{
        width: 2,
        height: 8,
        background: "#4a3000",
        borderRadius: 2,
      }} />

      {/* Candle body */}
      <div style={{
        width: 28,
        height: 90,
        borderRadius: "4px 4px 6px 6px",
        background: colors.body,
        boxShadow: candle.lit
          ? `0 0 15px 5px ${candle.color}44, inset 1px 0 3px rgba(255,255,255,0.3)`
          : "inset 1px 0 3px rgba(255,255,255,0.1)",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Drip effect */}
        <div style={{
          position: "absolute",
          top: 10,
          left: "60%",
          width: 6,
          height: 20,
          borderRadius: "0 0 50% 50%",
          background: "rgba(255,255,255,0.35)",
        }} />
        <div style={{
          position: "absolute",
          top: 5,
          left: "20%",
          width: 4,
          height: 14,
          borderRadius: "0 0 50% 50%",
          background: "rgba(255,255,255,0.2)",
        }} />
      </div>
    </div>
  );
}

export function CandleSection() {
  const [candles, setCandles] = useState<Candle[]>(INITIAL_CANDLES);
  const [allOut, setAllOut] = useState(false);
  const [showWish, setShowWish] = useState(false);
  const wishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const blowCandle = (id: number) => {
    setCandles((prev) => prev.map((c) => c.id === id ? { ...c, lit: false } : c));
  };

  const blowAll = () => {
    setCandles((prev) => prev.map((c) => ({ ...c, lit: false })));
  };

  const relight = () => {
    setCandles(INITIAL_CANDLES.map((c) => ({ ...c })));
    setAllOut(false);
    setShowWish(false);
  };

  useEffect(() => {
    if (candles.every((c) => !c.lit) && !allOut) {
      setAllOut(true);
      if (wishTimerRef.current) clearTimeout(wishTimerRef.current);
      wishTimerRef.current = setTimeout(() => setShowWish(true), 800);
    }
  }, [candles, allOut]);

  return (
    <section style={{
      padding: "80px 20px",
      textAlign: "center",
      position: "relative",
    }}>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          color: "#FFD700",
          marginBottom: "0.5rem",
          textShadow: "0 0 30px rgba(255,215,0,0.5)",
        }}
      >
        Задуй свечи и загадай желание
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
        style={{ color: "#f4c2c2", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", marginBottom: "3rem" }}
      >
        нажми на свечку, чтобы задуть её ✨
      </motion.p>

      {/* Cake */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{ display: "inline-block", position: "relative" }}
      >
        {/* Glow under cake when lit */}
        {candles.some((c) => c.lit) && (
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              position: "absolute",
              bottom: -20,
              left: "50%",
              transform: "translateX(-50%)",
              width: "80%",
              height: 30,
              borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(255,180,50,0.4), transparent)",
              filter: "blur(10px)",
              zIndex: 0,
            }}
          />
        )}

        {/* Candles row */}
        <div style={{ display: "flex", gap: 24, justifyContent: "center", marginBottom: -4, position: "relative", zIndex: 2 }}>
          {candles.map((c) => (
            <Candle key={c.id} candle={c} onBlow={blowCandle} />
          ))}
        </div>

        {/* Top cake tier */}
        <div style={{
          width: 180,
          height: 55,
          background: "linear-gradient(135deg, #f9a8d4, #ec4899, #db2777)",
          borderRadius: "8px 8px 0 0",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 -4px 15px rgba(236,72,153,0.4)",
        }}>
          {/* Frosting drips */}
          {[10, 35, 60, 85, 115, 145].map((x, i) => (
            <div key={i} style={{
              position: "absolute",
              top: -2,
              left: x,
              width: 14,
              height: 16 + (i % 3) * 5,
              borderRadius: "0 0 50% 50%",
              background: "rgba(255,255,255,0.6)",
            }} />
          ))}
          {/* Polka dots */}
          {[20, 60, 100, 140, 40, 80, 120, 160].map((x, i) => (
            <div key={i} style={{
              position: "absolute",
              top: 20 + (i % 2) * 15,
              left: x - 8,
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.5)",
            }} />
          ))}
        </div>

        {/* Bottom cake tier */}
        <div style={{
          width: 220,
          height: 70,
          background: "linear-gradient(135deg, #fde68a, #f59e0b, #d97706)",
          borderRadius: "0 0 12px 12px",
          margin: "0 auto",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 8px 25px rgba(245,158,11,0.4)",
        }}>
          {/* Frosting on top */}
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 10,
            background: "rgba(255,255,255,0.5)",
          }} />
          {[15, 45, 75, 105, 135, 165, 195].map((x, i) => (
            <div key={i} style={{
              position: "absolute",
              top: -2,
              left: x,
              width: 16,
              height: 18 + (i % 3) * 4,
              borderRadius: "0 0 50% 50%",
              background: "rgba(255,255,255,0.6)",
            }} />
          ))}
          {/* Flowers decoration */}
          {["❀", "✿", "❀", "✿"].map((f, i) => (
            <span key={i} style={{
              position: "absolute",
              bottom: 10,
              left: 25 + i * 50,
              fontSize: 22,
              opacity: 0.7,
            }}>{f}</span>
          ))}
        </div>
      </motion.div>

      {/* Blow all button */}
      {candles.some((c) => c.lit) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ marginTop: 32 }}
        >
          <button
            onClick={blowAll}
            style={{
              background: "linear-gradient(135deg, rgba(255,107,157,0.2), rgba(255,215,0,0.2))",
              border: "1px solid rgba(255,215,0,0.4)",
              color: "#FFD700",
              padding: "10px 28px",
              borderRadius: 50,
              cursor: "pointer",
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1rem",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, rgba(255,107,157,0.4), rgba(255,215,0,0.4))";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, rgba(255,107,157,0.2), rgba(255,215,0,0.2))";
            }}
          >
            🌬 Задуть все сразу
          </button>
        </motion.div>
      )}

      {/* Wish revealed */}
      <AnimatePresence>
        {showWish && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            style={{
              marginTop: 40,
              padding: "24px 36px",
              background: "linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,107,157,0.1))",
              border: "1px solid rgba(255,215,0,0.4)",
              borderRadius: 20,
              maxWidth: 500,
              margin: "40px auto 0",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: 12 }}>🌟</div>
            <p style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
              color: "#FFD700",
              fontSize: "1.3rem",
              lineHeight: 1.7,
            }}>
              Желание загадано! Пусть оно обязательно сбудется...
            </p>
            <button
              onClick={relight}
              style={{
                marginTop: 16,
                background: "transparent",
                border: "1px solid rgba(255,107,157,0.5)",
                color: "#FF85A1",
                padding: "8px 20px",
                borderRadius: 50,
                cursor: "pointer",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "0.95rem",
              }}
            >
              🕯 Зажечь снова
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
