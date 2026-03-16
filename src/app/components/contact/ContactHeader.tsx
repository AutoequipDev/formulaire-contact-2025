"use client";

const STEP_LABELS = [
  { title: "Société & adresses", sub: "Informations générales de votre entreprise" },
  { title: "Contacts", sub: "Référents par service" },
  { title: "Documents", sub: "Pièces justificatives" },
];

export default function ContactHeader({ step }: { step: number }) {
  const current = STEP_LABELS[step];

  return (
    <div style={{ marginBottom: "40px" }}>
      {/* Indicateur étape */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "20px",
      }}>
        <span style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "28px",
          height: "28px",
          background: "var(--ae-red)",
          color: "#fff",
          fontSize: "0.72rem",
          fontWeight: 700,
          fontFamily: "'DM Sans', sans-serif",
          letterSpacing: "0.02em",
          borderRadius: "2px",
          flexShrink: 0,
        }}>
          {step + 1}
        </span>
        <span style={{
          fontSize: "0.72rem",
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 500,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "var(--ae-gray)",
        }}>
          Étape {step + 1} sur 3
        </span>
      </div>

      {/* Titre + Logo/QR alignés */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
        <div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
            fontWeight: 600,
            color: "var(--ae-black)",
            lineHeight: 1.2,
            marginBottom: "8px",
            letterSpacing: "-0.01em",
          }}>
            {current.title}
          </h1>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.9rem",
            color: "var(--ae-gray)",
            fontWeight: 300,
            lineHeight: 1.5,
          }}>
            {current.sub}
          </p>
        </div>

        {/* Logo + QR côte à côte */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/api/qrcode" alt="QR autoequip.shop" width={90} height={90} style={{ borderRadius: "4px", display: "block" }} />
            <span style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.55rem",
              fontWeight: 500,
              letterSpacing: "0.06em",
              color: "var(--ae-gray)",
            }}>autoequip.shop</span>
          </div>
        </div>
      </div>

      {/* Ligne décorative */}
      <div style={{ display: "flex", gap: "4px", marginTop: "20px" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{
            height: "2px",
            flex: 1,
            background: i <= step ? "var(--ae-black)" : "var(--ae-light-gray)",
            transition: "background 0.35s ease",
            borderRadius: "1px",
          }} />
        ))}
      </div>
    </div>
  );
}
