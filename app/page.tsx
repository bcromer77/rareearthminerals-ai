/* app/page.tsx
   Physical-Reality Verification Lab - FINAL UNIFIED VERSION (100% WORKING)
   -- All JSX errors fixed
   -- All icons properly imported
   -- Leaflet works when 'leaflet/dist/leaflet.css' is imported in globals.css
*/

'use client';

import React, { useMemo, useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import clsx from 'clsx';

import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Crosshair,
  Eye,
  FileText,
  FileWarning,
  Gauge,
  Globe2,
  Lock,
  MapPin,
  Mic,
  Satellite,
  Scale,
  SlidersHorizontal,
  Target,
  XCircle,
  Zap,
  Wand2,
  Users,
  GitBranch,
  CheckCircle2,
  Trello,
  Loader2,
  Shield
} from 'lucide-react';

// --- SAFE JSON VIEWER ---
const ReactJson = dynamic(
  () => import('react-json-view-lite').then((mod) => mod.JsonView),
  { ssr: false }
);

// --- MAP COMPONENTS (client-only) ---
const Map = dynamic(
  () => import('react-leaflet').then((m) => m.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then((m) => m.TileLayer),
  { ssr: false }
);

// IMPORTANT: Add this line to app/globals.css
// @import 'leaflet/dist/leaflet.css';

type ViewMode = 'INTELLIGENCE' | 'ARBITRATION' | 'GEO_TEMPORAL';

type EarthStream = {
  streamId: string;
  source: 'Landsat-8' | 'Sentinel-2' | 'MODIS-A' | 'VIIRS-D' | 'Commercial-HR';
  type: 'Land Disturbance' | 'Water Turbidity' | 'Thermal Anomalies' | 'Riverbed Extraction';
  location: string;
  coords: string;
  claimVector: string;
  evidenceVector: string;
  contradiction: string;
  evidenceGravity: number;
  upstreamMaterial?: string;
  likelyUseCase?: string;
};

type RegulatoryCollision = {
  id: string;
  regulation: 'EU Battery Regulation' | 'German Supply Chain Act' | 'CSRD';
  articleOrSection: string;
  riskType: 'Due Diligence Failure' | 'Traceability Gap' | 'High-Risk Sourcing';
  description: string;
  linkedStreamId: string;
  impactLevel: 'Moderate' | 'High' | 'Critical';
  recommendedAction: string;
};

type SupplyPathNodeType = 'Site' | 'Trader' | 'Smelter' | 'OEM';
type SupplyPathNode = {
  id: string;
  label: string;
  type: SupplyPathNodeType;
  jurisdiction: string;
  note: string;
  riskTags: string[];
};

type CaseNarrative = {
  id: string;
  title: string;
  streamId: string;
  summary: string;
  regulationFocus: string[];
  supplyPath: SupplyPathNode[];
  keyQuestions: string[];
  tribunalUse: string;
};

type TimeStop = { id: string; label: string; narrative: string };

type VectorMatch = {
  id: string;
  title: string;
  similarity: number;
  riskLevel: 'low' | 'medium' | 'high';
  note: string;
};

type RiskLevelIntelligence = 'critical' | 'high' | 'medium' | 'low';
type MandateComplexity = 'Minimal' | 'Moderate' | 'High';

type IntelligenceMandate = {
  title: string;
  client: string;
  flag: string;
  description: string;
  strategicValue: string;
  complexity: MandateComplexity;
  deadline: string;
  relatedEvidence: string[];
  riskLevel: RiskLevelIntelligence;
};

type BreakingDecision = {
  title: string;
  jurisdiction: string;
  date: string;
  impact: 'High' | 'Critical';
  relevance: string;
  flag: string;
};

type TerminationThreat = {
  client: string;
  contract: string;
  risk: 'Critical' | 'High' | 'Medium';
  trigger: string;
  daysToDeadline: number;
  exposure: string;
  killSwitch: string;
};

type RegionVolatility = {
  region: string;
  flag: string;
  score: number;
  trend: 'increasing' | 'stable' | 'decreasing';
  recentChanges: number;
};

type ArbitrationCase = {
  case: string;
  tribunal: string;
  issue: string;
  claimAmount: string;
  status: string;
  contradictions: number;
  evidenceGravity: number;
  keyDispute: string;
};

type CorporateEvidence = {
  type: string;
  company: string;
  date: string;
  claim: string;
  contradiction: string;
  evidenceGravity: number;
};

type ProofPack = {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  sources: number;
  contradictions: number;
  evidenceGravity: number;
  vaultId?: string;
};

// Vault IDs to keep you aligned with /vault/[id]
const VAULT = {
  KCC: 'kcc-2024',
  TALGA: 'talga-2022',
  HUAYOU: 'huayou-2025',
  CATL: 'catl-2025'
};

// ---------------------------------------------------------------------------
// MOCK DATA
// ---------------------------------------------------------------------------

// --- GEO-TEMPORAL ----------------------------------------------------------

const seedStreams: EarthStream[] = [
  {
    streamId: 'S2_RIVER-EXC-023',
    source: 'Sentinel-2',
    type: 'Riverbed Extraction',
    location: 'Unlicensed river sector, Katanga, DRC',
    coords: '11.1234°S, 27.5678°E',
    claimVector:
      'Supplier Due Diligence 2024: “All cobalt sourced exclusively from licensed concessions L-102, L-104. Zero riverbed extraction in catchment zone.”',
    evidenceVector:
      'Sentinel-2 time series (2022–2024) shows approx. 2.3 km of active riverbed excavation adjacent to concession L-104, with new access roads and spoil heaps within the declared logistics corridor.',
    contradiction:
      'DECLARED “LICENSED ONLY” SOURCING CONTRADICTED BY ACTIVE, UNLICENSED RIVERBED EXTRACTION DETECTED BY ESA SENTINEL-2. (Vector Similarity: 0.96).',
    evidenceGravity: 96,
    upstreamMaterial: 'Cobalt',
    likelyUseCase: 'Battery cathode precursor'
  }
];

const seedCollisions: RegulatoryCollision[] = [
  {
    id: 'COLL-RIVER-EU-BATT-01',
    regulation: 'EU Battery Regulation',
    articleOrSection: 'Arts. 39–47',
    riskType: 'Due Diligence Failure',
    description:
      'Illegal riverbed extraction inside the logistics catchment of declared suppliers, indicating that high-risk upstream sources were not identified or mitigated.',
    linkedStreamId: 'S2_RIVER-EXC-023',
    impactLevel: 'Critical',
    recommendedAction:
      'Commission a targeted audit of intermediary traders, suspend purchases linked to the affected corridor, and update due-diligence documentation and Battery-Reg Annex II mapping.'
  },
  {
    id: 'COLL-RIVER-LKSG-01',
    regulation: 'German Supply Chain Act',
    articleOrSection: '§3, §§5–7',
    riskType: 'High-Risk Sourcing',
    description:
      'Riverine informal extraction and associated human-rights and environmental risks are absent from the formal risk analysis filed under the Act.',
    linkedStreamId: 'S2_RIVER-EXC-023',
    impactLevel: 'High',
    recommendedAction:
      'Integrate satellite-based monitoring into recurring risk analysis and reassess supplier eligibility for German-facing products and financings.'
  }
];

const katangaCaseNarrative: CaseNarrative = {
  id: 'CASE-KATANGA-RIVERBED-01',
  title: 'Illustrative: ICSID-style dispute — Katanga riverbed expropriation risk',
  streamId: 'S2_RIVER-EXC-023',
  summary:
    'The core evidential hinge is the geo-temporal contradiction: unlicensed riverbed cobalt undermining “licensed only” sourcing language in an EU OEM’s due-diligence pack.',
  regulationFocus: ['EU Battery Regulation', 'German Supply Chain Act', 'ICSID'],
  supplyPath: [
    {
      id: 'NODE-SITE',
      label: 'Riverbed extraction zone (unlicensed)',
      type: 'Site',
      jurisdiction: 'DRC',
      note: 'Illegal pits and cuts along the riverbed, visible in Sentinel-2 after 2022.',
      riskTags: ['Illegal extraction', 'Environmental harm']
    },
    {
      id: 'NODE-TRADER',
      label: 'Regional trader / aggregator',
      type: 'Trader',
      jurisdiction: 'DRC / Regional',
      note: 'Blends unlicensed riverbed material with ore from licensed concessions.',
      riskTags: ['Blending', 'Origin ambiguity']
    },
    {
      id: 'NODE-SMELTER',
      label: 'Refinery / smelter hub',
      type: 'Smelter',
      jurisdiction: 'Asia (Processing Hub)',
      note: 'Relies on supplier declarations; no satellite- or corridor-based checks.',
      riskTags: ['Traceability break', 'Self-reporting risk']
    },
    {
      id: 'NODE-OEM',
      label: 'EU OEM battery chain',
      type: 'OEM',
      jurisdiction: 'EU',
      note: 'Discloses “licensed-only” sourcing in ESG filings and Battery-Reg packs.',
      riskTags: ['Regulatory exposure', 'Disclosure risk']
    }
  ],
  keyQuestions: [
    'Can the tribunal give weight to “licensed only” declarations once the satellite record shows continuous unlicensed extraction inside the same logistics corridor?',
    'Does the Geo-Temporal record shift the burden of proof on knowledge and foreseeability?',
    'What remedial steps would a reasonable operator have taken once this pattern became objectively detectable from public EO data?'
  ],
  tribunalUse:
    'The Proof Pack demonstrates a due-diligence failure anchored in physics and time, not opinion. It ties a public claim to a falsifiable physical record and makes the contradiction machine-readable for counsel and tribunal.'
};

const timeStops: TimeStop[] = [
  {
    id: '2020-06-01',
    label: 'Baseline',
    narrative: '2019–2020: low activity, river morphology stable in this sector.'
  },
  {
    id: '2022-06-01',
    label: 'Onset',
    narrative:
      '2022: first cuts and access tracks visible along the riverbed within the catchment corridor.'
  },
  {
    id: '2023-06-01',
    label: 'Expansion',
    narrative:
      '2023: continuous extraction zone (~2.3km), spoil heaps and track density increasing near the logistics spine.'
  }
];

const mockVectorMatches: VectorMatch[] = [
  {
    id: 'VM-01',
    title: 'Unlicensed riverbed cobalt corridor (adjacent basin)',
    similarity: 0.982,
    riskLevel: 'high',
    note: 'Very similar claim language and extraction geometry; same trader family.'
  },
  {
    id: 'VM-02',
    title: 'Suspended river mining concession — historic',
    similarity: 0.971,
    riskLevel: 'medium',
    note: 'Different jurisdiction, but near-identical pattern before licence suspension.'
  },
  {
    id: 'VM-03',
    title: 'Licensed concession with low-intensity extraction',
    similarity: 0.937,
    riskLevel: 'low',
    note: 'Used as a “comparator corridor” to show compliant behaviour in the same model.'
  }
];

// --- INTELLIGENCE MODE -----------------------------------------------------

const breakingDecisions: BreakingDecision[] = [
  {
    title: 'EU Critical Raw Materials Act — final text',
    jurisdiction: 'European Union',
    date: '2025-12-08',
    impact: 'High',
    relevance:
      'CRMA widens due-diligence expectations on cobalt, lithium and nickel; more scrutiny of upstream origin and FPIC records.',
    flag: '🇪🇺'
  },
  {
    title: 'Atacama basin: formal hydrological emergency',
    jurisdiction: 'Chile',
    date: '2025-12-06',
    impact: 'Critical',
    relevance:
      'Lithium brine projects face new operating constraints; water covenants and ramp-up schedules become fragile.',
    flag: '🇨🇱'
  }
];

const terminationThreats: TerminationThreat[] = [
  {
    client: 'Global Battery Corp',
    contract: 'Cobalt Supply Agreement — Lualaba Corridor',
    risk: 'Critical',
    trigger: 'EU Battery Regulation Annex II / CRMA non-alignment',
    daysToDeadline: 45,
    exposure: '€12m annual revenue',
    killSwitch: 'Section 8.3(b) — Due-diligence failure'
  },
  {
    client: 'Nordic Anode Co.',
    contract: 'Graphite Offtake — Cabo Delgado',
    risk: 'High',
    trigger: 'Licence-renewal conditions tied to community benefit-sharing',
    daysToDeadline: 90,
    exposure: '€6m annual revenue',
    killSwitch: 'Change-in-law + MAC clause cluster'
  }
];

const regulatoryVolatility: RegionVolatility[] = [
  { region: 'European Union', flag: '🇪🇺', score: 72, trend: 'increasing', recentChanges: 8 },
  { region: 'Latin America', flag: '🌎', score: 89, trend: 'increasing', recentChanges: 12 },
  { region: 'Sub-Saharan Africa', flag: '🌍', score: 78, trend: 'increasing', recentChanges: 9 }
];

const intelligenceMandates: IntelligenceMandate[] = [
  {
    title: 'EU CRMA / Battery-Reg Corridor Audit',
    client: 'Tier-1 EU OEM',
    flag: '🇪🇺',
    description:
      'Clause-level review of cobalt / lithium supply chains against Articles 7, 8, 39–47, with satellite-backed origin checks.',
    strategicValue: 'Avoid €100m+ exposure',
    complexity: 'High',
    deadline: '2026-Q1',
    relatedEvidence: ['Supply Chain Proof Pack', 'Origin & FPIC Pack'],
    riskLevel: 'critical'
  },
  {
    title: 'Ontario FPIC Protocol Design (James Bay / RoF)',
    client: 'Junior mining company',
    flag: '🇨🇦',
    description:
      'Design FPIC and community-engagement process capable of surviving treaty-arbitration scrutiny.',
    strategicValue: 'Licence certainty',
    complexity: 'Moderate',
    deadline: '2026-Q2',
    relatedEvidence: ['FPIC Veracity Pack', 'Regulatory Timeline Pack'],
    riskLevel: 'high'
  }
];

// --- ARBITRATION MODE ------------------------------------------------------

const arbitrationCases: ArbitrationCase[] = [
  {
    case: 'Illustrative: MiningCo v. Republic of Mozambique',
    tribunal: 'ICSID',
    issue: 'Alleged expropriation of graphite mining rights / ESG non-compliance defence',
    claimAmount: '$450m',
    status: 'Evidence phase (illustrative)',
    contradictions: 12,
    evidenceGravity: 78,
    keyDispute:
      'Government alleges systemic environmental and community-licence breaches; company asserts purely political motivation.'
  }
];

const corporateEvidence: CorporateEvidence[] = [
  {
    type: 'AGM transcript',
    company: 'GlobalMining Corp',
    date: '2024-05-15',
    claim: '"We have achieved carbon neutrality in our Scope 1 and 2 emissions at our flagship smelter."',
    contradiction:
      'Thermal anomaly time-series (2019–2024) shows ~23% increase in smelter heat signature; grid-intensity data contradicts “carbon neutral” narrative.',
    evidenceGravity: 86
  },
  {
    type: 'ESG report disclosure',
    company: 'SunGlass Energy',
    date: '2023-10-01',
    claim: '"All silica sand used in our solar glass is sourced from fully permitted quarries."',
    contradiction:
      'River turbidity and shoreline retreat data show ongoing extraction in a protected estuary that feeds the same logistics chain.',
    evidenceGravity: 91
  }
];

// Simple icon placeholder subcomponents for proof packs (to avoid extra imports)
function UsersIconPlaceholder(props: React.SVGProps<SVGSVGElement>) {
  return <UsersIconBase {...props} />;
}
function GlobeIconPlaceholder(props: React.SVGProps<SVGSVGElement>) {
  return <Globe2 {...props} />;
}
function FileIconPlaceholder(props: React.SVGProps<SVGSVGElement>) {
  return <FileText {...props} />;
}
function ShieldIconPlaceholder(props: React.SVGProps<SVGSVGElement>) {
  return <Shield {...props} />;
}

// small composed users icon
function UsersIconBase(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <circle cx="8" cy="9" r="3" />
      <circle cx="16" cy="9" r="3" />
      <path d="M4 18c0-2.2 1.8-4 4-4s4 1.8 4 4" />
      <path d="M12 18c0-2.2 1.8-4 4-4s4 1.8 4 4" />
    </svg>
  );
}

const proofPacks: ProofPack[] = [
  {
    id: 'PP-KCC-FPIC',
    name: 'KCC FPIC & ASM Pack',
    description: 'Sealed bundle of KCC corridor FPIC material, ASM adjacency mapping and due-diligence artefacts.',
    icon: UsersIconPlaceholder,
    sources: 37,
    contradictions: 5,
    evidenceGravity: 88,
    vaultId: VAULT.KCC
  },
  {
    id: 'PP-TALGA-SAAMI',
    name: 'Nordic Saami Pack',
    description: 'Arctic corridor with Saami parliament resolutions, licence history and satellite land-use.',
    icon: GlobeIconPlaceholder,
    sources: 24,
    contradictions: 3,
    evidenceGravity: 84,
    vaultId: VAULT.TALGA
  },
  {
    id: 'PP-HUAYOU-EXPORT',
    name: 'Huayou Export-Control Pack',
    description: 'Chinese cobalt / export-control proof pack for dual-use and national-security screening.',
    icon: FileIconPlaceholder,
    sources: 19,
    contradictions: 4,
    evidenceGravity: 81,
    vaultId: VAULT.HUAYOU
  },
  {
    id: 'PP-CATL-ROUTE',
    name: 'CATL High-Compliance Route',
    description: 'Illustrative high-compliance chain aligned with Article-level expectations.',
    icon: ShieldIconPlaceholder,
    sources: 15,
    contradictions: 1,
    evidenceGravity: 93,
    vaultId: VAULT.CATL
  }
];

// ---------------------------------------------------------------------------
// HELPERS
// ---------------------------------------------------------------------------

function latLng(coords: string): [number, number] {
  const [latRaw, lonRaw] = coords.split(',').map((s) => s.trim());
  const latVal = parseFloat(latRaw);
  const lonVal = parseFloat(lonRaw);
  const lat = latRaw.includes('S') ? -latVal : latVal;
  const lon = lonRaw.includes('W') ? -lonVal : lonVal;
  return [lat || 0, lon || 0];
}

function gravityColorText(g: number) {
  if (g >= 90) return 'text-red-400';
  if (g >= 80) return 'text-amber-300';
  if (g >= 70) return 'text-emerald-300';
  return 'text-slate-300';
}

function gravityBarBg(g: number) {
  if (g >= 90) return 'bg-gradient-to-r from-red-500 to-red-600';
  if (g >= 80) return 'bg-gradient-to-r from-amber-500 to-amber-600';
  if (g >= 70) return 'bg-gradient-to-r from-emerald-500 to-emerald-600';
  return 'bg-gradient-to-r from-slate-500 to-slate-600';
}

function similarityColor(sim: number) {
  if (sim >= 0.97) return 'text-emerald-400';
  if (sim >= 0.94) return 'text-amber-300';
  return 'text-slate-300';
}

function nodeTypeLabel(type: SupplyPathNodeType) {
  const map: Record<SupplyPathNodeType, string> = {
    Site: 'Extraction site',
    Trader: 'Trader / aggregator',
    Smelter: 'Smelter / refinery',
    OEM: 'OEM / finished goods'
  };
  return map[type];
}

const complexityClass = (c: MandateComplexity) => {
  const map: Record<MandateComplexity, string> = {
    Minimal: 'text-emerald-400 bg-emerald-500/15',
    Moderate: 'text-amber-400 bg-amber-500/15',
    High: 'text-red-400 bg-red-500/15'
  };
  return map[c];
};

const riskLabelClass = (level: RiskLevelIntelligence) => {
  if (level === 'critical') return 'border-red-500/60 text-red-300 bg-red-500/10';
  if (level === 'high') return 'border-amber-500/60 text-amber-300 bg-amber-500/10';
  if (level === 'medium') return 'border-emerald-500/60 text-emerald-300 bg-emerald-500/10';
  return 'border-slate-500/60 text-slate-300 bg-slate-800/40';
};

// ---------------------------------------------------------------------------
// MAIN PAGE
// ---------------------------------------------------------------------------

export default function HomePage() {
  const [viewMode, setViewMode] = useState<ViewMode>('GEO_TEMPORAL');

  // Geo-temporal state
  const [streams] = useState<EarthStream[]>(seedStreams);
  const [collisions] = useState<RegulatoryCollision[]>(seedCollisions);
  const [selectedStream, setSelectedStream] = useState<EarthStream | null>(
    seedStreams[0]
  );
  const [timeIndex, setTimeIndex] = useState<number>(2);
  const [egsThreshold, setEgsThreshold] = useState<number>(90);

  // Arbitration – proof pack selection
  const [showProofPacks, setShowProofPacks] = useState<boolean>(false);
  const [selectedProofPack, setSelectedProofPack] = useState<string | null>(
    null
  );

  // FIX: Master client-side mounted state for hydration stability
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const mapCenter = useMemo<[number, number]>(
    () => (selectedStream ? latLng(selectedStream.coords) : [0, 0]),
    [selectedStream]
  );
  const selectedTime = timeStops[timeIndex];

  const activeCase =
    selectedStream &&
    selectedStream.streamId === katangaCaseNarrative.streamId
      ? katangaCaseNarrative
      : null;

  const visibleCollisions = collisions.filter(
    (c) =>
      c.linkedStreamId === selectedStream?.streamId &&
      (selectedStream?.evidenceGravity ?? 0) >= egsThreshold
  );

  const now = new Date().toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  // Render a simple loading skeleton if not mounted to prevent hydration errors
  if (!isMounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin mr-3 text-cyan-400" />
        <span>Loading forensic platform...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* HEADER & MODE SELECTOR */}
      <header className="border-b border-slate-800 bg-slate-950/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 space-y-3">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-xs font-semibold shadow-lg shadow-emerald-500/30">
                V
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  VERACITY101 · Unified Evidence Platform
                </h1>
                <p className="text-[11px] text-slate-400">
                  Backed by MongoDB Vector Search (Enterprise Server Edition)
                </p>
              </div>
            </div>
            {/* Mode Selector */}
            <div className="flex gap-1 bg-slate-900/80 border border-slate-700/70 rounded-xl p-1">
              <ModeButton
                label="Intelligence"
                icon={Eye}
                active={viewMode === 'INTELLIGENCE'}
                onClick={() => setViewMode('INTELLIGENCE')}
                accent="emerald"
              />
              <ModeButton
                label="Arbitration"
                icon={Scale}
                active={viewMode === 'ARBITRATION'}
                onClick={() => setViewMode('ARBITRATION')}
                accent="purple"
              />
              <ModeButton
                label="Geo-Temporal"
                icon={Satellite}
                active={viewMode === 'GEO_TEMPORAL'}
                onClick={() => setViewMode('GEO_TEMPORAL')}
                accent="cyan"
              />
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400 pt-2 border-t border-slate-800/60">
            <div className="flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                Active context:{' '}
                {viewMode === 'GEO_TEMPORAL'
                  ? 'S2_RIVER-EXC-023 (DRC)'
                  : 'Global Watchlist'}
              </span>
            </div>
            <span className="flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-amber-400" />
              {now}
            </span>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="px-6 py-6">
        <div className="max-w-6xl mx-auto space-y-10">
          {/* GEO-TEMPORAL ENGINE MODE */}
          {viewMode === 'GEO_TEMPORAL' && selectedStream && (
            <>
              <h2 className="text-2xl font-bold text-emerald-200">
                Physical-Reality Verification Lab · Irrefutable Proof Engine
              </h2>

              {/* MAP + CONTROLS + STREAM LIST */}
              <section className="grid md:grid-cols-3 gap-6">
                {/* Map + sliders */}
                <div className="md:col-span-2 space-y-3">
                  <div className="h-[340px] rounded-xl overflow-hidden border border-emerald-700/50 bg-slate-900 relative">
                    <Map
                      center={mapCenter}
                      zoom={10}
                      scrollWheelZoom
                      className="h-full w-full"
                    >
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    </Map>
                    <div className="absolute right-3 top-3 bg-slate-950/90 border border-slate-700 rounded-md px-3 py-2 text-[11px] leading-tight">
                      <p className="text-slate-400">EO layer</p>
                      <p className="text-slate-100 font-semibold">
                        {selectedStream.source}
                      </p>
                      <p className="mt-2 text-slate-400">Time focus</p>
                      <p className="text-slate-100">{selectedTime.label}</p>
                    </div>
                  </div>

                  {/* Time slider */}
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                    <div className="flex items-center justify-between text-[11px] mb-2">
                      <div className="flex items-center gap-2 text-slate-300">
                        <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Satellite time slider (temporal consistency)</span>
                      </div>
                      <span className="text-slate-400">
                        {selectedTime.id} · {selectedTime.label}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={timeStops.length - 1}
                      step={1}
                      value={timeIndex}
                      onChange={(e) => setTimeIndex(Number(e.target.value))}
                      className="w-full accent-emerald-400"
                    />
                    <div className="flex justify-between mt-1 text-[10px] text-slate-500">
                      {timeStops.map((t) => (
                        <span
                          key={t.id}
                          className={
                            t.id === selectedTime.id ? 'text-slate-200' : ''
                          }
                        >
                          {t.label}
                        </span>
                      ))}
                    </div>
                    <p className="mt-2 text-[11px] text-slate-400">
                      {selectedTime.narrative}
                    </p>
                  </div>
                </div>

                {/* Stream list */}
                <aside className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                  <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-slate-300 mb-3">
                    <Globe2 className="w-4 h-4 text-emerald-400" />
                    Earth-observation streams
                  </h3>
                  <ul className="space-y-2 text-xs max-h-[340px] overflow-y-auto pr-1">
                    {streams.map((stream) => (
                      <li
                        key={stream.streamId}
                        className={clsx(
                          'rounded-lg px-2.5 py-2 border cursor-pointer transition-all',
                          stream.streamId === selectedStream.streamId
                            ? 'border-emerald-500/70 bg-slate-800'
                            : 'border-slate-800 hover:bg-slate-900'
                        )}
                        onClick={() => setSelectedStream(stream)}
                      >
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="font-mono text-[11px] text-slate-100">
                            {stream.streamId}
                          </span>
                          <span
                            className={clsx(
                              'font-semibold text-[11px]',
                              gravityColorText(stream.evidenceGravity)
                            )}
                          >
                            {stream.evidenceGravity} EGS
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400">
                          {stream.type} · {stream.location}
                        </p>
                      </li>
                    ))}
                  </ul>
                </aside>
              </section>

              {/* CLAIM / EVIDENCE / CONTRADICTION */}
              <section className="grid md:grid-cols-3 gap-6">
                {/* Claim / evidence / contradiction */}
                <div className="md:col-span-2 space-y-3">
                  <EvidenceBlock
                    title="Corporate claim (vectorized text input)"
                    icon={BookOpen}
                    border="border-slate-700/60"
                  >
                    {selectedStream.claimVector}
                  </EvidenceBlock>

                  <EvidenceBlock
                    title="Physical record (Earth engine / NASA output)"
                    icon={Wand2}
                    border="border-blue-700/60"
                  >
                    {selectedStream.evidenceVector}
                  </EvidenceBlock>

                  <EvidenceBlock
                    title="IRREFUTABLE CONTRADICTION (Vector Similarity Verdict)"
                    icon={FileWarning}
                    border="border-red-600"
                  >
                    <span className="font-bold text-red-300">
                      {selectedStream.contradiction}
                    </span>
                  </EvidenceBlock>

                  {/* Evidence gravity bar */}
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-slate-300">
                        <Gauge className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Evidence Gravity Score</span>
                      </div>
                      <span
                        className={clsx(
                          'font-semibold',
                          gravityColorText(selectedStream.evidenceGravity)
                        )}
                      >
                        {selectedStream.evidenceGravity}/100
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={clsx(
                          'h-full rounded-full',
                          gravityBarBg(selectedStream.evidenceGravity)
                        )}
                        style={{ width: `${selectedStream.evidenceGravity}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-400">
                      The score indicates the statistical confidence that the
                      claim is{' '}
                      <span className="font-semibold">
                        physically falsifiable
                      </span>{' '}
                      by the EO record.
                    </p>
                  </div>
                </div>

                {/* Vector matches – how MongoDB Vector Search “sees” it */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs space-y-2">
                  <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-slate-300">
                    <Satellite className="w-4 h-4 text-emerald-400" />
                    Similar corridors (vector search)
                  </h3>
                  <p className="text-[11px] text-slate-400 mb-1">
                    Conceptual output of a <code>$vectorSearch</code> stage
                    finding semantically similar risk corridors in the database.
                  </p>
                  <ul className="space-y-2">
                    {mockVectorMatches.map((match) => (
                      <li
                        key={match.id}
                        className="border border-slate-800 rounded-md px-2.5 py-1.5"
                      >
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-slate-100">{match.title}</span>
                          <span
                            className={clsx(
                              'font-mono text-[11px]',
                              similarityColor(match.similarity)
                            )}
                          >
                            {(match.similarity * 100).toFixed(1)}%
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400">
                          {match.note}
                        </p>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[10px] text-slate-500 mt-1">
                    This demonstrates MongoDB&apos;s ability to find analogous
                    risk patterns regardless of exact keyword matching.
                  </p>
                </div>
              </section>

              {/* EGS THRESHOLD + REGULATORY COLLISIONS + CASE NARRATIVE */}
              <section className="space-y-6">
                {/* EGS Threshold Control */}
                <div className="bg-slate-900 border border-emerald-700/60 rounded-xl p-3">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <div className="flex items-center gap-2 text-slate-300">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Evidence threshold for regulatory view</span>
                    </div>
                    <span className="text-slate-400">≥ {egsThreshold}</span>
                  </div>
                  <input
                    type="range"
                    min={70}
                    max={100}
                    step={5}
                    value={egsThreshold}
                    onChange={(e) => setEgsThreshold(Number(e.target.value))}
                    className="w-full accent-emerald-400"
                  />
                  <p className="mt-2 text-[11px] text-slate-400">
                    Adjust to show only collisions where the underlying stream
                    meets or exceeds the chosen{' '}
                    <span className="font-semibold">
                      Evidence Gravity Score (EGS)
                    </span>
                    .
                  </p>
                </div>

                <div className="grid md:grid-cols-5 gap-6">
                  {/* Case Narrative Summary */}
                  <div className="md:col-span-3 border border-slate-800 rounded-xl bg-slate-900 p-4 space-y-4">
                    <header className="flex items-start justify-between gap-4 border-b border-slate-700/60 pb-3">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                          <Scale className="w-4 h-4 text-purple-400" />
                          Case narrative · {activeCase?.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                          {activeCase?.summary}
                        </p>
                      </div>
                    </header>

                    {/* Supply path */}
                    <div className="pt-2">
                      <p className="text-[11px] font-bold text-slate-300 mb-2">
                        RISK TRACEABILITY PATH
                      </p>
                      <div className="flex items-stretch gap-3 overflow-x-auto pb-1">
                        {activeCase?.supplyPath.map((node, idx) => (
                          <React.Fragment key={node.id}>
                            <div className="min-w-[150px] max-w-[180px] rounded-lg border border-slate-800 bg-slate-950 p-3 text-xs flex flex-col justify-between">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-slate-100">
                                  {nodeTypeLabel(node.type)}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-400">
                                {node.note}
                              </p>
                            </div>
                            {idx < activeCase.supplyPath.length - 1 && (
                              <div className="flex items-center">
                                <ArrowRight className="w-3 h-3 text-slate-500" />
                              </div>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Regulatory Collisions */}
                  <div className="md:col-span-2 space-y-3">
                    <p className="text-[11px] font-bold text-slate-300 mb-2">
                      IMPACT SCENARIOS
                    </p>
                    {visibleCollisions.map((collision) => (
                      <div
                        key={collision.id}
                        className="p-3 rounded-lg border-l-4 border-red-500 bg-slate-900"
                      >
                        <h4 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                          <FileWarning className="w-4 h-4 text-red-400" />
                          {collision.regulation}
                        </h4>
                        <p className="text-[11px] text-slate-400 mb-1">
                          {collision.articleOrSection} ·{' '}
                          <strong>{collision.riskType}</strong>
                        </p>
                        <p className="text-[11px] text-emerald-300">
                          Action: {collision.recommendedAction}
                        </p>
                      </div>
                    ))}
                    {visibleCollisions.length === 0 && (
                      <div className="p-3 bg-slate-800 rounded-lg text-xs text-slate-500">
                        No critical collisions shown at this EGS level.
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {/* RAW JSON FOOTPRINT */}
              <section className="pt-4 border-t border-slate-800">
                <h3 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-400" />
                  MongoDB document backing this proof pack (Immutable Payload)
                </h3>
                <div className="bg-slate-900/70 border border-slate-800 rounded-lg p-4 overflow-auto max-h-[320px]">
                  <p className="text-[11px] text-slate-500 mb-2">
                    This is the document shape stored in MongoDB Enterprise
                    Server with vector indexing, ready for forensic audit.
                  </p>
                  <ReactJson data={selectedStream} name={false} collapsed={1} />
                </div>
              </section>
            </>
          )}

          {/* INTELLIGENCE MODE */}
          {viewMode === 'INTELLIGENCE' && (
            <section className="space-y-8">
              <h2 className="text-2xl font-semibold text-emerald-200">
                Intelligence &amp; Strategic Action (Global Risk Monitoring)
              </h2>

              {/* Breaking Decisions */}
              <div className="rounded-2xl border border-red-500/40 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-[0_0_40px_rgba(248,113,113,0.12)]">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-3 rounded-xl bg-red-500/15">
                    <Zap className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-red-300">
                      Breaking regulatory decisions
                    </h3>
                    <p className="text-xs text-slate-400">
                      Last 72 hours · minerals, water, FPIC and export control
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  {breakingDecisions.map((d) => (
                    <div
                      key={d.title}
                      className="rounded-xl border border-slate-700/60 bg-slate-900/80 px-4 py-4"
                    >
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{d.flag}</span>
                          <div>
                            <h4 className="text-sm font-semibold text-slate-100">
                              {d.title}
                            </h4>
                            <p className="text-[11px] text-slate-400">
                              {d.jurisdiction}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1 text-[11px]">
                          <span
                            className={clsx(
                              'px-2 py-0.5 rounded-full font-semibold',
                              d.impact === 'Critical'
                                ? 'bg-red-500/20 text-red-300'
                                : 'bg-amber-500/20 text-amber-300'
                            )}
                          >
                            {d.impact} impact
                          </span>
                          <span className="text-slate-500">{d.date}</span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-300">{d.relevance}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Termination radar */}
              <div className="rounded-2xl border border-amber-500/40 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-[0_0_40px_rgba(245,158,11,0.12)]">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-3 rounded-xl bg-amber-500/15">
                    <Target className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-amber-200">
                      Termination radar
                    </h3>
                    <p className="text-xs text-slate-400">
                      Active “kill switch” clauses linked to regulatory change
                    </p>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left py-2 px-3 text-slate-400">
                          Client
                        </th>
                        <th className="text-left py-2 px-3 text-slate-400">
                          Contract
                        </th>
                        <th className="text-left py-2 px-3 text-slate-400">
                          Risk
                        </th>
                        <th className="text-left py-2 px-3 text-slate-400">
                          Trigger
                        </th>
                        <th className="text-left py-2 px-3 text-slate-400">
                          Days
                        </th>
                        <th className="text-left py-2 px-3 text-slate-400">
                          Exposure
                        </th>
                        <th className="text-left py-2 px-3 text-slate-400">
                          Kill switch
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {terminationThreats.map((t) => (
                        <tr
                          key={t.client + t.contract}
                          className="border-b border-slate-800 hover:bg-slate-900/60 transition-colors"
                        >
                          <td className="py-3 px-3 font-semibold text-slate-100">
                            {t.client}
                          </td>
                          <td className="py-3 px-3 text-slate-300">
                            {t.contract}
                          </td>
                          <td className="py-3 px-3">
                            <span
                              className={clsx(
                                'px-2 py-0.5 rounded-full text-[11px] font-semibold',
                                t.risk === 'Critical'
                                  ? 'bg-red-500/20 text-red-300'
                                  : t.risk === 'High'
                                  ? 'bg-amber-500/20 text-amber-300'
                                  : 'bg-emerald-500/20 text-emerald-300'
                              )}
                            >
                              {t.risk}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-slate-300">
                            {t.trigger}
                          </td>
                          <td className="py-3 px-3">
                            <span
                              className={clsx(
                                'font-bold',
                                t.daysToDeadline <= 60
                                  ? 'text-red-400'
                                  : 'text-amber-300'
                              )}
                            >
                              {t.daysToDeadline}d
                            </span>
                          </td>
                          <td className="py-3 px-3 font-semibold text-slate-100">
                            {t.exposure}
                          </td>
                          <td className="py-3 px-3 text-[11px] text-cyan-300">
                            {t.killSwitch}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mandate generator */}
              <div className="rounded-2xl border border-emerald-500/40 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-[0_0_40px_rgba(16,185,129,0.15)]">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-3 rounded-xl bg-emerald-500/15">
                    <Briefcase className="w-5 h-5 text-emerald-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-emerald-200">
                      Mandate generator
                    </h3>
                    <p className="text-xs text-slate-400">
                      Billable pathways derived from the live signal set
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  {intelligenceMandates.map((m) => (
                    <div
                      key={m.title}
                      className={clsx(
                        'rounded-xl border-2 bg-slate-900/80 p-5 transition-all hover:scale-[1.01]',
                        m.riskLevel === 'critical'
                          ? 'border-red-500/60 hover:border-red-400'
                          : 'border-amber-500/60 hover:border-amber-400'
                      )}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{m.flag}</span>
                          <div>
                            <h4 className="text-sm font-semibold text-slate-100">
                              {m.title}
                            </h4>
                            <p className="text-[11px] text-slate-400">
                              {m.client}
                            </p>
                          </div>
                        </div>
                        <span
                          className={clsx(
                            'px-2 py-0.5 rounded-full text-[11px] font-bold border',
                            riskLabelClass(m.riskLevel)
                          )}
                        >
                          {m.riskLevel.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mb-3">
                        {m.description}
                      </p>
                      <div className="space-y-2 mb-3 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">
                            Strategic value
                          </span>
                          <span className="text-emerald-300 font-semibold">
                            {m.strategicValue}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Complexity</span>
                          <span
                            className={clsx(
                              'px-2 py-0.5 rounded-full font-semibold',
                              complexityClass(m.complexity)
                            )}
                          >
                            {m.complexity}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">
                            Target completion
                          </span>
                          <span className="text-amber-300 font-semibold">
                            {m.deadline}
                          </span>
                        </div>
                      </div>
                      <div className="pt-2 border-t border-slate-700">
                        <p className="text-[11px] text-slate-400 mb-1">
                          Required Proof Packs
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {m.relatedEvidence.map((e) => (
                            <span
                              key={e}
                              className="px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/40 text-[11px] text-cyan-300"
                            >
                              {e}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Volatility index */}
              <div className="rounded-2xl border border-sky-500/40 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-[0_0_40px_rgba(56,189,248,0.15)]">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-3 rounded-xl bg-sky-500/15">
                    <Activity className="w-5 h-5 text-sky-300" />
                  </div>
                <div>
                    <h3 className="font-semibold text-sky-200">
                      Regulatory volatility index
                    </h3>
                    <p className="text-xs text-slate-400">
                      30-day rolling window · mining, minerals, FPIC, export
                      control
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  {regulatoryVolatility.map((r) => (
                    <div
                      key={r.region}
                      className="rounded-xl border border-slate-700/60 bg-slate-900/80 p-4"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{r.flag}</span>
                          <span className="font-semibold text-slate-100 text-sm">
                            {r.region}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-[11px]">
                          <span className="text-slate-400">
                            {r.recentChanges} recent changes
                          </span>
                          <span
                            className={clsx(
                              'px-2 py-0.5 rounded-full font-semibold',
                              r.trend === 'increasing'
                                ? 'bg-red-500/20 text-red-300'
                                : 'bg-emerald-500/20 text-emerald-300'
                            )}
                          >
                            {r.trend}
                          </span>
                        </div>
                      </div>
                      <div className="relative h-2.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={clsx(
                            'absolute left-0 top-0 h-full rounded-full',
                            gravityBarBg(r.score)
                          )}
                          style={{ width: `${r.score}%` }}
                        />
                      </div>
                      <div className="flex justify-between mt-2 text-[11px]">
                        <span className="text-slate-500">
                          Volatility score
                        </span>
                        <span className="text-slate-100 font-semibold">
                          {r.score}/100
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* ARBITRATION MODE */}
          {viewMode === 'ARBITRATION' && (
            <section className="space-y-8">
              <h2 className="text-2xl font-semibold text-purple-200">
                Arbitration · Contradiction Engine &amp; Immutable Proof Packs
              </h2>

              {/* Active Arbitration Cases */}
              <div className="rounded-2xl border border-purple-500/40 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-[0_0_40px_rgba(168,85,247,0.18)]">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-3 rounded-xl bg-purple-500/20">
                    <Scale className="w-5 h-5 text-purple-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-purple-200">
                      Active / Illustrative arbitration matters
                    </h3>
                    <p className="text-xs text-slate-400">
                      Focus: how physics-backed evidence shifts the burden
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  {arbitrationCases.map((c) => (
                    <div
                      key={c.case}
                      className="rounded-xl border border-slate-700/60 bg-slate-900/80 p-5"
                    >
                      <div className="flex items-start justify-between mb-4 gap-4">
                        <div>
                          <h4 className="font-semibold text-slate-100 text-sm mb-1">
                            {c.case}
                          </h4>
                          <p className="text-[11px] text-slate-400">
                            {c.tribunal} · {c.status}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-purple-300">
                            {c.claimAmount}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            Claim amount (illustrative)
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="rounded-lg bg-red-500/10 border border-red-500/40 p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <AlertTriangle className="w-3.5 h-3.5 text-red-300" />
                            <span className="font-semibold text-red-200">
                              Contradictions detected
                            </span>
                          </div>
                          <div className="text-xl font-bold text-red-300">
                            {c.contradictions}
                          </div>
                        </div>
                        <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/40 p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <Gauge className="w-3.5 h-3.5 text-emerald-300" />
                            <span className="font-semibold text-emerald-200">
                              Evidence Gravity
                            </span>
                          </div>
                          <div className="text-xl font-bold text-emerald-300">
                            {c.evidenceGravity}/100
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contradiction engine */}
              <div className="rounded-2xl border border-red-500/40 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-[0_0_40px_rgba(248,113,113,0.18)]">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-3 rounded-xl bg-red-500/20">
                    <Crosshair className="w-5 h-5 text-red-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-red-200">
                      Contradiction engine — arbitration lens
                    </h3>
                    <p className="text-xs text-slate-400">
                      Corporate statements vs. physical evidence, ready for
                      cross-examination
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  {corporateEvidence.map((e) => (
                    <div
                      key={e.company + e.date}
                      className="rounded-xl bg-slate-900/80 border-l-4 border-red-500/70 p-5"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-slate-100 text-sm mb-1">
                            {e.company}
                          </h4>
                          <p className="text-[11px] text-slate-400">
                            {e.type} · {e.date}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-[11px]">
                          <XCircle className="w-3.5 h-3.5 text-red-300" />
                          <span className="font-semibold text-red-200">
                            Contradiction
                          </span>
                        </div>
                      </div>
                      <div className="space-y-3 text-xs">
                        <div className="rounded-lg bg-slate-950 border border-slate-800 p-3">
                          <p className="text-slate-400 mb-1">
                            Corporate claim:
                          </p>
                          <p className="text-slate-200">{e.claim}</p>
                        </div>
                        <div className="rounded-lg bg-red-500/10 border border-red-500/40 p-3">
                          <p className="text-red-300 mb-1">
                            Physical / geo-temporal record:
                          </p>
                          <p className="text-red-100">{e.contradiction}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">
                            Evidence Gravity
                          </span>
                          <span className="font-semibold text-emerald-300">
                            {e.evidenceGravity}/100
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Proof packs (collapsible) */}
              <div className="rounded-2xl border border-cyan-500/40 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-[0_0_40px_rgba(34,211,238,0.16)]">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-cyan-500/20">
                      <Lock className="w-5 h-5 text-cyan-300" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-cyan-200">
                        Immutable Proof Packs
                      </h3>
                      <p className="text-xs text-slate-400">
                        Sealed bundles linking straight into the Vault
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowProofPacks((s) => !s)}
                    className="text-[11px] px-3 py-1 rounded-full border border-cyan-500/70 text-cyan-200 hover:bg-cyan-500/10 transition-colors"
                  >
                    {showProofPacks ? 'Hide packs' : 'Show packs'}
                  </button>
                </div>

                {showProofPacks && (
                  <div className="grid md:grid-cols-4 gap-4 mt-2">
                    {proofPacks.map((pack) => (
                      <div
                        key={pack.id}
                        onClick={() => setSelectedProofPack(pack.id)}
                        className={clsx(
                          'rounded-xl border-2 bg-slate-900/80 p-4 cursor-pointer transition-all flex flex-col justify-between',
                          selectedProofPack === pack.id
                            ? 'border-cyan-400 shadow-lg shadow-cyan-500/40'
                            : 'border-slate-700/70 hover:border-cyan-400'
                        )}
                      >
                        <div className="flex flex-col items-center text-center mb-3">
                          <div className="p-3 rounded-xl bg-slate-800 mb-3">
                            <pack.icon className="w-8 h-8 text-cyan-300" />
                          </div>
                          <h4 className="text-sm font-semibold text-slate-100 mb-1">
                            {pack.name}
                          </h4>
                          <p className="text-[11px] text-slate-400">
                            {pack.description}
                          </p>
                        </div>
                        <div className="space-y-2 text-[11px]">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-400">Sources</span>
                            <span className="text-slate-100 font-semibold">
                              {pack.sources}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-400">
                              Contradictions
                            </span>
                            <span className="text-red-300 font-semibold">
                              {pack.contradictions}
                            </span>
                          </div>
                          <div className="pt-2 border-t border-slate-800 mt-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-slate-400">
                                Evidence Gravity
                              </span>
                              <span
                                className={clsx(
                                  'font-semibold',
                                  gravityColorText(pack.evidenceGravity)
                                )}
                              >
                                {pack.evidenceGravity}/100
                              </span>
                            </div>
                            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                              <div
                                className={clsx(
                                  'h-full rounded-full',
                                  gravityBarBg(pack.evidenceGravity)
                                )}
                                style={{
                                  width: `${pack.evidenceGravity}%`
                                }}
                              />
                            </div>
                          </div>
                          {pack.vaultId && (
                            <div className="pt-2 border-t border-slate-800 mt-1">
                              <Link
                                href={`/vault/${pack.vaultId}`}
                                className="inline-flex items-center gap-1 text-[11px] text-cyan-300 hover:text-cyan-100"
                              >
                                Open in Vault
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* FINAL POSITIONING PANEL */}
          <section className="rounded-2xl border border-emerald-500/40 bg-gradient-to-br from-slate-900 to-slate-950 p-8 text-center mt-4">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400 bg-clip-text text-transparent mb-4">
              “The Earth remembers. We make that memory admissible.”
            </h2>
            <p className="text-sm text-slate-300 max-w-3xl mx-auto mb-4">
              Satellites, hydrology, FPIC testimonies, AGM transcripts and council minutes all record what actually happened. VERACITY101 doesn’t guess compliance; it aligns those records in time, seals them, and hands you a machine-readable contradiction engine.
            </p>
            <p className="text-xs text-slate-500">
              Positioning:{' '}
              <span className="text-emerald-300 font-semibold">
                Truth infrastructure for arbitration and enforcement
              </span>
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

// ---------------------------------------------------------------------------
// SUBCOMPONENTS
// ---------------------------------------------------------------------------

function ModeButton({
  label,
  icon: Icon,
  active,
  accent,
  onClick
}: {
  label: string;
  icon: React.ElementType;
  active: boolean;
  accent: 'emerald' | 'purple' | 'cyan';
  onClick: () => void;
}) {
  const activeClasses: Record<typeof accent, string> = {
    emerald: 'bg-emerald-500 text-slate-950',
    purple: 'bg-purple-500 text-slate-950',
    cyan: 'bg-cyan-500 text-slate-950'
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-all',
        active
          ? activeClasses[accent]
          : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      <span>{label}</span>
    </button>
  );
}

function EvidenceBlock({
  title,
  icon: Icon,
  children,
  border = 'border-slate-800'
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  border?: string;
}) {
  return (
    <div
      className={clsx(
        'bg-slate-900 border rounded-xl p-4 space-y-2 text-xs',
        border
      )}
    >
      <div className="flex items-center gap-2 text-[11px] text-slate-400 uppercase tracking-wide">
        <Icon className="w-3.5 h-3.5 text-emerald-400" />
        <span>{title}</span>
      </div>
      <p className="text-sm leading-snug text-slate-100">{children}</p>
    </div>
  );
}

