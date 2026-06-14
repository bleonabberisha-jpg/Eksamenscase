import { useState } from "react";
import imgFrontNature from "@/imports/DesignParksporWebExperience/ed341241a49ae365f7f7efbf190b73a770dd2bf0.png";
import imgFrontArt from "@/imports/DesignParksporWebExperience/cef32ea7b3140ea03260f6cc52031b8bb28cd3af.png";
import imgFrontSpring from "@/imports/DesignParksporWebExperience/a0a5b5bf4c968dab427acdd26c69df7fdb8ddaea.png";

type Screen = "home" | "theme" | "map" | "now";
interface HomeScreenProps { onNavigate: (screen: Screen) => void; }

const categories = [
  {
    id: "art",
    title: "Kunst & Design",
    navigate: "theme" as Screen,
    img: imgFrontArt,
  },
  {
    id: "nature",
    title: "Natur & Ro",
    navigate: "theme" as Screen,
    img: imgFrontNature,
  },
  {
    id: "history",
    title: "Historie & Kultur",
    navigate: "theme" as Screen,
    img: imgFrontSpring,
  },
  {
    id: "now",
    title: "Det sker\nlige nu",
    navigate: "now" as Screen,
    img: "https://images.unsplash.com/photo-1774214669320-645cc894e418?w=800&h=1000&fit=crop&auto=format",
  },
];

const districtNodes = [
  { id: "smk",          label: "SMK",           type: "museum", x: 175, y: 195 },
  { id: "naturhist",    label: "Naturhistorisk", type: "museum", x: 155, y: 130 },
  { id: "botanisk",     label: "Botanisk Have",  type: "park",   x: 100, y: 160 },
  { id: "palmehuset",   label: "Palmehuset",     type: "museum", x: 100, y: 210 },
  { id: "hirschsprung", label: "Hirschsprung",   type: "museum", x: 490, y: 120 },
  { id: "rosenborg",    label: "Rosenborg",      type: "museum", x: 460, y: 185 },
  { id: "kongens",      label: "Kongens Have",   type: "park",   x: 500, y: 165 },
];

const districtEdges = [
  { from: "smk",          to: "naturhist",    label: "3 min" },
  { from: "naturhist",    to: "botanisk",     label: "4 min" },
  { from: "botanisk",     to: "palmehuset",   label: "2 min" },
  { from: "smk",          to: "hirschsprung", label: "18 min" },
  { from: "hirschsprung", to: "rosenborg",    label: "5 min" },
  { from: "rosenborg",    to: "kongens",      label: "2 min" },
];

function getNode(id: string) { return districtNodes.find((n) => n.id === id)!; }

function CategoryCard({ cat, onNavigate }: { cat: typeof categories[0]; onNavigate: (s: Screen) => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      className="relative overflow-hidden text-left w-full cursor-pointer group"
      style={{ aspectRatio: "3/4" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onNavigate(cat.navigate)}
    >
      {typeof cat.img === "string" ? (
        <img src={cat.img} alt={cat.title} className="absolute inset-0 w-full h-full object-cover"
          style={{ transition: "transform 0.8s ease", transform: hovered ? "scale(1.06)" : "scale(1)" }} />
      ) : (
        <img src={cat.img} alt={cat.title} className="absolute inset-0 w-full h-full object-cover"
          style={{ transition: "transform 0.8s ease", transform: hovered ? "scale(1.06)" : "scale(1)" }} />
      )}

      {/* Base gradient */}
      <div className="absolute inset-0" style={{
        background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0) 100%)",
        transition: "opacity 0.4s ease",
      }} />

      {/* Hover darkening */}
      <div className="absolute inset-0 transition-opacity duration-400"
        style={{ background: "rgba(0,0,0,0.12)", opacity: hovered ? 1 : 0 }} />

      {/* Title */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">
        <h3 className="text-white" style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
          fontWeight: 500,
          lineHeight: "1.18",
          whiteSpace: "pre-line",
        }}>
          {cat.title}
        </h3>
        <div className="flex items-center gap-2 mt-3 transition-all duration-400"
          style={{ opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0)" : "translateY(4px)" }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", color: "rgba(255,255,255,0.8)", letterSpacing: "0.1em" }}>
            Udforsk
          </span>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1 9L9 1M9 7V1H3" stroke="rgba(255,255,255,0.8)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </button>
  );
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  return (
    <div style={{ background: "#f4efe6", fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── HERO ── */}
      <div style={{ paddingTop: "72px" }}>
        {/* Mobile hero image */}
        <div className="relative md:hidden" style={{ height: "56vw", minHeight: "220px", maxHeight: "360px" }}>
          <img
            src="https://images.unsplash.com/photo-1581192318543-dc30174937a9?w=900&h=600&fit=crop&auto=format"
            alt="Palmehuset i Botanisk Have"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 40%, #f4efe6 100%)" }} />
        </div>

        <div className="hidden md:grid" style={{ gridTemplateColumns: "1fr 1fr", minHeight: "88vh" }}>
          {/* Left: text */}
          <div className="flex flex-col justify-center px-16 py-20" style={{ background: "#f4efe6" }}>
            <p className="mb-5 text-xs uppercase" style={{ color: "#766f63", letterSpacing: "0.22em" }}>
              Parkmuseerne · København
            </p>
            <h1 className="mb-5" style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 3.4vw, 3.2rem)",
              lineHeight: "1.1", fontWeight: 500, letterSpacing: "-0.02em", color: "#1a1916",
            }}>
              Oplev kultur og natur
              <br />
              <em style={{ fontStyle: "italic", color: "#3d6642" }}>i dit eget tempo</em>
            </h1>

            {/* Value proposition */}
            <p className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", color: "#2b4a2f", letterSpacing: "-0.01em", fontWeight: 500 }}>
              Seks museer. Tre parker. Ét museumskvarter.
            </p>

            <p className="mb-10" style={{ fontSize: "0.92rem", lineHeight: "1.82", color: "#766f63", maxWidth: "360px" }}>
              Udforsk seks museer og historiske parker som ét samlet kulturlandskab — i dit eget tempo, uden fast rute.
            </p>
            <div className="flex items-center gap-6 mb-5">
              <button onClick={() => onNavigate("theme")}
                className="px-7 py-3.5 text-xs tracking-widest hover:bg-[#3d6642] transition-colors cursor-pointer"
                style={{ background: "#2b4a2f", color: "#f4efe6", letterSpacing: "0.14em" }}>
                Udforsk kvarteret
              </button>
              <button onClick={() => onNavigate("map")}
                className="text-sm border-b border-[#2b4a2f] pb-px hover:opacity-70 transition-opacity cursor-pointer"
                style={{ color: "#2b4a2f" }}>
                Se kortet
              </button>
            </div>
            {/* Freedom microcopy */}
            <p style={{ fontSize: "0.78rem", color: "#766f63", fontStyle: "italic", letterSpacing: "0.02em" }}>
              Følg din nysgerrighed — ingen fast rute, ingen tidsbegrænsning.
            </p>
            <div className="flex items-center gap-10 mt-12 pt-8 border-t" style={{ borderColor: "rgba(26,25,22,0.1)" }}>
              {[
                { value: "6", label: "museer" },
                { value: "3", label: "historiske parker" },
                { value: "~2 km", label: "til fods" },
                { value: "1", label: "samlet billet" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 500, color: "#1a1916" }}>{s.value}</div>
                  <div style={{ fontSize: "0.67rem", color: "#766f63", letterSpacing: "0.06em" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: hero image */}
          <div className="relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1581192318543-dc30174937a9?w=1200&h=1500&fit=crop&auto=format"
              alt="Palmehuset i Botanisk Have, København"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(244,239,230,0.3) 0%, transparent 30%)" }} />
            <div className="absolute bottom-6 right-6 px-4 py-2" style={{ background: "rgba(244,239,230,0.88)", backdropFilter: "blur(6px)" }}>
              <p style={{ fontSize: "0.63rem", color: "#766f63", letterSpacing: "0.08em" }}>
                Palmehuset · Botanisk Have
              </p>
            </div>
          </div>
        </div>

        {/* Mobile text */}
        <div className="md:hidden px-5 sm:px-8 pt-2 pb-12">
          <p className="mb-4 text-xs uppercase" style={{ color: "#766f63", letterSpacing: "0.22em" }}>Parkmuseerne · København</p>
          <h1 className="mb-4" style={{
            fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 8vw, 2.8rem)",
            lineHeight: "1.12", fontWeight: 500, letterSpacing: "-0.02em", color: "#1a1916",
          }}>
            Oplev kultur og natur{" "}
            <em style={{ fontStyle: "italic", color: "#3d6642" }}>i dit eget tempo</em>
          </h1>
          <p className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem", color: "#2b4a2f", fontWeight: 500 }}>
            Seks museer. Tre parker. Ét museumskvarter.
          </p>
          <p className="mb-7" style={{ fontSize: "0.9rem", lineHeight: "1.75", color: "#766f63" }}>
            Udforsk dem i dit eget tempo — ingen fast rute, ingen tidsbegrænsning.
          </p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => onNavigate("theme")}
              className="px-6 py-3 text-xs tracking-widest hover:bg-[#3d6642] transition-colors cursor-pointer"
              style={{ background: "#2b4a2f", color: "#f4efe6", letterSpacing: "0.14em" }}>
              Udforsk kvarteret
            </button>
            <button onClick={() => onNavigate("map")}
              className="text-sm border-b border-[#2b4a2f] pb-px cursor-pointer"
              style={{ color: "#2b4a2f" }}>
              Se kortet
            </button>
          </div>
        </div>
      </div>

      {/* ── OPLEVELSER ── */}
      <div className="px-5 sm:px-10 md:px-16 pb-20 md:pb-28 max-w-screen-xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 md:mb-14 gap-4">
          <div>
            <p className="text-xs uppercase mb-3" style={{ letterSpacing: "0.22em", color: "#766f63" }}>
              Vælg din oplevelse
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.7rem, 3.5vw, 2.4rem)", fontWeight: 500, color: "#1a1916", lineHeight: "1.12" }}>
              Hvad interesserer dig?
            </h2>
          </div>
          <p className="hidden sm:block text-right" style={{ fontSize: "0.85rem", color: "#766f63", lineHeight: "1.72", maxWidth: "260px" }}>
            Ingen fast rute. Gå selv, vend tilbage, oplev igen — billetten gælder et helt år.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} cat={cat} onNavigate={onNavigate} />
          ))}
        </div>
      </div>

      {/* ── DET SKER LIGE NU ── */}
      <div className="border-t" style={{ background: "#FDFAF4", borderColor: "rgba(26,25,22,0.08)" }}>
        <div className="px-5 sm:px-10 md:px-16 py-16 md:py-24 max-w-screen-xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 md:mb-14 gap-4">
            <div>
              <p className="text-xs uppercase mb-3" style={{ letterSpacing: "0.22em", color: "#766f63" }}>Aktuelle oplevelser</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.7rem, 3.5vw, 2.4rem)", fontWeight: 500, color: "#1a1916", lineHeight: "1.12" }}>
                Det sker lige nu
              </h2>
            </div>
            <button onClick={() => onNavigate("now")}
              className="flex items-center gap-2 text-sm border-b border-[#2b4a2f] pb-px hover:opacity-70 transition-opacity cursor-pointer self-start sm:self-auto"
              style={{ color: "#2b4a2f" }}>
              Se alle
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1 9L9 1M9 7V1H3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { type: "Ny udstilling", typeColor: "#2B4A2F", title: "Matisse & det japanske haiku", museum: "SMK — Statens Museum for Kunst", period: "14. feb – 24. aug 2025", img: "https://images.unsplash.com/photo-1774214669320-645cc894e418?w=700&h=500&fit=crop&auto=format" },
              { type: "Samarbejde", typeColor: "#4A2B6A", title: "3 Days of Design × Parkmuseerne", museum: "På tværs af alle museer", period: "6. – 8. jun 2025", img: "https://images.unsplash.com/photo-1777499576432-28cb3ff31e70?w=700&h=500&fit=crop&auto=format" },
              { type: "Sæsonoplevelse", typeColor: "#3D6642", title: "Forår i Botanisk Have", museum: "Botanisk Have · Palmehuset", period: "Mar – jun 2025", img: "https://images.unsplash.com/photo-1581192318543-dc30174937a9?w=700&h=500&fit=crop&auto=format" },
            ].map((item, i) => (
              <button key={i} className="text-left group cursor-pointer" onClick={() => onNavigate("now")}>
                <div className="overflow-hidden mb-5" style={{ height: "clamp(180px, 28vw, 280px)" }}>
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="inline-block px-2 py-0.5 mb-3 text-white" style={{ background: item.typeColor, fontSize: "0.6rem", letterSpacing: "0.14em" }}>
                  {item.type.toUpperCase()}
                </div>
                <p style={{ fontSize: "0.68rem", color: "#766f63", letterSpacing: "0.08em", marginBottom: "6px" }}>{item.museum.toUpperCase()}</p>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1rem, 2vw, 1.15rem)", fontWeight: 500, color: "#1a1916", lineHeight: "1.3", marginBottom: "6px" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.72rem", color: "#766f63" }}>◷ {item.period}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── UDFORSK KVARTERET (district map) ── */}
      <div className="px-5 sm:px-10 md:px-16 py-16 md:py-24 max-w-screen-xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 md:mb-14 gap-4">
          <div>
            <p className="text-xs uppercase mb-3" style={{ letterSpacing: "0.22em", color: "#766f63" }}>Det hele hænger sammen</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.7rem, 3.5vw, 2.4rem)", fontWeight: 500, color: "#1a1916", lineHeight: "1.12" }}>
              Udforsk kvarteret
            </h2>
          </div>
          <div className="flex flex-col sm:items-end gap-3">
            <p className="hidden sm:block" style={{ fontSize: "0.84rem", color: "#766f63", lineHeight: "1.72", maxWidth: "280px", textAlign: "right" }}>
              Alle museer er forbundet til fods — gå selv, i dit eget tempo.
            </p>
            <button onClick={() => onNavigate("map")}
              className="flex items-center gap-2 text-sm border-b border-[#2b4a2f] pb-px hover:opacity-70 transition-opacity cursor-pointer"
              style={{ color: "#2b4a2f" }}>
              Åbn kortet
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1 9L9 1M9 7V1H3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="relative w-full overflow-hidden cursor-pointer border" onClick={() => onNavigate("map")}
          style={{ background: "#EDE8DF", height: "clamp(220px, 38vw, 340px)", borderColor: "rgba(26,25,22,0.08)" }}>
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 660 340" preserveAspectRatio="xMidYMid meet">
            <ellipse cx="100" cy="175" rx="72" ry="76" fill="#B8D4BC" opacity="0.65"/>
            <text x="100" y="168" textAnchor="middle" fill="#3D6642" fontSize="8" fontFamily="'DM Sans', sans-serif" fontWeight="500" opacity="0.9">Botanisk</text>
            <text x="100" y="179" textAnchor="middle" fill="#3D6642" fontSize="8" fontFamily="'DM Sans', sans-serif" fontWeight="500" opacity="0.9">Have</text>
            <ellipse cx="500" cy="163" rx="68" ry="62" fill="#C2DCC6" opacity="0.55"/>
            <text x="500" y="157" textAnchor="middle" fill="#3D6642" fontSize="8" fontFamily="'DM Sans', sans-serif" fontWeight="500" opacity="0.9">Kongens</text>
            <text x="500" y="168" textAnchor="middle" fill="#3D6642" fontSize="8" fontFamily="'DM Sans', sans-serif" fontWeight="500" opacity="0.9">Have</text>

            {districtEdges.map((e, i) => {
              const a = getNode(e.from); const b = getNode(e.to);
              return (
                <g key={i}>
                  <path d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`} stroke="#2B4A2F" strokeWidth="1.5" strokeDasharray="5 3" fill="none" opacity="0.3"/>
                  <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 6} textAnchor="middle" fill="#766f63" fontSize="6.5" fontFamily="'DM Sans', sans-serif" opacity="0.85">{e.label}</text>
                </g>
              );
            })}

            {districtNodes.map((node) => (
              <g key={node.id}>
                {node.type === "museum"
                  ? <rect x={node.x - 7} y={node.y - 7} width="14" height="14" fill="white" stroke="#2B4A2F" strokeWidth="1.5"/>
                  : <circle cx={node.x} cy={node.y} r="7" fill="white" stroke="#5A8C60" strokeWidth="1.5"/>}
                <text x={node.x} y={node.y + 20} textAnchor="middle" fill="#1a1916" fontSize="7.5" fontFamily="'DM Sans', sans-serif" fontWeight="500">
                  {node.label}
                </text>
              </g>
            ))}

            <g transform="translate(16, 308)">
              <rect x="0" y="-5" width="9" height="9" fill="white" stroke="#2B4A2F" strokeWidth="1.1"/>
              <text x="14" y="2.5" fill="#766f63" fontSize="7" fontFamily="'DM Sans', sans-serif">Museum</text>
              <circle cx="62" cy="0" r="4.5" fill="white" stroke="#5A8C60" strokeWidth="1.1"/>
              <text x="72" y="2.5" fill="#766f63" fontSize="7" fontFamily="'DM Sans', sans-serif">Park</text>
              <line x1="118" y1="0" x2="136" y2="0" stroke="#2B4A2F" strokeWidth="1.2" strokeDasharray="4 2" opacity="0.45"/>
              <text x="141" y="2.5" fill="#766f63" fontSize="7" fontFamily="'DM Sans', sans-serif">Gåsti</text>
            </g>

            <rect x="590" y="12" width="58" height="20" rx="1" fill="rgba(43,74,47,0.88)"/>
            <text x="619" y="25.5" textAnchor="middle" fill="#f4efe6" fontSize="8" fontFamily="'DM Sans', sans-serif">Åbn kort →</text>
          </svg>
        </div>
      </div>

      {/* ── FOOTER STRIP ── */}
      <div className="border-t py-5 px-5 sm:px-10 md:px-16 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        style={{ borderColor: "rgba(26,25,22,0.1)" }}>
        <div className="flex flex-wrap items-center gap-4 md:gap-6">
          {["SMK", "Hirschsprung", "Naturhistorisk", "Rosenborg", "Botanisk Have", "Palmehuset"].map((m) => (
            <span key={m} style={{ fontSize: "0.7rem", color: "#766f63", letterSpacing: "0.06em" }}>{m}</span>
          ))}
        </div>
        <span style={{ fontSize: "0.7rem", color: "#766f63", whiteSpace: "nowrap" }}>1 billet · 6 museer · 50% rabat</span>
      </div>
    </div>
  );
}
