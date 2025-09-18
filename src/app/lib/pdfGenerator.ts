import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export async function generatePdfBuffer(formValues: any): Promise<Buffer> {
  // 1. Nouveau document PDF
  const pdfDoc = await PDFDocument.create();

  // 2. Page + police de base
  const page = pdfDoc.addPage();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const { height } = page.getSize();

  let y = height - 50; // position de départ

  // 3. Titre
  page.drawText("📄 Formulaire Client", {
    x: 50,
    y,
    size: 18,
    font,
    color: rgb(0, 0, 0),
  });

  y -= 40;

  // 4. Contenu
  Object.entries(formValues).forEach(([key, value]) => {
    page.drawText(`${key}: ${JSON.stringify(value)}`, {
      x: 50,
      y,
      size: 12,
      font,
      color: rgb(0, 0, 0),
    });
    y -= 20;
  });

  // 5. Génération en Buffer
  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}
