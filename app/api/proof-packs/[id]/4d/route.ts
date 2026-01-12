import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  const frames = [
    { state_id: "T0", as_of: "2024-01-01", image_uri: "/demo/4d-example.jpg", image_hash: "hash_t0_demo_abcdef", evidence_refs: ["e1"] },
    { state_id: "T1", as_of: "2024-04-12", image_uri: "/demo/4d-example.jpg", image_hash: "hash_t1_demo_bcdefa", evidence_refs: ["e1"] },
    { state_id: "T2", as_of: "2024-08-30", image_uri: "/demo/4d-example.jpg", image_hash: "hash_t2_demo_cdefab", evidence_refs: ["e1"] },
    { state_id: "T3", as_of: "2024-11-19", image_uri: "/demo/4d-example.jpg", image_hash: "hash_t3_demo_defabc", evidence_refs: ["e1"] },
    { state_id: "T4", as_of: "2025-01-08", image_uri: "/demo/4d-example.jpg", image_hash: "hash_t4_demo_efabcd", evidence_refs: ["e1"] },
  ] as const;

  const artifact = {
    artifact_id: `4d-${id}`,
    pack_id: id,
    created_at: new Date().toISOString(),
    renderer_version: "demo-0.1",
    input_hash: "input_hash_demo_123",
    manifest_hash: "manifest_hash_demo_456",
    merkle_root: "merkle_root_demo_789",
    anchor: { anchored_to: "none", verification: "verified" },
    frames,
    downloads: {
      exhibit_png_uri: "/demo/4d-example.jpg",
      exhibit_pdf_uri: undefined,
      bundle_zip_uri: undefined,
    },
  };

  return NextResponse.json(artifact);
}

