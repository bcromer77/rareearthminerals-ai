// app/api/ingest/route.ts — DEMO VERSION (NO LOGIN / NO CREDITS REQUIRED)

import { NextResponse } from "next/server";
import { headers } from "next/headers";
import crypto from "crypto";
import { ObjectId } from "mongodb";
import { processDocument } from "@/lib/classification";
import { getDatabases } from "@/lib/mongodb";

// 🚨 DEMO MODE: BYPASS LOGIN + CREDITS
const DEMO_USER_ID = "000000000000000000000001";
const DEMO_ORG_ID = "000000000000000000000002";

export async function POST(req: Request) {
  const requestId = crypto.randomUUID();

  try {
    // --- HEADERS ---
    const headerList = await headers();
    const idempotencyKey =
      headerList.get("idempotency-key")?.slice(0, 100) || null;
    const contentLength = headerList.get("content-length");
    const ip =
      headerList.get("x-forwarded-for")?.split(",")[0] || "demo-localhost";

    // File too large?
    if (contentLength && parseInt(contentLength) > 100_000_000) {
      return NextResponse.json(
        { error: "File too large." },
        { status: 413, headers: { "X-Request-ID": requestId } }
      );
    }

    // --- FILE UPLOAD ---
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file uploaded." },
        { status: 400, headers: { "X-Request-ID": requestId } }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // --- CLASSIFICATION ENGINE ---
    // OpenAI extraction + insights + FPIC + Battery Articles
    const { text, textPreview, passport, fpic } = await processDocument(
      buffer,
      file.name
    );

    // --- HASHING ---
    const sha256 = crypto.createHash("sha256").update(buffer).digest("hex");
    const vaultHash = crypto
      .createHash("sha3-512")
      .update(buffer)
      .digest("hex");

    // --- DATABASES ---
    const { dbIdentity, dbContent } = await getDatabases();
    const dbSealedDocuments = dbContent.collection("sealed_documents");
    const dbAudit = dbIdentity.collection("audit_trail");

    // --- IDEMPOTENCY CHECK ---
    if (idempotencyKey) {
      const existing = await dbSealedDocuments.findOne({ idempotencyKey });
      if (existing) {
        return NextResponse.json(
          {
            success: true,
            id: existing._id,
            preview: existing.textPreview,
            message: "Returning existing document",
          },
          { headers: { "X-Request-ID": requestId } }
        );
      }
    }

    // --- INSERT DOCUMENT (NO CREDIT CHECK) ---
    const now = new Date();
    const sealedDoc = {
      filename: file.name,
      size: file.size,
      mimeType: file.type,
      uploadedAt: now,
      uploadedByIp: ip,

      sealedByUserId: new ObjectId(DEMO_USER_ID),
      sealedByOrganisationId: new ObjectId(DEMO_ORG_ID),

      textPreview,
      passport,
      fpic,

      hash: vaultHash,
      sha256,
      idempotencyKey: idempotencyKey || null,
      _fullText: text,
      _requestId: requestId,
    };

    const docResult = await dbSealedDocuments.insertOne(sealedDoc);

    // --- AUDIT TRAIL (DEMO USER) ---
    await dbAudit.insertOne({
      event: "DOCUMENT_SEALED",
      userId: new ObjectId(DEMO_USER_ID),
      organisationId: new ObjectId(DEMO_ORG_ID),
      documentId: docResult.insertedId,
      timestamp: now,
      creditsAfter: 9999, // demo
      hash: vaultHash,
      _requestId: requestId,
    });

    // --- RESPONSE ---
    return NextResponse.json(
      {
        success: true,
        id: docResult.insertedId,
        message: "Document sealed successfully (DEMO MODE)",
        preview: textPreview,
      },
      { status: 201, headers: { "X-Request-ID": requestId } }
    );
  } catch (err: any) {
    console.error("INGEST ERROR:", err);
    return NextResponse.json(
      { error: err.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}

export const dynamic = "force-dynamic";

