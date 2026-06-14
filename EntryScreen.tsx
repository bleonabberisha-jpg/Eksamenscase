type Screen = "home" | "theme" | "map" | "exhibitions" | "entry";

interface EntryScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function EntryScreen({ onNavigate }: EntryScreenProps) {
  return (
    <div
      className="min-h-screen bg-background"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="pt-32 pb-24 px-16 max-w-screen-xl mx-auto">

        {/* Header */}
        <div className="mb-20">
          <p
            className="text-muted-foreground mb-3 tracking-widest text-xs uppercase"
            style={{ letterSpacing: "0.2em" }}
          >
            Parkspor · Oplevelseslaget
          </p>
          <h1
            className="text-foreground max-w-2xl"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.2rem, 4vw, 3.4rem)",
              fontWeight: 500,
              lineHeight: "1.1",
              letterSpacing: "-0.01em",
            }}
          >
            Oplev Parkmuseerne
            <br />
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
              på nye måder
            </em>
          </h1>
          <p
            className="text-muted-foreground mt-5 max-w-lg"
            style={{ fontSize: "0.9rem", lineHeight: "1.7" }}
          >
            Parkspor er et oplevelseslag oven på byen — integreret i Parkmuseernes
            eksisterende digitale univers. Du kan finde det hjemmefra eller opdage
            det midt i en gåtur. Ingen app. Ingen download.
          </p>
        </div>

        {/* Two entry flows */}
        <div className="grid gap-8" style={{ gridTemplateColumns: "1fr 1fr" }}>

          {/* Flow 1: Via website */}
          <div className="border border-border" style={{ background: "var(--card)" }}>
            {/* Mock browser */}
            <div
              className="border-b border-border"
              style={{ background: "var(--muted)", padding: "10px 16px" }}
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--border)" }} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--border)" }} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--border)" }} />
                </div>
                <div
                  className="flex-1 rounded-sm px-3 py-1 text-muted-foreground"
                  style={{ background: "var(--background)", fontSize: "0.7rem", letterSpacing: "0.04em" }}
                >
                  parkmuseerne.dk
                </div>
              </div>
            </div>

            {/* Mock Parkmuseerne site snippet */}
            <div style={{ padding: "28px 28px 20px" }}>
              <div className="flex gap-6 items-center mb-6">
                <div
                  className="flex-shrink-0"
                  style={{
                    width: "48px",
                    height: "48px",
                    background: "var(--primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ color: "var(--primary-foreground)", fontSize: "0.6rem", letterSpacing: "0.1em" }}>PM</span>
                </div>
                <div>
                  <div className="text-foreground" style={{ fontSize: "0.8rem", fontWeight: 500 }}>Parkmuseerne</div>
                  <div className="text-muted-foreground" style={{ fontSize: "0.7rem" }}>1 billet · 6 museer · København</div>
                </div>
                <div className="ml-auto flex gap-2">
                  <div className="text-muted-foreground" style={{ fontSize: "0.7rem" }}>English</div>
                  <div
                    className="px-3 py-1"
                    style={{ background: "var(--primary)", color: "var(--primary-foreground)", fontSize: "0.65rem", letterSpacing: "0.1em" }}
                  >
                    KØB BILLET
                  </div>
                </div>
              </div>

              {/* Nav items */}
              <div className="flex gap-5 border-b border-border pb-3 mb-5">
                {["Museer", "Billetter", "Om os", "Presse"].map((item) => (
                  <span key={item} className="text-muted-foreground" style={{ fontSize: "0.72rem" }}>{item}</span>
                ))}
                <span
                  className="ml-auto"
                  style={{
                    fontSize: "0.72rem",
                    color: "var(--primary)",
                    borderBottom: "1px solid var(--primary)",
                    paddingBottom: "2px",
                    fontWeight: 500,
                  }}
                >
                  ✦ Parkspor — opdag på din måde
                </span>
              </div>

              {/* CTA banner */}
              <div
                className="p-5 flex items-center justify-between cursor-pointer"
                style={{ background: "var(--secondary)" }}
              >
                <div>
                  <div
                    className="text-foreground mb-1"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "1rem",
                      fontWeight: 500,
                    }}
                  >
                    Oplev Parkmuseerne i dit eget tempo
                  </div>
                  <div className="text-muted-foreground" style={{ fontSize: "0.72rem" }}>
                    Vælg et tema og find din rute
                  </div>
                </div>
                <button
                  onClick={() => onNavigate("home")}
                  className="px-4 py-2 text-xs hover:bg-accent transition-colors"
                  style={{
                    background: "var(--primary)",
                    color: "var(--primary-foreground)",
                    letterSpacing: "0.1em",
                    flexShrink: 0,
                  }}
                >
                  GÅ TIL PARKSPOR →
                </button>
              </div>
            </div>

            {/* Label */}
            <div className="px-7 pb-7">
              <div className="flex items-start gap-3">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: "var(--primary)", color: "var(--primary-foreground)", fontSize: "0.65rem" }}
                >
                  1
                </div>
                <div>
                  <div className="text-foreground mb-1" style={{ fontSize: "0.85rem", fontWeight: 500 }}>
                    Via Parkmuseernes hjemmeside
                  </div>
                  <div className="text-muted-foreground" style={{ fontSize: "0.78rem", lineHeight: "1.6" }}>
                    Et fast link og en banner-sektion på parkmuseerne.dk leder besøgende direkte ind i Parkspor — inden de overhovedet har taget hjemmefra.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Flow 2: Via QR code */}
          <div className="border border-border" style={{ background: "var(--card)" }}>
            {/* Park scene with QR */}
            <div
              className="relative overflow-hidden"
              style={{ height: "220px" }}
            >
              <img
                src="https://images.unsplash.com/photo-1576751331882-ddf992f7cefe?w=800&h=440&fit=crop&auto=format"
                alt="Kongens Have"
                className="w-full h-full object-cover"
                style={{ filter: "brightness(0.7)" }}
              />
              {/* QR code mock */}
              <div
                className="absolute"
                style={{
                  bottom: "20px",
                  right: "24px",
                  background: "white",
                  padding: "10px",
                  width: "80px",
                  height: "80px",
                }}
              >
                <svg viewBox="0 0 40 40" className="w-full h-full">
                  {/* QR pattern mock */}
                  <rect x="0" y="0" width="12" height="12" fill="#1A1916" rx="1"/>
                  <rect x="2" y="2" width="8" height="8" fill="white" rx="0.5"/>
                  <rect x="4" y="4" width="4" height="4" fill="#1A1916"/>
                  <rect x="28" y="0" width="12" height="12" fill="#1A1916" rx="1"/>
                  <rect x="30" y="2" width="8" height="8" fill="white" rx="0.5"/>
                  <rect x="32" y="4" width="4" height="4" fill="#1A1916"/>
                  <rect x="0" y="28" width="12" height="12" fill="#1A1916" rx="1"/>
                  <rect x="2" y="30" width="8" height="8" fill="white" rx="0.5"/>
                  <rect x="4" y="32" width="4" height="4" fill="#1A1916"/>
                  {[14,16,18,20,22,24,26].map((x, i) =>
                    [0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30].filter((_, j) => (i + j) % 3 !== 0).map((y) => (
                      <rect key={`${x}-${y}`} x={x} y={y} width="1.5" height="1.5" fill="#1A1916" opacity="0.7"/>
                    ))
                  )}
                </svg>
              </div>
              {/* Park label */}
              <div
                className="absolute bottom-5 left-5"
                style={{
                  background: "rgba(253,250,244,0.92)",
                  backdropFilter: "blur(4px)",
                  padding: "6px 12px",
                }}
              >
                <span className="text-foreground" style={{ fontSize: "0.7rem", letterSpacing: "0.1em" }}>
                  KONGENS HAVE · QR-SKILT
                </span>
              </div>
            </div>

            {/* Arrow flow */}
            <div className="px-7 py-5 flex items-center gap-3 border-b border-border">
              {[
                { icon: "📍", label: "QR-kode i parken" },
                { icon: "→", label: null },
                { icon: "📱", label: "Scan med kamera" },
                { icon: "→", label: null },
                { icon: "✦", label: "Parkspor åbner" },
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  {step.label ? (
                    <div className="text-center">
                      <div style={{ fontSize: "1.2rem" }}>{step.icon}</div>
                      <div className="text-muted-foreground" style={{ fontSize: "0.62rem", letterSpacing: "0.06em", marginTop: "2px" }}>
                        {step.label}
                      </div>
                    </div>
                  ) : (
                    <span className="text-muted-foreground" style={{ fontSize: "0.9rem" }}>→</span>
                  )}
                </div>
              ))}
            </div>

            {/* Context landing mockup */}
            <div className="px-7 py-5 border-b border-border">
              <div
                className="p-4"
                style={{ background: "var(--secondary)" }}
              >
                <div className="text-muted-foreground mb-2" style={{ fontSize: "0.65rem", letterSpacing: "0.14em" }}>
                  DU ER I KONGENS HAVE · PARKSPOR
                </div>
                <div
                  className="text-foreground mb-3"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem", fontWeight: 500 }}
                >
                  Du er midt i Parkmuseerne
                </div>
                <div className="flex gap-2">
                  {["Rosenborg", "SMK", "Hirschsprung"].map((m) => (
                    <span
                      key={m}
                      className="px-2 py-1"
                      style={{
                        background: "var(--background)",
                        fontSize: "0.65rem",
                        color: "var(--primary)",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {m} — 5 min
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Label */}
            <div className="px-7 py-6">
              <div className="flex items-start gap-3">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: "var(--primary)", color: "var(--primary-foreground)", fontSize: "0.65rem" }}
                >
                  2
                </div>
                <div>
                  <div className="text-foreground mb-1" style={{ fontSize: "0.85rem", fontWeight: 500 }}>
                    Via QR-kode i parker og museer
                  </div>
                  <div className="text-muted-foreground" style={{ fontSize: "0.78rem", lineHeight: "1.6" }}>
                    QR-skilte placeret i Kongens Have, Botanisk Have og ved museumernes indgange åbner Parkspor direkte — ingen app-download, ingen login.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom principle */}
        <div
          className="mt-10 p-10 border border-border flex items-center gap-16"
          style={{ background: "var(--card)" }}
        >
          <div className="flex-1">
            <p
              className="text-foreground"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.5rem",
                fontWeight: 500,
                lineHeight: "1.3",
              }}
            >
              "Teknologien som et understøttende lag —
              ikke hovedattraktionen."
            </p>
          </div>
          <div className="flex-1">
            <p className="text-muted-foreground" style={{ fontSize: "0.85rem", lineHeight: "1.75" }}>
              Parkspor kræver ingen download, ingen konto og ingen GPS-tracking.
              Det fungerer i enhver browser, på alle enheder, og forsvinder ud
              af vejen så snart du lukker fanen — klar til næste besøg.
            </p>
            <button
              onClick={() => onNavigate("home")}
              className="mt-6 inline-flex items-center gap-2 text-primary border-b border-primary pb-px text-sm hover:opacity-70 transition-opacity"
            >
              Se Parkspor
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 11 L11 1 M11 1 H5 M11 1 V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
