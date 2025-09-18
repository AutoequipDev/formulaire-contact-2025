"use client";

import { Stack, Divider, Group, Button } from "@mantine/core";
import type { UseFormReturnType } from "@mantine/form";
import type { ContactFormValues } from "./types";
import ContactSection from "./ContactSection";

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
    <Stack>
      <Divider label="Contacts" />
      <ContactSection title="Contact commandes" path="contactCommandes" form={form} />
      <Divider />
      <ContactSection title="Contact facturation (envoi des factures par mail)" path="contactFacturation" form={form} />
      <Divider />
      <ContactSection title="Contact comptabilité" path="contactComptabilite" form={form} />
      <Divider />
      <ContactSection title="Contact Direction" path="contactDirection" form={form} />

      <Group justify="space-between" mt="md">
        <Button variant="default" onClick={onPrev}>
          Précédent
        </Button>
        <Button onClick={onNext}>Continuer</Button>
      </Group>
    </Stack>
  );
}
