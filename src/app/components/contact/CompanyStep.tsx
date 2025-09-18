"use client";

import { Stack, TextInput, Grid, Text, Group, Radio, Switch, Button, Divider } from "@mantine/core";
import type { UseFormReturnType } from "@mantine/form";
import type { ContactFormValues } from "./types";

export default function CompanyStep({
  form,
  onNext,
}: {
  form: UseFormReturnType<ContactFormValues>;
  onNext: () => void;
}) {
  const different = form.values.hasDifferentShipping;

  return (
    <Stack>
      <TextInput
        label={<Text component="span" c="black"  fw={600}>Nom de la société</Text>}
        withAsterisk
        size="lg"
        {...form.getInputProps("companyName")}
      />

      {/* Adresse de facturation */}
      <Grid>
        <Grid.Col span={12}>
          <TextInput
            label={<Text component="span" c="black" fw={600}>Adresse de Facturation</Text>}
            placeholder="Adresse"
            withAsterisk
            size="lg"
            {...form.getInputProps("billing.address1")}
          />
        </Grid.Col>
        <Grid.Col span={12}>
          <TextInput
            label={<Text component="span" c="black" fw={600}>Complément d'adresse</Text>}
            size="lg"
            placeholder="Bâtiment, étage..."
            {...form.getInputProps("billing.address2")}
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 4 }}>
          <TextInput
            label={<Text component="span" c="black" fw={600}>Code Postal</Text>}
            placeholder="75001"
            withAsterisk
            size="lg"
            {...form.getInputProps("billing.zip")}
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 8 }}>
          <TextInput
            label={<Text component="span" c="black" fw={600}>Ville</Text>}
            placeholder="Paris"
            withAsterisk
            size="lg"
            {...form.getInputProps("billing.city")}
          />
        </Grid.Col>
      </Grid>

      <Switch
        label={<Text component="span" c="black" fw={600}>Adresse de Livraison différente</Text>}
        checked={different}
        onChange={(e) => form.setFieldValue("hasDifferentShipping", e.currentTarget.checked)}
      />

      {different && (
        <Grid>
          <Grid.Col span={12}>
            <TextInput
              label={<Text component="span" c="black" fw={600}>Adresse de Livraison</Text>}
              placeholder="Adresse"
              withAsterisk
              size="lg"
              {...form.getInputProps("shipping.address1")}
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <TextInput
              label={<Text component="span" c="black" fw={600}>Complément d'adresse</Text>}
              placeholder="Bâtiment, étage..."
              {...form.getInputProps("shipping.address2")}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 4 }}>
            <TextInput
              label={<Text component="span" c="black" fw={600}>Code Postal</Text>}
              placeholder="75001"
              withAsterisk
              size="lg"
              {...form.getInputProps("shipping.zip")}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 8 }}>
            <TextInput
              label={<Text component="span" c="black" fw={600}>Ville</Text>}
              placeholder="Paris"
              withAsterisk
              size="lg"
              {...form.getInputProps("shipping.city")}
            />
          </Grid.Col>
        </Grid>
      )}
    {/* ⬇️ séparateur avant le Stepper */}
    <Divider my="md" variant="solid" />
      <TextInput
        label={<Text component="span" c="black" fw={600}>N° SIRET (ex: 123 456 789 12345)</Text>}
        placeholder="__ __ __ __ __ __ __ __ __ __ __"
        withAsterisk
        size="lg"
        {...form.getInputProps("siret")}
      />

      <Radio.Group
        label={<Text component="span" fw={700} size="1.25rem" c="black">Secteur d&apos;activité</Text>}
        withAsterisk
        size="lg"
        {...form.getInputProps("sector")}
      >
        {/* même ligne, gros espacements */}
        <Group mt="sm" gap="xl" wrap="nowrap">
          <Radio value="Mécanique"    label="Mécanique"    size="xl" styles={{ label: { color: "black", fontSize: "1.8rem" }, radio: { width: 30, height: 30 } }} />
          <Radio value="Carrosserie"  label="Carrosserie"  size="xl" styles={{ label: { color: "black", fontSize: "1.8rem" }, radio: { width: 30, height: 30 } }} />
          <Radio value="Distributeur" label="Distributeur" size="xl" styles={{ label: { color: "black", fontSize: "1.8rem" }, radio: { width: 30, height: 30 } }} />
          <Radio value="Loueur"       label="Loueur"       size="xl" styles={{ label: { color: "black", fontSize: "1.8rem" }, radio: { width: 30, height: 30 } }} />
          <Radio value="Agent"        label="Agent"        size="xl" styles={{ label: { color: "black", fontSize: "1.8rem" }, radio: { width: 30, height: 30 } }} />
        </Group>
      </Radio.Group>

      <Group justify="flex-end" mt={-30}>
        <Button onClick={onNext}>Continuer</Button>
      </Group>
    </Stack>
  );
}
