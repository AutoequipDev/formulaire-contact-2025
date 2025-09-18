// lib/pdfGenerator.ts
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export async function generatePdfBuffer(formValues: any): Promise<Buffer> {
  // 1) Crée le PDF
  const pdfDoc = await PDFDocument.create();

  // 2) Ajoute une page & charge une police standard
  const page = pdfDoc.addPage();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const { width, height } = page.getSize();
  const margin = 50;
  let y = height - margin;

  // 3) Titre (sans emoji)
  page.drawText("Formulaire Client", {
    x: margin,
    y,
    size: 18,
    font,
    color: rgb(0, 0, 0),
  });

  y -= 32;

  // 4) Helper pour écrire avec wrap
  const write = (text: string, size = 12, gap = 16) => {
    page.drawText(text, {
      x: margin,
      y,
      size,
      font,
      color: rgb(0, 0, 0),
      maxWidth: width - margin * 2,
      lineHeight: size + 4,
    });
    // estimation : on descend d'une ligne pour chaque ~maxWidth de texte
    // (pdf-lib ne renvoie pas la hauteur écrite; on fait simple : on descend d'un "gap")
    y -= gap;
    if (y < margin) {
      // nouvelle page si on dépasse
      const newPage = pdfDoc.addPage();
      y = newPage.getSize().height - margin;
      (page as any) = newPage;
    }
  };

  // 5) Parcours des champs
  Object.entries(formValues).forEach(([key, value]) => {
    const val =
      typeof value === "string" || typeof value === "number" || typeof value === "boolean"
        ? String(value)
        : JSON.stringify(value, null, 2);

    write(`${key}: ${val}`);
  });

  // 6) Buffer
  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}
