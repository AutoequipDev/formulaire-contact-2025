export const runtime = "nodejs";
import { NextResponse } from "next/server";
import { pushEmail } from "@/app/lib/mailer";
import { generatePdfBuffer } from "@/app/lib/pdfGenerator";

export async function POST(req: Request) {
  try {
      console.log("📟 API /api/send-contact HIT"); // doit apparaître en terminal

    const body = await req.json(); // les valeurs du formulaire
        console.log("📩 Données reçues dans l’API:", body);

    const pdfBuffer = await generatePdfBuffer(body);

    const success = await pushEmail({
      objet: "📩 Nouveau formulaire client",
      corps: "Veuillez trouver ci-joint le formulaire complété.",
      signature: "Système AutoEquip",
      destinataire: "ton-email@autoequip.fr", // 👈 prédéfini
      attachments: [
        {
          filename: "formulaire.pdf",
          content: pdfBuffer,
          contentType: "application/pdf",
        },
      ],
    });
        console.log("📬 Résultat pushEmail:", success);


    return NextResponse.json({ success });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ success: false, error: "Erreur envoi mail" }, { status: 500 });
  }
}
