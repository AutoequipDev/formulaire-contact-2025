"use client";

import { Stack, TextInput } from "@mantine/core";
import type { UseFormReturnType } from "@mantine/form";
import type { ContactFormValues } from "./types";

const inputStyles = {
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
    height: "44px",
  },
};

export default function ContactSection({
  title,
  path,
  form,
}: {
  title: string;
  path:
    | "contactCommandes"
    | "contactFacturation"
    | "contactComptabilite"
    | "contactDirection";
  form: UseFormReturnType<ContactFormValues>;
}) {
  const emailsArray = form.values[path].emails || [];

  return (
    <div style={{
      padding: "20px",
      background: "var(--ae-off-white)",
      borderRadius: "2px",
      border: "1px solid var(--ae-light-gray)",
    }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "16px",
      }}>
        <div style={{
          width: "3px",
          height: "14px",
          background: "var(--ae-red)",
          borderRadius: "2px",
          flexShrink: 0,
        }} />
        <span style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.78rem",
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "var(--ae-charcoal)",
        }}>
          {title}
        </span>
      </div>

      <Stack gap="sm">
        <TextInput
          label="Nom et prénom"
          placeholder="Ex. Jean Dupont"
          styles={inputStyles}
          {...form.getInputProps(`${path}.name`)}
        />

        <TextInput
          label="Adresses e-mail"
          description="Séparez plusieurs adresses avec « ; »"
          placeholder="contact@exemple.com ; support@exemple.com"
          styles={{
            ...inputStyles,
            description: {
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.72rem",
              color: "#9b9b9b",
              marginBottom: "4px",
            },
          }}
          value={emailsArray.join("; ")}
          onChange={(e) => {
            const raw = e.currentTarget.value;
            const parts = raw
              .split(";")
              .map((s) => s.trim())
              .filter((s) => s.length > 0);
            form.setFieldValue(`${path}.emails`, parts);
          }}
          error={form.errors[`${path}.emails`]}
        />

        <TextInput
          label="Téléphone"
          placeholder="0612345678"
          styles={inputStyles}
          {...form.getInputProps(`${path}.phone`)}
          onChange={(e) => {
            const numericValue = e.currentTarget.value.replace(/\D/g, "");
            form.setFieldValue(`${path}.phone`, numericValue);
          }}
        />
      </Stack>
    </div>
  );
}
