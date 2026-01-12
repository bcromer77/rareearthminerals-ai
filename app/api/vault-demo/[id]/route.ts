import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDatabases } from "@/lib/mongodb";

// GET /api/vault-demo/:id
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;

    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid or missing document ID." },
        { status: 400 }
      );
    }

    // Connect to MongoDB
    const { dbContent } = await getDatabases();
    const dbSealedDocuments = dbContent.collection("sealed_documents");

    // Fetch the sealed document
    const doc = await dbSealedDocuments.findOne({
      _id: new ObjectId(id),
    });

    if (!doc) {
      return NextResponse.json(
        { error: "Document not found." },
        { status: 404 }
      );
    }

    // Prepare safe response
    const response = {
      id: doc._id.toString(),
      filename: doc.filename,
      uploadedAt: doc.uploadedAt,
      hash: doc.hash,
      sha256: doc.sha256,
      textPreview: doc.textPreview || "",
      passport: doc.passport || { articles: [] },
      fpic: doc.fpic || { items: [] },
      insights: doc.insights || [],
      _fullText: doc._fullText || "",
      sealedByUserId: doc.sealedByUserId?.toString(),
      sealedByOrganisationId: doc.sealedByOrganisationId?.toString(),
    };

    return NextResponse.json(response, { status: 200 });
  } catch (err: any) {
    console.error("ERROR /api/vault-demo/[id]:", err);
    return NextResponse.json(
      { error: err.message || "Internal server error." },
      { status: 500 }
    );
  }
}

export const dynamic = "force-dynamic";

