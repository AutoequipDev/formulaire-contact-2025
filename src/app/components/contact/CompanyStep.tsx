"use client";

import {
  Stack,
  TextInput,
  Grid,
  Group,
  Radio,
  Switch,
} from "@mantine/core";
import type { UseFormReturnType } from "@mantine/form";
import type { ContactFormValues } from "./types";
import { Button } from "@mantine/core";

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
        label="Nom de la société *"
        withAsterisk
        {...form.getInputProps("companyName")}
      />

      {/* Adresse de facturation */}
      <Grid>
        <Grid.Col span={12}>
          <TextInput
            label="Adresse de Facturation *"
            placeholder="Adresse"
            withAsterisk
            {...form.getInputProps("billing.address1")}
          />
        </Grid.Col>
        <Grid.Col span={12}>
          <TextInput
            label="Complément d'adresse"
            placeholder="Bâtiment, étage..."
            {...form.getInputProps("billing.address2")}
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 4 }}>
          <TextInput
            label="Code Postal *"
            placeholder="75001"
            withAsterisk
            {...form.getInputProps("billing.zip")}
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 8 }}>
          <TextInput
            label="Ville *"
            placeholder="Paris"
            withAsterisk
            {...form.getInputProps("billing.city")}
          />
        </Grid.Col>
      </Grid>

      <Switch
        label="Adresse de Livraison différente"
        checked={different}
        onChange={(e) =>
          form.setFieldValue("hasDifferentShipping", e.currentTarget.checked)
        }
      />

      {different && (
        <Grid>
          <Grid.Col span={12}>
            <TextInput
              label="Adresse de Livraison"
              placeholder="Adresse"
              withAsterisk
              {...form.getInputProps("shipping.address1")}
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <TextInput
              label="Complément d'adresse"
              placeholder="Bâtiment, étage..."
              {...form.getInputProps("shipping.address2")}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 4 }}>
            <TextInput
              label="Code Postal"
              placeholder="75001"
              withAsterisk
              {...form.getInputProps("shipping.zip")}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 8 }}>
            <TextInput
              label="Ville"
              placeholder="Paris"
              withAsterisk
              {...form.getInputProps("shipping.city")}
            />
          </Grid.Col>
        </Grid>
      )}

      <TextInput
        label="N° SIRET (ex: 123 456 789 12345) *"
        placeholder="__ __ __ __ __ __ __ __ __ __ __"
        withAsterisk
        {...form.getInputProps("siret")}
      />

      <Radio.Group
        label="Secteur d'activité *"
        withAsterisk
        {...form.getInputProps("sector")}
      >
        <Group mt="xs">
          <Radio value="Mécanique" label="Mécanique" />
          <Radio value="Carrosserie" label="Carrosserie" />
          <Radio value="Distributeur" label="Distributeur" />
          <Radio value="Loueur" label="Loueur" />
          <Radio value="Agent" label="Agent" />
        </Group>
      </Radio.Group>

      <Group justify="flex-end" mt="md">
        <Button onClick={onNext}>Continuer</Button>
      </Group>
    </Stack>
  );
}
