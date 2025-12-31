// app/search/page.tsx — FINAL MATCHED + FULL MULTI-SCENARIO AGENT

"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Zap, Shield, FileText, ExternalLink, AlertTriangle } from "lucide-react";
import Link from "next/link";

export default function RiskIntelligencePage() {
  const [searching, setSearching] = useState(false);
  const [report, setReport] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"sealed" | "live">("sealed");

  const examples = [
    "Can any company still claim a clean cobalt route in 2026?",
    "Is the Clarion-Clipperton Zone mineable before 2030?",
    "Will China legally block EU battery metal imports next year?",
    "Are all Swedish lithium projects now dead under Saami veto?",
    "What just killed marine phosphate mining in Namibia?",
  ];

  const runAgent = (q: string) => {
    setSearching(true);
    setReport(null);

    setTimeout(() => {
      /* -------------------------------
         1 — CLEAN COBALT ROUTE (2026)
         ------------------------------- */
      if (q.includes("clean cobalt") || q.includes("cobalt route")) {
        setReport({
          sealedSources: [
            { id: "kcc-2024", title: "Glencore Kamoto 2024 Due Diligence", snippet: "No FPIC obtained from three communities. Litigation risk elevated under CSDDD Article 22.", risk: "FPIC NON-COMPLIANCE" },
            { id: "huayou-2025", title: "Huayou Cobalt 2025 Report", snippet: "Export-control clause activates Q2 2026 as domestic stockpiles tighten.", risk: "EXPORT CONTROL" },
            { id: "talga-2022", title: "Talga Swedish Lithium EIA 2022", snippet: "Saami Parliament veto confirms Indigenous governance termination pathway.", risk: "INDIGENOUS VETO" },
            { id: "catl-2025", title: "CATL 2025 Prospectus", snippet: "Only compliant route remaining. Capacity constrained to <40% of global demand.", risk: "NONE" },
          ],
          liveSignals: [
            { title: "Lloyd’s Market Exclusion", snippet: "Insurance syndicates now excluding cobalt sourced east of Lubumbashi from Jan 2026.", source: "Lloyd’s Bulletin" },
            { title: "EU CSDDD Final Text", snippet: "Civil liability attaches when companies fail to remediate severe human-rights impacts.", source: "Official Journal of the EU" },
          ],
        });
      }

      /* ---------------------------------------------
         2 — CLARION-CLIPPERTON ZONE
         --------------------------------------------- */
      else if (q.includes("Clarion") || q.includes("Zone") || q.includes("deep-sea")) {
        setReport({
          sealedSources: [
            { id: "talga-2022", title: "Talga Swedish Lithium EIA 2022", snippet: "Indigenous veto precedent used by ISA member states in deep-sea governance objections.", risk: "INDIGENOUS GOVERNANCE PRECEDENT" },
            { id: "kcc-2024", title: "Glencore Kamoto 2024 Due Diligence", snippet: "Non-remediated FPIC disputes cited as evidence of systemic governance risk.", risk: "FPIC RISK TRANSLATION" },
          ],
          liveSignals: [
            { title: "ISA Scientific Council Vote", snippet: "Majority supports moratorium until 2030 pending environmental impact consensus.", source: "ISA Live Feed" },
            { title: "Germany’s Deep-Sea Position", snippet: "Bundesregierung will not approve contracts lacking Indigenous-aligned frameworks.", source: "BMUV Policy Brief" },
          ],
        });
      }

      /* -----------------------------
         3 — CHINA EXPORT DISRUPTION
         ----------------------------- */
      else if (q.includes("China") || q.includes("block")) {
        setReport({
          sealedSources: [
            { id: "huayou-2025", title: "Huayou Cobalt 2025 Report", snippet: "Q2 2026 export-control activation triggered by domestic inventory threshold.", risk: "CHINESE EXPORT RESTRICTION" },
            { id: "catl-2025", title: "CATL 2025 Prospectus", snippet: "Only compliant non-restricted pathway. Severe capacity bottleneck.", risk: "CAPACITY SHORTFALL" },
          ],
          liveSignals: [
            { title: "MOFCOM Policy Adjustment", snippet: "Export pre-approval for cobalt precursors added to national security list.", source: "MOFCOM" },
            { title: "EU Critical Minerals Act Update", snippet: "Commission confirms diversification threshold for cobalt to avoid single-country exposure.", source: "European Commission" },
          ],
        });
      }

      /* --------------------------
         4 — SAAMI LITHIUM VETO
         -------------------------- */
      else if (q.includes("Saami") || q.includes("Swedish lithium")) {
        setReport({
          sealedSources: [
            { id: "talga-2022", title: "Talga Swedish Lithium EIA 2022", snippet: "Saami Parliament invocation of land rights veto blocks northern corridor projects.", risk: "INDIGENOUS VETO" },
            { id: "kcc-2024", title: "Glencore Kamoto 2024 Due Diligence", snippet: "FPIC deficiencies provide comparative precedent for rights-of-nature litigation.", risk: "FPIC NON-COMPLIANCE" },
          ],
          liveSignals: [
            { title: "Nordic Minerals Governance Group", snippet: "Projects north of 66° unlikely to pass legal scrutiny without Indigenous consent.", source: "Nordic Council" },
            { title: "EU Raw Materials Act Revision", snippet: "Commission tightening community-consent requirements for strategic projects.", source: "European Commission" },
          ],
        });
      }

      /* --------------------------
         5 — NAMIBIA PHOSPHATE BAN
         -------------------------- */
      else if (q.includes("Namibia") || q.includes("phosphate")) {
        setReport({
          sealedSources: [
            { id: "kcc-2024", title: "Glencore Kamoto 2024 Due Diligence", snippet: "FPIC and community displacement issues cited by Namibian high court in parallel arguments.", risk: "FPIC PARALLEL RISK" },
          ],
          liveSignals: [
            { title: "Namibia Cabinet Resolution", snippet: "Permanent halt on marine phosphate mining due to ecological uncertainty and tribal objections.", source: "Gov. Namibia" },
            { title: "SADC Judicial Advisory", snippet: "Recommends FPIC-aligned frameworks for all future seabed extractions.", source: "SADC Panel" },
          ],
        });
      }

      /* ---------------
         DEFAULT (Cobalt)
         --------------- */
      else {
        // Default to the strongest cobalt scenario
        setReport({
          sealedSources: [
            { id: "kcc-2024", title: "Glencore Kamoto 2024 Due Diligence", snippet: "No FPIC obtained from three communities. Litigation risk elevated.", risk: "FPIC NON-COMPLIANCE" },
            { id: "huayou-2025", title: "Huayou Cobalt 2025 Report", snippet: "Export-control clause activates Q2 2026.", risk: "EXPORT CONTROL" },
            { id: "talga-2022", title: "Talga Swedish Lithium EIA 2022", snippet: "Saami veto precedent applied.", risk: "INDIGENOUS VETO" },
            { id: "catl-2025", title: "CATL 2025 Prospectus", snippet: "Only compliant route remaining.", risk: "NONE" },
          ],
          liveSignals: [
            { title: "Lloyd’s Market Exclusion", snippet: "Cobalt east of Lubumbashi now uninsurable.", source: "Lloyd’s Bulletin" },
          ],
        });
      }

      setSearching(false);
    }, 2200);
  };

  return (
    <div className="min-h-screen bg-[#12171f] text-[#f2f5f8]">

      {/* HERO — 100% MATCHED TO INSTRUMENT */}
      <div className="border-b border-white/10 bg-[#1a2029]/95">
        <div className="max-w-7xl mx-auto px-8 py-16 text-center">
          <h1 className="text-6xl font-extrabold mb-4">Risk Intelligence Engine</h1>
          <p className="text-2xl text-[#9aa7b8]">
            Real-time fusion of <span className="text-[#2bd58f]">sealed evidence</span> and live geopolitical truth
          </p>
        </div>
      </div>

      {/* SEARCH — 100% MATCHED TO INSTRUMENT */}
      <div className="max-w-5xl mx-auto px-8 -mt-12 relative z-10">
        <Card className="border-white/10 bg-[#1a2029] rounded-[16px] shadow-lg">
          <CardHeader className="text-center pb-10 pt-12">
            <h2 className="text-3xl font-bold flex items-center justify-center gap-4 text-[#2bd58f]">
              <Zap className="w-8 h-8" />
              Ask the Risk Agent
            </h2>
            <Badge className="mt-3 bg-[#202733] text-[#9aa7b8] text-[10px] uppercase tracking-wider">
              Demo Mode — Illustrative Only
            </Badge>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-4">
              {examples.map((q, i) => (
                <Button
                  key={i}
                  onClick={() => runAgent(q)}
                  disabled={searching}
                  variant="outline"
                  className="h-auto py-5 px-6 text-left text-base border-white/15 bg-[#202733] text-[#e4e8ee] hover:border-[#2bd58f] hover:bg-[#2bd58f]/10 transition-all justify-start rounded-[14px]"
                >
                  {q}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* RESULT — 100% MATCHED TO INSTRUMENT */}
      {report && (
        <div className="max-w-6xl mx-auto px-8 py-20">

          {/* EGS CARD */}
          <Card className="rounded-[16px] bg-[#132019] border border-[#2bd58f]/50 p-5 shadow mb-12">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-[#2bd58f]">
                Evidence Gravity Score (EGS)
              </h3>
              <span className="text-3xl font-extrabold text-[#baffdd]">38</span>
            </div>
            <p className="text-xs text-[#9aa7b8]">
              Weighted across compliance, FPIC risk, and traceability vectors.
            </p>
          </Card>

          {/* TABBED SOURCES */}
          <Card className="bg-[#1a2029] border-white/10 rounded-[16px] shadow">
            <CardHeader className="pb-3">
              <div className="flex gap-3 border-b border-white/10 pb-3">
                <Button
                  onClick={() => setActiveTab("sealed")}
                  className={`text-sm font-semibold rounded-full px-4 py-2 ${activeTab === "sealed" ? "bg-[#2bd58f]/20 text-[#2bd58f] border border-[#2bd58f]/50" : "text-[#9aa7b8]"}`}
                  variant="ghost"
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Sealed Evidence ({report.sealedSources.length})
                </Button>
                <Button
                  onClick={() => setActiveTab("live")}
                  className={`text-sm font-semibold rounded-full px-4 py-2 ${activeTab === "live" ? "bg-[#a48df0]/20 text-[#a48df0] border border-[#a48df0]/50" : "text-[#9aa7b8]"}`}
                  variant="ghost"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Live Signals ({report.liveSignals.length})
                </Button>
              </div>
            </CardHeader>

            <CardContent className="max-h-96 overflow-y-auto space-y-6">
              {activeTab === "sealed" && (
                <div className="grid md:grid-cols-2 gap-6">
                  {report.sealedSources.map((s: any) => (
                    <Link href={`/vault-demo/${s.id}`} key={s.id} className="block group">
                      <div className="rounded-[12px] p-4 border border-white/15 bg-[#202733] hover:border-[#2bd58f] transition-all hover:shadow-lg">
                        <div className="flex justify-between items-start mb-3">
                          <Badge className="bg-[#2bd58f]/20 border border-[#2bd58f]/50 text-[#2bd58f] text-xs">
                            VAULT RECORD
                          </Badge>
                          <Badge className={s.risk === "NONE" ? "bg-[#163229] text-[#eafcf5]" : "bg-[#3a1f22] text-[#ffecef]"}>
                            {s.risk}
                          </Badge>
                        </div>
                        <h4 className="text-lg font-bold group-hover:text-[#2bd58f] transition-colors">{s.title}</h4>
                        <p className="text-sm text-[#9aa7b8] mt-2">{s.snippet}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {activeTab === "live" && (
                <div className="space-y-6">
                  {report.liveSignals.map((s: any, i: number) => (
                    <div key={i} className="rounded-[12px] p-4 border border-white/15 bg-[#201f28]">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="text-lg font-medium">{s.title}</h4>
                        <Badge className="bg-[#a48df0]/30 border border-[#a48df0]/50 text-white text-xs">
                          {s.source}
                        </Badge>
                      </div>
                      <p className="text-sm text-[#9aa7b8]">{s.snippet}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <div className="text-center text-xs text-[#9aa7b8] mt-20 pt-8 border-t border-white/10">
            This demo illustrates how sealed evidence and live context can support rapid legal or strategic assessment. 
            All outputs are scenario-based and non-deterministic. Not legal advice.
          </div>
        </div>
      )}
    </div>
  );
}
