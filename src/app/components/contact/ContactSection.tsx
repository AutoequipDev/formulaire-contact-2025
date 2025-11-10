"use client";

import { Stack, TextInput } from "@mantine/core";
import type { UseFormReturnType } from "@mantine/form";
import type { ContactFormValues } from "./types";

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
    <Stack>
      <strong>{title}</strong>

      <TextInput
        label="Nom et prénom"
        placeholder="Ex. Jean Dupont"
        {...form.getInputProps(`${path}.name`)}
      />

      <TextInput
        label="Adresses e-mail"
        description="Séparez plusieurs adresses avec des « ; »"
        placeholder="ex. contact@exemple.com; support@exemple.com"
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
        {...form.getInputProps(`${path}.phone`)}
        onChange={(e) => {
          const numericValue = e.currentTarget.value.replace(/\D/g, "");
          form.setFieldValue(`${path}.phone`, numericValue);
        }}
      />
    </Stack>
  );
}
