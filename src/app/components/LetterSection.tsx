import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const letterLines = [
  "Дорогая мамочка,",
  "",
  "В этот особенный день мы хотим сказать тебе, как много ты значишь для нас.",
  "Ты — наша опора, наша поддержка и наш самый лучший друг.",
  "",
  "Ты научила нас любить, мечтать и никогда не сдаваться.",
  "Каждый день рядом с тобой — это подарок, который мы ценим больше всего на свете.",
  "",
  "Желаем тебе в этот день только улыбок,",
  "тепла в сердце и радости в каждом моменте.",
  "",
  "С любовью, навсегда твоя семья ✨",
];

export function LetterSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section style={{ padding: "80px 20px", position: "relative" }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: "center", marginBottom: "2.5rem" }}
      >
        <h2 style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          color: "#FFD700",
          textShadow: "0 0 30px rgba(255,215,0,0.5)",
          marginBottom: "0.5rem",
        }}>
          Письмо для тебя
        </h2>
        <p style={{
          color: "#f4c2c2",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.1rem",
        }}>
          нажми на конверт, чтобы открыть 💌
        </p>
      </motion.div>

      <div style={{ display: "flex", justifyContent: "center" }}>
        {/* Envelope */}
        <motion.div
          style={{ position: "relative", maxWidth: 560, width: "100%" }}
        >
          {/* Envelope body */}
          <motion.div
            onClick={() => setIsOpen(true)}
            whileHover={!isOpen ? { scale: 1.03, y: -4 } : {}}
            style={{
              cursor: isOpen ? "default" : "pointer",
              background: "linear-gradient(145deg, #2d1040, #1e0a2e)",
              border: "1px solid rgba(255,215,0,0.3)",
              borderRadius: 16,
              padding: "0",
              overflow: "hidden",
              boxShadow: "0 10px 40px rgba(0,0,0,0.5), 0 0 20px rgba(255,215,0,0.1)",
            }}
          >
            {/* Envelope flap */}
            <AnimatePresence>
              {!isOpen && (
                <motion.div
                  key="flap"
                  exit={{ rotateX: -180, opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  style={{
                    background: "linear-gradient(145deg, #3d1a54, #2d0e40)",
                    padding: "24px 32px 16px",
                    borderBottom: "1px solid rgba(255,215,0,0.2)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  {/* Wax seal */}
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: "50%",
                      background: "radial-gradient(circle, #cc0044, #880022)",
                      border: "3px solid #ff6688",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.8rem",
                      boxShadow: "0 4px 15px rgba(200,0,60,0.5)",
                    }}
                  >
                    ♥
                  </motion.div>
                  <p style={{
                    color: "#f4c2c2",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontSize: "1rem",
                    textAlign: "center",
                  }}>
                    Нажми, чтобы вскрыть конверт
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Letter content */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  style={{
                    padding: "2.5rem",
                    background: "linear-gradient(145deg, rgba(50,20,70,0.6), rgba(30,10,45,0.8))",
                  }}
                >
                  {/* Decorative top */}
                  <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
                    <span style={{ fontSize: "2rem" }}>💌</span>
                  </div>

                  {letterLines.map((line, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "1.05rem",
                        fontStyle: line.startsWith("С любовью") || line.startsWith("Дорогая") || line.startsWith("навсегда") ? "italic" : "normal",
                        color: line === "" ? "transparent" : (
                          line.startsWith("Дорогая") || line.startsWith("С любовью")
                            ? "#FFD700"
                            : "#f4c2c2"
                        ),
                        lineHeight: line === "" ? "0.8rem" : 1.9,
                        marginBottom: line === "" ? "0.5rem" : "0.25rem",
                      }}
                    >
                      {line || " "}
                    </motion.p>
                  ))}

                  {/* Bottom decoration */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    style={{
                      marginTop: "2rem",
                      textAlign: "center",
                      display: "flex",
                      gap: "0.5rem",
                      justifyContent: "center",
                    }}
                  >
                    {["🌹", "✨", "🌸", "✨", "🌹"].map((e, i) => (
                      <motion.span
                        key={i}
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
                        style={{ fontSize: "1.3rem" }}
                      >
                        {e}
                      </motion.span>
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
