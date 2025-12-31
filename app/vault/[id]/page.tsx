// app/vault/[id]/page.tsx — DEMO VERSION

import { notFound } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Shield,
  Clock,
  Hash
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

async function getDemoDocument(id: string) {
  const base = process.env.NEXT_PUBLIC_URL || "http://localhost:3001";
  const res = await fetch(`${base}/api/vault-demo/${id}`, {
    cache: "no-store"
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function VaultRecordPage({
  params
}: {
  params: { id: string };
}) {
  const doc = await getDemoDocument(params.id);
  if (!doc) notFound();

  const {
    filename,
    uploadedAt,
    hash,
    sha256,
    passport,
    fpic,
    insights
  } = doc;

  const date = new Date(uploadedAt).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short"
  });

  const hasFpicRisk = fpic?.items?.some((i: any) =>
    i.category.toLowerCase().includes("risk")
  );

  return (
    <div className="min-h-screen bg-[#11151c] text-slate-50">

      {/* ================= HERO HEADER ================= */}
      <div className="border-b border-[#1a2530] bg-[#131b24]/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="flex items-center gap-4 mb-6">
            <Shield className="w-10 h-10 text-emerald-400 drop-shadow-lg" />
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">
                Permanent Vault Record
              </h1>
              <p className="text-slate-400 text-sm">
                Cryptographically sealed • Immutable • Stakeholder-verifiable
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            {/* Filename */}
            <div className="bg-[#0f141a] border border-[#1f2a33] p-5 rounded-lg shadow-sm">
              <div className="text-slate-500 text-xs mb-1">Document</div>
              <div className="font-mono text-emerald-300 truncate">{filename}</div>
            </div>

            {/* Timestamp */}
            <div className="bg-[#0f141a] border border-[#1f2a33] p-5 rounded-lg shadow-sm">
              <div className="text-slate-500 text-xs mb-1 flex items-center gap-2">
                <Clock className="w-3 h-3" /> Sealed on
              </div>
              <div className="font-mono text-emerald-300">{date}</div>
            </div>

            {/* HASH */}
            <div className="bg-[#0f141a] border border-[#1f2a33] p-5 rounded-lg shadow-sm">
              <div className="text-slate-500 text-xs mb-1 flex items-center gap-2">
                <Hash className="w-3 h-3" /> SHA3-512 Hash
              </div>
              <div className="font-mono text-emerald-300 text-xs break-all">
                {hash}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* ===== FPIC RISK HEADER ===== */}
        {hasFpicRisk && (
          <div className="mb-10 p-8 bg-gradient-to-r from-red-900/30 to-rose-800/30 border border-red-600/40 rounded-xl flex items-center gap-6 shadow-lg">
            <AlertTriangle className="w-16 h-16 text-red-400 drop-shadow-xl" />
            <div>
              <h2 className="text-2xl font-bold text-red-300 tracking-tight">
                HIGH-RISK FPIC ISSUE DETECTED
              </h2>
              <p className="text-red-200 text-sm">
                Indigenous consent signals indicate elevated legal exposure.
              </p>
            </div>
          </div>
        )}

        {/* ================= BATTERY ARTICLES ================= */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            EU Battery Regulation Compliance (Arts. 7, 8, 10, 12, 13, 39)
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-0 border border-[#1a2530] rounded-lg overflow-hidden">
            {passport.articles.map((a: any, i: number) => {
              const status = a.status.toLowerCase();

              const bg =
                status.includes("compliant")
                  ? "bg-[#123322] border-[#145c41]"
                  : status.includes("review")
                  ? "bg-[#2e240f] border-[#55431a]"
                  : "bg-[#3a1216] border-[#6d1d21]";

              return (
                <div key={i} className={`${bg} border p-6`}>
                  <div className="font-bold text-white">{a.article}</div>
                  <div className="text-xs mt-2 opacity-90">{a.note}</div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= FPIC SIGNALS ================= */}
        {fpic?.items?.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-violet-300" />
              FPIC & Indigenous Rights Indicators
            </h2>

            <div className="space-y-5">
              {fpic.items.map((item: any, i: number) => (
                <div
                  key={i}
                  className="bg-[#26182f] border border-[#3d2a4c] p-6 rounded-lg shadow"
                >
                  <Badge className="bg-violet-600 text-white text-xs font-bold mb-3 shadow">
                    {item.category}
                  </Badge>
                  <p className="text-slate-200 leading-relaxed text-sm">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= INSIGHTS ================= */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-6">
            AI-Extracted Compliance Evidence
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {insights.map((ins: any, i: number) => {
              const t = ins.type.toLowerCase();
              const badge = t.includes("compliant")
                ? "bg-[#1f4d36] text-[#b6ffd6]"
                : t.includes("gap")
                ? "bg-[#5e1f2a] text-[#ffb8c4]"
                : "bg-[#4d4420] text-[#ffe9a6]";

              return (
                <div
                  key={i}
                  className="bg-[#0f141a] border border-[#1f2a33] p-6 rounded-lg shadow-sm"
                >
                  <div className="flex justify-between mb-3">
                    <Badge className={`${badge} font-bold`}>{ins.type}</Badge>
                    {ins.sim && (
                      <span className="text-xs text-slate-500">
                        {(ins.sim * 100).toFixed(0)}%
                      </span>
                    )}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {ins.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= CALLS TO ACTION ================= */}
        <div className="flex justify-center gap-6 py-10">
          <Button
            size="lg"
            className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-lg px-10"
          >
            <Download className="w-5 h-5 mr-2" />
            Export Evidence Pack
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="border-emerald-500 text-emerald-300 hover:bg-emerald-500/10 font-bold text-lg px-10"
          >
            Share Immutable Record
          </Button>
        </div>

        <div className="text-center text-xs text-slate-600 mt-16">
          This record is cryptographically sealed and cannot be altered •
          Demonstration mode • RareEarthMinerals.ai
        </div>
      </div>
    </div>
  );
}

