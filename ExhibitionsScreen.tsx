import { useState } from "react";

type Screen = "home" | "theme" | "map" | "now";

interface ExhibitionsScreenProps {
  onNavigate: (screen: Screen) => void;
}

const tagStyle: Record<string, { bg: string }> = {
  "Ny":          { bg: "#2B4A2F" },
  "Sæson":       { bg: "#3D6642" },
  "Event":       { bg: "#8C6B3A" },
  "Permanent":   { bg: "#766F63" },
  "Samarbejde":  { bg: "#4A2B6A" },
};

const featured = [
  {
    id: "smk",
    tag: "Ny" as const,
    museum: "SMK — Statens Museum for Kunst",
    title: "Matisse & det japanske haiku",
    desc: "Fra fauvismens farver til japansk æstetik — en tværkulturel dialog på tværs af årtier.",
    period: "14. feb – 24. aug 2025",
    img: "https://images.unsplash.com/photo-1774214669320-645cc894e418?w=700&h=500&fit=crop&auto=format",
  },
  {
    id: "collab",
    tag: "Samarbejde" as const,
    museum: "Alle museer · Parkmuseerne",
    title: "3 Days of Design × Parkmuseerne",
    desc: "Designinstallationer integreret i parkerne og museernes gårde — skabt til at opleves som en samlet vandring.",
    period: "6. – 8. jun 2025",
    img: "https://images.unsplash.com/photo-1777499576432-28cb3ff31e70?w=700&h=500&fit=crop&auto=format",
  },
];

const seasons = [
  {
    tag: "Sæson" as const,
    museum: "Botanisk Have · Palmehuset",
    title: "Forår i Botanisk Have",
    desc: "Botanisk Haves årstidsudstilling med fokus på vilde planter og biodiversitet.",
    period: "Mar – jun 2025",
    img: "https://images.unsplash.com/photo-1581192318543-dc30174937a9?w=500&h=380&fit=crop&auto=format",
  },
  {
    tag: "Sæson" as const,
    museum: "Kongens Have · Rosenborg",
    title: "Sommer i Kongens Have",
    desc: "Barokhaven åbner for guidede ture og udendørs kulturprogrammer hver weekend.",
    period: "Jun – aug 2025",
    img: "https://images.unsplash.com/photo-1763702427799-6d336aae686b?w=500&h=380&fit=crop&auto=format",
  },
];

const permanent = [
  {
    tag: "Permanent" as const,
    museum: "SMK",
    title: "Den danske guldaldermaling",
    period: "Løbende",
    img: "https://images.unsplash.com/photo-1682774771464-29986ed053e7?w=400&h=300&fit=crop&auto=format",
  },
  {
    tag: "Permanent" as const,
    museum: "Hirschsprung",
    title: "Kroyers og Anchers lys",
    period: "Løbende",
    img: "https://images.unsplash.com/photo-1764757208278-ad166341497a?w=400&h=300&fit=crop&auto=format",
  },
  {
    tag: "Permanent" as const,
    museum: "Naturhistorisk Museum",
    title: "Biodiversitet — livets mangfoldighed",
    period: "Løbende",
    img: "https://images.unsplash.com/photo-1576751331882-ddf992f7cefe?w=400&h=300&fit=crop&auto=format",
  },
  {
    tag: "Permanent" as const,
    museum: "Rosenborg Slot",
    title: "Kronjuvelerne og den royale arv",
    period: "Løbende",
    img: "https://images.unsplash.com/photo-1755106534398-1d9aaad30e1e?w=400&h=300&fit=crop&auto=format",
  },
];

const tagFilters = ["Alle", "Ny", "Sæson", "Event", "Samarbejde", "Permanent"];

export function ExhibitionsScreen({ onNavigate }: ExhibitionsScreenProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#f4efe6]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="pt-24 md:pt-28 pb-16 md:pb-24 px-5 sm:px-10 md:px-16 max-w-screen-xl mx-auto">

        {/* Ticket banner */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-14 md:mb-16 px-7 md:px-10 py-6 border"
          style={{ background: "#2b4a2f", borderColor: "#2b4a2f" }}>
          <div>
            <p className="text-white/60 text-xs uppercase mb-1" style={{ letterSpacing: "0.16em" }}>Parkmuseerne</p>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.1rem, 3vw, 1.5rem)", fontWeight: 500, color: "white" }}>
              1 billet · 6 museer · 50% rabat
            </p>
            <p className="text-white/65 mt-1" style={{ fontSize: "0.82rem" }}>
              Udforsk alle seks museer i dit eget tempo — gå, vend tilbage, oplev igen. Gælder i 12 måneder · 345 kr.
            </p>
          </div>
          <button className="px-7 py-3 text-xs tracking-widest flex-shrink-0 hover:opacity-90 transition-opacity cursor-pointer"
            style={{ background: "#f4efe6", color: "#2b4a2f", letterSpacing: "0.14em" }}>
            KØB BILLET
          </button>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 md:mb-12 gap-4">
          <div>
            <p className="text-[#766f63] mb-3 text-xs uppercase" style={{ letterSpacing: "0.2em" }}>
              Aktuelle oplevelser
            </p>
            <h1 className="text-[#1a1916]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)", fontWeight: 500, lineHeight: "1.08", letterSpacing: "-0.01em" }}>
              Det sker{" "}
              <em style={{ fontStyle: "italic", color: "#766f63" }}>lige nu</em>
            </h1>
          </div>
          <p className="text-[#766f63] hidden sm:block text-right pb-1" style={{ fontSize: "0.85rem", lineHeight: "1.6", maxWidth: "260px" }}>
            Udstillinger, sæsonoplevelser og begivenheder på tværs af Parkmuseerne.
          </p>
        </div>

        {/* Tag filters */}
        <div className="flex gap-2 mb-14 flex-wrap">
          {tagFilters.map((tag) => {
            const active = (tag === "Alle" && !activeTag) || tag === activeTag;
            return (
              <button
                key={tag}
                onClick={() => setActiveTag(tag === "Alle" ? null : tag === activeTag ? null : tag)}
                className="px-4 py-1.5 text-xs border transition-all cursor-pointer"
                style={{
                  borderColor: active ? "#2b4a2f" : "rgba(26,25,22,0.15)",
                  color: active ? "#2b4a2f" : "#766f63",
                  letterSpacing: "0.08em",
                }}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Featured — 2 large editorial cards */}
        {(!activeTag || activeTag === "Ny" || activeTag === "Samarbejde" || activeTag === "Event") && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12 md:mb-16">
            {featured
              .filter((f) => !activeTag || f.tag === activeTag)
              .map((item) => (
                <button
                  key={item.id}
                  className="text-left group cursor-pointer"
                  onClick={() => onNavigate("theme")}
                >
                  <div className="overflow-hidden mb-5" style={{ height: "300px" }}>
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                    />
                  </div>
                  <div
                    className="inline-block px-2 py-0.5 mb-3 text-white"
                    style={{ background: tagStyle[item.tag]?.bg, fontSize: "0.62rem", letterSpacing: "0.14em" }}
                  >
                    {item.tag.toUpperCase()}
                  </div>
                  <p className="text-[#766f63] mb-1" style={{ fontSize: "0.68rem", letterSpacing: "0.1em" }}>{item.museum.toUpperCase()}</p>
                  <h3 className="text-[#1a1916] mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 500, lineHeight: "1.2" }}>
                    {item.title}
                  </h3>
                  <p className="text-[#766f63] mb-3" style={{ fontSize: "0.82rem", lineHeight: "1.6" }}>{item.desc}</p>
                  <p className="text-[#766f63]" style={{ fontSize: "0.72rem" }}>◷ {item.period}</p>
                </button>
              ))}
          </div>
        )}

        {/* Seasonal */}
        {(!activeTag || activeTag === "Sæson") && (
          <>
            <div className="flex items-center gap-6 mb-10">
              <div className="h-px flex-1 bg-[rgba(26,25,22,0.1)]" />
              <span className="text-[#766f63] text-xs uppercase" style={{ letterSpacing: "0.2em" }}>Sæsonoplevelser</span>
              <div className="h-px flex-1 bg-[rgba(26,25,22,0.1)]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12 md:mb-16">
              {seasons.map((item, i) => (
                <button key={i} className="text-left group cursor-pointer" onClick={() => onNavigate("theme")}>
                  <div className="overflow-hidden mb-4" style={{ height: "240px" }}>
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="inline-block px-2 py-0.5 mb-3 text-white" style={{ background: tagStyle[item.tag]?.bg, fontSize: "0.62rem", letterSpacing: "0.14em" }}>
                    {item.tag.toUpperCase()}
                  </div>
                  <p className="text-[#766f63] mb-1" style={{ fontSize: "0.68rem", letterSpacing: "0.1em" }}>{item.museum.toUpperCase()}</p>
                  <h3 className="text-[#1a1916] mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", fontWeight: 500, lineHeight: "1.25" }}>
                    {item.title}
                  </h3>
                  <p className="text-[#766f63] mb-1" style={{ fontSize: "0.78rem", lineHeight: "1.55" }}>{item.desc}</p>
                  <p className="text-[#766f63]" style={{ fontSize: "0.7rem" }}>◷ {item.period}</p>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Permanent */}
        {(!activeTag || activeTag === "Permanent") && (
          <>
            <div className="flex items-center gap-6 mb-10">
              <div className="h-px flex-1 bg-[rgba(26,25,22,0.1)]" />
              <span className="text-[#766f63] text-xs uppercase" style={{ letterSpacing: "0.2em" }}>Faste udstillinger</span>
              <div className="h-px flex-1 bg-[rgba(26,25,22,0.1)]" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-14 md:mb-20">
              {permanent.map((item, i) => (
                <button key={i} className="text-left group cursor-pointer" onClick={() => onNavigate("theme")}>
                  <div className="overflow-hidden mb-3" style={{ height: "160px" }}>
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="inline-block px-2 py-0.5 mb-2 text-white" style={{ background: tagStyle[item.tag]?.bg, fontSize: "0.58rem", letterSpacing: "0.12em" }}>
                    {item.tag.toUpperCase()}
                  </div>
                  <p className="text-[#766f63] mb-1" style={{ fontSize: "0.65rem", letterSpacing: "0.08em" }}>{item.museum.toUpperCase()}</p>
                  <h3 className="text-[#1a1916]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem", fontWeight: 500, lineHeight: "1.3" }}>
                    {item.title}
                  </h3>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Bottom link to map */}
        <div className="flex items-center justify-center pt-6">
          <button onClick={() => onNavigate("map")}
            className="flex items-center gap-2 text-sm border-b border-[#2b4a2f] pb-px hover:opacity-70 transition-opacity cursor-pointer"
            style={{ color: "#2b4a2f" }}>
            Udforsk kvarteret på kortet
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1 9L9 1M9 7V1H3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
