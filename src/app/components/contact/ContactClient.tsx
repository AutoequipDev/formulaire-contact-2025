"use client";

import { Paper, Stepper, MantineProvider, createTheme } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useState } from "react";
import { notifications } from "@mantine/notifications";

import ContactHeader from "./ContactHeader";
import CompanyStep from "./CompanyStep";
import ContactsStep from "./ContactsStep";
import DocumentsStep from "./DocumentsStep";
import type { ContactFormValues } from "./types";
import styles from "./ContactClient.module.css";

export default function ContactClient() {
  const [active, setActive] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);

  // 🔥 Thème local bien "grand"
  const contactTheme = createTheme({
    scale: 1.3, // grossit paddings/hauteurs globalement
    fontSizes: { sm: "1rem", md: "1.1rem", lg: "1.25rem", xl: "3rem" },
    components: {
      TextInput: { defaultProps: { size: "xl", radius: "md" } },
      Select:    { defaultProps: { size: "xl", radius: "md" } },
      Textarea:  { defaultProps: { size: "xl", radius: "md", minRows: 8 } },
      Checkbox:  { defaultProps: { size: "xl" } },
    Radio: {
      defaultProps: { size: "xl" },
      styles: {
        label: { fontSize: "1.25rem" },
        radio: { width: 30, height: 30 },
      },
    },     
   Button:    { defaultProps: { size: "xl", radius: "md" } },
      Stepper:   { defaultProps: { size: "xl" }, styles: { stepLabel: { whiteSpace: "normal", lineHeight: 1.3 } } },
      InputLabel:{ styles: { label: { whiteSpace: "normal", lineHeight: 1.3 } } },
    },
  });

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
    validate: (values) => {
      const errors: Record<string, string | null> = {};
      if (values.companyName.trim().length < 2) errors.companyName = "Nom de la société requis";
      if (!values.billing.address1) errors["billing.address1"] = "Adresse requise";
      if (!/^\d{5}$/.test(values.billing.zip)) errors["billing.zip"] = "Code postal invalide";
      if (!values.billing.city) errors["billing.city"] = "Ville requise";
      const siretDigits = values.siret.replace(/\D/g, "");
      if (siretDigits.length !== 14) errors.siret = "SIRET invalide (14 chiffres)";
      if (!values.sector) errors.sector = "Choix du secteur requis";
      if (values.hasDifferentShipping) {
        if (!values.shipping.address1) errors["shipping.address1"] = "Adresse requise";
        if (!/^\d{5}$/.test(values.shipping.zip)) errors["shipping.zip"] = "Code postal invalide";
        if (!values.shipping.city) errors["shipping.city"] = "Ville requise";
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
      const emailRegex = /^\S+@\S+\.\S+$/;
      (["contactCommandes","contactFacturation","contactComptabilite","contactDirection"] as const).forEach((key) => {
        const emails = form.values[key].emails;
        if (emails.some((e) => !emailRegex.test(e))) {
          form.setFieldError(`${key}.emails`, "Adresse e-mail invalide");
        }
      });
      if (Object.keys(form.errors).length) return;
      setActive(2);
    }
  };

  const prev = () => setActive((v) => Math.max(v - 1, 0));

  const onSubmit = () => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      notifications.show({ title: "Message envoyé", message: "Merci, nous revenons vers vous rapidement." });
      form.reset();
      setActive(0);
    }, 600);
  };

  return (
    <div className={styles.wrapper}>
      {/* Colonne image */}
      <div className={styles.imageCol} aria-hidden>
        <img src="/images/imagebg.png" alt="" className={styles.image} />
      </div>

      {/* Colonne formulaire */}
      <div className={styles.formCol}>
        <MantineProvider theme={contactTheme}>
          <Paper
            className={styles.bigForm}   // 👈 applique les overrides CSS ci-dessus
            shadow="sm"
            p="lg"
            radius="md"
            withBorder
            style={{
              background: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(4px)",
              borderColor: "rgba(0,0,0,0.08)",
              width: "100%",
              height: "100%",
              maxWidth: "100%",
              overflowY: "auto",    // scroll si ça dépasse
            }}
          >
            <ContactHeader step={active} />

            <Stepper active={active} onStepClick={setActive} mb="lg">
              <Stepper.Step label="Société & adresses" />
              <Stepper.Step label="Contacts" />
              <Stepper.Step label="Documents" />
            </Stepper>

            <form onSubmit={form.onSubmit(onSubmit)}>
              {active === 0 && <CompanyStep form={form} onNext={next} />}
              {active === 1 && <ContactsStep form={form} onPrev={prev} onNext={next} />}
              {active === 2 && <DocumentsStep form={form} onPrev={prev} submitting={submitting} />}
            </form>
          </Paper>
        </MantineProvider>
      </div>
    </div>
  );
}
