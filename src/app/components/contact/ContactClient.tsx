"use client";

import { Stepper, MantineProvider, createTheme } from "@mantine/core";
import Image from "next/image";

import { useForm } from "@mantine/form";
import { useState } from "react";
import { notifications } from "@mantine/notifications";
import classes from "./StepperStyles.module.css";

import ContactHeader from "./ContactHeader";
import CompanyStep from "./CompanyStep";
import ContactsStep from "./ContactsStep";
import DocumentsStep from "./DocumentsStep";
import type { ContactFormValues } from "./types";
import styles from "./ContactClient.module.css";
import { IconAlertTriangle } from "@tabler/icons-react";

export default function ContactClient() {
  const [active, setActive] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState<Record<number, boolean>>({
    0: false,
    1: false,
    2: false,
  });

  const OPTIONAL_STEPS = new Set<number>([1]);

  function warnIncomplete() {
    notifications.show({
      title: "Informations manquantes",
      message:
        "Complétez les champs requis avant de passer à l'étape suivante.",
      color: "yellow",
      withCloseButton: true,
      autoClose: 2500,
      icon: <IconAlertTriangle size={18} />,
    });
  }

  const contactTheme = createTheme({
    fontFamily: "'DM Sans', sans-serif",
    primaryColor: "dark",
    colors: {
      dark: [
        "#f0f0f0",
        "#d0d0d0",
        "#a0a0a0",
        "#808080",
        "#606060",
        "#404040",
        "#2a2a2a",
        "#1a1a1a",
        "#0f0f0f",
        "#080808",
      ],
    },
    components: {
      Checkbox: { defaultProps: { size: "md" } },
      Button: {
        defaultProps: { size: "md", radius: "xs" },
        styles: {
          root: {
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 500,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            fontSize: "0.8rem",
          },
        },
      },
      TextInput: {
        styles: {
          label: {
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.75rem",
            fontWeight: 500,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "#6b6b6b",
            marginBottom: "6px",
          },
          input: {
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.95rem",
            borderColor: "#e0e0e0",
            borderRadius: "2px",
            height: "48px",
            paddingInline: "14px",
            transition: "border-color 0.2s ease, box-shadow 0.2s ease",
            "&:focus": {
              borderColor: "#0f0f0f",
              boxShadow: "0 0 0 2px rgba(15,15,15,0.08)",
            },
          },
        },
      },
      FileInput: {
        styles: {
          label: {
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.75rem",
            fontWeight: 500,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "#6b6b6b",
            marginBottom: "6px",
          },
          input: {
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.9rem",
            borderColor: "#e0e0e0",
            borderRadius: "2px",
            height: "48px",
          },
        },
      },
      Textarea: {
        styles: {
          label: {
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.75rem",
            fontWeight: 500,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "#6b6b6b",
            marginBottom: "6px",
          },
          input: {
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.95rem",
            borderColor: "#e0e0e0",
            borderRadius: "2px",
          },
        },
      },
      Select: {
        styles: {
          label: {
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.75rem",
            fontWeight: 500,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "#6b6b6b",
          },
        },
      },
      Stepper: {
        defaultProps: { size: "sm" },
        styles: {
          stepLabel: { whiteSpace: "normal", lineHeight: 1.3 },
        },
      },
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
      if (values.companyName.trim().length < 2)
        errors.companyName = "Nom de la société requis";
      if (!values.billing.address1)
        errors["billing.address1"] = "Adresse requise";
      if (!/^\d{5}$/.test(values.billing.zip))
        errors["billing.zip"] = "Code postal invalide";
      if (!values.billing.city) errors["billing.city"] = "Ville requise";
      const siretDigits = values.siret.replace(/\D/g, "");
      if (siretDigits.length !== 14)
        errors.siret = "SIRET invalide (14 chiffres)";
      if (!values.sector) errors.sector = "Choix du secteur requis";
      if (values.hasDifferentShipping) {
        if (!values.shipping.address1)
          errors["shipping.address1"] = "Adresse requise";
        if (!/^\d{5}$/.test(values.shipping.zip))
          errors["shipping.zip"] = "Code postal invalide";
        if (!values.shipping.city) errors["shipping.city"] = "Ville requise";
      }
      return errors;
    },
  });

  const next = () => {
    if (active === 0) {
      const { hasErrors } = form.validate();
      if (hasErrors) {
        warnIncomplete();
        return;
      }
      setCompleted((c) => ({ ...c, 0: true }));
      setActive(1);
      return;
    }

    if (active === 1) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      let hasEmailError = false;
      let hasMissingContact = false;

      (
        [
          "contactCommandes",
          "contactFacturation",
          "contactComptabilite",
          "contactDirection",
        ] as const
      ).forEach((key) => {
        const contact = form.values[key];
        const emails = contact.emails ?? [];
        const phone = contact.phone?.trim() ?? "";
        const name = contact.name?.trim() ?? "";

        const invalidEmails = emails.filter(
          (e) => e.trim().length > 0 && !emailRegex.test(e),
        );
        if (invalidEmails.length > 0) {
          form.setFieldError(`${key}.emails`, "Adresse e-mail invalide");
          hasEmailError = true;
        }

        const hasAnyContact =
          emails.some((e) => e.trim().length > 0) || phone.length > 0;
        if (name && !hasAnyContact) {
          form.setFieldError(
            `${key}.phone`,
            "Renseignez au moins un e-mail ou un téléphone",
          );
          hasMissingContact = true;
        }
      });

      if (hasEmailError || hasMissingContact) {
        warnIncomplete();
        return;
      }

      const { hasErrors } = form.validate();
      if (hasErrors) {
        warnIncomplete();
        return;
      }

      setCompleted((c) => ({ ...c, 1: true }));
      setActive(2);
    }
  };

  const prev = () => setActive((v) => Math.max(v - 1, 0));

  const handleStepClick = (index: number) => {
    if (index <= active) {
      setActive(index);
      return;
    }

    const canGo = Array.from({ length: index }).every(
      (_, i) => OPTIONAL_STEPS.has(i) || completed[i],
    );

    if (canGo) {
      setActive(index);
    } else {
      warnIncomplete();
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitting(true);
    try {
      const { kbis, rib, identityDocs, ...withoutFiles } = values;

      const fd = new FormData();
      fd.append("payload", JSON.stringify(withoutFiles));

      if (kbis instanceof File) fd.append("kbis", kbis, kbis.name);
      if (rib instanceof File) fd.append("rib", rib, rib.name);
      (identityDocs ?? []).forEach((f, i) => {
        if (f instanceof File)
          fd.append("identityDocs", f, f.name || `identity_${i + 1}`);
      });

      const res = await fetch("/api/send-contact", {
        method: "POST",
        body: fd,
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        notifications.show({
          title: "Erreur",
          message: "Impossible d'envoyer le mail ❌",
          color: "red",
        });
        return;
      }

      setCompleted((c) => ({ ...c, 2: true }));
      notifications.show({
        title: "Formulaire envoyé",
        message: "Vos informations ont bien été transmises ✓",
        color: "green",
      });

      form.reset();
      setActive(0);
      setCompleted({ 0: false, 1: false, 2: false });
    } catch (error) {
      console.error("💥 Erreur côté client:", error);
      notifications.show({
        title: "Erreur",
        message: "Une erreur est survenue pendant l'envoi.",
        color: "red",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      {/* ── Colonne image ── */}
      <div className={styles.imageCol} aria-hidden>
        <Image
          src="/images/imagebg.png"
          alt=""
          className={styles.image}
          width={1600}
          height={1200}
          priority
        />
        <div className={styles.imageBrand}>
          <Image
            src="/images/LogoAutoEquip.png"
            alt="AutoEquip"
            width={180}
            height={70}
            style={{ objectFit: "contain", display: "block", marginBottom: "-12px" }}
          />
          <div className={styles.imageQr}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/api/qrcode" alt="QR code autoequip.shop" width={90} height={90} />
            <span className={styles.imageQrLabel}>www.autoequip.shop</span>
          </div>
        </div>
      </div>

      {/* ── Colonne formulaire ── */}
      <div className={styles.formCol}>
        <div className={styles.formInner}>
          <MantineProvider theme={contactTheme}>
            <ContactHeader step={active} />

            <Stepper
              active={active}
              onStepClick={handleStepClick}
              mb="xl"
              size="sm"
              orientation="horizontal"
              className={classes.stepper}
              classNames={{
                step: classes.step,
                stepLabel: classes.stepLabel,
                stepIcon: classes.stepIcon,
                separator: classes.separator,
              }}
            >
              <Stepper.Step label="Société & adresses" />
              <Stepper.Step label="Contacts" />
              <Stepper.Step label="Documents" />
            </Stepper>

            <form onSubmit={form.onSubmit(onSubmit)}>
              {active === 0 && <CompanyStep form={form} onNext={next} />}
              {active === 1 && (
                <ContactsStep form={form} onPrev={prev} onNext={next} />
              )}
              {active === 2 && (
                <DocumentsStep
                  form={form}
                  onPrev={prev}
                  submitting={submitting}
                />
              )}
            </form>
          </MantineProvider>
        </div>
      </div>
    </div>
  );
}
