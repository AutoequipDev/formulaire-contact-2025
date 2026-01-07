// app/api/send-contact/route.ts
import { NextResponse } from "next/server";
import { pushEmail } from "@/app/lib/mailer";
import {
  generatePdfBuffer,
  type ContactFormValues,
} from "@/app/lib/pdfGenerator";
import { readFileSync } from "fs";
import path from "path";

export const runtime = "nodejs";

const fileToBuffer = async (f: File | null) =>
  f ? Buffer.from(await f.arrayBuffer()) : null;

export async function POST(req: Request) {
  const ct = req.headers.get("content-type") || "";
  console.log("🧪 Content-Type:", ct);

  try {
    let values: ContactFormValues;
    let kbis: File | null = null;
    let rib: File | null = null;
    let identityDocs: File[] = [];

    if (ct.includes("multipart/form-data")) {
      const formData = await req.formData();
      console.log("🧪 formData keys:", Array.from(formData.keys()));

      const payloadStr = formData.get("payload") as string | null;
      if (!payloadStr) {
        return NextResponse.json(
          { success: false, error: "payload manquant" },
          { status: 400 }
        );
      }
      values = JSON.parse(payloadStr);

      kbis = (formData.get("kbis") as File) || null;
      rib = (formData.get("rib") as File) || null;
      identityDocs =
        (formData.getAll("identityDocs").filter(Boolean) as File[]) || [];

      // logs tailles
      console.log(
        "📎 KBIS:",
        kbis ? `${kbis.name} • ${kbis.size}o • ${kbis.type}` : "—"
      );
      console.log(
        "📎 RIB:",
        rib ? `${rib.name} • ${rib.size}o • ${rib.type}` : "—"
      );
      console.log(
        "📎 ID docs:",
        identityDocs.length
          ? identityDocs.map((f) => `${f.name} • ${f.size}o • ${f.type}`)
          : "—"
      );
    } else if (ct.includes("application/json")) {
      // ⛔️ Si tu veux *obligatoirement* les PJ, renvoie une erreur:
      return NextResponse.json(
        {
          success: false,
          error:
            "Requête JSON reçue : envoyez en multipart/form-data pour inclure les pièces jointes.",
        },
        { status: 415 }
      );
      // Sinon, dé-commente pour tolérer JSON sans PJ:
      // values = await req.json();
    } else {
      return NextResponse.json(
        { success: false, error: `Content-Type non supporté: ${ct}` },
        { status: 415 }
      );
    }

    const kbisBuf = await fileToBuffer(kbis);
    const ribBuf = await fileToBuffer(rib);
    const identityBufs = await Promise.all(identityDocs.map(fileToBuffer));

    // Génère le PDF récap (affiche juste les noms)
    const pdfBuffer = await generatePdfBuffer(values);

    // Charge la signature depuis public/signature.png
    const signaturePath = path.join(process.cwd(), "public", "signature.png");
    const signatureBuffer = readFileSync(signaturePath);

    const attachments = [
      {
        filename: "formulaire.pdf",
        content: pdfBuffer,
        contentType: "application/pdf",
      },
      ...(kbisBuf
        ? [
            {
              filename: "KBIS_" + kbis?.name,
              content: kbisBuf,
              contentType: kbis?.type || "application/octet-stream",
            },
          ]
        : []),
      ...(ribBuf
        ? [
            {
              filename: "RIB_" + rib?.name,
              content: ribBuf,
              contentType: rib?.type || "application/octet-stream",
            },
          ]
        : []),

      ...identityBufs.map((buf, i) => ({
        filename: `CNI_${i + 1}_` + identityDocs[i]?.name,
        content: buf!,
        contentType: identityDocs[i]?.type || "application/octet-stream",
      })),
      // Signature en tant qu'image inline (pas en PJ)
      {
        filename: "signature.png",
        content: signatureBuffer,
        contentType: "image/png",
        cid: "signature@autoequip",
      },
    ];

    console.log(
      "📦 Attachments à envoyer:",
      attachments.map((a) => a.filename)
    );

    const success = await pushEmail({
      objet: "📩 Nouveau formulaire client",
      corps:
        "Veuillez trouver ci-joint le formulaire complété ainsi que les pièces fournies.",
      signature: "Système AutoEquip",
      destinataire: [
        process.env.EMAIL_DESTINATAIRE || "",
        process.env.EMAIL_DESTINATAIRE_SECOND || "",
      ],
      attachments,
    });

    return NextResponse.json({ success });
  } catch (e) {
    console.error("Erreur envoi mail:", e);
    return NextResponse.json(
      { success: false, error: "Erreur envoi mail" },
      { status: 500 }
    );
  }
}
