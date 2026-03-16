"use client";

import { Stack, Group, Button } from "@mantine/core";
import type { UseFormReturnType } from "@mantine/form";
import type { ContactFormValues } from "./types";
import ContactSection from "./ContactSection";

const navBtnStyle = (primary?: boolean): React.CSSProperties => ({
  background: primary ? "var(--ae-black)" : "transparent",
  color: primary ? "var(--ae-white)" : "var(--ae-charcoal)",
  borderRadius: "2px",
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "0.78rem",
  fontWeight: 600,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  height: "44px",
  paddingInline: "28px",
  border: primary ? "none" : "1.5px solid var(--ae-light-gray)",
  cursor: "pointer",
});

export default function ContactsStep({
  form,
  onPrev,
  onNext,
}: {
  form: UseFormReturnType<ContactFormValues>;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <Stack gap="md">
      <p style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "0.82rem",
        color: "var(--ae-gray)",
        fontStyle: "italic",
        marginBottom: "4px",
      }}>
        Tous les champs sont optionnels — renseignez uniquement les contacts disponibles.
      </p>

      <ContactSection title="Contact commandes" path="contactCommandes" form={form} />
      <ContactSection title="Contact facturation" path="contactFacturation" form={form} />
      <ContactSection title="Contact comptabilité" path="contactComptabilite" form={form} />
      <ContactSection title="Contact direction" path="contactDirection" form={form} />

      <Group justify="space-between" mt="md">
        <Button variant="default" onClick={onPrev} style={navBtnStyle()}>
          ← Précédent
        </Button>
        <Button onClick={onNext} style={navBtnStyle(true)}>
          Continuer →
        </Button>
      </Group>
    </Stack>
  );
}
