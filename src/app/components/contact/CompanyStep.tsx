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
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import type { UseFormReturnType } from "@mantine/form";
import type { ContactFormValues } from "./types";
import ZipCity from "./ZipCity";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <div style={{
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginTop: "8px",
    marginBottom: "4px",
  }}>
    <span style={{
      width: "3px",
      height: "16px",
      background: "var(--ae-red)",
      borderRadius: "2px",
      flexShrink: 0,
    }} />
    <span style={{
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "0.72rem",
      fontWeight: 600,
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "var(--ae-charcoal)",
    }}>
      {children}
    </span>
  </div>
);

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
      fontSize: "0.95rem",
      borderColor: "#e0e0e0",
      borderRadius: "2px",
      height: "48px",
    },
  };

  return (
    <Stack gap="md">
      <TextInput
        label="Nom de la société"
        withAsterisk
        placeholder="Ex : AutoEquip SAS"
        styles={inputStyles}
        {...form.getInputProps("companyName")}
      />

      {/* Adresse de facturation */}
      <div>
        <SectionTitle>Adresse de facturation</SectionTitle>
        <Stack gap="sm" mt="xs">
          <TextInput
            label="Adresse"
            placeholder="Numéro et nom de rue"
            withAsterisk
            styles={inputStyles}
            {...form.getInputProps("billing.address1")}
          />
          <TextInput
            label="Complément d'adresse"
            placeholder="Bâtiment, étage, digicode…"
            styles={inputStyles}
            {...form.getInputProps("billing.address2")}
          />
          <ZipCity form={form} path="billing" required />
        </Stack>
      </div>

      {/* Switch livraison différente */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "14px 16px",
        background: "var(--ae-off-white)",
        borderRadius: "2px",
        border: "1px solid var(--ae-light-gray)",
      }}>
        <Switch
          checked={different}
          onChange={(e) => form.setFieldValue("hasDifferentShipping", e.currentTarget.checked)}
          color="dark"
          size="sm"
        />
        <Text style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.85rem",
          fontWeight: 500,
          color: "var(--ae-charcoal)",
        }}>
          Adresse de livraison différente
        </Text>
      </div>

      {different && (
        <div>
          <SectionTitle>Adresse de livraison</SectionTitle>
          <Stack gap="sm" mt="xs">
            <TextInput
              label="Adresse"
              placeholder="Numéro et nom de rue"
              withAsterisk
              styles={inputStyles}
              {...form.getInputProps("shipping.address1")}
            />
            <TextInput
              label="Complément d'adresse"
              placeholder="Bâtiment, étage…"
              styles={inputStyles}
              {...form.getInputProps("shipping.address2")}
            />
            <ZipCity form={form} path="shipping" required />
          </Stack>
        </div>
      )}

      {/* Séparateur */}
      <div style={{ height: "1px", background: "var(--ae-light-gray)", margin: "4px 0" }} />

      {/* SIRET */}
      <TextInput
        label="N° SIRET"
        placeholder="000 000 000 00000"
        withAsterisk
        styles={{
          ...inputStyles,
          input: {
            ...inputStyles.input,
            fontFamily: "monospace",
            letterSpacing: "0.08em",
          },
        }}
        value={formatSiret(form.values.siret)}
        onChange={(e) => form.setFieldValue("siret", toDigits14(e.currentTarget.value))}
        inputMode="numeric"
        pattern="\d*"
        onKeyDown={(e) => {
          const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Home", "End"];
          if (allowed.includes(e.key)) return;
          if (!/^\d$/.test(e.key)) e.preventDefault();
        }}
        onPaste={(e) => {
          e.preventDefault();
          const pasted = (e.clipboardData.getData("text") || "").replace(/\D/g, "");
          form.setFieldValue("siret", toDigits14(form.values.siret + pasted));
        }}
        rightSectionWidth={38}
        rightSection={
          <Text style={{ fontSize: "0.7rem", color: "var(--ae-gray)" }}>
            {form.values.siret.length}/14
          </Text>
        }
        error={form.errors.siret}
      />

      {/* Secteur */}
      <div>
        <SectionTitle>Secteur d&apos;activité</SectionTitle>
        <Radio.Group mt="sm" {...form.getInputProps("sector")}>
          {isMobile ? (
            <Stack gap="sm">
              {["Mécanique", "Carrosserie", "Distributeur", "Loueur", "Agent"].map((v) => (
                <Radio
                  key={v}
                  value={v}
                  label={v}
                  color="dark"
                  styles={{
                    label: {
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.9rem",
                      cursor: "pointer",
                    },
                  }}
                />
              ))}
            </Stack>
          ) : (
            <Group gap="xl">
              {["Mécanique", "Carrosserie", "Distributeur", "Loueur", "Agent"].map((v) => (
                <Radio
                  key={v}
                  value={v}
                  label={v}
                  color="dark"
                  styles={{
                    label: {
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.9rem",
                      cursor: "pointer",
                    },
                  }}
                />
              ))}
            </Group>
          )}
          {form.errors.sector && (
            <Text style={{ fontSize: "0.8rem", color: "#c8102e", marginTop: "6px" }}>
              {form.errors.sector}
            </Text>
          )}
        </Radio.Group>
      </div>

      <Group justify="flex-end" mt="md">
        <Button
          onClick={onNext}
          style={{
            background: "var(--ae-black)",
            color: "var(--ae-white)",
            borderRadius: "2px",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.78rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            height: "44px",
            paddingInline: "28px",
            border: "none",
          }}
        >
          Continuer →
        </Button>
      </Group>
    </Stack>
  );
}
