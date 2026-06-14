type Screen = "home" | "theme" | "map" | "exhibitions" | "entry" | "signage";

interface SignageScreenProps {
  onNavigate: (screen: Screen) => void;
}

// Minimal QR code SVG pattern
function QRCode({ size = 64, light = false }: { size?: number; light?: boolean }) {
  const fg = light ? "white" : "#1a1916";
  const bg = light ? "rgba(255,255,255,0.08)" : "rgba(244,239,230,0.9)";
  const s = size;
  const c = s / 8; // cell size

  // Hand-crafted QR-like pattern
  const cells: [number, number][] = [
    // Top-left finder
    [0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],
    [0,1],[6,1],[0,2],[2,2],[3,2],[4,2],[6,2],
    [0,3],[2,3],[4,3],[6,3],[0,4],[2,4],[3,4],[4,4],[6,4],
    [0,5],[6,5],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6],
    // Top-right finder
    [14,0],[15,0],[16,0],[17,0],[18,0],[19,0],[20,0],
    [14,1],[20,1],[14,2],[16,2],[17,2],[18,2],[20,2],
    [14,3],[16,3],[18,3],[20,3],[14,4],[16,4],[17,4],[18,4],[20,4],
    [14,5],[20,5],[14,6],[15,6],[16,6],[17,6],[18,6],[19,6],[20,6],
    // Bottom-left finder
    [0,14],[1,14],[2,14],[3,14],[4,14],[5,14],[6,14],
    [0,15],[6,15],[0,16],[2,16],[3,16],[4,16],[6,16],
    [0,17],[2,17],[4,17],[6,17],[0,18],[2,18],[3,18],[4,18],[6,18],
    [0,19],[6,19],[0,20],[1,20],[2,20],[3,20],[4,20],[5,20],[6,20],
    // Data dots (scattered)
    [8,0],[10,0],[12,0],[8,2],[9,2],[11,2],[13,2],
    [8,4],[10,4],[12,4],[8,6],[9,6],[13,6],
    [8,8],[9,8],[10,8],[11,8],[12,8],[0,8],[1,8],[3,8],[4,8],[5,8],[6,8],
    [8,9],[10,9],[12,9],[1,9],[3,9],[5,9],
    [8,10],[9,10],[11,10],[13,10],[0,10],[2,10],[4,10],[6,10],
    [8,11],[10,11],[12,11],[1,11],[3,11],[5,11],
    [8,12],[9,12],[11,12],[13,12],[0,12],[2,12],[4,12],[6,12],
    [9,13],[11,13],[13,13],[1,13],[3,13],[5,13],
    [8,14],[10,14],[12,14],[8,15],[9,15],[11,15],[13,15],
    [8,16],[10,16],[12,16],[8,17],[10,17],[11,17],[13,17],
    [9,18],[11,18],[13,18],[9,19],[11,19],[13,19],
    [8,20],[10,20],[12,20],
  ];

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} style={{ background: bg, display: "block" }}>
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x * c + 0.5} y={y * c + 0.5} width={c - 1} height={c - 1} fill={fg} />
      ))}
    </svg>
  );
}

// Sign 1: Wayfinding Post
function WayfindingSign() {
  return (
    <div className="flex flex-col items-center">
      {/* Sign board */}
      <div
        className="relative"
        style={{
          width: "220px",
          background: "#2B4A2F",
          boxShadow: "0 12px 40px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.08)",
        }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b" style={{ borderColor: "rgba(255,255,255,0.12)" }}>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-[#3d6642] rounded-sm flex items-center justify-center">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="1" fill="white"/>
                <path d="M1 4 C1 2.3 2.3 1 4 1 C5.7 1 7 2.3 7 4" stroke="white" strokeWidth="0.8" strokeLinecap="round"/>
              </svg>
            </div>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "7px", letterSpacing: "0.14em", color: "rgba(255,255,255,0.7)", textTransform: "uppercase" }}>
              Parkspor
            </span>
          </div>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "6px", letterSpacing: "0.1em", color: "rgba(255,255,255,0.4)" }}>
            PARKMUSEERNE
          </span>
        </div>

        {/* Directions */}
        <div className="px-5 py-4 flex flex-col gap-3">
          {[
            { name: "SMK", time: "5 min", dir: "→" },
            { name: "Botanisk Have", time: "3 min", dir: "↑" },
            { name: "Rosenborg", time: "12 min", dir: "→" },
          ].map((d) => (
            <div key={d.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full" style={{ background: "rgba(255,255,255,0.4)" }} />
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "11px", color: "white", fontWeight: 500 }}>
                  {d.name}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px", color: "rgba(255,255,255,0.55)" }}>
                  {d.time}
                </span>
                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "11px" }}>{d.dir}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "rgba(255,255,255,0.1)", margin: "0 20px" }} />

        {/* QR row */}
        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "7px", color: "rgba(255,255,255,0.5)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "3px" }}>
              Del af Parkmuseerne
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "8px", color: "rgba(255,255,255,0.7)" }}>
              Scan for at udforske mere
            </p>
          </div>
          <QRCode size={36} light />
        </div>
      </div>

      {/* Post */}
      <div style={{ width: "8px", height: "60px", background: "#2B4A2F", boxShadow: "0 4px 12px rgba(0,0,0,0.2)" }} />
      <div style={{ width: "32px", height: "6px", background: "#1a1916", borderRadius: "2px", opacity: 0.3 }} />
    </div>
  );
}

// Sign 2: Theme Panel (freestanding in park)
function ThemeSign() {
  return (
    <div
      className="relative"
      style={{
        width: "240px",
        background: "#F4EFE6",
        border: "1px solid rgba(26,25,22,0.12)",
        boxShadow: "0 16px 48px rgba(0,0,0,0.14), 0 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      {/* Green top bar */}
      <div style={{ height: "5px", background: "#2B4A2F" }} />

      <div className="p-6">
        {/* Label */}
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "8px", letterSpacing: "0.18em", color: "#766f63", textTransform: "uppercase", marginBottom: "10px" }}>
          Parkspor · Tema
        </p>

        {/* Theme title */}
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: "22px", lineHeight: "1.1", color: "#1a1916", marginBottom: "8px" }}>
          Natur & Ro
        </h3>

        {/* Description */}
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", lineHeight: "1.6", color: "#766f63", marginBottom: "14px" }}>
          Oplev kultur og natur i dit eget tempo — fra Botanisk Have til Naturhistorisk Museum.
        </p>

        {/* Metadata row */}
        <div className="flex gap-3 pb-4 mb-4" style={{ borderBottom: "1px solid rgba(26,25,22,0.1)" }}>
          {[
            { icon: "◉", label: "3 museer" },
            { icon: "◎", label: "2 parker" },
            { icon: "◷", label: "2–3 timer" },
          ].map((m) => (
            <div key={m.label} className="flex items-center gap-1">
              <span style={{ fontSize: "8px", color: "#2B4A2F" }}>{m.icon}</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "8px", color: "#766f63" }}>{m.label}</span>
            </div>
          ))}
        </div>

        {/* QR section */}
        <div className="flex items-end justify-between">
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "7px", letterSpacing: "0.12em", color: "#766f63", textTransform: "uppercase", marginBottom: "4px" }}>
              Valgfrit digitalt indhold
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px", color: "#2B4A2F" }}>
              Scan QR-koden →
            </p>
          </div>
          <div style={{ border: "1px solid rgba(26,25,22,0.1)", padding: "4px" }}>
            <QRCode size={52} />
          </div>
        </div>
      </div>

      {/* Bottom green line */}
      <div style={{ height: "3px", background: "linear-gradient(to right, #2B4A2F, #3d6642)" }} />
    </div>
  );
}

// Sign 3: QR Story Disc (small, attached to trees/walls)
function QRStorySign() {
  return (
    <div
      className="relative"
      style={{
        width: "200px",
        background: "#FDFAF4",
        border: "1px solid rgba(26,25,22,0.1)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
      }}
    >
      {/* Header */}
      <div
        className="px-5 py-4 flex items-center gap-2"
        style={{ background: "#2B4A2F" }}
      >
        <div
          className="flex items-center justify-center flex-shrink-0"
          style={{ width: "18px", height: "18px", background: "rgba(255,255,255,0.15)", borderRadius: "50%" }}
        >
          <span style={{ color: "white", fontSize: "9px" }}>?</span>
        </div>
        <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: "13px", color: "white", fontStyle: "italic" }}>
          Vidste du?
        </span>
      </div>

      <div className="p-5">
        {/* Story text */}
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", lineHeight: "1.65", color: "#1a1916", marginBottom: "16px" }}>
          Botanisk Have og Naturhistorisk Museum deler historier om biodiversitet — to verdener, én fortælling.
        </p>

        {/* QR + CTA */}
        <div className="flex items-center justify-between mb-4">
          <div style={{ border: "1px solid rgba(26,25,22,0.08)", padding: "3px" }}>
            <QRCode size={44} />
          </div>
          <div className="flex flex-col gap-1" style={{ maxWidth: "90px" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "7px", letterSpacing: "0.1em", color: "#766f63", textTransform: "uppercase" }}>
              Scan for mere
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "8px", color: "#2B4A2F", lineHeight: "1.4" }}>
              Læs den fulde historie online
            </p>
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-between pt-3"
          style={{ borderTop: "1px solid rgba(26,25,22,0.08)" }}
        >
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "7px", letterSpacing: "0.12em", color: "#766f63", textTransform: "uppercase" }}>
            Parkspor
          </span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "7px", color: "#766f63" }}>
            parkmuseerne.dk
          </span>
        </div>
      </div>
    </div>
  );
}

// Principle card
function PrincipleCard({ icon, title, body }: { icon: string; title: string; body: string }) {
  return (
    <div className="flex flex-col gap-3 p-6 border border-border" style={{ background: "var(--card)" }}>
      <span style={{ fontSize: "1.3rem" }}>{icon}</span>
      <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 500, color: "var(--foreground)", lineHeight: "1.3" }}>{title}</h4>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", lineHeight: "1.7", color: "var(--muted-foreground)" }}>{body}</p>
    </div>
  );
}

export function SignageScreen({ onNavigate }: SignageScreenProps) {
  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="pt-28 pb-24 px-16 max-w-screen-xl mx-auto">

        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-muted-foreground mb-3 text-xs uppercase" style={{ letterSpacing: "0.2em" }}>
              Parkspor · Skiltekoncepter
            </p>
            <h1
              className="text-foreground"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 4vw, 3.4rem)", fontWeight: 500, lineHeight: "1.08", letterSpacing: "-0.01em" }}
            >
              Skilte der virker
              <br />
              <em style={{ fontStyle: "italic", color: "var(--accent)" }}>med eller uden telefon</em>
            </h1>
          </div>
          <div className="max-w-sm text-right pb-1">
            <p className="text-muted-foreground" style={{ fontSize: "0.88rem", lineHeight: "1.72" }}>
              Skiltene giver al den nødvendige information fysisk. QR-koden er en valgfri dør til mere — historier, udstillinger og inspiration.
            </p>
          </div>
        </div>

        {/* Three principles */}
        <div className="grid grid-cols-3 gap-4 mb-20">
          <PrincipleCard
            icon="🪧"
            title="Skiltene virker alene"
            body="Alle nødvendige informationer er på skiltet. Ingen app, ingen telefon påkrævet — bare en gåtur."
          />
          <PrincipleCard
            icon="📱"
            title="QR-koden er valgfri"
            body="Scanneren giver adgang til dybere historier, aktuelle udstillinger og inspiration. Et valg, ikke et krav."
          />
          <PrincipleCard
            icon="🌿"
            title="Skandinavisk formsprog"
            body="Enkelt, roligt og vedvarende. Skiltene matcher Parkmuseernes identitet og forsvinder naturligt i bymiljøet."
          />
        </div>

        {/* Sign mockups */}
        <div className="mb-4">
          <p className="text-muted-foreground text-xs uppercase mb-10" style={{ letterSpacing: "0.16em" }}>Tre skilttyper</p>
        </div>

        <div className="grid grid-cols-3 gap-16 mb-20 items-start">

          {/* Sign 1 */}
          <div className="flex flex-col gap-8">
            <div className="flex justify-center" style={{ minHeight: "360px", alignItems: "flex-end" }}>
              <WayfindingSign />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-5 h-5 flex items-center justify-center text-white text-xs" style={{ background: "var(--primary)" }}>1</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", fontWeight: 500, color: "var(--foreground)" }}>
                  Vejvisningsskilt
                </h3>
              </div>
              <p className="text-muted-foreground mb-4" style={{ fontSize: "0.83rem", lineHeight: "1.7" }}>
                Placeres på vejkryds og stier mellem museer og parker. Viser gåafstand og retning til nærliggende destinationer.
              </p>
              <div className="flex flex-col gap-1.5">
                {["Mellem museer og parker", "På fortove og stier", "Ved parkindgange"].map((p) => (
                  <div key={p} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-muted-foreground" style={{ fontSize: "0.78rem" }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sign 2 */}
          <div className="flex flex-col gap-8">
            <div className="flex justify-center" style={{ minHeight: "360px", alignItems: "center" }}>
              <ThemeSign />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-5 h-5 flex items-center justify-center text-white text-xs" style={{ background: "var(--primary)" }}>2</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", fontWeight: 500, color: "var(--foreground)" }}>
                  Temaskilt
                </h3>
              </div>
              <p className="text-muted-foreground mb-4" style={{ fontSize: "0.83rem", lineHeight: "1.7" }}>
                Placeres i parkerne og ved museernes udendørsarealer. Introducerer et tema og inviterer til udforskning i eget tempo.
              </p>
              <div className="flex flex-col gap-1.5">
                {["I Kongens Have og Botanisk Have", "Ved museumshaver", "Nær bænke og pauser"].map((p) => (
                  <div key={p} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-muted-foreground" style={{ fontSize: "0.78rem" }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sign 3 */}
          <div className="flex flex-col gap-8">
            <div className="flex justify-center" style={{ minHeight: "360px", alignItems: "center" }}>
              <QRStorySign />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-5 h-5 flex items-center justify-center text-white text-xs" style={{ background: "var(--primary)" }}>3</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", fontWeight: 500, color: "var(--foreground)" }}>
                  QR-historieskilt
                </h3>
              </div>
              <p className="text-muted-foreground mb-4" style={{ fontSize: "0.83rem", lineHeight: "1.7" }}>
                Placeres ved særlige punkter — markante træer, skulpturer, historiske steder. Fortæller en kort historie og linker til mere.
              </p>
              <div className="flex flex-col gap-1.5">
                {["Ved interessante punkter", "På museernes facader", "I haver og gårde"].map((p) => (
                  <div key={p} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-muted-foreground" style={{ fontSize: "0.78rem" }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Physical ↔ Digital integration diagram */}
        <div className="border border-border p-12 mb-16" style={{ background: "var(--card)" }}>
          <p className="text-muted-foreground mb-6 text-xs uppercase" style={{ letterSpacing: "0.16em" }}>Sådan hænger det sammen</p>
          <div className="grid grid-cols-5 items-center gap-4">

            {/* Physical */}
            <div className="col-span-2 flex flex-col gap-4">
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 500, color: "var(--foreground)", marginBottom: "4px" }}>
                I parken og på gaden
              </p>
              {[
                { icon: "🪧", text: "Vejvisningsskilt i parken" },
                { icon: "🌿", text: "Temaskilt ved museumshave" },
                { icon: "📖", text: "QR-historieskilt ved point of interest" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 px-4 py-3 border border-border">
                  <span>{item.icon}</span>
                  <span className="text-foreground" style={{ fontSize: "0.82rem" }}>{item.text}</span>
                </div>
              ))}
            </div>

            {/* Arrow */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex flex-col items-center gap-1 text-muted-foreground" style={{ fontSize: "0.72rem", letterSpacing: "0.1em" }}>
                <span>Scan QR</span>
                <div className="flex flex-col items-center">
                  <div className="w-px h-8 bg-border" />
                  <span style={{ fontSize: "1.2rem", color: "var(--primary)" }}>↕</span>
                  <div className="w-px h-8 bg-border" />
                </div>
                <span>Valgfrit</span>
              </div>
            </div>

            {/* Digital */}
            <div className="col-span-2 flex flex-col gap-4">
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 500, color: "var(--foreground)", marginBottom: "4px" }}>
                På din telefon — valgfrit
              </p>
              {[
                { icon: "🗺", text: "Interaktivt kort med ruter", screen: "map" as Screen },
                { icon: "✦", text: "Temaoplevelse med rute", screen: "theme" as Screen },
                { icon: "📚", text: "Udstillinger og historier", screen: "exhibitions" as Screen },
              ].map((item) => (
                <button
                  key={item.text}
                  onClick={() => onNavigate(item.screen)}
                  className="flex items-center gap-3 px-4 py-3 border border-border hover:border-primary transition-colors text-left cursor-pointer"
                  style={{ background: "var(--secondary)" }}
                >
                  <span>{item.icon}</span>
                  <span className="text-foreground" style={{ fontSize: "0.82rem" }}>{item.text}</span>
                  <svg className="ml-auto" width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M1 9L9 1M9 7V1H3" stroke="var(--primary)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom quote */}
        <div className="flex items-center gap-16">
          <div className="flex-1">
            <p
              className="text-foreground"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.6rem", fontWeight: 500, lineHeight: "1.35", fontStyle: "italic" }}
            >
              "Et skilt i parken skal kunne stå alene. QR-koden er en invitation — ikke en forudsætning."
            </p>
          </div>
          <div className="flex-1">
            <p className="text-muted-foreground" style={{ fontSize: "0.85rem", lineHeight: "1.78" }}>
              Parkspor er designet til at understøtte den spontane parkgæst såvel som den planlagte museumsbesøgende. Skiltene møder besøgende der, hvor de er — fysisk, i den rigtige verden — og tilbyder det digitale som et valgfrit fordybningslag.
            </p>
            <button
              onClick={() => onNavigate("map")}
              className="mt-5 inline-flex items-center gap-2 text-primary border-b border-primary pb-px text-sm hover:opacity-70 transition-opacity"
            >
              Se skiltene på kortet
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1 9L9 1M9 7V1H3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
