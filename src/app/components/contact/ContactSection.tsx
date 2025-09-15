"use client";

import { Stack, TextInput, TagsInput } from "@mantine/core";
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
  return (
    <Stack>
      <strong>{title}</strong>
      <TextInput
        label="Nom et prénom"
        placeholder="Ex. Jean Dupont"
        {...form.getInputProps(`${path}.name`)}
      />
      <TagsInput
        label="Adresses mails"
        description="Ajoutez une ou plusieurs adresses"
        placeholder="ajouter un email et appuyer sur Entrée"
        {...form.getInputProps(`${path}.emails`)}
      />
      <TextInput
        label="Téléphone"
        placeholder="06 12 34 56 78"
        {...form.getInputProps(`${path}.phone`)}
      />
    </Stack>
  );
}
