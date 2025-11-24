"use client";

import { Box, TextInput, Text } from "@mantine/core";
import { useEffect, useMemo, useState } from "react";
import { useDebouncedValue } from "@mantine/hooks";
import type { UseFormReturnType } from "@mantine/form";
import type { ContactFormValues } from "./types";

type AddressPath = "billing" | "shipping";

type Props = {
  form: UseFormReturnType<ContactFormValues>;
  path: AddressPath; // "billing" ou "shipping"
  required?: boolean;
  disabled?: boolean;
  labelZip?: string;
  labelCity?: string;
};

type Commune = { nom: string; code: string; codesPostaux?: string[] };

const toDigits5 = (v: string) => v.replace(/\D/g, "").slice(0, 5);

export default function ZipCity({
  form,
  path,
  required,
  disabled,
  labelZip = "Code postal",
  labelCity = "Ville",
}: Props) {
  const zipField = `${path}.zip` as const;
  const cityField = `${path}.city` as const;

  const [zipLocal, setZipLocal] = useState<string>(form.values[path].zip ?? "");
  const [debouncedZip] = useDebouncedValue(zipLocal, 250);
  const [loading, setLoading] = useState(false);
  const [cities, setCities] = useState<string[]>([]);

  // Synchronise la valeur externe du formulaire
  useEffect(() => {
    setZipLocal(form.values[path].zip ?? "");
  }, [form.values[path].zip, path]);

  // 🔎 Récupère les villes quand le code postal est complet (5 chiffres)
  useEffect(() => {
    const zip = toDigits5(debouncedZip);
    if (zip.length !== 5) {
      setCities([]);
      return;
    }

    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://geo.api.gouv.fr/communes?codePostal=${zip}&fields=nom&format=json`
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: Commune[] = await res.json();

        if (!cancelled) {
          const list = (data ?? [])
            .map((c) => c.nom)
            .sort((a, b) => a.localeCompare(b, "fr"));
          setCities(list);
        }
      } catch {
        if (!cancelled) setCities([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [debouncedZip]);

  const datalistId = `${path}-city-suggestions`;
  const cityData = useMemo(() => cities, [cities]);

  return (
    <Box
      style={{
        display: "flex",
        gap: "1rem",
        alignItems: "flex-end",
      }}
    >
      {/* Champ Code postal */}
      <Box style={{ flex: "1 1 50%" }}>
        <TextInput
          label={
            <Text component="span" c="black" fw={600}>
              {labelZip}
            </Text>
          }
          placeholder="75001"
          withAsterisk={required}
          styles={{
            input: {
              fontSize: "16px",
            },
          }}
          size="lg"
          disabled={disabled}
          value={zipLocal}
          onChange={(e) => {
            const digits = toDigits5(e.currentTarget.value);
            setZipLocal(digits);
            form.setFieldValue(zipField, digits);
          }}
          inputMode="numeric"
          pattern="\d*"
          maxLength={5}
          error={form.errors[zipField as any]}
        />
      </Box>

      {/* Champ Ville */}
      <Box style={{ flex: "1 1 50%" }}>
        <TextInput
          label={
            <Text component="span" c="black" fw={600}>
              {labelCity}
            </Text>
          }
          placeholder={
            debouncedZip.length === 5
              ? loading
                ? "Chargement des villes..."
                : cities.length
                ? "Choisir ou saisir une ville"
                : "Saisissez une ville"
              : "Saisissez un code postal"
          }
          styles={{
            input: {
              fontSize: "16px",
            },
          }}
          list={datalistId}
          withAsterisk={required}
          size="lg"
          disabled={disabled}
          value={form.values[path].city || ""}
          onChange={(e) => form.setFieldValue(cityField, e.currentTarget.value)}
          error={form.errors[cityField as any]}
        />
      </Box>

      {/* Suggestions natives */}
      <datalist id={datalistId}>
        {cityData.map((city) => (
          <option key={city} value={city} />
        ))}
      </datalist>
    </Box>
  );
}
