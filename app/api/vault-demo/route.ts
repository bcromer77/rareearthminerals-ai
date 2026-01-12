// app/api/vault-demo/route.ts
import { NextResponse } from "next/server";
import { getDatabases } from "@/lib/mongodb";

export async function GET() {
  try {
    const { dbContent } = await getDatabases();

    const docs = await dbContent
      .collection("sealed_documents")   // ← MUST MATCH ingest-demo
      .find({})
      .sort({ uploadedAt: -1 })
      .project({
        _fullText: 0, // hide full body text for list
      })
      .toArray();

    // Normalize IDs for client use
    const cleaned = docs.map((d: any) => ({
      id: d._id.toString(),
      filename: d.filename,
      uploadedAt: d.uploadedAt,
      textPreview: d.textPreview,
      hash: d.hash,
      sha256: d.sha256,
      passport: d.passport || { articles: [] },
      fpic: d.fpic || { items: [] },
      insights: d.insights || [],
    }));

    return NextResponse.json({ documents: cleaned }, { status: 200 });
  } catch (err: any) {
    console.error("VAULT-DEMO LIST ERROR:", err);
    return NextResponse.json(
      { error: err.message || "Failed to load vault records." },
      { status: 500 }
    );
  }
}

export const dynamic = "force-dynamic";

