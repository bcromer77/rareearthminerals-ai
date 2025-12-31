"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  AlertCircle, // Used
  CheckCircle2, // Used
  X, // Used
  Shield,
  Lock, // Used
  Search, // Used
  Layers, // Used
  ArrowRight, // Used
} from "lucide-react";

/* ===================================================
   DATA MODELS
=================================================== */

type Article = { article: string; status: string; note?: string };

type Stakeholder =
  | "Internal"
  | "Indigenous"
  | "Regulator"
  | "Insurer"
  | "NGO"
  | "Financier"
  | "FA";

type AccessEvent = {
  timestamp: string;
  ip: string;
  geo: string;
  stakeholder: Stakeholder;
  action: "VIEW" | "DOWNLOAD" | "COMMENT" | "SIGN";
};

type CorridorKey = 
  | "drc"
  | "china"
  | "namibia"
  | "sweden_saami"
  | "china_catl"
  | "sweden_talga";

type VaultDoc = {
  id: string;
  filename: string;
  corridor: string;
  corridorKey: CorridorKey;
  uploadedAt: string;
  hash: string;
  textPreview: string;
  passport: { articles: Article[] };
  fpic: { items: { category: string; text: string }[] };
  geopolitics: string;
  accessLog: AccessEvent[];
};

type Participant = {
  id: string;
  name: string;
  role: string;
  stakeholder: Stakeholder;
  location: string;
  firstSeen: string;
};


/* ===================================================
   DEMO DATA
=================================================== */

const DEMO_DOCS: VaultDoc[] = [
  {
    id: "kcc-2024",
    filename:
      "2024-KCC-Responsible-Supply-Chain-Due-Diligence-Report.pdf",
    corridor: "DRC · Lualaba (Cobalt)",
    corridorKey: "drc",
    uploadedAt: "2025-01-01",
    hash: "a1c9f2e3f4b6d8e7",
    textPreview:
      "Due-diligence gaps identified in FPIC documentation. ASM adjacency risk unresolved. Community engagement protocols incomplete.",
    passport: {
      articles: [
        { article: "Art. 7", status: "gap" },
        { article: "Art. 8", status: "needs review" },
        { article: "Art. 10", status: "compliant" },
      ],
    },
    fpic: {
      items: [
        { category: "FPIC", text: "community dispute unresolved" },
        { category: "Indigenous Rights", text: "consultation missing" },
      ],
    },
    geopolitics:
      "Election-year pressure on cobalt royalties; militia presence within 50 km of concession.",
    accessLog: [
      {
        timestamp: "2025-01-07 14:22 UTC",
        ip: "92.11.44.10",
        geo: "Dublin, IE",
        stakeholder: "Internal",
        action: "VIEW",
      },
      {
        timestamp: "2025-01-07 18:10 UTC",
        ip: "154.73.21.8",
        geo: "Kolwezi, CD",
        stakeholder: "Indigenous",
        action: "VIEW",
      },
      {
        timestamp: "2025-01-08 09:02 UTC",
        ip: "35.198.99.12",
        geo: "Frankfurt, DE",
        stakeholder: "FA",
        action: "DOWNLOAD",
      },
    ],
  },
  {
    id: "namibia-2024",
    filename: "Namibia-Marine-Phosphate-Environment-Impact-Assessment.pdf",
    corridor: "Namibia · Atlantic Coast (Marine Phosphate)",
    corridorKey: "namibia",
    uploadedAt: "2025-02-01",
    hash: "ee4411bb7722cc99",
    textPreview:
      "Marine phosphate moratorium — ecological uncertainty and coastal community objections.",
    passport: {
      articles: [
        { article: "Art. 7", status: "needs review" },
        { article: "Art. 8", status: "needs review" },
        { article: "Art. 10", status: "gap" },
      ],
    },
    fpic: {
      items: [
        {
          category: "FPIC",
          text: "coastal community consent not obtained",
        },
      ],
    },
    geopolitics:
      "Presidential election Q3 2025; environmental NGO coalition gaining traction.",
    accessLog: [
      {
        timestamp: "2025-02-01 10:00 UTC",
        ip: "41.182.23.45",
        geo: "Windhoek, NA",
        stakeholder: "Regulator",
        action: "VIEW",
      },
      {
        timestamp: "2025-02-01 16:30 UTC",
        ip: "41.182.67.89",
        geo: "Swakopmund, NA",
        stakeholder: "Indigenous",
        action: "VIEW",
      },
    ],
  },
  {
    id: "sweden-talga-2025",
    filename: "Talga-Resource-Declaration-2025.pdf",
    corridor: "Sweden · North (Graphite)",
    corridorKey: "sweden_talga",
    uploadedAt: "2025-03-10",
    hash: "ff00cc11dd22aa33",
    textPreview:
      "Final resource declaration based on Q1 drilling. All Saami consultation successfully completed and signed off.",
    passport: {
      articles: [
        { article: "Art. 7", status: "compliant" },
        { article: "Art. 8", status: "compliant" },
        { article: "Art. 10", status: "compliant" },
      ],
    },
    fpic: {
      items: [],
    },
    geopolitics:
      "EU Critical Raw Materials Act driving fast-track permitting.",
    accessLog: [
      {
        timestamp: "2025-03-11 10:00 UTC",
        ip: "194.23.55.12",
        geo: "London, UK",
        stakeholder: "Insurer",
        action: "SIGN",
      },
    ],
  },
];

const DEMO_PARTICIPANTS: Participant[] = [
  {
    id: "p1",
    name: "Saami Council Liaison",
    role: "Indigenous Authority",
    stakeholder: "Indigenous",
    location: "Jokkmokk, SE",
    firstSeen: "2025-02-01",
  },
  {
    id: "p2",
    name: "Mining Project Engineer",
    role: "Technical Consultant",
    stakeholder: "Internal",
    location: "Stockholm, SE",
    firstSeen: "2025-01-15",
  },
  {
    id: "p3",
    name: "EU Battery Regulation Unit",
    role: "National Regulator",
    stakeholder: "Regulator",
    location: "Brussels, BE",
    firstSeen: "2025-02-02",
  },
  {
    id: "p4",
    name: "Environmental Risk Desk",
    role: "Underwriting",
    stakeholder: "Insurer",
    location: "Munich, DE",
    firstSeen: "2025-02-05",
  },
  {
    id: "p5",
    name: "Arbitration Paralegal",
    role: "Disputes & Evidence",
    stakeholder: "FA",
    location: "London, UK",
    firstSeen: "2025-02-06",
  },
];

/* ===================================================
   ESCALATION LOGIC
=================================================== */

type CorridorSummary = {
  corridor: string;
  corridorKey: CorridorKey; // Using the key for internal reference
  docCount: number;
  hasFPIC: boolean;
  hasGaps: boolean;
  readyForProof: boolean;
};

function deriveCorridorSummaries(docs: VaultDoc[]): CorridorSummary[] {
  const map = new Map<CorridorKey, CorridorSummary>();

  docs.forEach((d) => {
    if (!map.has(d.corridorKey)) {
      map.set(d.corridorKey, {
        corridor: d.corridor,
        corridorKey: d.corridorKey,
        docCount: 0,
        hasFPIC: false,
        hasGaps: false,
        readyForProof: true,
      });
    }

    const entry = map.get(d.corridorKey)!;
    entry.docCount++;

    if (d.fpic.items.length > 0) {
      entry.hasFPIC = true;
      entry.readyForProof = false;
    }

    if (
      d.passport.articles.some((a) =>
        a.status.toLowerCase().includes("gap")
      )
    ) {
      entry.hasGaps = true;
      entry.readyForProof = false;
    }
  });

  return Array.from(map.values());
}


/* ===================================================
   VISUAL HELPERS & THEMES
=================================================== */

const STAKEHOLDER_THEME: Record<Stakeholder, { bg: string; border: string }> = {
  Internal: { bg: "bg-blue-900/40", border: "border-blue-700/60" },
  Indigenous: { bg: "bg-yellow-900/40", border: "border-yellow-700/60" },
  Regulator: { bg: "bg-purple-900/40", border: "border-purple-700/60" },
  Insurer: { bg: "bg-green-900/40", border: "border-green-700/60" },
  NGO: { bg: "bg-teal-900/40", border: "border-teal-700/60" },
  Financier: { bg: "bg-indigo-900/40", border: "border-indigo-700/60" },
  FA: { bg: "bg-red-900/40", border: "border-red-700/60" },
};


function statusChip(status: string) {
  const s = status.toLowerCase();
  if (s === "compliant")
    return (
      <Badge className="bg-emerald-600/20 text-emerald-200 border border-emerald-600/40 text-[10px] flex items-center gap-1">
        <CheckCircle2 className="w-3 h-3" /> Compliant
      </Badge>
    );
  if (s.includes("gap"))
    return (
      <Badge className="bg-rose-600/20 text-rose-200 border border-rose-600/40 text-[10px] flex items-center gap-1">
        <X className="w-3 h-3" /> Gap
      </Badge>
    );
  return (
    <Badge className="bg-amber-600/20 text-amber-200 border border-amber-600/40 text-[10px] flex items-center gap-1">
      <AlertCircle className="w-3 h-3" /> Needs review
    </Badge>
  );
}

function participantCard(p: Participant) {
  const theme = STAKEHOLDER_THEME[p.stakeholder];

  return (
    <div
      key={p.id}
      className={`rounded-xl border ${theme.border} ${theme.bg} px-3 py-2 text-xs`}
    >
      <div className="font-semibold text-slate-100">{p.name}</div>
      <div className="text-[11px] text-slate-300">{p.role}</div>
      <div className="text-[10px] text-slate-400 mt-1">
        {p.location} · first seen{" "}
        {new Date(p.firstSeen).toLocaleDateString("en-GB")}
      </div>
    </div>
  );
}

/* ===================================================
   PAGE COMPONENT
=================================================== */

export default function VaultPage() {
  const router = useRouter();

  const [query, setQuery] = useState("");
  // D. Storing the human-readable corridor name for the modal title
  const [confirmCorridor, setConfirmCorridor] = useState<string | null>(null); 
  const [showEscalate, setShowEscalate] = useState(false);
  const [proofType, setProofType] = useState<string | null>(null);


  const filteredDocs = DEMO_DOCS.filter((d) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      d.filename.toLowerCase().includes(q) ||
      d.textPreview.toLowerCase().includes(q) ||
      d.corridor.toLowerCase().includes(q)
    );
  });

  const corridorSummaries = useMemo(
    () => deriveCorridorSummaries(DEMO_DOCS),
    []
  );

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-50">
      {/* -----------------------------------------------
          HEADER (Explaining the Two Escalation Paths)
      ----------------------------------------------- */}
      <header className="border-b border-slate-800/60 bg-[#050a14]">
        <div className="mx-auto max-w-7xl px-6 py-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">
                  Evidence Vault → Governance Layer
                </h1>
                <p className="text-xs text-slate-400">
                  Immutable evidence tracking and 4D Proof generation for legal certainty
                </p>
              </div>
            </div>
            
            {/* NEW RED ESCALATE BUTTON */}
            <div className="flex items-center gap-3">
                <Button
                    variant="outline"
                    className="border-slate-700 bg-slate-900 text-slate-200"
                    onClick={() => router.push("/")}
                >
                    ← Back to Overview
                </Button>
                <Button
                    className="bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold"
                    onClick={() => setShowEscalate(true)}
                >
                    Escalate to Proof
                </Button>
            </div>
          </div>
        </div>
      </header>

      {/* ===================================================
          ESCALATION PANEL (Corridor Specific)
      =================================================== */}
      <section className="mx-auto max-w-7xl px-6 py-6">
        <Card className="bg-[#050910] border border-slate-700/70 rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Layers className="w-4 h-4 text-cyan-400" />
              Corridor Readiness Check (Level 1 Escalation)
            </CardTitle>
            <p className="text-xs text-slate-400 max-w-3xl">
              **The Checkpoint:** Only corridors deemed Clean (no Gaps and no active FPIC items) are eligible for irreversible 4D Proof generation.
            </p>
          </CardHeader>

          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-5 text-xs text-slate-400 uppercase tracking-wide border-b border-slate-800 pb-2">
              <span>Corridor</span>
              <span>Docs</span>
              <span>FPIC Items</span>
              <span>Passport Gaps</span>
              <span>Action</span>
            </div>
            {/* Image of Compliance Workflow Diagram to illustrate the checkpoint logic */}
            

            {corridorSummaries.map((c) => (
              <div
                key={c.corridorKey}
                className="grid grid-cols-1 md:grid-cols-5 items-center text-sm py-2 border-b border-slate-800 last:border-0"
              >
                <span className="text-slate-200">{c.corridor}</span>
                <span>{c.docCount}</span>
                <span>
                  {c.hasFPIC ? (
                    <Badge className="bg-rose-600/20 text-rose-300 text-[10px]">
                      Present (Blocked)
                    </Badge>
                  ) : (
                    <Badge className="bg-emerald-600/20 text-emerald-300 text-[10px]">
                      None
                    </Badge>
                  )}
                </span>
                <span>
                  {c.hasGaps ? (
                    <Badge className="bg-amber-600/20 text-amber-300 text-[10px]">
                      Gaps (Blocked)
                    </Badge>
                  ) : (
                    <Badge className="bg-emerald-600/20 text-emerald-300 text-[10px]">
                      Clean
                    </Badge>
                  )}
                </span>
                <span>
                  <Button
                    size="sm"
                    disabled={!c.readyForProof}
                    className={
                      c.readyForProof
                        ? "bg-cyan-600 hover:bg-cyan-700 text-white text-[11px]"
                        : "bg-slate-800 text-slate-500 text-[11px]"
                    }
                    onClick={() => setConfirmCorridor(c.corridor)}
                  >
                    Generate 4D Proof
                  </Button>
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-6 space-y-6">
        
        {/* CHAIN OF PARTICIPANTS (WOW STRIP) */}
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-100">
              Chain of Participants
            </h3>
            <p className="text-[11px] text-slate-400">
              {DEMO_PARTICIPANTS.length} verified stakeholders ·{" "}
              {new Set(DEMO_PARTICIPANTS.map((p) => p.location.split(", ")[1])).size} jurisdictions
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {DEMO_PARTICIPANTS.map(participantCard)}
          </div>
        </section>

        {/* --- Start of Existing Document List Section --- */}
        <div className="space-y-2">
          <h2 className="text-base font-semibold">
            Underlying Evidence (Pre-Proof)
          </h2>
          <p className="text-xs text-slate-400 max-w-2xl">
            These time-stamped and hashed documents are the input for the governance layer.
          </p>
        </div>

        {/* 🔍 Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <Input
            placeholder="Search documents…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9 bg-slate-950 border-slate-700 text-sm"
          />
        </div>

        {/* Document List (using filteredDocs) */}
        <div className="space-y-4">
          {filteredDocs.map((doc) => (
            <Card
              key={doc.id}
              className="bg-slate-900/70 border border-slate-800 rounded-2xl"
            >
              <CardHeader>
                <CardTitle className="text-sm text-slate-100">
                  {doc.filename}
                </CardTitle>
                <p className="text-xs text-slate-400">
                  {doc.corridor}
                </p>
              </CardHeader>

              <CardContent className="space-y-3">
                <p className="text-xs text-slate-400">
                  **Preview:** {doc.textPreview}
                </p>

                <div className="flex flex-wrap gap-2">
                  {doc.passport.articles.map((a, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 bg-slate-950/60 px-2 py-1 rounded border border-slate-800"
                    >
                      <span className="text-[10px] font-mono text-slate-300">
                        {a.article}
                      </span>
                      {statusChip(a.status)}
                    </div>
                  ))}
                  {doc.fpic.items.length > 0 && (
                      <Badge className="bg-rose-900/40 text-rose-300 border border-rose-600/40 text-[10px]">
                          FPIC Items: {doc.fpic.items.length}
                      </Badge>
                  )}
                </div>

                <div className="text-[10px] text-slate-500 flex items-center gap-2">
                  <Lock className="w-3 h-3 text-cyan-400" />
                  Anchored · Hash: {doc.hash.substring(0, 8)}... · Uploaded: {doc.uploadedAt}
                </div>
              </CardContent>
            </Card>
          ))}
          {filteredDocs.length === 0 && (
              <p className="text-slate-500 text-sm italic">No documents match your search query.</p>
          )}
        </div>
      </main>

      {/* ===================================================
          CONFIRMATION MODAL (Corridor Specific)
      =================================================== */}

      {confirmCorridor && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <Card className="bg-[#050910] border border-slate-700 rounded-2xl max-w-md w-full">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-base font-semibold">
                Confirm Escalation to Proof
              </h3>
              <p className="text-xs text-slate-400">
                You are about to seal a time-bound representation of reality for
                <span className="text-slate-200 font-semibold">
                  {" "}
                  {confirmCorridor}
                </span>
                . This Proof Pack will be immutable, citable, and auditable for arbitration.
              </p>
              <p className="text-xs text-amber-400 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                This action is irreversible and certifies the evidence as complete up to this moment.
              </p>

              <div className="flex justify-end gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setConfirmCorridor(null)}
                  className="border-slate-700 text-slate-200"
                >
                  Cancel
                </Button>
                <Button
                  className="bg-cyan-600 hover:bg-cyan-700"
                  onClick={() => {
                    setConfirmCorridor(null);
                    // B. Option 1 (safest for demo)
                    router.push("/proof-packs"); 
                  }}
                >
                  Seal & Generate Proof Pack
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ===================================================
          ESCALATE MODAL (Global - Level 2 Escalation)
      =================================================== */}
      {showEscalate && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-[#050910] border border-slate-700 rounded-2xl w-full max-w-lg p-6 space-y-5">
            <h2 className="text-lg font-semibold text-slate-100">
              Global Escalation to Proof (Counsel Posture)
            </h2>

            <p className="text-sm text-slate-400">
              You are about to **freeze the entire Vault state** and generate a
              regulator-grade Proof Pack, signaling a legal posture change. This action is **irreversible** and locks your claim.
            </p>

            <div className="space-y-2">
                <h3 className="text-xs text-slate-400 uppercase tracking-wider pt-2">Select Proof Certification Type:</h3>
              {[
                "FPIC Compliance",
                "Battery Passport (Article 77)",
                "CBAM / Scope 3",
                "CSDDD Due Diligence",
              ].map((t) => (
                <button
                  key={t}
                  onClick={() => setProofType(t)}
                  className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-all duration-150 ${
                    proofType === t
                      ? "border-emerald-500 bg-emerald-500/10 text-emerald-300 font-medium"
                      : "border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-800">
              <Button
                variant="outline"
                className="border-slate-700 text-slate-300"
                onClick={() => {
                  setShowEscalate(false);
                  setProofType(null);
                }}
              >
                Cancel
              </Button>

              <Button
                disabled={!proofType}
                className="bg-emerald-600 hover:bg-emerald-700 text-slate-900 font-semibold"
                onClick={() => {
                  setShowEscalate(false);
                  router.push("/proof-packs");
                }}
              >
                Create Proof Pack
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
