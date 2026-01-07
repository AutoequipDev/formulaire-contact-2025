import nodemailer from "nodemailer";

type Attachment =
  | { filename: string; path: string; cid?: string }
  | {
      filename: string;
      content: Buffer | string;
      contentType: string;
      cid?: string;
    };

type EmailOptions = {
  objet: string;
  corps: string;
  signature?: string;
  destinataire: string[];
  attachments?: Attachment[];
};

const SHOP_EMAIL_SENDER = process.env.EMAIL_SENDER || "";
const SHOP_EMAIL_PASSWORD = process.env.EMAIL_PASSWORD || "";

// ⚡ Config transporteur SMTP (Outlook dans ton exemple)
const transporter = nodemailer.createTransport({
  service: "outlook",
  auth: {
    user: SHOP_EMAIL_SENDER,
    pass: SHOP_EMAIL_PASSWORD,
  },
});

export async function pushEmail(options: EmailOptions): Promise<boolean> {
  const { objet, corps, signature, destinataire, attachments } = options;
  console.log("📨 Tentative d’envoi d’email avec options:", options);

  const emailContent = `
    <p>${corps}</p>
    <br>
    ${signature ? `<p>${signature}</p>` : ""}
    <br>
    <img src="cid:signature@autoequip" alt="Signature" style="max-width: 600px; height: auto;" />
  `;

  const mailOptions = {
    from: SHOP_EMAIL_SENDER,
    to: destinataire,
    subject: objet,
    html: emailContent,
    attachments: attachments || [],
  };
  console.log("✅ Email envoyé à", options.destinataire);

  try {
    await transporter.sendMail(mailOptions);
    console.log("✅ Email envoyé avec succès à", destinataire);
    return true;
  } catch (error) {
    console.error("❌ Erreur lors de l'envoi de l'email:", error);
    return false;
  }
}
