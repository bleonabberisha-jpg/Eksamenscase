import { useState } from "react";

type Screen = "home" | "theme" | "map" | "now";
interface MapScreenProps { onNavigate: (screen: Screen) => void; }

const parks = [
  { id: "botanisk", color: "#B8D4BC",
    path: "M 60 120 C 65 90 100 75 130 80 C 155 82 165 95 168 115 C 172 140 165 175 150 190 C 135 205 105 208 85 198 C 65 188 55 160 60 120 Z" },
  { id: "kongens",  color: "#C2DCC6",
    path: "M 490 100 C 520 92 555 100 565 125 C 572 145 568 175 558 195 C 545 215 520 225 498 220 C 475 215 458 198 455 175 C 452 148 462 108 490 100 Z" },
  { id: "strip",    color: "#D0DACD",
    path: "M 175 215 C 250 212 360 196 455 170 L 455 176 C 360 202 250 218 175 221 Z" },
];

const streets = [
  { d: "M 170 165 L 455 165", w: 3,   color: "#C8C0B0" },
  { d: "M 115 195 L 455 210", w: 2,   color: "#D0C8B8" },
  { d: "M 115 218 L 565 218", w: 2.5, color: "#C8C0B0" },
  { d: "M 175 60  L 175 220", w: 2,   color: "#D0C8B8" },
  { d: "M 100 130 L 175 130", w: 2,   color: "#D0C8B8" },
];

// Each connection with from/to points for arrowhead calculation
const connections = [
  { d: "M 120 195 C 132 172 150 150 170 130", time: "5 min", mx: 146, my: 163, angle: -52 },
  { d: "M 170 130 C 172 160 173 185 175 215", time: "5 min", mx: 172, my: 173, angle: 87 },
  { d: "M 175 215 C 260 212 370 198 455 172", time: "12 min", mx: 315, my: 200, angle: -5 },
  { d: "M 455 172 C 468 150 482 132 505 118", time: "6 min",  mx: 480, my: 143, angle: -38 },
  { d: "M 505 118 C 522 114 540 116 558 125", time: "5 min",  mx: 531, my: 115, angle: 10  },
  { d: "M 505 118 C 507 136 509 148 510 160", time: "2 min",  mx: 508, my: 139, angle: 88  },
  { d: "M 113 155 C 128 148 148 140 170 130", time: "3 min",  mx: 141, my: 143, angle: -26 },
];

const locations = [
  { id: "botanisk",       name: "Botanisk Have",        short: "Botanisk Have",  type: "park",   x: 108, y: 152,
    exhibition: null,                            cafe: true,  visitDuration: null,        nearby: [{ name: "Palmehuset", time: "3 min" }, { name: "Naturhistorisk", time: "3 min" }] },
  { id: "palmehuset",     name: "Palmehuset",            short: "Palmehuset",     type: "museum", x: 120, y: 195,
    exhibition: "Tropisk flora om foråret",      cafe: true,  visitDuration: "30–45 min", nearby: [{ name: "Naturhistorisk Museum", time: "5 min" }, { name: "SMK", time: "5 min" }] },
  { id: "naturhistorisk", name: "Naturhistorisk Museum", short: "NHM",            type: "museum", x: 170, y: 130,
    exhibition: "Biodiversitet",                 cafe: false, visitDuration: "45–60 min", nearby: [{ name: "SMK", time: "5 min" }, { name: "Palmehuset", time: "5 min" }] },
  { id: "smk",            name: "SMK",                  short: "SMK",            type: "museum", x: 175, y: 215,
    exhibition: "Matisse & det japanske haiku",  cafe: true,  visitDuration: "60–90 min", nearby: [{ name: "Naturhistorisk", time: "5 min" }, { name: "Hirschsprung", time: "18 min" }] },
  { id: "kongens",        name: "Kongens Have",          short: "Kongens Have",   type: "park",   x: 508, y: 162,
    exhibition: null,                            cafe: false, visitDuration: null,        nearby: [{ name: "Rosenborg", time: "2 min" }, { name: "Hirschsprung", time: "7 min" }] },
  { id: "rosenborg",      name: "Rosenborg Slot",        short: "Rosenborg",      type: "museum", x: 505, y: 118,
    exhibition: "Kronjuvelerne",                 cafe: false, visitDuration: "45–60 min", nearby: [{ name: "Hirschsprung", time: "5 min" }, { name: "Kongens Have", time: "2 min" }] },
  { id: "hirschsprung",   name: "Hirschsprung",          short: "Hirschsprung",   type: "museum", x: 558, y: 125,
    exhibition: "Guldaldermalere i nyt lys",     cafe: false, visitDuration: "30–45 min", nearby: [{ name: "Rosenborg", time: "5 min" }, { name: "SMK", time: "18 min" }] },
  { id: "bench1",         name: "Bænk & pause",          short: "Pause",          type: "bench",  x: 315, y: 190,
    exhibition: null, cafe: false, visitDuration: null, nearby: [] },
  { id: "bench2",         name: "Bænk & pause",          short: "Pause",          type: "bench",  x: 452, y: 195,
    exhibition: null, cafe: false, visitDuration: null, nearby: [] },
  { id: "cafe1",          name: "SMK Café",               short: "Café",           type: "cafe",   x: 192, y: 218,
    exhibition: null, cafe: true,  visitDuration: null, nearby: [] },
  { id: "cafe2",          name: "Botanisk Café",          short: "Café",           type: "cafe",   x: 99,  y: 207,
    exhibition: null, cafe: true,  visitDuration: null, nearby: [] },
  { id: "qr1",            name: "QR-oplevelse",           short: "QR",             type: "qr",     x: 143, y: 170,
    exhibition: "Botanisk Have × Naturhistorisk — Historier om biodiversitet", cafe: false, visitDuration: null, nearby: [] },
  { id: "qr2",            name: "QR-oplevelse",           short: "QR",             type: "qr",     x: 478, y: 178,
    exhibition: "Guldalderbilleder i Kongens Have", cafe: false, visitDuration: null, nearby: [] },
];

const markerStyle: Record<string, { color: string; size: number }> = {
  museum: { color: "#2B4A2F", size: 10 },
  park:   { color: "#5A8C60", size: 8  },
  cafe:   { color: "#8C6B3A", size: 6  },
  bench:  { color: "#6B8C8A", size: 6  },
  qr:     { color: "#6B4A8C", size: 7  },
};

const filters = [
  { id: "exhibitions", label: "Aktuelle udstillinger", types: ["museum"] },
  { id: "cafes",       label: "Caféer",                types: ["cafe"]   },
  { id: "benches",     label: "Bænk / pauser",         types: ["bench"]  },
  { id: "qr",          label: "QR-oplevelser",         types: ["qr"]     },
];

const museumImages: Record<string, string> = {
  smk:           "https://images.unsplash.com/photo-1682774771464-29986ed053e7?w=400&h=220&fit=crop&auto=format",
  hirschsprung:  "https://images.unsplash.com/photo-1777499576432-28cb3ff31e70?w=400&h=220&fit=crop&auto=format",
  rosenborg:     "https://images.unsplash.com/photo-1755106534398-1d9aaad30e1e?w=400&h=220&fit=crop&auto=format",
  naturhistorisk:"https://images.unsplash.com/photo-1576751331882-ddf992f7cefe?w=400&h=220&fit=crop&auto=format",
  palmehuset:    "https://images.unsplash.com/photo-1581192318543-dc30174937a9?w=400&h=220&fit=crop&auto=format",
};

// "You are here" demo locations
const youAreHereOptions = [
  { id: "smk",            label: "SMK" },
  { id: "rosenborg",      label: "Rosenborg" },
  { id: "naturhistorisk", label: "Naturhistorisk" },
];

export function MapScreen({ onNavigate }: MapScreenProps) {
  const [activeFilters, setActiveFilters] = useState<string[]>(["exhibitions"]);
  const [selected, setSelected]           = useState<string | null>(null);
  const [qrPopup, setQrPopup]             = useState<string | null>(null);
  const [youAreHere, setYouAreHere]       = useState<string | null>(null);
  const [showYAHPicker, setShowYAHPicker] = useState(false);

  const toggleFilter = (id: string) =>
    setActiveFilters((p) => p.includes(id) ? p.filter((f) => f !== id) : [...p, id]);

  const isVisible = (loc: typeof locations[0]) => {
    if (loc.type === "museum" || loc.type === "park") return true;
    return activeFilters.some((f) => filters.find((fl) => fl.id === f)?.types.includes(loc.type));
  };

  const selectedLoc = locations.find((l) => l.id === selected);
  const qrLoc       = locations.find((l) => l.id === qrPopup);
  const yahLoc      = locations.find((l) => l.id === youAreHere);

  return (
    <div className="min-h-screen bg-background flex flex-col" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="pt-20 md:pt-24 pb-0 px-5 sm:px-10 md:px-16 max-w-screen-xl mx-auto w-full flex-1 flex flex-col">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-6 gap-4">
          <div>
            <p className="text-muted-foreground mb-1.5 text-xs uppercase" style={{ letterSpacing: "0.2em" }}>
              Parkmuseerne · København
            </p>
            <h1 className="text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", fontWeight: 500, lineHeight: "1.1" }}>
              Udforsk Parkmuseerne
            </h1>
          </div>
          <p className="text-muted-foreground hidden md:block max-w-sm text-right pb-0.5" style={{ fontSize: "0.82rem", lineHeight: "1.65", fontStyle: "italic" }}>
            Ingen fast rute. Kortet viser mulige forbindelser mellem museer og parker — du vælger selv din vej.
          </p>
        </div>

        {/* "You are here" bar */}
        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <div className="relative">
            <button
              onClick={() => setShowYAHPicker(!showYAHPicker)}
              className="flex items-center gap-2 px-4 py-2 text-xs border transition-colors cursor-pointer hover:border-primary"
              style={{
                borderColor: youAreHere ? "var(--primary)" : "var(--border)",
                color: youAreHere ? "var(--primary)" : "var(--muted-foreground)",
                background: youAreHere ? "rgba(43,74,47,0.06)" : "transparent",
                letterSpacing: "0.07em",
              }}
            >
              {/* Pulsing dot */}
              <span className="relative flex h-2 w-2">
                {youAreHere ? (
                  <>
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ background: "var(--primary)" }} />
                    <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "var(--primary)" }} />
                  </>
                ) : (
                  <span className="inline-flex rounded-full h-2 w-2 border" style={{ borderColor: "var(--muted-foreground)" }} />
                )}
              </span>
              {youAreHere ? `Du er her: ${yahLoc?.short}` : "Vis din placering"}
            </button>

            {/* Picker dropdown */}
            {showYAHPicker && (
              <div
                className="absolute top-full left-0 mt-1 border border-border z-10"
                style={{ background: "var(--card)", minWidth: "180px", boxShadow: "0 8px 24px rgba(0,0,0,0.1)" }}
              >
                {youAreHere && (
                  <button
                    className="w-full text-left px-4 py-2.5 text-xs hover:bg-muted transition-colors cursor-pointer border-b border-border"
                    style={{ color: "var(--muted-foreground)", letterSpacing: "0.06em" }}
                    onClick={() => { setYouAreHere(null); setShowYAHPicker(false); }}
                  >
                    Fjern placering
                  </button>
                )}
                {youAreHereOptions.map((opt) => (
                  <button
                    key={opt.id}
                    className="w-full text-left px-4 py-2.5 text-xs hover:bg-muted transition-colors cursor-pointer"
                    style={{ color: "var(--foreground)", letterSpacing: "0.06em" }}
                    onClick={() => { setYouAreHere(opt.id); setSelected(opt.id); setShowYAHPicker(false); }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <p className="text-muted-foreground" style={{ fontSize: "0.72rem", fontStyle: "italic" }}>
            Simuler ankomst ved et museum — som om du har scannet en QR-kode.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-5 md:gap-7 flex-1" style={{ minHeight: "clamp(400px, 65vh, 580px)" }}>

          {/* ── MAP ── */}
          <div className="flex-1 relative overflow-hidden border border-border" style={{ background: "#EDE8DF", minHeight: "clamp(300px, 50vw, 520px)" }}>
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 700 290"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                {/* Arrowhead marker for walking paths */}
                <marker id="arrow-green" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                  <path d="M 0 0 L 6 3 L 0 6 Z" fill="#2B4A2F" opacity="0.55" />
                </marker>
                {/* Pulse animation clip (for "you are here") */}
                <style>{`
                  @keyframes mapPulse {
                    0%   { r: 8;  opacity: 0.5; }
                    70%  { r: 22; opacity: 0; }
                    100% { r: 22; opacity: 0; }
                  }
                  .yah-pulse { animation: mapPulse 2s ease-out infinite; }
                `}</style>
              </defs>

              {/* Park blobs */}
              {parks.map((p) => (
                <path key={p.id} d={p.path} fill={p.color} opacity="0.65" />
              ))}

              {/* Park name labels */}
              {[
                { x: 110, y: 148, lines: ["Botanisk", "Have"] },
                { x: 508, y: 155, lines: ["Kongens", "Have"] },
              ].map((l) => l.lines.map((text, i) => (
                <text key={`${l.x}-${i}`} x={l.x} y={l.y + i * 9} textAnchor="middle"
                  fill="#3D6642" fontSize="7.5" fontFamily="'DM Sans', sans-serif" fontWeight="500" opacity="0.85">
                  {text}
                </text>
              )))}

              {/* Streets */}
              {streets.map((s, i) => (
                <path key={i} d={s.d} stroke={s.color} strokeWidth={s.w} fill="none" />
              ))}

              {/* Walking connections — wider glow layer first */}
              {connections.map((c, i) => (
                <path key={`glow-${i}`} d={c.d} stroke="#2B4A2F" strokeWidth="6"
                  strokeDasharray="0" fill="none" opacity="0.06" strokeLinecap="round" />
              ))}

              {/* Walking connections — main dashed line */}
              {connections.map((c, i) => (
                <path key={`path-${i}`} d={c.d} stroke="#2B4A2F" strokeWidth="2"
                  strokeDasharray="6 4" fill="none" opacity="0.5" strokeLinecap="round" />
              ))}

              {/* Directional arrowheads at midpoints */}
              {connections.map((c, i) => (
                <polygon
                  key={`arrow-${i}`}
                  points="-5,0 5,0 0,-7"
                  transform={`translate(${c.mx},${c.my}) rotate(${c.angle})`}
                  fill="#2B4A2F"
                  opacity="0.45"
                />
              ))}

              {/* Walking time labels */}
              {connections.map((c, i) => {
                const lx = c.mx + (i % 2 === 0 ? 12 : -12);
                const ly = c.my + (i % 2 === 0 ? -3 : 10);
                const tw = c.time.length * 3.8 + 8;
                return (
                  <g key={`time-${i}`}>
                    <rect x={lx - tw / 2} y={ly - 8} width={tw} height="12" rx="2"
                      fill="rgba(244,239,230,0.88)" stroke="rgba(43,74,47,0.18)" strokeWidth="0.5" />
                    <text x={lx} y={ly + 1} textAnchor="middle"
                      fill="#2B4A2F" fontSize="6" fontFamily="'DM Sans', sans-serif" fontWeight="500">
                      {c.time}
                    </text>
                  </g>
                );
              })}

              {/* "You are here" marker */}
              {youAreHere && yahLoc && (
                <g transform={`translate(${yahLoc.x}, ${yahLoc.y})`}>
                  <circle className="yah-pulse" r="8" fill="#2B4A2F" opacity="0.4" />
                  <circle r="8" fill="#2B4A2F" />
                  <circle r="3" fill="white" />
                  {/* Small label */}
                  <rect x="-28" y="-28" width="56" height="14" rx="2" fill="#2B4A2F" />
                  <text y="-18" textAnchor="middle" fill="white" fontSize="6.5"
                    fontFamily="'DM Sans', sans-serif" fontWeight="500">
                    Du er her
                  </text>
                </g>
              )}

              {/* Location markers */}
              {locations.filter(isVisible).map((loc) => {
                const s = markerStyle[loc.type] ?? markerStyle.museum;
                const isSel = selected === loc.id;
                const isQR  = loc.type === "qr";
                const isYAH = youAreHere === loc.id;

                return (
                  <g key={loc.id} transform={`translate(${loc.x}, ${loc.y})`}
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      if (isQR) {
                        setQrPopup(qrPopup === loc.id ? null : loc.id);
                        setSelected(null);
                      } else {
                        setSelected(selected === loc.id ? null : loc.id);
                        setQrPopup(null);
                      }
                    }}
                  >
                    {/* Selection ring */}
                    {isSel && !isYAH && <circle r="15" fill={s.color} opacity="0.1" />}

                    {/* Museum: square */}
                    {loc.type === "museum" && (
                      <rect x={-s.size / 2} y={-s.size / 2} width={s.size} height={s.size}
                        fill={isSel && !isYAH ? s.color : "white"}
                        stroke={isSel && !isYAH ? s.color : s.color}
                        strokeWidth={isSel ? "2" : "1.5"} />
                    )}
                    {/* Park: circle */}
                    {loc.type === "park" && (
                      <circle r={s.size / 2} fill={isSel ? s.color : "white"} stroke={s.color} strokeWidth="1.5" />
                    )}
                    {/* QR: diamond */}
                    {loc.type === "qr" && (
                      <rect x={-s.size / 2} y={-s.size / 2} width={s.size} height={s.size}
                        fill={isSel ? s.color : "white"} stroke={s.color} strokeWidth="1.5" transform="rotate(45)" />
                    )}
                    {/* Others: small circle */}
                    {(loc.type === "cafe" || loc.type === "bench") && (
                      <circle r={s.size / 2} fill={isSel ? s.color : "white"} stroke={s.color} strokeWidth="1.2" />
                    )}

                    {/* Museum label */}
                    {loc.type === "museum" && (
                      <text y={s.size + 8} textAnchor="middle" fill="#1A1916"
                        fontSize="7" fontFamily="'DM Sans', sans-serif" fontWeight="500">
                        {loc.short}
                      </text>
                    )}
                    {/* QR label */}
                    {loc.type === "qr" && (
                      <text textAnchor="middle" dominantBaseline="middle"
                        fill={isSel ? "white" : s.color} fontSize="4.5"
                        fontFamily="'DM Sans', sans-serif" fontWeight="700">
                        QR
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Compass */}
              <g transform="translate(668, 28)">
                <circle r="13" fill="rgba(253,250,244,0.88)" stroke="rgba(26,25,22,0.1)" strokeWidth="0.5"/>
                <path d="M 0 -8 L 2.5 0 L 0 2.5 L -2.5 0 Z" fill="#2B4A2F"/>
                <path d="M 0 8 L 2.5 0 L 0 2.5 L -2.5 0 Z" fill="#C8C0B0"/>
              </g>

              {/* Scale bar */}
              <g transform="translate(18, 272)">
                <line x1="0" y1="0" x2="55" y2="0" stroke="#766F63" strokeWidth="1"/>
                <line x1="0" y1="-3" x2="0" y2="3" stroke="#766F63" strokeWidth="1"/>
                <line x1="55" y1="-3" x2="55" y2="3" stroke="#766F63" strokeWidth="1"/>
                <text x="27" y="-5" textAnchor="middle" fill="#766F63" fontSize="6" fontFamily="'DM Sans', sans-serif">500 m</text>
              </g>
            </svg>

            {/* QR popup */}
            {qrPopup && qrLoc && (
              <div className="absolute border border-border p-5"
                style={{ background: "rgba(253,250,244,0.97)", backdropFilter: "blur(10px)",
                  bottom: "20px", left: "20px", width: "260px", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
                <div className="flex items-start justify-between mb-3">
                  <div className="px-2 py-0.5 text-white" style={{ background: "#6B4A8C", fontSize: "0.58rem", letterSpacing: "0.14em" }}>
                    QR-OPLEVELSE
                  </div>
                  <button onClick={() => setQrPopup(null)} className="text-muted-foreground hover:text-foreground cursor-pointer" style={{ fontSize: "1rem", lineHeight: 1 }}>×</button>
                </div>
                <h4 className="text-foreground mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.92rem", fontWeight: 500, lineHeight: "1.3" }}>
                  {qrLoc.exhibition?.split(" — ")[0]}
                </h4>
                <p className="text-muted-foreground mb-4" style={{ fontSize: "0.76rem", lineHeight: "1.6" }}>
                  {qrLoc.exhibition?.includes("—") ? qrLoc.exhibition.split(" — ")[1] : qrLoc.exhibition}
                </p>
                <button onClick={() => onNavigate("theme")}
                  className="w-full py-2 text-xs hover:bg-accent transition-colors cursor-pointer"
                  style={{ background: "var(--primary)", color: "var(--primary-foreground)", letterSpacing: "0.1em" }}>
                  LÆS HISTORIEN
                </button>
              </div>
            )}
          </div>

          {/* ── SIDEBAR ── */}
          <div className="flex flex-col w-full md:w-56 md:flex-shrink-0">

            {/* Filters */}
            <div className="mb-6">
              <p className="text-muted-foreground mb-3 text-xs uppercase" style={{ letterSpacing: "0.16em" }}>Vis på kortet</p>
              <div className="flex flex-col gap-2.5">
                {filters.map((f) => (
                  <label key={f.id} className="flex items-center gap-3 cursor-pointer group" onClick={() => toggleFilter(f.id)}>
                    <div className="w-4 h-4 border flex items-center justify-center flex-shrink-0 transition-colors"
                      style={{
                        borderColor: activeFilters.includes(f.id) ? "var(--primary)" : "var(--border)",
                        background:  activeFilters.includes(f.id) ? "var(--primary)" : "transparent",
                      }}>
                      {activeFilters.includes(f.id) && (
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                          <path d="M1 4 L3 6 L7 2" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                    <span className="text-foreground group-hover:text-primary transition-colors" style={{ fontSize: "0.8rem" }}>
                      {f.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div className="mb-6">
              <p className="text-muted-foreground mb-2.5 text-xs uppercase" style={{ letterSpacing: "0.12em" }}>Forklaring</p>
              <div className="flex flex-col gap-2">
                {[
                  { color: "#2B4A2F", shape: "square",  label: "Museum" },
                  { color: "#5A8C60", shape: "circle",  label: "Park" },
                  { color: "#8C6B3A", shape: "circle",  label: "Café" },
                  { color: "#6B8C8A", shape: "circle",  label: "Bænk / pause" },
                  { color: "#6B4A8C", shape: "diamond", label: "QR-oplevelse" },
                ].map(({ color, shape, label }) => (
                  <div key={label} className="flex items-center gap-2.5">
                    <div className="w-3 h-3 border flex-shrink-0"
                      style={{ borderColor: color, background: "white", transform: shape === "diamond" ? "rotate(45deg)" : "none", borderRadius: shape === "circle" ? "50%" : "0" }} />
                    <span className="text-muted-foreground" style={{ fontSize: "0.73rem" }}>{label}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2.5 mt-1">
                  <div style={{ width: "28px", height: "1px", borderTop: "2px dashed #2B4A2F", opacity: 0.5 }} />
                  <span className="text-muted-foreground" style={{ fontSize: "0.73rem" }}>Gåsti med tid</span>
                </div>
              </div>
            </div>

            {/* Info card */}
            <div className="border border-border p-4 flex-1 flex flex-col min-h-0">
              {selectedLoc ? (
                <>
                  {selectedLoc.type === "museum" && museumImages[selectedLoc.id] && (
                    <div className="overflow-hidden mb-3.5" style={{ height: "100px" }}>
                      <img src={museumImages[selectedLoc.id]} alt={selectedLoc.name} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <p className="text-muted-foreground mb-0.5 text-xs uppercase" style={{ letterSpacing: "0.1em" }}>
                    {selectedLoc.type === "museum" ? "Museum" : selectedLoc.type === "park" ? "Park" : ""}
                  </p>
                  <h3 className="text-foreground mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem", fontWeight: 500, lineHeight: "1.25" }}>
                    {selectedLoc.name}
                  </h3>

                  <div className="flex flex-col gap-0 mb-4" style={{ borderTop: "1px solid rgba(26,25,22,0.08)" }}>
                    {selectedLoc.exhibition && (
                      <div className="py-2.5 border-b" style={{ borderColor: "rgba(26,25,22,0.08)" }}>
                        <p style={{ fontSize: "0.6rem", color: "var(--muted-foreground)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "2px" }}>Aktuel udstilling</p>
                        <p style={{ fontSize: "0.76rem", color: "var(--foreground)", lineHeight: "1.4" }}>{selectedLoc.exhibition}</p>
                      </div>
                    )}
                    {selectedLoc.visitDuration && (
                      <div className="py-2.5 flex items-center justify-between border-b" style={{ borderColor: "rgba(26,25,22,0.08)" }}>
                        <p style={{ fontSize: "0.6rem", color: "var(--muted-foreground)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Besøgstid</p>
                        <p style={{ fontSize: "0.76rem", color: "var(--foreground)" }}>◷ {selectedLoc.visitDuration}</p>
                      </div>
                    )}
                    <div className="py-2.5 flex items-center justify-between border-b" style={{ borderColor: "rgba(26,25,22,0.08)" }}>
                      <p style={{ fontSize: "0.6rem", color: "var(--muted-foreground)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Café</p>
                      <p style={{ fontSize: "0.76rem", color: selectedLoc.cafe ? "var(--foreground)" : "var(--muted-foreground)" }}>
                        {selectedLoc.cafe ? "Tilgængelig" : "—"}
                      </p>
                    </div>
                    {selectedLoc.nearby.length > 0 && (
                      <div className="py-2.5">
                        <p style={{ fontSize: "0.6rem", color: "var(--muted-foreground)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "6px" }}>I nærheden</p>
                        {selectedLoc.nearby.map((n) => (
                          <div key={n.name} className="flex items-center justify-between mb-1.5">
                            <span style={{ fontSize: "0.74rem", color: "var(--foreground)" }}>{n.name}</span>
                            <span style={{ fontSize: "0.7rem", color: "var(--muted-foreground)" }}>→ {n.time}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {selectedLoc.type === "museum" && (
                    <button onClick={() => onNavigate("now")}
                      className="mt-auto w-full py-2.5 text-xs hover:bg-accent transition-colors cursor-pointer"
                      style={{ background: "var(--primary)", color: "var(--primary-foreground)", letterSpacing: "0.1em" }}>
                      SE UDSTILLINGER
                    </button>
                  )}
                </>
              ) : (
                <div className="flex flex-col gap-3 h-full">
                  <p className="text-muted-foreground" style={{ fontSize: "0.8rem", lineHeight: "1.7", fontStyle: "italic" }}>
                    Klik på et museum eller en park for at se udstillinger, café og gåafstand til andre steder.
                  </p>
                  <div className="mt-auto flex flex-col gap-2">
                    <button onClick={() => onNavigate("theme")}
                      className="w-full py-2 text-xs border border-border hover:border-primary hover:text-primary transition-colors cursor-pointer"
                      style={{ letterSpacing: "0.08em", color: "var(--muted-foreground)" }}>
                      Natur & Ro →
                    </button>
                    <button onClick={() => onNavigate("now")}
                      className="w-full py-2 text-xs border border-border hover:border-primary hover:text-primary transition-colors cursor-pointer"
                      style={{ letterSpacing: "0.08em", color: "var(--muted-foreground)" }}>
                      Det sker lige nu →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="h-8" />
    </div>
  );
}
