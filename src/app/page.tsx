"use client";

import { TextInput, Textarea, Button, Stack, Title, Container } from "@mantine/core";
import { useState } from "react";
import { notifications } from "@mantine/notifications";

export default function Home() {
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      notifications.show({ title: "Envoyé", message: "Votre message a été transmis !" });
    }, 600);
  };

  return (
    <Container size="sm" py="xl">
      <Title order={2} mb="md">Formulaire de contact</Title>
      <form onSubmit={onSubmit}>
        <Stack>
          <TextInput label="Votre email" placeholder="vous@domaine.com" required />
          <TextInput label="Sujet" placeholder="Objet de votre message" required />
          <Textarea label="Message" placeholder="Votre message..." minRows={4} required />
          <Button type="submit" loading={loading}>Envoyer</Button>
        </Stack>
      </form>
    </Container>
  );
}
