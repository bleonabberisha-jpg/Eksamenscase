import { useState } from "react";

type Screen = "home" | "theme" | "map" | "now";

interface NavBarProps {
  current: Screen;
  onNavigate: (screen: Screen) => void;
}

const navLinks: { id: Screen; label: string }[] = [
  { id: "home",  label: "Oplevelser" },
  { id: "now",   label: "Det sker lige nu" },
  { id: "map",   label: "Kortet" },
];

export function NavBar({ current, onNavigate }: NavBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (screen: Screen) => {
    onNavigate(screen);
    setMenuOpen(false);
  };

  return (
    <header
      style={{ fontFamily: "'DM Sans', sans-serif" }}
      className="fixed top-0 left-0 right-0 z-50 bg-[rgba(244,239,230,0.92)] backdrop-blur-md border-b border-border"
    >
      <div className="flex items-center justify-between px-10 py-4 max-w-screen-xl mx-auto">

        {/* Logo — Parkmuseerne */}
        <button
          onClick={() => handleNav("home")}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="w-7 h-7 bg-[#2b4a2f] rounded-sm flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7C2 4 4.5 2 7 2C9.5 2 12 4 12 7" stroke="#F4EFE6" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M4 9.5C4 9.5 5 11.5 7 11.5C9 11.5 10 9.5 10 9.5" stroke="#F4EFE6" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="7" cy="7" r="1.5" fill="#F4EFE6"/>
            </svg>
          </div>
          <div>
            <div className="text-[#1a1916] tracking-widest text-xs uppercase" style={{ letterSpacing: "0.15em" }}>
              Parkmuseerne
            </div>
            <div className="text-[#766f63]" style={{ fontSize: "10px", letterSpacing: "0.08em" }}>
              København
            </div>
          </div>
        </button>

        {/* Desktop nav — 3 items */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id + link.label}
              onClick={() => handleNav(link.id)}
              className="relative text-sm transition-colors duration-200 cursor-pointer"
              style={{
                color: current === link.id ? "#2b4a2f" : "#766f63",
                letterSpacing: "0.03em",
              }}
            >
              {link.label}
              {current === link.id && (
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-[#2b4a2f]" />
              )}
            </button>
          ))}
        </nav>

        {/* Right: ticket CTA */}
        <div className="hidden md:flex items-center">
          <button
            className="px-5 py-2 bg-[#2b4a2f] text-[#f4efe6] text-xs tracking-widest hover:bg-[#3d6642] transition-colors cursor-pointer"
            style={{ letterSpacing: "0.12em" }}
          >
            KØB BILLET
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className="block w-6 h-px bg-[#1a1916] transition-all duration-300"
            style={{ transform: menuOpen ? "translateY(6px) rotate(45deg)" : "none" }} />
          <span className="block w-6 h-px bg-[#1a1916] transition-all duration-300"
            style={{ opacity: menuOpen ? 0 : 1 }} />
          <span className="block w-6 h-px bg-[#1a1916] transition-all duration-300"
            style={{ transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300 border-t border-border"
        style={{ maxHeight: menuOpen ? "400px" : "0px" }}
      >
        <nav className="flex flex-col px-6 py-4 gap-1 bg-[#f4efe6]">
          {navLinks.map((link) => (
            <button
              key={link.id + link.label}
              onClick={() => handleNav(link.id)}
              className="text-left py-3 border-b border-border text-sm cursor-pointer"
              style={{ color: "#1a1916" }}
            >
              {link.label}
            </button>
          ))}
          <button
            className="mt-3 py-3 bg-[#2b4a2f] text-[#f4efe6] text-xs text-center tracking-widest cursor-pointer"
            style={{ letterSpacing: "0.14em" }}
          >
            KØB BILLET
          </button>
        </nav>
      </div>
    </header>
  );
}
