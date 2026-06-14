import { useState } from "react";

type Screen = "home" | "theme" | "map" | "now";
interface ThemeScreenProps { onNavigate: (screen: Screen) => void; }

const exhibitions = [
  { title: "Vilde planter i Botanisk Have", museum: "Botanisk Have", period: "15. mar – 31. aug 2025",
    img: "https://images.unsplash.com/photo-1720450734506-a26a94e2d883?w=600&h=700&fit=crop&auto=format", tag: "Sæson", tagColor: "#3D6642" },
  { title: "Naturens skønhed — Nyt fra samlingen", museum: "Naturhistorisk Museum", period: "Løbende",
    img: "https://images.unsplash.com/photo-1576751331882-ddf992f7cefe?w=600&h=700&fit=crop&auto=format", tag: "Permanent", tagColor: "#766F63" },
  { title: "Palmehuset i forårsblomst", museum: "Palmehuset", period: "Apr – jun 2025",
    img: "https://images.unsplash.com/photo-1581192318543-dc30174937a9?w=600&h=700&fit=crop&auto=format", tag: "Sæson", tagColor: "#3D6642" },
  { title: "Kongens Have — Fra barokhave til byrum", museum: "Rosenborg", period: "Maj – sep 2025",
    img: "https://images.unsplash.com/photo-1763702427799-6d336aae686b?w=600&h=700&fit=crop&auto=format", tag: "Udstilling", tagColor: "#2B4A2F" },
];

const related = [
  { title: "Kunst & Design", desc: "SMK og Hirschsprung — 8 min fra Botanisk Have",
    img: "https://images.unsplash.com/photo-1774214669320-645cc894e418?w=500&h=360&fit=crop&auto=format" },
  { title: "Historie & Kultur", desc: "Rosenborg og Kongens Have — 18 min gåtur",
    img: "https://images.unsplash.com/photo-1755106534398-1d9aaad30e1e?w=500&h=360&fit=crop&auto=format" },
];

export function ThemeScreen({ onNavigate }: ThemeScreenProps) {
  const [scrollIndex, setScrollIndex] = useState(0);
  const [saved, setSaved] = useState(false);
  const maxScroll = exhibitions.length - 3;

  return (
    <div style={{ background: "#f4efe6", fontFamily: "'DM Sans', sans-serif" }}>

      {/* Breadcrumb */}
      <div className="pt-24 md:pt-28 px-5 sm:px-10 md:px-16 max-w-screen-xl mx-auto">
        <div className="flex items-center gap-2 mb-10 md:mb-14">
          <button onClick={() => onNavigate("home")} className="text-[#766f63] text-xs hover:text-[#1a1916] transition-colors cursor-pointer" style={{ letterSpacing: "0.08em" }}>
            Oplevelser
          </button>
          <span className="text-[#766f63] text-xs">/</span>
          <span className="text-[#1a1916] text-xs" style={{ letterSpacing: "0.08em" }}>Natur & Ro</span>
        </div>

        {/* Category header — centeret, clean */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-[#766f63] mb-3 text-xs uppercase" style={{ letterSpacing: "0.22em" }}>Oplevelse</p>
          <h1 className="text-[#1a1916] mb-6" style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
            fontWeight: 500, lineHeight: "1.08", letterSpacing: "-0.01em",
          }}>
            Natur & Ro
          </h1>
          <div className="flex items-center justify-center flex-wrap gap-6 text-[#766f63]" style={{ fontSize: "0.82rem" }}>
            {[
              { icon: "◉", text: "3 museer" },
              { icon: "→", text: "1,5 km" },
              { icon: "◎", text: "2 parker" },
              { icon: "◷", text: "ca. 2 timer" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2">
                <span style={{ color: "#2b4a2f", fontSize: "0.72rem" }}>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full-bleed hero image */}
      <div className="relative w-full mb-0" style={{ height: "clamp(300px, 50vw, 600px)" }}>
        <img
          src="https://images.unsplash.com/photo-1605519945982-0c1d76f01105?w=1600&h=900&fit=crop&auto=format"
          alt="Botanisk Have om foråret"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(244,239,230,0.6) 100%)" }} />
        <div className="absolute bottom-6 left-5 sm:left-10 md:left-16 px-4 py-3"
          style={{ background: "rgba(244,239,230,0.92)", backdropFilter: "blur(8px)" }}>
          <p className="text-[#1a1916] text-xs mb-0.5" style={{ letterSpacing: "0.1em", textTransform: "uppercase" }}>Botanisk Have</p>
          <p className="text-[#766f63]" style={{ fontSize: "0.7rem" }}>Øster Farimagsgade 2B · Åben dagligt</p>
        </div>
      </div>

      {/* Description + CTA */}
      <div className="px-5 sm:px-10 md:px-16 max-w-screen-xl mx-auto py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-10 md:gap-20 items-start">
          <div>
            <h2 className="text-[#1a1916] mb-5" style={{
              fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: 500, lineHeight: "1.2",
            }}>
              Langsom vandring gennem
              <br /><em style={{ fontStyle: "italic", color: "#766f63" }}>Københavns grønne rum</em>
            </h2>
            <p className="text-[#766f63] mb-5" style={{ fontSize: "0.92rem", lineHeight: "1.82" }}>
              Fra Botanisk Haves drivhuse og tropiske planter til Naturhistorisk Museums udstillinger om det globale naturliv — med pauser i Kongens Have undervejs.
            </p>
            <p className="text-[#766f63]" style={{ fontSize: "0.92rem", lineHeight: "1.82" }}>
              Du bestemmer selv om du tager alle stop eller blot ét. Museer og parker opleves bedst i dit eget tempo — der er ingen forkert vej.
            </p>
          </div>

          <div>
            {/* Stats */}
            <div className="grid grid-cols-2 gap-5 py-7 mb-8 border-t border-b" style={{ borderColor: "rgba(26,25,22,0.1)" }}>
              {[
                { icon: "◉", value: "3", label: "museer" },
                { icon: "◎", value: "2", label: "parker" },
                { icon: "→", value: "1,5 km", label: "gåafstand" },
                { icon: "◷", value: "ca. 2 t", label: "anbefalet tid" },
              ].map((s) => (
                <div key={s.label} className="flex items-start gap-3">
                  <span style={{ color: "#2b4a2f", fontSize: "0.9rem", marginTop: "2px" }}>{s.icon}</span>
                  <div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 500, color: "#1a1916" }}>{s.value}</div>
                    <div style={{ fontSize: "0.65rem", color: "#766f63", letterSpacing: "0.08em", textTransform: "uppercase" }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Primary CTA */}
            <button onClick={() => onNavigate("map")}
              className="w-full py-4 flex items-center justify-center gap-3 text-xs tracking-widest hover:bg-[#3d6642] transition-colors cursor-pointer mb-3"
              style={{ background: "#2b4a2f", color: "#f4efe6", letterSpacing: "0.18em" }}>
              Udforsk oplevelsen
            </button>

            {/* Soft actions */}
            <div className="flex gap-3">
              {[
                { icon: saved ? "♥" : "♡", label: saved ? "Gemt" : "Gem favorit", action: () => setSaved(!saved) },
                { icon: "↗", label: "Del oplevelse", action: () => {} },
              ].map((a) => (
                <button key={a.label} onClick={a.action}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 border text-xs hover:border-[#2b4a2f] transition-colors cursor-pointer"
                  style={{ borderColor: "rgba(26,25,22,0.15)", color: saved && a.label.includes("Gem") ? "#2b4a2f" : "#766f63", letterSpacing: "0.07em" }}>
                  {a.icon} {a.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Aktuelle udstillinger */}
      <div className="px-5 sm:px-10 md:px-16 max-w-screen-xl mx-auto pb-16 md:pb-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#766f63] mb-2 text-xs uppercase" style={{ letterSpacing: "0.16em" }}>Inden for Natur & Ro</p>
            <h2 className="text-[#1a1916]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 500 }}>
              Aktuelle udstillinger
            </h2>
          </div>
          <div className="hidden sm:flex gap-2">
            {[false, true].map((next) => (
              <button key={String(next)}
                onClick={() => setScrollIndex(next ? Math.min(maxScroll, scrollIndex + 1) : Math.max(0, scrollIndex - 1))}
                disabled={next ? scrollIndex >= maxScroll : scrollIndex === 0}
                className="w-10 h-10 border flex items-center justify-center hover:border-[#1a1916] transition-colors disabled:opacity-25 cursor-pointer"
                style={{ borderColor: "rgba(26,25,22,0.15)" }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d={next ? "M4 2L9 6.5L4 11" : "M9 2L4 6.5L9 11"} stroke="#1a1916" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="flex gap-5 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(calc(-${scrollIndex} * (260px + 1.25rem)))` }}>
            {exhibitions.map((ex, i) => (
              <div key={i} className="flex-shrink-0 cursor-pointer group" style={{ width: "clamp(200px, 35vw, 260px)" }}>
                <div className="overflow-hidden mb-4" style={{ height: "clamp(240px, 42vw, 320px)" }}>
                  <img src={ex.img} alt={ex.title} className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105" />
                </div>
                <div className="inline-block px-2 py-0.5 mb-3 text-white" style={{ background: ex.tagColor, fontSize: "0.6rem", letterSpacing: "0.14em" }}>
                  {ex.tag.toUpperCase()}
                </div>
                <p className="text-[#766f63] mb-1" style={{ fontSize: "0.68rem", letterSpacing: "0.1em" }}>{ex.museum.toUpperCase()}</p>
                <h3 className="text-[#1a1916] mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 500, lineHeight: "1.3" }}>
                  {ex.title}
                </h3>
                <p className="text-[#766f63]" style={{ fontSize: "0.7rem" }}>{ex.period}</p>
                <button onClick={() => onNavigate("now")}
                  className="mt-4 w-full py-2.5 border text-xs hover:border-[#2b4a2f] hover:text-[#2b4a2f] transition-colors cursor-pointer"
                  style={{ borderColor: "rgba(26,25,22,0.15)", color: "#766f63", letterSpacing: "0.1em" }}>
                  LÆS MERE
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related experiences */}
      <div className="border-t" style={{ borderColor: "rgba(26,25,22,0.08)", background: "#FDFAF4" }}>
        <div className="px-5 sm:px-10 md:px-16 max-w-screen-xl mx-auto py-14 md:py-20">
          <p className="text-[#766f63] mb-2 text-xs uppercase" style={{ letterSpacing: "0.16em" }}>I nærheden</p>
          <h2 className="text-[#1a1916] mb-10" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 500 }}>
            Relaterede oplevelser
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {related.map((r, i) => (
              <button key={i} className="text-left group cursor-pointer flex gap-5 items-center" onClick={() => onNavigate("theme")}>
                <div className="overflow-hidden flex-shrink-0" style={{ width: "120px", height: "90px" }}>
                  <img src={r.img} alt={r.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div>
                  <h3 className="text-[#1a1916] mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 500 }}>
                    {r.title}
                  </h3>
                  <p className="text-[#766f63]" style={{ fontSize: "0.78rem", lineHeight: "1.55" }}>{r.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
