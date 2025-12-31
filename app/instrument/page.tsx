// app/instrument/page.tsx — PRODUCTION DEMO WITH 4-PDF INTEGRATION

"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Search,
  FileText,
  Loader2,
  Zap,
  Download,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

/* --------------------------------------
   TYPES
--------------------------------------- */
type PassportArticle = { article: string; status: string; note: string };
type FPICItem = { category: string; text: string };
type InsightItem = { type: string; text: string; sim?: number };

type IngestResponse = {
  success: boolean;
  id: string; // vault-demo ID
  message: string;
  preview: string;
  passport?: { articles: PassportArticle[] };
  fpic?: { items: FPICItem[] };
  insights?: InsightItem[];
};

/* --------------------------------------
   STYLE HELPERS
--------------------------------------- */
const statusColour = (status: string) => {
  const s = status.toLowerCase();
  if (s.includes("compliant"))
    return "bg-[#163229] border border-[#2bd58f] text-[#eafcf5]";
  if (s.includes("review"))
    return "bg-[#3a301f] border border-[#e5b96d] text-[#fff7e3]";
  if (s.includes("gap"))
    return "bg-[#3a1f22] border border-[#e37d83] text-[#ffecef]";
  return "bg-[#1a2029] border border-white/10 text-white/70";
};

const fpicCard = `
  rounded-[14px]
  p-5 
  border border-[#a48df0] 
  bg-gradient-to-br from-[#3f3163] to-[#2b2440]
  text-[#f2f5f8]
`;

const insightCard = `
  rounded-[12px]
  p-4
  border border-white/15
  bg-[#202733]
  text-[#f2f5f8]
`;

const insightBadge = (type: string) => (
  <Badge
    className="
      text-[11px] px-2 py-[2px] rounded-full uppercase tracking-wide
      border border-white/20 bg-white/5 text-[#d5dde9]
    "
  >
    {type}
  </Badge>
);

/* --------------------------------------
   MAIN PAGE COMPONENT
--------------------------------------- */

export default function InstrumentPage() {
  const router = useRouter();

  const [file, setFile] = useState<File | null>(null);
  const [activeTab, setActiveTab] = useState<"fpic" | "insights">("fpic");

  const [result, setResult] = useState<{
    status: "idle" | "processing" | "done" | "error";
    message: string;
    id: string | null;
    passport: PassportArticle[];
    fpic: FPICItem[];
    insights: InsightItem[];
    error: string | null;
  }>({
    status: "idle",
    message: "Awaiting file upload.",
    id: null,
    passport: [],
    fpic: [],
    insights: [],
    error: null,
  });

  /* --------------------------------------
     FILE PICKER
  --------------------------------------- */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setActiveTab("fpic");
    setResult({
      status: "idle",
      message: `Ready to analyse ${f.name}`,
      id: null,
      passport: [],
      fpic: [],
      insights: [],
      error: null,
    });
  };

  /* --------------------------------------
     HELPER: SELECT DEMO BUNDLE BASED ON FILENAME
  --------------------------------------- */
  const selectBundleForFile = (f: File): IngestResponse => {
    const name = f.name.toLowerCase();

    // 1) KCC / Glencore Kamoto
    if (
      name.includes("kcc") ||
      name.includes("kamoto") ||
      name.includes("responsible") ||
      name.includes("2024 kcc responsible supply chain".toLowerCase())
    ) {
      return {
        success: true,
        id: "kcc-2024",
        message: "Evidence sealed and KCC route classified.",
        preview: f.name,
        passport: {
          articles: [
            {
              article: "Art. 7 (Raw Materials Source)",
              status: "Compliant",
              note: "Origin traced to designated KCC concession; concession ID and permits documented.",
            },
            {
              article: "Art. 8 (Due Diligence Policy)",
              status: "Review",
              note: "Policy aligns with OECD guidance but monitoring of surrounding ASM areas is described as 'challenging'.",
            },
            {
              article: "Art. 12 (Sustainability Reporting)",
              status: "Gap",
              note: "Scope 3 human-rights and community-impact disclosures are incomplete or aggregated.",
            },
            {
              article: "Art. 39 (Documentation Retention)",
              status: "Compliant",
              note: "Long-term document retention and audit trail processes described in detail.",
            },
          ],
        },
        fpic: {
          items: [
            {
              category: "FPIC Documentation Gap",
              text:
                "The report references engagement with 'local communities' but does not identify Indigenous rights-holders or governance structures by name.",
            },
            {
              category: "ASM Adjacency Risk",
              text:
                "Artisanal and small-scale mining nearby is acknowledged, but without a clear FPIC or remediation framework for affected populations.",
            },
            {
              category: "Grievance Mechanisms",
              text:
                "Grievance channels are listed, yet there is no transparent reporting on frequency, resolution times, or outcomes.",
            },
          ],
        },
        insights: [
          {
            type: "Evidence: Traceability",
            text: "Supply is traceable to a known industrial concession, reducing origin ambiguity for regulators.",
            sim: 0.91,
          },
          {
            type: "Gap: Community Rights",
            text: "Absence of explicit Indigenous governance references creates exposure under EU CSDDD and FPIC-aligned frameworks.",
            sim: 0.89,
          },
          {
            type: "Review: Monitoring Controls",
            text: "The report highlights ongoing monitoring challenges in surrounding ASM zones, indicating a persistent enforcement gap.",
            sim: 0.83,
          },
        ],
      };
    }

    // 2) Huayou Cobalt Semi-Annual 2025
    if (
      name.includes("huayou") ||
      name.includes("cobalt") ||
      name.includes("semiannual") ||
      name.includes("2025semiannualreportofhuayoucobalt".toLowerCase())
    ) {
      return {
        success: true,
        id: "huayou-2025",
        message: "Evidence sealed and export-control risk mapped.",
        preview: f.name,
        passport: {
          articles: [
            {
              article: "Art. 7 (Raw Materials Source)",
              status: "Compliant",
              note: "Sources and upstream entities are described with regional granularity.",
            },
            {
              article: "Art. 8 (Due Diligence Policy)",
              status: "Compliant",
              note: "Comprehensive policy architecture documented, including board oversight and escalation.",
            },
            {
              article: "Art. 12 (Sustainability Reporting)",
              status: "Review",
              note: "Environmental metrics are strong; social impact and stakeholder engagement reporting is thinner.",
            },
            {
              article: "Art. 39 (Documentation Retention)",
              status: "Compliant",
              note: "Internal document retention and audit processes are clearly specified.",
            },
          ],
        },
        fpic: {
          items: [
            {
              category: "FPIC Relevance",
              text:
                "Operations described are not positioned in FPIC-heavy jurisdictions, so Indigenous rights frameworks are treated as out-of-scope rather than explicitly addressed.",
            },
          ],
        },
        insights: [
          {
            type: "Evidence: Export Control",
            text:
              "An export-control clause ties outbound flows to domestic inventory and strategic thresholds, creating a clear choke point for EU buyers.",
            sim: 0.93,
          },
          {
            type: "Review: Stakeholder Engagement",
            text:
              "Stakeholder and affected-community reporting is comparatively light versus financial detail, suggesting a disclosure gap.",
            sim: 0.81,
          },
          {
            type: "Evidence: Governance",
            text:
              "Board-level sustainability committees and risk oversight structures are explicitly referenced, supporting governance claims.",
            sim: 0.78,
          },
        ],
      };
    }

    // 3) Namibia Marine Phosphate (numeric name / phosphate keyword)
    if (
      name.includes("phosphate") ||
      name.includes("namibia") ||
      name.includes("170418576") // your uploaded numeric file
    ) {
      return {
        success: true,
        id: "namibia-phosphate",
        message: "Evidence sealed and marine mining risk mapped.",
        preview: f.name,
        passport: {
          articles: [
            {
              article: "Art. 7 (Raw Materials Source)",
              status: "Review",
              note: "Geological origin and offshore block are identified, but end-to-end chain documentation is incomplete.",
            },
            {
              article: "Art. 8 (Due Diligence Policy)",
              status: "Gap",
              note: "Due diligence is framed around technical feasibility rather than rights-holders or long-term ecological impact.",
            },
            {
              article: "Art. 12 (Sustainability Reporting)",
              status: "Gap",
              note: "Marine biodiversity and long-term seabed impact are not reported in a way aligned with EU expectations.",
            },
            {
              article: "Art. 39 (Documentation Retention)",
              status: "Review",
              note: "Project documents are referenced but not clearly tied to a retention policy or audit trail.",
            },
          ],
        },
        fpic: {
          items: [
            {
              category: "Environmental Termination Risk",
              text:
                "The document leans heavily on technical and economic justification, with limited treatment of long-term environmental risk and social licence.",
            },
          ],
        },
        insights: [
          {
            type: "Gap: Ecological Safeguards",
            text:
              "Seabed disturbance and marine ecosystem impact are under-described given the severity of potential harm.",
            sim: 0.9,
          },
          {
            type: "Review: Stakeholder Mapping",
            text:
              "Stakeholder mapping appears to prioritise regulators and investors over affected coastal communities.",
            sim: 0.78,
          },
        ],
      };
    }

    // 4) Talga Swedish Lithium EIA / CATL Prospectus (other numeric / catl)
    if (
      name.includes("talga") ||
      name.includes("eia") ||
      name.includes("swedish") ||
      name.includes("9of2dqw816") || // other uploaded numeric file
      name.includes("catl")
    ) {
      return {
        success: true,
        id: name.includes("catl") ? "catl-2025" : "talga-2022",
        message: "Evidence sealed and route classified.",
        preview: f.name,
        passport: {
          articles: [
            {
              article: "Art. 7 (Raw Materials Source)",
              status: "Compliant",
              note: "Supply origins and processing steps are clearly broken down by asset and geography.",
            },
            {
              article: "Art. 8 (Due Diligence Policy)",
              status: "Compliant",
              note: "Due diligence processes, escalation paths, and audit cycles are explicitly documented.",
            },
            {
              article: "Art. 12 (Sustainability Reporting)",
              status: "Review",
              note: "Sustainability metrics are strong; community impacts and just-transition elements could be expanded.",
            },
            {
              article: "Art. 39 (Documentation Retention)",
              status: "Compliant",
              note: "Long-term retention, external assurance, and auditability are all described.",
            },
          ],
        },
        fpic: {
          items: name.includes("talga")
            ? [
                {
                  category: "Indigenous Veto Risk",
                  text:
                    "The project area intersects with territories where Saami governance structures have asserted veto rights under national law.",
                },
              ]
            : [],
        },
        insights: [
          {
            type: "Evidence: Compliant",
            text:
              "Supply-chain structure, audit references, and lifecycle disclosures position this route as a leading candidate for compliance-focused buyers.",
            sim: 0.9,
          },
          {
            type: "Review: Residual Social Risk",
            text:
              "While governance and traceability are robust, long-horizon social or labour-risk disclosures remain high level.",
            sim: 0.8,
          },
        ],
      };
    }

    // 5) Fallback generic bundle
    return {
      success: true,
      id: "generic-demo",
      message: "Evidence sealed and mapped in demo mode.",
      preview: f.name,
      passport: {
        articles: [
          {
            article: "Art. 7 (Raw Materials Source)",
            status: "Review",
            note: "Origin and upstream entities partially described; additional documentation required.",
          },
          {
            article: "Art. 8 (Due Diligence Policy)",
            status: "Review",
            note: "Due diligence structure exists but implementation evidence is thin.",
          },
        ],
      },
      fpic: {
        items: [],
      },
      insights: [
        {
          type: "Review: Documentation",
          text:
            "The document provides some evidence of controls, but does not yet meet a regulator-ready evidential standard.",
          sim: 0.75,
        },
      ],
    };
  };

  /* --------------------------------------
     INGESTION SIMULATION (DEMO MODE)
  --------------------------------------- */
  const handleUpload = async () => {
    if (!file) return;

    // Step 1
    setResult({
      status: "processing",
      message: "1/3: Hashing, Sealing & Ingestion...",
      id: null,
      passport: [],
      fpic: [],
      insights: [],
      error: null,
    });

    // Step 2
    setTimeout(
      () =>
        setResult((prev) => ({
          ...prev,
          message: "2/3: Mapping EU Regulatory Articles...",
        })),
      800
    );

    // Step 3
    setTimeout(
      () =>
        setResult((prev) => ({
          ...prev,
          message: "3/3: Extracting Clause-Level FPIC & Risk Signals...",
        })),
      1600
    );

    // Final simulated response: choose bundle based on filename
    setTimeout(() => {
      const data = selectBundleForFile(file);

      setResult({
        status: "done",
        message: data.message,
        id: data.id,
        passport: data.passport?.articles || [],
        fpic: data.fpic?.items || [],
        insights: data.insights || [],
        error: null,
      });
    }, 2200);
  };

  /* --------------------------------------
     RESET
  --------------------------------------- */
  const reset = () => {
    setFile(null);
    setActiveTab("fpic");
    setResult({
      status: "idle",
      message: "Awaiting file upload.",
      id: null,
      passport: [],
      fpic: [],
      insights: [],
      error: null,
    });
  };

  const isProcessing = result.status === "processing";
  const isDone = result.status === "done";

  const compliantCount = result.passport.filter((a) =>
    a.status.toLowerCase().includes("compliant")
  ).length;
  const gapCount = result.passport.filter((a) =>
    a.status.toLowerCase().includes("gap")
  ).length;
  const totalArticles = result.passport.length;

  const weightedScore =
    totalArticles > 0
      ? Math.round(
          ((compliantCount * 2 +
            (totalArticles - gapCount) * 1) /
            (totalArticles * 2 + result.fpic.length || 1)) *
            100 *
            0.9
        ) + 10
      : 86;

  /* --------------------------------------
     UI
  --------------------------------------- */

  return (
    <div className="min-h-screen bg-[#12171f] text-[#f2f5f8]">
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1.6fr]">
          {/* LEFT PANEL — FILE INGEST */}
          <section className="space-y-5">
            <Card className="border-white/10 bg-[#1a2029] rounded-[16px] shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  Agentic Ingestion & Evidential Mapping
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* FILE PICKER */}
                <label className="block cursor-pointer rounded-[14px] border border-dashed border-white/15 bg-[#202733] p-8 text-center hover:border-[#2bd58f] transition">
                  <div className="space-y-3">
                    <div className="w-12 h-12 mx-auto rounded-full bg-[#2bd58f]/15 border border-[#2bd58f]/40 flex items-center justify-center">
                      <FileText className="w-6 h-6 text-[#2bd58f]" />
                    </div>
                    <p className="text-sm text-[#e4e8ee]">
                      Drop your supplier PDF here
                    </p>
                    <p className="text-xs text-[#9aa7b8]">
                      Technical reports · ESG policies · FPIC material
                    </p>
                  </div>
                  <Input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </label>

                {file && (
                  <div className="flex justify-between px-4 py-2 bg-[#202733] rounded-lg text-xs text-[#d0d7e2]">
                    <span className="truncate">{file.name}</span>
                    <button
                      onClick={() => setFile(null)}
                      className="text-[#9aa7b8] hover:text-white"
                    >
                      Remove
                    </button>
                  </div>
                )}

                {/* ANALYSE BUTTON */}
                <Button
                  onClick={handleUpload}
                  disabled={!file || isProcessing}
                  className="w-full bg-[#2bd58f] text-black font-semibold py-2.5 rounded-[12px] hover:bg-[#38e6a2] disabled:opacity-50"
                >
                  {isProcessing ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{result.message}</span>
                    </div>
                  ) : (
                    "Analyse & Seal Evidence"
                  )}
                </Button>

                {/* FEEDBACK */}
                {isDone && (
                  <div className="p-3 rounded-lg bg-[#2bd58f]/10 border border-[#2bd58f]/40 text-[#c9ffe7] text-xs">
                    {result.message} • Sealed as{" "}
                    <span className="font-mono">{result.id}</span>
                  </div>
                )}

                {result.error && (
                  <div className="p-3 rounded-lg bg-[#e37d83]/15 border border-[#e37d83]/40 text-[#ffd7dc] text-xs">
                    {result.error}
                  </div>
                )}

                <Button
                  variant="outline"
                  size="sm"
                  onClick={reset}
                  className="border-white/20 text-[#9aa7b8] hover:text-white rounded-[10px]"
                >
                  Reset
                </Button>
              </CardContent>
            </Card>
          </section>

          {/* RIGHT PANEL — ANALYSIS */}
          <section className="space-y-6">
            {/* EGS CARD */}
            {isDone && (
              <Card className="rounded-[16px] bg-[#132019] border border-[#2bd58f]/50 p-5 shadow">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-[#2bd58f]">
                    Evidence Gravity Score (EGS)
                  </h3>
                  <span className="text-3xl font-extrabold text-[#baffdd]">
                    {weightedScore}
                  </span>
                </div>
                <p className="text-xs text-[#9aa7b8]">
                  Weighted across compliance articles, FPIC risk, and
                  traceability signals.
                </p>
              </Card>
            )}

            {/* ARTICLE MAPPING */}
            {isDone && (
              <Card className="bg-[#1a2029] border-white/10 rounded-[16px] shadow">
                <CardHeader>
                  <CardTitle className="text-lg">
                    Structured Compliance Mapping
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {result.passport.map((a, i) => (
                      <div
                        key={i}
                        className={`${statusColour(a.status)} rounded-[12px] p-4`}
                      >
                        <div className="font-semibold text-sm mb-1">
                          {a.article}
                        </div>
                        <p className="text-xs">{a.note}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* TAB BLOCK: FPIC + INSIGHTS */}
            {isDone && (
              <Card className="bg-[#1a2029] border-white/10 rounded-[16px] shadow">
                <CardHeader className="pb-3">
                  <div className="flex gap-3 border-b border-white/10 pb-3">
                    <Button
                      onClick={() => setActiveTab("fpic")}
                      className={`text-sm font-semibold rounded-full px-4 py-2 ${
                        activeTab === "fpic"
                          ? "bg-[#a48df0]/20 text-[#a48df0] border border-[#a48df0]/50"
                          : "text-[#9aa7b8]"
                      }`}
                      variant="ghost"
                    >
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      FPIC Signals
                    </Button>

                    <Button
                      onClick={() => setActiveTab("insights")}
                      className={`text-sm font-semibold rounded-full px-4 py-2 ${
                        activeTab === "insights"
                          ? "bg-[#e5b96d]/20 text-[#e5b96d] border border-[#e5b96d]/50"
                          : "text-[#9aa7b8]"
                      }`}
                      variant="ghost"
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Evidential Traceability
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="max-h-96 overflow-y-auto space-y-4">
                  {activeTab === "fpic" &&
                    result.fpic.map((item, i) => (
                      <div key={i} className={fpicCard}>
                        <Badge className="mb-2 bg-[#a48df0]/30 border border-[#a48df0]/50 text-white text-[10px]">
                          {item.category}
                        </Badge>
                        <p className="text-sm">{item.text}</p>
                      </div>
                    ))}

                  {activeTab === "insights" &&
                    result.insights.map((ins, i) => (
                      <div key={i} className={insightCard}>
                        <div className="flex justify-between mb-1">
                          {insightBadge(ins.type)}
                          {ins.sim !== undefined && (
                            <span className="text-[11px] text-[#9aa7b8]">
                              relevance {(ins.sim * 100).toFixed(0)}%
                            </span>
                          )}
                        </div>
                        <p className="text-sm">{ins.text}</p>
                      </div>
                    ))}
                </CardContent>

                <div className="p-6 border-t border-white/10 flex justify-between mt-4">
                  <Button
                    onClick={() =>
                      result.id && router.push(`/vault-demo/${result.id}`)
                    }
                    className="bg-[#2bd58f] text-black font-semibold rounded-[10px] hover:bg-[#38e6a2] flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    View Permanent Vault Record
                  </Button>

                  <Button
                    onClick={() => router.push("/search")}
                    className="bg-[#e5b96d] text-black font-bold hover:bg-[#ffc98a] rounded-[10px] flex items-center gap-2"
                  >
                    <Search className="w-4 h-4" />
                    Run Agentic Risk Scan
                  </Button>
                </div>
              </Card>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

