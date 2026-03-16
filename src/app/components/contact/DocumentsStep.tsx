"use client";

import {
  Stack,
  FileInput,
  Textarea,
  Group,
  Button,
} from "@mantine/core";
import type { UseFormReturnType } from "@mantine/form";
import type { ContactFormValues } from "./types";

const fileInputStyles = {
  label: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.72rem",
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase" as const,
    color: "#6b6b6b",
    marginBottom: "6px",
  },
  input: {
    fontSize: "0.9rem",
    borderColor: "#e0e0e0",
    borderRadius: "2px",
    height: "48px",
    cursor: "pointer",
  },
};

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <div style={{
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginTop: "8px",
  }}>
    <span style={{
      width: "3px",
      height: "16px",
      background: "var(--ae-red)",
      borderRadius: "2px",
      flexShrink: 0,
    }} />
    <span style={{
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "0.72rem",
      fontWeight: 600,
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "var(--ae-charcoal)",
    }}>
      {children}
    </span>
  </div>
);

const navBtnStyle = (primary?: boolean): React.CSSProperties => ({
  background: primary ? "var(--ae-red)" : "transparent",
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

export default function DocumentsStep({
  form,
  onPrev,
  submitting,
}: {
  form: UseFormReturnType<ContactFormValues>;
  onPrev: () => void;
  submitting: boolean;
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
        Formats acceptés : PDF, JPG, PNG. Taille maximale recommandée : 10 Mo par fichier.
      </p>

      <div>
        <SectionTitle>Documents légaux</SectionTitle>
        <Stack gap="sm" mt="sm">
          <FileInput
            label="Kbis (moins de 6 mois)"
            withAsterisk
            placeholder="Choisissez un fichier…"
            accept="application/pdf,image/*"
            styles={fileInputStyles}
            value={form.values.kbis}
            onChange={(file) => form.setFieldValue("kbis", file)}
          />

          <FileInput
            label="Pièce d'identité du gérant (recto/verso)"
            withAsterisk
            placeholder="Ajoutez 1 ou 2 fichiers"
            multiple
            accept="application/pdf,image/*"
            styles={fileInputStyles}
            value={form.values.identityDocs}
            onChange={(files) => form.setFieldValue("identityDocs", files || [])}
          />

          <FileInput
            label="RIB"
            withAsterisk
            placeholder="Choisissez un fichier…"
            accept="application/pdf,image/*"
            styles={fileInputStyles}
            value={form.values.rib}
            onChange={(file) => form.setFieldValue("rib", file)}
          />
        </Stack>
      </div>

      <div>
        <SectionTitle>Remarques</SectionTitle>
        <Textarea
          mt="sm"
          placeholder="Informations complémentaires, précisions particulières…"
          minRows={4}
          styles={{
            input: {
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.9rem",
              borderColor: "#e0e0e0",
              borderRadius: "2px",
              lineHeight: 1.6,
            },
          }}
          {...form.getInputProps("remarks")}
        />
      </div>

      <Group justify="space-between" mt="md">
        <Button variant="default" onClick={onPrev} style={{
          background: "transparent",
          color: "var(--ae-charcoal)",
          borderRadius: "2px",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.78rem",
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          height: "44px",
          paddingInline: "28px",
          border: "1.5px solid var(--ae-light-gray)",
          cursor: "pointer",
        }}>
          ← Précédent
        </Button>
        <Button
          type="submit"
          loading={submitting}
          style={navBtnStyle(true)}
        >
          {submitting ? "Envoi en cours…" : "Envoyer le dossier →"}
        </Button>
      </Group>
    </Stack>
  );
}
