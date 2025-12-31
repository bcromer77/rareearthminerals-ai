// ⚠️ DEMO-ONLY API: No MongoDB, no persistence.
// This simulates a live multi-tenant Vault.

import { NextResponse } from "next/server";

export async function GET() {
  const demoDocuments = [
    {
      id: "kcc-2024",
      filename: "2024-KCC-Responsible-Supply-Chain-Due-Diligence-Report.pdf",
      uploadedAt: "2025-01-01T10:00:00Z",
      textPreview: "Due-diligence gaps identified in FPIC documentation…",
      hash: "abc123deadbeef0011223344",
      passport: {
        articles: [
          { article: "Article 7", status: "gap", note: "Missing remediation plan" },
          { article: "Article 8", status: "needs review", note: "FPIC unclear" },
          { article: "Article 10", status: "compliant", note: "Meets recycled content" },
        ],
      },
      fpic: {
        items: [
          { category: "Consent gap", text: "Community did not sign minutes", sim: 0.88 }
        ],
      },
    },

    {
      id: "huayou-2025",
      filename: "2025SemiAnnualReportofHuayouCobalt.pdf",
      uploadedAt: "2025-01-02T14:00:00Z",
      textPreview: "Q2 2026 export-control activation triggered by domestic stockpile threshold…",
      hash: "ff0033aa9988abccddeeff11",
      passport: {
        articles: [
          { article: "Article 7", status: "compliant", note: "Documented" },
          { article: "Article 8", status: "compliant", note: "Sufficient" },
          { article: "Article 10", status: "gap", note: "Insufficient recycled content evidence" },
        ],
      },
      fpic: { items: [] },
    },

    {
      id: "namibia-2024",
      filename: "Namibia.pdf",
      uploadedAt: "2025-01-03T09:00:00Z",
      textPreview: "Marine phosphate mining blocked due to irreversible ecological uncertainty…",
      hash: "a1b2c3d4e5f6",
      passport: {
        articles: [
          { article: "Article 7", status: "compliant", note: "" },
          { article: "Article 8", status: "compliant", note: "" },
        ],
      },
      fpic: {
        items: [
          { category: "Community veto", text: "Traditional authorities objected to marine extraction", sim: 0.92 }
        ],
      },
    },

    {
      id: "swedish-lithium",
      filename: "swedishlithium.pdf",
      uploadedAt: "2025-01-04T13:00:00Z",
      textPreview: "Saami Parliament veto invoked north of 66°…",
      hash: "deadbeef0099",
      passport: {
        articles: [
          { article: "Article 7", status: "gap", note: "" },
          { article: "Article 8", status: "gap", note: "" },
        ],
      },
      fpic: {
        items: [
          { category: "Land rights", text: "Saami rights conflict cited", sim: 0.94 }
        ],
      },
    },
  ];

  return NextResponse.json({ documents: demoDocuments });
}

