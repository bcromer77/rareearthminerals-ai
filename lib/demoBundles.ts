// lib/demoBundles.ts
// ----------------------------------------
// COMPLETE DEMO DATA FOR ALL FOUR PDF CASES
// ----------------------------------------

export type DemoBundle = {
  id: string;
  filename: string;
  hash: string;
  uploadedAt: string;
  passport: { articles: { article: string; status: string; note: string }[] };
  fpic: { items: { category: string; text: string }[] };
  insights: { type: string; text: string; sim?: number }[];
  risk: string; // high-level classification
};

// Utility
const now = new Date().toISOString();

// ----------------------------------------
// 1. KCC — FPIC NON-COMPLIANCE
// ----------------------------------------
export const DEMO_KCC: DemoBundle = {
  id: "vault-kcc-2024-9911",
  filename: "2024 KCC Responsible Supply Chain Due Diligence Report.pdf",
  hash: "sha3-512-KCC-DEMO-HASH-9911",
  uploadedAt: now,
  risk: "FPIC NON-COMPLIANCE",

  passport: {
    articles: [
      {
        article: "Art. 7 (Raw Materials Source)",
        status: "Compliant",
        note: "Full chain-of-custody declaration provided.",
      },
      {
        article: "Art. 8 (Due Diligence Policy)",
        status: "Gap",
        note: "No verifiable FPIC evidence in three communities.",
      },
      {
        article: "Art. 12 (Sustainability Reporting)",
        status: "Review",
        note: "Missing disaggregated community consent data.",
      },
      {
        article: "Art. 39 (Documentation Retention)",
        status: "Compliant",
        note: "Records stored but missing stakeholder signatures.",
      },
    ],
  },

  fpic: {
    items: [
      {
        category: "Community Consent",
        text: "Three affected villages show no FPIC verification trail.",
      },
      {
        category: "Land Rights Conflict",
        text: "Boundary dispute referenced without legal annex.",
      },
    ],
  },

  insights: [
    {
      type: "Gap: FPIC",
      text: "FPIC gaps constitute regulatory termination risk under EU 2027 thresholds.",
      sim: 0.91,
    },
    {
      type: "Review",
      text: "Internal audit references community meetings but provides no consent evidence.",
      sim: 0.78,
    },
    {
      type: "Evidence: Traceability",
      text: "Chain-of-custody documents included and internally consistent.",
      sim: 0.86,
    },
  ],
};

// ----------------------------------------
// 2. HUAYOU — CHINESE EXPORT RESTRICTION
// ----------------------------------------
export const DEMO_HUAYOU: DemoBundle = {
  id: "vault-huayou-2025-4488",
  filename: "2025 Semi Annual Report of Huayou Cobalt.pdf",
  hash: "sha3-512-HUAYOU-DEMO-HASH-4488",
  uploadedAt: now,
  risk: "CHINESE EXPORT RESTRICTION",

  passport: {
    articles: [
      {
        article: "Art. 7 (Raw Materials Source)",
        status: "Review",
        note: "Origin confirmed but export control dependency noted.",
      },
      {
        article: "Art. 8 (Due Diligence Policy)",
        status: "Compliant",
        note: "Policy aligned with OECD and Chinese regulatory filings.",
      },
      {
        article: "Art. 12 (Sustainability Reporting)",
        status: "Gap",
        note: "Emissions data incomplete across subsidiaries.",
      },
    ],
  },

  fpic: {
    items: [
      {
        category: "State-Regulated Impact",
        text: "Operations shaped by 2026 export-control rules.",
      },
    ],
  },

  insights: [
    {
      type: "Gap: Export",
      text: "Material risk of EU import disruption from Q2 2026 due to clause activation.",
      sim: 0.89,
    },
    {
      type: "Review",
      text: "Compliance structure robust but geopolitically exposed.",
      sim: 0.76,
    },
  ],
};

// ----------------------------------------
// 3. SWEDISH LITHIUM — INDIGENOUS VETO
// ----------------------------------------
export const DEMO_SWEDEN: DemoBundle = {
  id: "vault-sweden-2024-5521",
  filename: "Swedish Lithium Impact Assessment.pdf",
  hash: "sha3-512-SWEDEN-DEMO-HASH-5521",
  uploadedAt: now,
  risk: "INDIGENOUS VETO",

  passport: {
    articles: [
      {
        article: "Art. 7",
        status: "Review",
        note: "Good geological reporting; weak social documentation.",
      },
      {
        article: "Art. 8",
        status: "Gap",
        note: "Saami Parliament veto invoked—development paused.",
      },
    ],
  },

  fpic: {
    items: [
      {
        category: "Indigenous Land Rights",
        text: "Saami governance body rejects the proposal north of 66°.",
      },
      {
        category: "Cultural Impact",
        text: "No winter grazing mitigation plan submitted.",
      },
    ],
  },

  insights: [
    {
      type: "Gap: Indigenous Consent",
      text: "Legal obstacle likely fatal unless renegotiated with Saami authorities.",
      sim: 0.95,
    },
    {
      type: "Review",
      text: "Environmental analysis complete but social licence absent.",
      sim: 0.72,
    },
  ],
};

// ----------------------------------------
// 4. NAMIBIA — MARINE MINING TERMINATION
// ----------------------------------------
export const DEMO_NAMIBIA: DemoBundle = {
  id: "vault-namibia-2024-7744",
  filename: "Namibia Marine Phosphate Assessment.pdf",
  hash: "sha3-512-NAMIBIA-DEMO-HASH-7744",
  uploadedAt: now,
  risk: "ENVIRONMENTAL TERMINATION",

  passport: {
    articles: [
      {
        article: "Art. 7",
        status: "Gap",
        note: "Biodiversity impact not offsettable under EU taxonomy.",
      },
      {
        article: "Art. 12",
        status: "Gap",
        note: "Missing third-party review for seabed extraction.",
      },
    ],
  },

  fpic: {
    items: [
      {
        category: "Ecological Uncertainty",
        text: "Scientific panel calls for moratorium pending multi-year modelling.",
      },
    ],
  },

  insights: [
    {
      type: "Gap: Environmental",
      text: "Material likelihood of regulatory termination before 2026.",
      sim: 0.92,
    },
  ],
};

// ----------------------------------------
export const ALL_DEMO_BUNDLES: Record<string, DemoBundle> = {
  [DEMO_KCC.id]: DEMO_KCC,
  [DEMO_HUAYOU.id]: DEMO_HUAYOU,
  [DEMO_SWEDEN.id]: DEMO_SWEDEN,
  [DEMO_NAMIBIA.id]: DEMO_NAMIBIA,
};

