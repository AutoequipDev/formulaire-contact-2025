"use client";

import {
  Stack,
  TextInput,
  Grid,
  Text,
  Group,
  Radio,
  Switch,
  Button,
  Divider,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import type { UseFormReturnType } from "@mantine/form";
import type { ContactFormValues } from "./types";
import ZipCity from "./ZipCity";

export default function CompanyStep({
  form,
  onNext,
}: {
  form: UseFormReturnType<ContactFormValues>;
  onNext: () => void;
}) {
  const different = form.values.hasDifferentShipping;
  const isMobile = useMediaQuery("(max-width: 768px)");

  const toDigits14 = (v: string) => v.replace(/\D/g, "").slice(0, 14);
  const formatSiret = (digits: string) => {
    const d = toDigits14(digits);
    const parts = [
      d.slice(0, 3),
      d.slice(3, 6),
      d.slice(6, 9),
      d.slice(9, 14),
    ].filter(Boolean);
    return parts.join(" ");
  };

  return (
    <Stack>
      <TextInput
        label={
          <Text component="span" c="black" fw={600}>
            Nom de la société
          </Text>
        }
        withAsterisk
        placeholder="Ex: AutoEquip"
        size="lg"
        styles={{
          input: {
            fontSize: "16px",
          },
        }}
        {...form.getInputProps("companyName")}
      />

      {/* Adresse de facturation */}
      <Grid>
        <Grid.Col span={12}>
          <TextInput
            label={
              <Text component="span" c="black" fw={600}>
                Adresse de Facturation
              </Text>
            }
            placeholder="Adresse"
            withAsterisk
            size="lg"
            styles={{
              input: {
                fontSize: "16px",
              },
            }}
            {...form.getInputProps("billing.address1")}
          />
        </Grid.Col>

        <Grid.Col span={12}>
          <TextInput
            label={
              <Text component="span" c="black" fw={600}>
                Complément d&apos;adresse
              </Text>
            }
            size="lg"
            placeholder="Bâtiment, étage..."
            styles={{
              input: {
                fontSize: "16px",
              },
            }}
            {...form.getInputProps("billing.address2")}
          />
        </Grid.Col>

        {/* ⬇️ CP + Ville (facturation) */}
        <Grid.Col span={12}>
          <ZipCity form={form} path="billing" required />
        </Grid.Col>
      </Grid>

      <Switch
        label={
          <Text component="span" c="black" fw={600}>
            Adresse de Livraison différente
          </Text>
        }
        checked={different}
        onChange={(e) =>
          form.setFieldValue("hasDifferentShipping", e.currentTarget.checked)
        }
      />

      {different && (
        <Grid>
          <Grid.Col span={12}>
            <TextInput
              label={
                <Text component="span" c="black" fw={600}>
                  Adresse de Livraison
                </Text>
              }
              placeholder="Adresse"
              withAsterisk
              styles={{
                input: {
                  fontSize: "16px",
                },
              }}
              size="lg"
              {...form.getInputProps("shipping.address1")}
            />
          </Grid.Col>

          <Grid.Col span={12}>
            <TextInput
              label={
                <Text component="span" c="black" fw={600}>
                  Complément d&apos;adresse
                </Text>
              }
              placeholder="Bâtiment, étage..."
              styles={{
                input: {
                  fontSize: "16px",
                },
              }}
              {...form.getInputProps("shipping.address2")}
            />
          </Grid.Col>

          {/* ⬇️ CP + Ville (livraison) */}
          <Grid.Col span={12}>
            <ZipCity form={form} path="shipping" required />
          </Grid.Col>
        </Grid>
      )}

      <Divider my="md" variant="solid" />

      {/* SIRET avec formatage et saisie digits-only */}
      <TextInput
        label={
          <Text component="span" c="black" fw={600}>
            N° SIRET (ex: 123 456 789 12345)
          </Text>
        }
        placeholder="__ __ __ __ __ __ __ __ __ __ __"
        withAsterisk
        size="lg"
        value={formatSiret(form.values.siret)}
        onChange={(e) =>
          form.setFieldValue("siret", toDigits14(e.currentTarget.value))
        }
        inputMode="numeric"
        pattern="\d*"
        onKeyDown={(e) => {
          const allowed = [
            "Backspace",
            "Delete",
            "ArrowLeft",
            "ArrowRight",
            "Tab",
            "Home",
            "End",
          ];
          if (allowed.includes(e.key)) return;
          if (!/^\d$/.test(e.key)) e.preventDefault();
        }}
        onPaste={(e) => {
          e.preventDefault();
          const pasted = (e.clipboardData.getData("text") || "").replace(
            /\D/g,
            ""
          );
          form.setFieldValue("siret", toDigits14(form.values.siret + pasted));
        }}
        rightSectionWidth={38}
        rightSection={
          <Text size="xs" c="dimmed">
            {form.values.siret.length}/14
          </Text>
        }
      />

      <Radio.Group
        label={
          <Text component="span" fw={700} fz="lg" c="black">
            Secteur d&apos;activité
          </Text>
        }
        {...form.getInputProps("sector")}
      >
        {isMobile ? (
          <Stack mt="md" gap="md">
            <Radio
              value="Mécanique"
              size="md"
              label={<Text fz="lg">Mécanique</Text>}
            />
            <Radio
              value="Carrosserie"
              size="md"
              label={<Text fz="lg">Carrosserie</Text>}
            />
            <Radio
              value="Distributeur"
              size="md"
              label={<Text fz="lg">Distributeur</Text>}
            />
            <Radio
              value="Loueur"
              size="md"
              label={<Text fz="lg">Loueur</Text>}
            />
            <Radio value="Agent" size="md" label={<Text fz="lg">Agent</Text>} />
          </Stack>
        ) : (
          <Group mt="md" gap="xl" align="center">
            <Radio
              value="Mécanique"
              size="md"
              label={<Text fz="lg">Mécanique</Text>}
            />
            <Radio
              value="Carrosserie"
              size="md"
              label={<Text fz="lg">Carrosserie</Text>}
            />
            <Radio
              value="Distributeur"
              size="md"
              label={<Text fz="lg">Distributeur</Text>}
            />
            <Radio
              value="Loueur"
              size="md"
              label={<Text fz="lg">Loueur</Text>}
            />
            <Radio value="Agent" size="md" label={<Text fz="lg">Agent</Text>} />
          </Group>
        )}
      </Radio.Group>

      <Group justify="flex-end" mt={-30}>
        <Button onClick={onNext}>Continuer</Button>
      </Group>
    </Stack>
  );
}
