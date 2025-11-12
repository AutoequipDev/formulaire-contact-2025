"use client";

import {
  Stack,
  Divider,
  FileInput,
  Textarea,
  Group,
  Button,
} from "@mantine/core";
import type { UseFormReturnType } from "@mantine/form";
import type { ContactFormValues } from "./types";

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
    <Stack>
      <Divider label="Documents" />

      <FileInput
        label="Documents Kbis (moins de 6 mois)"
        withAsterisk
        placeholder="Choisissez un fichier"
        styles={{
          input: {
            fontSize: '16px',
          }
        }}
        accept="application/pdf,image/*"
        value={form.values.kbis}
        onChange={(file) => form.setFieldValue("kbis", file)}
      />

      <FileInput
        label="Pièce d’identité du gérant de la société (recto/verso)"
        withAsterisk
        placeholder="Ajoutez 2 fichiers (recto & verso)"
        multiple
        styles={{
          input: {
            fontSize: '16px',
          }
        }}
        accept="application/pdf,image/*"
        value={form.values.identityDocs}
        onChange={(files) => form.setFieldValue("identityDocs", files || [])}
      />

      <FileInput
        label="RIB"
        styles={{
          input: {
            fontSize: '16px',
          }
        }}
        withAsterisk
        placeholder="Choisissez un fichier"
        accept="application/pdf,image/*"
        value={form.values.rib}
        onChange={(file) => form.setFieldValue("rib", file)}
      />

      <Divider  label="Remarques diverses" />
      <Textarea
        placeholder="Votre message ou précision…"
        minRows={4}
        {...form.getInputProps("remarks")}
      />

      <Group justify="space-between" mt="md">
        <Button variant="default" onClick={onPrev}>
          Précédent
        </Button>
        <Button type="submit" loading={submitting}>
          Envoyer
        </Button>
      </Group>
    </Stack>
  );
}
