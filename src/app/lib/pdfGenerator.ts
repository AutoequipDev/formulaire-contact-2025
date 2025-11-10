// app/lib/pdfGenerator.ts
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import type { PDFPage, PDFFont } from "pdf-lib";

export type UploadedNames = {
  kbisName: string | null;
  identityNames: string[];
  ribName: string | null;
};

/** Types alignés sur ton formulaire */
export type Contact = { name: string; emails: string[]; phone: string };
export type Address = { address1: string; address2: string; zip: string; city: string };
export type ContactFormValues = {
  companyName: string;
  billing: Address;
  shipping: Address;
  hasDifferentShipping: boolean;
  siret: string;
  sector: "Mécanique" | "Carrosserie" | "Distributeur" | "Loueur" | "Agent" | string;
  contactCommandes: Contact;
  contactFacturation: Contact;
  contactComptabilite: Contact;
  contactDirection: Contact;
  kbis: File | null;
  identityDocs: File[];
  rib: File | null;
  remarks: string;
};

const pad = (n: number) => String(n).padStart(2, "0");
const fmtDate = (v: string | Date) => {
  const d = typeof v === "string" ? new Date(v) : v;
  if (isNaN(d.getTime())) return String(v);
  const hasTime = d.getHours() + d.getMinutes() > 0;
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}${
    hasTime ? ` ${pad(d.getHours())}:${pad(d.getMinutes())}` : ""
  }`;
};
const isIsoDateLike = (v: unknown): v is string => typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v);

const fmtBool = (b: boolean) => (b ? "Oui" : "Non");
const fmtSiret = (s: string) => {
  const digits = (s || "").replace(/\D/g, "");
  if (digits.length !== 14) return s || "—";
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9)}`;
};
const fmtZip = (z: string) => {
  const d = (z || "").replace(/\D/g, "").slice(0, 5);
  return d.length ? d.padStart(5, "0") : "—";
};
const fmtText = (v: unknown): string => {
  if (v === null || v === undefined || v === "") return "—";
  if (typeof v === "boolean") return fmtBool(v);
  if (typeof v === "number") return String(v);
  if (typeof v === "string") return isIsoDateLike(v) ? fmtDate(v) : v;
  if (Array.isArray(v)) return v.length ? v.map(fmtText).join("\n") : "—";
  if (v instanceof Date) return fmtDate(v);
  return String(v);
};

type FontPack = { regular: PDFFont; bold: PDFFont };

function drawHr(page: PDFPage, x: number, w: number, y: number) {
  page.drawLine({ start: { x, y }, end: { x: x + w, y }, thickness: 1, color: rgb(0.86, 0.86, 0.86) });
  return y - 8;
}
function drawTitle(page: PDFPage, text: string, fonts: FontPack, x: number, y: number, size = 20) {
  page.drawText(text, { x, y: y - size, size, font: fonts.bold, color: rgb(0.08, 0.08, 0.08) });
  return y - size - 6;
}
function drawSubtle(page: PDFPage, text: string, fonts: FontPack, x: number, y: number, size = 10) {
  page.drawText(text, { x, y: y - size, size, font: fonts.regular, color: rgb(0.4, 0.4, 0.4) });
  return y - size - 2;
}
function sectionTitle(page: PDFPage, text: string, fonts: FontPack, x: number, y: number) {
  page.drawText(text, { x, y: y - 14, size: 14, font: fonts.bold, color: rgb(0.12, 0.12, 0.12) });
  return y - 14 - 4;
}

type PageRef = { page: PDFPage };

function ensureSpace(pdfDoc: PDFDocument, pageRef: PageRef, y: number, need: number, margin: number) {
  // on ne garde pas height pour éviter no-unused-vars
  if (y - need < margin) {
    pageRef.page = pdfDoc.addPage();
    return pageRef.page.getSize().height - margin;
  }
  return y;
}

function drawKV(
  pdfDoc: PDFDocument,
  pageRef: PageRef,
  fonts: FontPack,
  x: number,
  y: number,
  w: number,
  label: string,
  value: string
) {
  const size = 11;
  const gap = 8;
  const labelW = Math.min(200, w * 0.36);
  const valueW = w - labelW - gap;
  const margin = 48;

  y = ensureSpace(pdfDoc, pageRef, y, size * 2 + 6, margin);

  pageRef.page.drawText(label, { x, y: y - size, size, font: fonts.bold, color: rgb(0, 0, 0) });

  // wrap value
  const words = (value || "—").split(/\s+/);
  let line = "";
  let yy = y - size;
  const measure = (s: string) => fonts.regular.widthOfTextAtSize(s, size);
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (measure(test) <= valueW) line = test;
    else {
      pageRef.page.drawText(line, { x: x + labelW + gap, y: yy, size, font: fonts.regular, color: rgb(0, 0, 0) });
      line = word;
      yy -= size + 2;
      if (yy - (size + 6) < margin) {
        pageRef.page = pdfDoc.addPage();
        yy = pageRef.page.getSize().height - margin;
      }
    }
  }
  if (line) {
    pageRef.page.drawText(line, { x: x + labelW + gap, y: yy, size, font: fonts.regular, color: rgb(0, 0, 0) });
  }
  return Math.min(y - size, yy) - 6;
}

function drawLeftLine(page: PDFPage, text: string, fonts: FontPack, x: number, y: number, size = 11) {
  page.drawText(text || "—", { x, y: y - size, size, font: fonts.regular });
  return y - size - 6;
}

// “carte” simple (cadre) pour un bloc de contact
function drawContactCard(
  pdfDoc: PDFDocument,
  pageRef: PageRef,
  fonts: FontPack,
  x: number,
  y: number,
  w: number,
  titleTxt: string,
  c: Contact
) {
  const size = 12;
  const margin = 48;
  const lineGap = 4;

  // Lignes : "Nom", "E-mails" (en une ligne si vide), puis chaque email, puis "Téléphone"
 const lines: string[] = [
    `Nom et prénom: ${c.name || "—"}`,
        ...(c.emails && c.emails.length ? ["E-mails:", ...c.emails.map((e) => `• ${e}`)] : ["E-mails: —"]),

    `Téléphone: ${c.phone || "—"}`,
  ];

  const estH = 24 + lines.length * (size + lineGap) + 12;

  y = ensureSpace(pdfDoc, pageRef, y, estH, margin);

  // Cadre
  pageRef.page.drawRectangle({
    x,
    y: y - estH,
    width: w,
    height: estH,
    borderColor: rgb(0.85, 0.85, 0.85),
    borderWidth: 1,
    color: rgb(1, 1, 1),
  });

  // Titre
  pageRef.page.drawText(titleTxt, { x: x + 10, y: y - 16, size: 13, font: fonts.bold, color: rgb(0.12, 0.12, 0.12) });

  let yy = y - 34;
  for (const line of lines) {
    pageRef.page.drawText(line, { x: x + 10, y: yy, size, font: fonts.regular });
    yy -= size + lineGap;
    if (yy - (size + 6) < margin) {
      pageRef.page = pdfDoc.addPage();
      yy = pageRef.page.getSize().height - margin;
    }
  }

  return y - estH - 10;
}

// -------- générateur principal
export async function generatePdfBuffer(values: ContactFormValues): Promise<Buffer> {

  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage();
  const pageRef: PageRef = { page };
  const { width, height } = page.getSize();
  const margin = 48;
  const contentW = width - margin * 2;

  const fonts: FontPack = {
    regular: await pdfDoc.embedFont(StandardFonts.Helvetica),
    bold: await pdfDoc.embedFont(StandardFonts.HelveticaBold),
  };

  let y = height - margin;

  // En-tête
  y = drawTitle(pageRef.page, "Formulaire de contact client", fonts, margin, y);
  y = drawSubtle(pageRef.page, `Généré le ${fmtDate(new Date())}`, fonts, margin, y);
  y = drawHr(pageRef.page, margin, contentW, y);

  // — Section Société & adresses
  y = sectionTitle(pageRef.page, "Société & adresses", fonts, margin, y);
  y = drawHr(pageRef.page, margin, contentW, y);

  y = drawKV(pdfDoc, pageRef, fonts, margin, y, contentW, "Nom de la société", fmtText(values.companyName));
  y = drawKV(pdfDoc, pageRef, fonts, margin, y, contentW, "N° SIRET", fmtSiret(values.siret));
  y = drawKV(pdfDoc, pageRef, fonts, margin, y, contentW, "Secteur d'activité", fmtText(values.sector));

  // Adresse facturation
  y = sectionTitle(pageRef.page, "Adresse de facturation", fonts, margin, y);
  y = drawKV(pdfDoc, pageRef, fonts, margin, y, contentW, "Adresse", fmtText(values.billing.address1));
  y = drawKV(pdfDoc, pageRef, fonts, margin, y, contentW, "Complément", fmtText(values.billing.address2));
  y = drawKV(pdfDoc, pageRef, fonts, margin, y, contentW, "Code postal", fmtZip(values.billing.zip));
  y = drawKV(pdfDoc, pageRef, fonts, margin, y, contentW, "Ville", fmtText(values.billing.city));

  // Adresse livraison si différente
  y = drawKV(pdfDoc, pageRef, fonts, margin, y, contentW, "Adresse de livraison différente", fmtBool(values.hasDifferentShipping));
  if (values.hasDifferentShipping) {
    y = sectionTitle(pageRef.page, "Adresse de livraison", fonts, margin, y);
    y = drawKV(pdfDoc, pageRef, fonts, margin, y, contentW, "Adresse", fmtText(values.shipping.address1));
    y = drawKV(pdfDoc, pageRef, fonts, margin, y, contentW, "Complément", fmtText(values.shipping.address2));
    y = drawKV(pdfDoc, pageRef, fonts, margin, y, contentW, "Code postal", fmtZip(values.shipping.zip));
    y = drawKV(pdfDoc, pageRef, fonts, margin, y, contentW, "Ville", fmtText(values.shipping.city));
  }

  // — Section Contacts (4 cartes)
  y = sectionTitle(pageRef.page, "Contacts", fonts, margin, y);
  y = drawHr(pageRef.page, margin, contentW, y);

  const cardGap = 12;
  const cardW = contentW;
  const blocks: Array<[string, Contact]> = [
    ["Contact commandes", values.contactCommandes],
    ["Contact facturation", values.contactFacturation],
    ["Contact comptabilité", values.contactComptabilite],
    ["Contact direction", values.contactDirection],
  ];
  for (const [titleTxt, c] of blocks) {
    y = drawContactCard(pdfDoc, pageRef, fonts, margin, y, cardW, titleTxt, c);
    y -= cardGap;
  }

  // — Section Documents (une seule ligne, alignée à gauche)
  y = sectionTitle(pageRef.page, "Documents fournis", fonts, margin, y);
  y = drawLeftLine(pageRef.page, "Voir pièce jointe de l’email", fonts, margin, y);

// — Section Remarques
pageRef.page = pdfDoc.addPage();
y = pageRef.page.getSize().height - margin;

y = sectionTitle(pageRef.page, "Remarques", fonts, margin, y);
y = drawHr(pageRef.page, margin, contentW, y);
y = drawKV(pdfDoc, pageRef, fonts, margin, y, contentW, "Message", fmtText(values.remarks));

  const bytes = await pdfDoc.save();
  return Buffer.from(bytes);
}
