import { useEffect } from "react";
import { SparkCursor } from "./components/SparkCursor";
import { FallingPetals } from "./components/FallingPetals";
import { HeroSection } from "./components/HeroSection";
import { StatsSection } from "./components/StatsSection";
import { PhotoGallery } from "./components/PhotoGallery";
import { WishesSection } from "./components/WishesSection";
import { CandleSection } from "./components/CandleSection";
import { LetterSection } from "./components/LetterSection";

export default function App() {
  // Hide default cursor globally
  useEffect(() => {
    document.body.style.cursor = "none";
    return () => { document.body.style.cursor = ""; };
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #0d0015 0%, #120020 20%, #0d0015 40%, #100018 70%, #0a0010 100%)",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      {/* Global star background */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          backgroundImage: `
            radial-gradient(1px 1px at 10% 15%, rgba(255,255,255,0.5) 0%, transparent 100%),
            radial-gradient(1px 1px at 25% 45%, rgba(255,255,255,0.3) 0%, transparent 100%),
            radial-gradient(1px 1px at 40% 10%, rgba(255,255,255,0.4) 0%, transparent 100%),
            radial-gradient(1px 1px at 55% 75%, rgba(255,255,255,0.35) 0%, transparent 100%),
            radial-gradient(1px 1px at 70% 25%, rgba(255,255,255,0.45) 0%, transparent 100%),
            radial-gradient(1px 1px at 80% 55%, rgba(255,255,255,0.3) 0%, transparent 100%),
            radial-gradient(1px 1px at 90% 5%, rgba(255,255,255,0.5) 0%, transparent 100%),
            radial-gradient(1px 1px at 15% 85%, rgba(255,255,255,0.3) 0%, transparent 100%),
            radial-gradient(1px 1px at 50% 35%, rgba(255,255,255,0.4) 0%, transparent 100%),
            radial-gradient(1px 1px at 35% 60%, rgba(255,255,255,0.35) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 62% 88%, rgba(255,215,0,0.4) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 8% 50%, rgba(255,130,160,0.35) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 45% 92%, rgba(167,139,250,0.3) 0%, transparent 100%),
            radial-gradient(2px 2px at 75% 10%, rgba(255,215,0,0.5) 0%, transparent 100%),
            radial-gradient(2px 2px at 30% 30%, rgba(255,130,160,0.4) 0%, transparent 100%)
          `,
        }}
      />

      {/* Falling petals layer */}
      <FallingPetals />

      {/* Custom cursor */}
      <SparkCursor />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 5 }}>
        <HeroSection />

        {/* Divider */}
        <Divider />

        <StatsSection />

        <Divider />

        <WishesSection />

        <Divider />

        <LetterSection />

        <Divider />

        <PhotoGallery />

        <Divider />

        <CandleSection />

        {/* Footer */}
        <footer style={{
          textAlign: "center",
          padding: "3rem 20px 2rem",
          borderTop: "1px solid rgba(255,215,0,0.1)",
        }}>
          <div style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "1.5rem",
            color: "#FFD700",
            textShadow: "0 0 20px rgba(255,215,0,0.4)",
            marginBottom: "0.75rem",
          }}>
            С любовью ♥
          </div>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "rgba(244,194,194,0.5)",
            fontSize: "0.9rem",
            fontStyle: "italic",
          }}>
            Сделано специально для самой лучшей мамы на свете
          </p>
          <div style={{ marginTop: "1rem", fontSize: "1.2rem", opacity: 0.5 }}>
            🌹 ✨ 🌸
          </div>
        </footer>
      </div>
    </div>
  );
}

function Divider() {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "1rem",
      padding: "0 40px",
      opacity: 0.5,
    }}>
      <div style={{
        flex: 1,
        height: 1,
        background: "linear-gradient(to right, transparent, rgba(255,215,0,0.3))",
        maxWidth: 300,
      }} />
      <span style={{ color: "#FFD700", fontSize: "1rem" }}>✦</span>
      <span style={{ color: "#FF85A1", fontSize: "0.8rem" }}>✦</span>
      <span style={{ color: "#FFD700", fontSize: "1rem" }}>✦</span>
      <div style={{
        flex: 1,
        height: 1,
        background: "linear-gradient(to left, transparent, rgba(255,215,0,0.3))",
        maxWidth: 300,
      }} />
    </div>
  );
}
