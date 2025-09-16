import ContactClient from "@/app/components/contact/ContactClient";
import styles from "./contact-bg.module.css";

export const metadata = {
  title: "Contact",
  description: "Formulaire de contact",
};

export default function ContactPage() {
  return (
    <div className={styles.bg}>
      <ContactClient />
    </div>
  );
}
