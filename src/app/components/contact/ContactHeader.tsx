// components/contact/ContactHeader.tsx
"use client";
import { Stack, Title, Text } from "@mantine/core";

export default function ContactHeader({ step }: { step: number }) {
  return (
    <Stack gap="xs" mb="md">
      <Text size="sm" c="dimmed">
        {step + 1}/3
      </Text> 
      <Title c="black" order={2}>Formulaire de contact</Title>
      <Text c="dimmed" size="sm">
        Merci de compléter les informations ci-dessous.
      </Text>
    </Stack>
  );
}
