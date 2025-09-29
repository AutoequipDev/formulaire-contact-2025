"use client";

import { Group, TextInput, Select } from "@mantine/core";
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

  // Sync external form value -> local (utile si reset form)
  useEffect(() => {
    setZipLocal(form.values[path].zip ?? "");
  }, [form.values[path].zip, path]);

  // Fetch villes quand CP = 5 chiffres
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
        const url = `https://geo.api.gouv.fr/communes?codePostal=${zip}&fields=nom,codesPostaux,code&format=json`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: Commune[] = await res.json();

        if (!cancelled) {
          const list = (data ?? []).map((c) => c.nom).sort((a, b) => a.localeCompare(b, "fr"));
          setCities(list);

          // si la ville actuelle ne correspond pas aux suggestions, on la vide
          if (list.length && !list.includes(form.values[path].city)) {
            form.setFieldValue(cityField, "");
          }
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedZip, path]);

  // Données pour <Select>
  const cityData = useMemo(
    () => cities.map((c) => ({ value: c, label: c })),
    [cities]
  );

  return (
    <Group wrap="nowrap" grow align="flex-end">
      <TextInput
        label={labelZip}
        placeholder="75001"
        withAsterisk={required}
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
        onKeyDown={(e) => {
          const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Home", "End"];
          if (allowed.includes(e.key)) return;
          if (!/^\d$/.test(e.key)) e.preventDefault();
        }}
        onPaste={(e) => {
          e.preventDefault();
          const pasted = (e.clipboardData.getData("text") || "").replace(/\D/g, "");
          const next = toDigits5(zipLocal + pasted);
          setZipLocal(next);
          form.setFieldValue(zipField, next);
        }}
        error={form.errors[zipField as any]}
      />

      <Select
        label={labelCity}
        placeholder={debouncedZip.length === 5 ? "Sélectionner une ville" : "Saisissez un code postal"}
        withAsterisk={required}
        disabled={disabled || debouncedZip.length !== 5}
        data={cityData}
        searchable
        nothingFoundMessage={
          debouncedZip.length === 5 ? "Aucune commune trouvée" : "Saisissez un code postal"
        }
        value={form.values[path].city || null}
        onChange={(v) => form.setFieldValue(cityField, v || "")}
        rightSectionWidth={loading ? 0 : undefined}
        comboboxProps={{ withinPortal: true }}
        error={form.errors[cityField as any]}
      />
    </Group>
  );
}
