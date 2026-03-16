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

      {/* Titre */}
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

      {/* Sous-titre */}
      <p style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "0.9rem",
        color: "var(--ae-gray)",
        fontWeight: 300,
        lineHeight: 1.5,
        marginBottom: "0",
      }}>
        {current.sub}
      </p>

      {/* Ligne décorative */}
      <div style={{
        display: "flex",
        gap: "4px",
        marginTop: "20px",
      }}>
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
