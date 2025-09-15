"use client";

import { Container, Paper, Stepper } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useState } from "react";
import { notifications } from "@mantine/notifications";

import ContactHeader from "./ContactHeader";
import CompanyStep from "./CompanyStep";
import ContactsStep from "./ContactsStep";
import DocumentsStep from "./DocumentsStep";
import type { ContactFormValues } from "./types";

export default function ContactClient() {
  const [active, setActive] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    initialValues: {
      companyName: "",
      billing: { address1: "", address2: "", zip: "", city: "" },
      shipping: { address1: "", address2: "", zip: "", city: "" },
      hasDifferentShipping: false,
      siret: "",
      sector: "",

      contactCommandes: { name: "", emails: [], phone: "" },
      contactFacturation: { name: "", emails: [], phone: "" },
      contactComptabilite: { name: "", emails: [], phone: "" },
      contactDirection: { name: "", emails: [], phone: "" },

      kbis: null,
      identityDocs: [],
      rib: null,

      remarks: "",
    },

    // ⬇️ plus de référence à `form` ici
    validate: (values) => {
      const errors: Record<string, string | null> = {};

      if (values.companyName.trim().length < 2) {
        errors.companyName = "Nom de la société requis";
      }
      if (!values.billing.address1) {
        errors["billing.address1"] = "Adresse requise";
      }
      if (!/^\d{5}$/.test(values.billing.zip)) {
        errors["billing.zip"] = "Code postal invalide";
      }
      if (!values.billing.city) {
        errors["billing.city"] = "Ville requise";
      }

      const siretDigits = values.siret.replace(/\D/g, "");
      if (siretDigits.length !== 14) {
        errors.siret = "SIRET invalide (14 chiffres)";
      }

      if (!values.sector) {
        errors.sector = "Choix du secteur requis";
      }

      if (values.hasDifferentShipping) {
        if (!values.shipping.address1) {
          errors["shipping.address1"] = "Adresse requise";
        }
        if (!/^\d{5}$/.test(values.shipping.zip)) {
          errors["shipping.zip"] = "Code postal invalide";
        }
        if (!values.shipping.city) {
          errors["shipping.city"] = "Ville requise";
        }
      }

      return errors;
    },
  });

  const next = () => {
    if (active === 0) {
      const { hasErrors } = form.validate();
      if (hasErrors) return;
      setActive(1);
      return;
    }

    if (active === 1) {
      // Validation simple des e-mails
      const emailRegex = /^\S+@\S+\.\S+$/;
      const blocks = [
        "contactCommandes",
        "contactFacturation",
        "contactComptabilite",
        "contactDirection",
      ] as const;

      let anyError = false;
      blocks.forEach((key) => {
        const emails = form.values[key].emails;
        if (emails.some((e) => !emailRegex.test(e))) {
          form.setFieldError(`${key}.emails`, "Adresse e-mail invalide");
          anyError = true;
        }
      });
      if (anyError) return;

      setActive(2);
    }
  };

  const prev = () => setActive((v) => Math.max(v - 1, 0));

  const onSubmit = (values: ContactFormValues) => {
    // TODO: envoyer en multipart/form-data vers /api/contact
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      notifications.show({
        title: "Message envoyé",
        message: "Merci, nous revenons vers vous rapidement.",
      });
      form.reset();
      setActive(0);
    }, 600);
  };

  return (
    <Container size="sm" py="xl">
      <Paper shadow="sm" p="lg" radius="md" withBorder>
        <ContactHeader step={active} />

        <Stepper active={active} onStepClick={setActive} size="sm" mb="lg">
          <Stepper.Step label="Société & adresses" />
          <Stepper.Step label="Contacts" />
          <Stepper.Step label="Documents" />
        </Stepper>

        <form onSubmit={form.onSubmit(onSubmit)}>
          {active === 0 && <CompanyStep form={form} onNext={next} />}
          {active === 1 && <ContactsStep form={form} onPrev={prev} onNext={next} />}
          {active === 2 && (
            <DocumentsStep form={form} onPrev={prev} submitting={submitting} />
          )}
        </form>
      </Paper>
    </Container>
  );
}
