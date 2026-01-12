// app/proof-packs/[id]/4d/page.tsx
'use client';

import Image from 'next/image';
import { useSearchParams } from 'next/navigation'; // <-- We rely exclusively on this hook
import { useState } from 'react';

/* ──────────────────────────────────────────────
 *   Types
 * ────────────────────────────────────────────── */

type StateID = 'T0' | 'T1' | 'T2' | 'T3' | 'T4' | 'EXPORT';

type LedgerEntry = {
    type: 'SOURCE' | 'STATEMENT' | 'OBSERVATION' | 'WARNING';
    source: string;
    timestamp: string;
    content: string;
    is_discrepancy?: boolean;
};

type Frame = {
    state_id: StateID;
    as_of: string;
    image_uri: string;
    image_hash: string;
    ledger: LedgerEntry[];
};

type Artifact = {
    pack_id: string;
    project_name: string;
    created_at: string;
    renderer_version: string;
    input_hash: string;
    manifest_hash: string;
    merkle_root: string;
    frames: Frame[];
};

/* ──────────────────────────────────────────────
 *   MOCK DATA (Unchanged)
 * ────────────────────────────────────────────── */

const ARTIFACT: Artifact = {
    pack_id: 'PROJ-LIT-001',
    project_name: 'Peehee Mu’uhu (Thacker Pass) — Lithium Project',
    created_at: '2023-11-01T10:00:00Z',
    renderer_version: 'v3.1.2',
    input_hash: '2e9a5c89d7f0b1a2c3d4e5f67890a1b2',
    manifest_hash: '3c9a5c89d7f0b1a2c3d4e5f67890a1b2',
    merkle_root: '4d9a5c89d7f0b1a2c3d4e5f67890a1b2',
    frames: [
        {
            state_id: 'T0',
            as_of: '2019-06-01',
            image_uri: '/demo/t0_baseline.png',
            image_hash: 'h0a1b2c3d4e5f67890a1b2c3d4e5f678',
            ledger: [
                { type: 'SOURCE', source: 'Sentinel-2', timestamp: '2019-05-30', content: 'Baseline satellite imagery. No physical disturbance detected.' },
                { type: 'STATEMENT', source: 'Federal Gov. Policy', timestamp: '2019-05-15', content: 'Policy announced to accelerate domestic lithium exploration.' },
            ],
        },
        {
            state_id: 'T1',
            as_of: '2020-03-20',
            image_uri: '/demo/t1_proposed_boundary.png',
            image_hash: 'h1a1b2c3d4e5f67890a1b2c3d4e5f678',
            ledger: [
                { type: 'STATEMENT', source: 'Company LOI (Investor)', timestamp: '2020-03-18', content: 'Filed Letter of Intent, stating exploration activities will not breach existing water rights.' },
                { type: 'SOURCE', source: 'State Dept. of Mining', timestamp: '2020-03-19', content: 'Exploration licence granted for area within proposed boundary.' },
                { type: 'OBSERVATION', source: 'System', timestamp: '2020-03-20', content: 'Faint access tracks and proposed boundary overlay observed.' },
            ],
        },
        {
            state_id: 'T2',
            as_of: '2021-02-10',
            image_uri: '/demo/t2_permitted_boundary.png',
            image_hash: 'h2a1b2c3d4e5f67890a1b2c3d4e5f678',
            ledger: [
                { type: 'SOURCE', source: 'County Planning Permit', timestamp: '2021-02-01', content: 'Final permitted boundary (solid red overlay) published and accepted for construction.' },
                { type: 'STATEMENT', source: 'CEO Press Release', timestamp: '2021-02-10', content: 'Company assures full compliance with all licence conditions and local permits.' },
                { type: 'OBSERVATION', source: 'System', timestamp: '2021-02-10', content: 'Permitted boundary aligns perfectly with approved roads. Compliance state confirmed.' },
            ],
        },
        {
            state_id: 'T3',
            as_of: '2021-09-15',
            image_uri: '/demo/t3_conflict_boundary_breach.png',
            image_hash: 'h3a1b2c3d4e5f67890a1b2c3d4e5f678',
            ledger: [
                { type: 'STATEMENT', source: 'Company Q3 Filing (Investor)', timestamp: '2021-10-01', content: 'Declared status: "Operations remain in early preparatory phases; no material construction commenced."' },
                { type: 'OBSERVATION', source: 'System', timestamp: '2021-09-15', content: 'Active pit excavation and infrastructure detected.' },
                { type: 'WARNING', source: 'System Conflict Engine', timestamp: '2021-09-15', content: 'Spatial footprint of excavation **crosses** Permitted Boundary by 1.14 hectares.', is_discrepancy: true },
            ],
        },
        {
            state_id: 'T4',
            as_of: '2023-01-01',
            image_uri: '/demo/t4_verified_operational_state.png',
            image_hash: 'h4a1b2c3d4e5f67890a1b2c3d4e5f678',
            ledger: [
                { type: 'SOURCE', source: 'Maxar Imagery', timestamp: '2023-01-01', content: 'Final operational footprint verified (solid green overlay).' },
                { type: 'STATEMENT', source: 'Company Annual Report', timestamp: '2023-03-01', content: 'Statement on historical permitting compliance does not acknowledge T3 breach.' },
            ],
        },
        {
            state_id: 'EXPORT',
            as_of: 'Sealed',
            image_uri: '/demo/export.png',
            image_hash: 'hx_export_final_sealed',
            ledger: [
                {
                    type: 'OBSERVATION',
                    source: 'System',
                    timestamp: new Date().toISOString(),
                    content: 'All temporal states collapsed into a single sealed evidentiary exhibit.',
                },
                {
                    type: 'SOURCE',
                    source: 'Proof Engine',
                    timestamp: new Date().toISOString(),
                    content: 'Rendered from verified frames T0–T4. This image is immutable and ready for tribunal submission.',
                },
            ],
        },
    ],
};

/* ──────────────────────────────────────────────
 *   Helpers
 * ────────────────────────────────────────────── */

const STATES: StateID[] = ['T0', 'T1', 'T2', 'T3', 'T4', 'EXPORT'];

// Simplified getInitialState to safely read from the URL provided by the hook
function getInitialState(params: URLSearchParams): StateID {
    const s = params.get('state') as StateID | null;
    return s && STATES.includes(s) ? s : 'T3';
}

const getStateColor = (stateId: StateID): string => {
    if (stateId === 'T3') return 'border-red-600 bg-red-950';
    if (stateId === 'EXPORT') return 'border-amber-500 bg-amber-950/50';
    if (stateId === 'T4') return 'border-slate-600 bg-slate-900';
    return 'border-green-600 bg-green-950/20';
};

/* ──────────────────────────────────────────────
 *   Page Component (App Router Compliant)
 * ────────────────────────────────────────────── */

export default function ProofPack4DPage({
    params,
}: {
    params: { id: string };
}) {
    // FIX 1: Use the hook inside the client component to safely read searchParams
    const searchParams = useSearchParams();
    const [activeState, setActiveState] = useState<StateID>(getInitialState(searchParams));

    const frame =
        ARTIFACT.frames.find((f) => f.state_id === activeState) ??
        ARTIFACT.frames[0];

    const stateColorClasses = getStateColor(activeState);

    const getStateStatus = (stateId: StateID): string => {
        if (stateId === 'T3') return 'WARNING';
        if (stateId === 'EXPORT') return 'SEALED';
        return 'LOCKED';
    };
    
    const handleExportClick = () => {
        setActiveState('EXPORT');
        window.history.pushState(null, '', `?state=EXPORT`);
    };

    return (
        <main className="min-h-screen bg-black text-slate-100 px-6 py-10 font-mono">
            {/* A. Proof Pack Header */}
            <header className="max-w-7xl mx-auto border-b border-slate-800 pb-6">
                <h1 className="text-2xl font-semibold">{ARTIFACT.project_name}</h1>
                <div className="flex justify-between items-end mt-1">
                    <p className="text-sm text-slate-400">4D Spatial–Temporal Reality Object</p>
                    <button className="text-xs text-blue-400 border border-blue-600 px-3 py-1 rounded hover:bg-blue-900 transition-colors">
                        View On-Chain Record
                    </button>
                </div>
                <div className="flex flex-wrap gap-x-6 text-xs text-slate-500 pt-2">
                    <span>Pack ID: **{ARTIFACT.pack_id}**</span>
                    <span>Renderer: {ARTIFACT.renderer_version}</span>
                    <span>Created: {new Date(ARTIFACT.created_at).toLocaleDateString()}</span>
                </div>
            </header>

            {/* B. Temporal Navigation */}
            <nav className="max-w-7xl mx-auto mt-6 flex gap-2">
                {STATES.map((s) => (
                    <button
                        key={s}
                        onClick={() => {
                            setActiveState(s);
                            window.history.pushState(null, '', `?state=${s}`);
                        }}
                        className={`px-4 py-2 rounded text-sm transition-colors ${
                            s === activeState
                                ? `bg-white text-black font-bold shadow-lg`
                                : `border border-slate-700 text-slate-400 hover:bg-slate-800`
                        }`}
                    >
                        {s} — {ARTIFACT.frames.find((f) => f.state_id === s)?.as_of}
                    </button>
                ))}
            </nav>

            {/* C & D. Body (Image + Ledger) */}
            <section className="max-w-7xl mx-auto mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* C. Image */}
                <div className={`lg:col-span-2 ${stateColorClasses} border-2 rounded overflow-hidden shadow-xl`}>
                    <Image
                        src={frame.image_uri}
                        alt={`${frame.state_id} spatial frame`}
                        width={1600}
                        height={900}
                        className="w-full object-cover"
                        priority
                        unoptimized
                    />
                </div>

                {/* D. Ledger */}
                <aside className="space-y-4">
                    {/* State Summary Block */}
                    <div className={`border-2 rounded p-4 ${stateColorClasses}`}>
                        <h2 className="font-bold text-lg flex justify-between">
                            State {frame.state_id}
                            <span className="text-sm font-normal">
                                {getStateStatus(frame.state_id)}
                            </span>
                        </h2>
                        <p className="text-xs text-slate-300">As of **{frame.as_of}**</p>
                        <p className="text-xs text-slate-500 mt-2 truncate">
                            Frame Hash: {frame.image_hash.substring(0, 24)}...
                        </p>
                    </div>

                    {/* Ledger Entries */}
                    {frame.ledger.map((e, i) => (
                        <div
                            key={i}
                            className={`p-3 rounded border text-sm ${
                                e.is_discrepancy
                                    ? 'border-red-700 bg-red-900 text-red-100 font-semibold'
                                    : 'border-slate-800 bg-slate-900 text-slate-200'
                            }`}
                        >
                            <span className="text-xs font-mono opacity-60">[{e.type} | {e.source}]</span>
                            <p className="mt-1">{e.content}</p>
                        </div>
                    ))}
                </aside>
            </section>

            {/* E. Integrity, Anchoring & Export */}
            <section className="max-w-7xl mx-auto mt-16 text-xs border-t border-slate-700 pt-6">
                <h3 className="font-semibold text-slate-400 mb-3">
                    Evidentiary Integrity & Anchoring
                </h3>
                <div className="flex flex-wrap gap-x-8 gap-y-2 text-slate-500">
                    <span>**Merkle Root:** {ARTIFACT.merkle_root.substring(0, 48)}...</span>
                    <span>**Manifest Hash (Logic Lock):** {ARTIFACT.manifest_hash.substring(0, 48)}...</span>
                </div>
                {/* Updated Export Button */}
                <button
                    onClick={handleExportClick}
                    className="mt-6 px-4 py-2 bg-amber-600 hover:bg-amber-500 rounded text-black font-bold transition-colors shadow-lg"
                >
                    Export Sealed Proof Pack (PDF/PNG)
                </button>
            </section>
        </main>
    );
}
