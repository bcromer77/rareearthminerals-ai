"use client";

import { useRouter } from "next/navigation";
import {
  Shield,
  Lock,
  MapPin,
  Clock,
  Layers,
  ArrowRight,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/* ===================================================
   DEMO PROOF PACK INDEX
=================================================== */

type ProofPackIndex = {
  id: string;
  title: string;
  location: string;
  context: "MINING" | "FPIC" | "INFRASTRUCTURE" | "ENERGY" | "ENVIRONMENTAL";
  posture: "Pre-Arbitration" | "Regulator Review" | "Insurance Review";
  timeRange: string;
  status: "Sealed";
};

const PACKS: ProofPackIndex[] = [
  {
    id: "kcc-2024",
    title: "KCC Responsible Supply Chain Due Diligence",
    location: "DRC · Lualaba (Cobalt)",
    context: "FPIC",
    posture: "Pre-Arbitration",
    timeRange: "2024 → 2025",
    status: "Sealed",
  },
  {
    id: "namibia-2024",
    title: "Namibia Marine Phosphate EIA",
    location: "Namibia · Atlantic Coast",
    context: "ENVIRONMENTAL",
    posture: "Regulator Review",
    timeRange: "2024 → 2025",
    status: "Sealed",
  },
  {
    id: "swedish-lithium-2025",
    title: "Sweden Lithium Corridor Brief",
    location: "Sweden · North",
    context: "MINING",
    posture: "Insurance Review",
    timeRange: "2023 → 2025",
    status: "Sealed",
  },
  {
    id: "huayou-2025-h1",
    title: "Huayou Cobalt — Semi-Annual Report",
    location: "Global · Multi-jurisdiction",
    context: "INFRASTRUCTURE",
    posture: "Regulator Review",
    timeRange: "2025 H1",
    status: "Sealed",
  },
];

/* ===================================================
   PAGE
=================================================== */

export default function ProofPacksPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-50">
      {/* HEADER */}
      <header className="border-b border-slate-800/60 bg-[#050a14]">
        <div className="mx-auto max-w-7xl px-6 py-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Proof Packs
              </h1>
              <p className="text-sm text-slate-400 max-w-2xl">
                Cryptographically-sealed evidence bundles containing immutable
                4D spatial–temporal reality objects.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <main className="mx-auto max-w-7xl px-6 py-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {PACKS.map((pack) => (
            <Card
              key={pack.id}
              className="bg-[#050910] border border-slate-800/80 rounded-2xl hover:border-emerald-500/50 transition"
            >
              <CardHeader className="space-y-2">
                <CardTitle className="text-base">
                  {pack.title}
                </CardTitle>

                <div className="flex flex-wrap gap-2 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {pack.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {pack.timeRange}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <Badge className="bg-cyan-600/15 text-cyan-200 border border-cyan-600/25 text-[10px]">
                    {pack.context}
                  </Badge>
                  <Badge className="bg-slate-800/60 text-slate-200 border border-slate-700 text-[10px]">
                    {pack.posture}
                  </Badge>
                  <Badge className="bg-emerald-600/20 text-emerald-200 border border-emerald-600/30 text-[10px] flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    Sealed
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="pt-2 space-y-3">
                <Button
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-slate-900 font-semibold"
                  onClick={() =>
                    router.push(`/proof-packs/${pack.id}/4d`)
                  }
                >
                  Open 4D Reality Object
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <Layers className="w-3.5 h-3.5" />
                  Time-indexed spatial evidence (T0 → T4)
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="pt-6 text-xs text-slate-500 max-w-3xl">
          Proof Packs freeze evidence at a moment in time.
          The associated 4D Reality Object is reproducible from sealed inputs
          and suitable for courts, regulators, insurers, and arbitration panels.
        </div>
      </main>
    </div>
  );
}

