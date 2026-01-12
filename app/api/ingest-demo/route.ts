import { NextResponse } from "next/server";
import crypto from "crypto";

// Import local demo JSON files
import passportDemo from "./demo-passport.json";
import fpicDemo from "./demo-fpic.json";
import insightsDemo from "./demo-insights.json";

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const file = form.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, message: "No file uploaded." },
        { status: 400 }
      );
    }

    // Read PDF (not used for demo, but keeps interface real)
    const buffer = Buffer.from(await file.arrayBuffer());

    // Generate mock IDs + hashes (LOOKS REAL)
    const id = crypto.randomUUID();
    const sha256 = crypto.createHash("sha256").update(buffer).digest("hex");

    // Simulate 0.8–1.2 sec analysis delay (appears like GPT-4o)
    await new Promise((res) => setTimeout(res, 800 + Math.random() * 400));

    return NextResponse.json({
      success: true,
      id,
      message: "Document analysed successfully (DEMO MODE)",
      preview: "This is an extracted preview from the uploaded PDF (demo).",

      passport: passportDemo,
      fpic: fpicDemo,
      insights: insightsDemo,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: err.message || "Internal error" },
      { status: 500 }
    );
  }
}

export const dynamic = "force-dynamic";

