import { useState, useCallback } from "react";
import { NavBar } from "./components/NavBar";
import { HomeScreen } from "./components/HomeScreen";
import { ThemeScreen } from "./components/ThemeScreen";
import { MapScreen } from "./components/MapScreen";
import { ExhibitionsScreen } from "./components/ExhibitionsScreen";
import "../styles/fonts.css";

type Screen = "home" | "theme" | "map" | "now";

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [visible, setVisible] = useState(true);

  const navigate = useCallback((s: Screen) => {
    if (s === screen) return;
    setVisible(false);
    setTimeout(() => {
      setScreen(s);
      window.scrollTo({ top: 0 });
      setVisible(true);
    }, 280);
  }, [screen]);

  return (
    <div className="min-h-screen bg-[#f4efe6]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <NavBar current={screen} onNavigate={navigate} />
      <main
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(10px)",
          transition: "opacity 0.28s ease, transform 0.28s ease",
        }}
      >
        {screen === "home"  && <HomeScreen onNavigate={navigate} />}
        {screen === "theme" && <ThemeScreen onNavigate={navigate} />}
        {screen === "map"   && <MapScreen onNavigate={navigate} />}
        {screen === "now"   && <ExhibitionsScreen onNavigate={navigate} />}
      </main>
    </div>
  );
}
