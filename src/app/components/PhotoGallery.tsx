import { useState } from "react";
import { motion } from "motion/react";

interface PhotoFrame {
  id: number;
  caption: string;
  rotation: number;
  accentColor: string;
  src: string;
}

const FRAMES: PhotoFrame[] = [
  { id: 0, caption: "Любимый момент", rotation: -3, accentColor: "#FF85A1", src: "/photos/55350c3e-f590-4bda-930f-cf9674879c82.JPG" },
  { id: 1, caption: "Наша история", rotation: 1.5, accentColor: "#FFD700", src: "/photos/Screenshot 2026-03-01 at 14.01.06.png" },
  { id: 2, caption: "Счастливые дни", rotation: -1.5, accentColor: "#A78BFA", src: "/photos/a28eea63-fa43-4704-a2a9-7107cfe98c64.JPG" },
];

function PhotoFrame({ frame, index }: { frame: PhotoFrame; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: frame.rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: frame.rotation }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15, type: "spring", bounce: 0.35 }}
      whileHover={{
        rotate: 0,
        scale: 1.05,
        zIndex: 10,
        transition: { duration: 0.3 },
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        background: "linear-gradient(145deg, #2a1a2e, #1e1228)",
        borderRadius: 4,
        padding: "14px 14px 50px 14px",
        boxShadow: hovered
          ? `0 20px 60px rgba(0,0,0,0.6), 0 0 30px ${frame.accentColor}44`
          : "0 10px 40px rgba(0,0,0,0.5)",
        cursor: "pointer",
        position: "relative",
        width: "100%",
        maxWidth: 280,
        transition: "box-shadow 0.3s",
      }}
    >
      {/* Corner decorations */}
      {[
        { top: 6, left: 6 },
        { top: 6, right: 6 },
        { bottom: 30, left: 6 },
        { bottom: 30, right: 6 },
      ].map((pos, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            ...pos,
            width: 16,
            height: 16,
            borderTop: i < 2 ? `2px solid ${frame.accentColor}88` : "none",
            borderBottom: i >= 2 ? `2px solid ${frame.accentColor}88` : "none",
            borderLeft: i % 2 === 0 ? `2px solid ${frame.accentColor}88` : "none",
            borderRight: i % 2 === 1 ? `2px solid ${frame.accentColor}88` : "none",
          }}
        />
      ))}

      {/* Photo area */}
      <div
        style={{
          width: "100%",
          aspectRatio: "4/3",
          borderRadius: 2,
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, #1a0a1e 0%, #2d1040 50%, #1a0a1e 100%)",
        }}
      >
        {!imgError ? (
          <img
            src={frame.src}
            alt={frame.caption}
            onError={() => setImgError(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        ) : (
          <>
            <div style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `radial-gradient(circle at 20% 30%, ${frame.accentColor}11 0%, transparent 50%),
                                radial-gradient(circle at 80% 70%, ${frame.accentColor}08 0%, transparent 50%)`,
            }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>📷</div>
              <p style={{ color: `${frame.accentColor}99`, fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem", textAlign: "center", padding: "0 12px" }}>
                Фото не найдено
              </p>
            </div>
          </>
        )}
      </div>

      {/* Caption */}
      <div style={{
        position: "absolute",
        bottom: 10,
        left: 0,
        right: 0,
        textAlign: "center",
      }}>
        <span style={{
          fontFamily: "'Dancing Script', cursive",
          color: `${frame.accentColor}cc`,
          fontSize: "1rem",
        }}>
          {frame.caption}
        </span>
      </div>

      {/* Tape effect */}
      <div style={{
        position: "absolute",
        top: -12,
        left: "50%",
        transform: "translateX(-50%) rotate(-2deg)",
        width: 60,
        height: 24,
        background: `${frame.accentColor}22`,
        border: `1px solid ${frame.accentColor}33`,
        borderRadius: 2,
      }} />
    </motion.div>
  );
}

export function PhotoGallery() {
  return (
    <section style={{ padding: "80px 20px", position: "relative" }}>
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
          Наши любимые воспоминания
        </h2>
        <p style={{
          color: "#f4c2c2",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.1rem",
        }}>
          моменты, которые мы будем хранить вечно
        </p>
      </motion.div>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "2.5rem",
        justifyContent: "center",
        alignItems: "center",
        maxWidth: 1000,
        margin: "0 auto",
      }}>
        {FRAMES.map((frame, i) => (
          <PhotoFrame key={frame.id} frame={frame} index={i} />
        ))}
      </div>
    </section>
  );
}
