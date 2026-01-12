'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { format } from 'date-fns';
import clsx from 'clsx';
import {
  Lock, Hash, ExternalLink, Users, Globe2, FileText, Shield,
  FileWarning, Gauge, CheckCircle2, AlertCircle, Clock, ArrowRight
} from 'lucide-react';

// --------------------------------------------
// Mock On-Chain Registry (replace with real API)
// --------------------------------------------
const PROOF_PACK_REGISTRY = "0x4aCe7...fF3b";

const packs = [
  {
    id: '0x1a2b...9f3c',
    name: 'KCC FPIC & ASM Pack',
    description: 'FPIC chain of custody + ASM adjacency proof.',
    icon: Users,
    issuer: 'indigenous-council.kcc.eth',
    issuedAt: 1733961600,
    sources: 37,
    contradictions: 5,
    evidenceGravity: 88,
    vaultRoot: 'ar://Qm...kcc2025',
    verified: true,
    revoked: false
  },
  {
    id: '0x8f4d...2a1e',
    name: 'Nordic Saami Pack',
    description: 'Saami parliament resolutions + corridor history.',
    icon: Globe2,
    issuer: 'saami-parliament.eth',
    issuedAt: 1731369600,
    sources: 24,
    contradictions: 3,
    evidenceGravity: 84,
    vaultRoot: 'ar://Qm...talga2025',
    verified: true,
    revoked: false
  },
  {
    id: '0xc3e9...7d4f',
    name: 'Huayou Export-Control Pack',
    description: 'Chinese dual-use & export control compliance proof.',
    icon: FileText,
    issuer: 'huayou-cobalt.eth',
    issuedAt: 1733702400,
    sources: 19,
    contradictions: 4,
    evidenceGravity: 81,
    vaultRoot: 'ar://Qm...huayou2025',
    verified: true,
    revoked: false
  },
  {
    id: '0x9b1d...e5a7',
    name: 'CATL High-Compliance Route',
    description: 'High-trust chain aligned to EU Battery Regulation.',
    icon: Shield,
    issuer: 'catl-compliance.eth',
    issuedAt: 1734048000,
    sources: 15,
    contradictions: 1,
    evidenceGravity: 93,
    vaultRoot: 'ar://Qm...catl2025',
    verified: true,
    revoked: false
  }
];

// --------------------------------------------
// UI Component
// --------------------------------------------
export default function ProofPackOnChainRegistry() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-black font-mono text-white">

      {/* HEADER */}
      <header className="border-b border-gray-900 bg-black/90">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">ProofPack On-Chain Registry</h1>
          <div className="text-xs text-gray-500 flex items-center gap-2">
            {PROOF_PACK_REGISTRY}
            <a
              href={`https://etherscan.io/address/${PROOF_PACK_REGISTRY}`}
              target="_blank"
              className="text-cyan-400 hover:text-cyan-200 flex items-center gap-1"
            >
              <Hash className="w-3 h-3"/> Contract <ExternalLink className="w-3 h-3"/>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">

        {/* BACK LINK */}
        <Link
          href="/proof-packs"
          className="text-xs text-gray-400 hover:text-cyan-300 flex items-center gap-1"
        >
          <ArrowRight className="w-3 h-3 rotate-180" /> Back to Proof Packs
        </Link>

        {/* Intro */}
        <section className="border border-gray-800 bg-gray-950/50 p-6 rounded-lg">
          <div className="flex items-start gap-3">
            <Lock className="w-7 h-7 text-cyan-400 mt-1" />
            <div>
              <h2 className="text-2xl font-bold text-cyan-300">
                No trust. Only verification.
              </h2>
              <p className="text-gray-400 mt-2">
                Every Proof Pack is Merkle-rooted, timestamped, signed, and externally verifiable.
                Revocations are public. Gravity scores are objective.  
                This is truth without intermediaries.
              </p>
            </div>
          </div>
        </section>

        {/* PACK GRID */}
        <section className="grid md:grid-cols-2 gap-6">
          {packs.map((pack) => {
            const Icon = pack.icon;

            return (
              <div
                key={pack.id}
                onClick={() => setSelected(selected === pack.id ? null : pack.id)}
                className={clsx(
                  'cursor-pointer rounded-lg border p-6 transition-all',
                  selected === pack.id
                    ? 'border-cyan-400 bg-cyan-950/20 shadow-cyan-500/20'
                    : 'border-gray-800 bg-gray-950/30 hover:border-gray-600'
                )}
              >
                {/* HEADER */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-black/40">
                      <Icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{pack.name}</h3>
                      <div className="text-[10px] text-gray-600">{pack.id}</div>
                    </div>
                  </div>
                  {pack.verified && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                  {pack.revoked && <AlertCircle className="w-5 h-5 text-red-400" />}
                </div>

                {/* Description */}
                <p className="text-sm text-gray-400 mt-3">{pack.description}</p>

                {/* INFO ROW */}
                <div className="grid grid-cols-3 gap-3 mt-5 text-xs">
                  <div className="text-center bg-gray-900/50 p-2 rounded">
                    <div className="text-gray-500">Sources</div>
                    <div className="text-xl font-bold">{pack.sources}</div>
                  </div>

                  <div className="text-center p-2 rounded border border-red-700 bg-red-950/30">
                    <div className="text-red-400 flex items-center justify-center gap-1">
                      <FileWarning className="w-3 h-3" /> Contradictions
                    </div>
                    <div className="text-xl font-bold text-red-300">{pack.contradictions}</div>
                  </div>

                  <div className="text-center bg-gray-900/50 p-2 rounded">
                    <div className="text-gray-500 flex items-center justify-center gap-1">
                      <Gauge className="w-3 h-3" /> Gravity
                    </div>
                    <div className={clsx(
                      'text-xl font-bold',
                      pack.evidenceGravity >= 90
                        ? 'text-red-400'
                        : pack.evidenceGravity >= 80
                        ? 'text-amber-300'
                        : 'text-gray-300'
                    )}>
                      {pack.evidenceGravity}
                    </div>
                  </div>
                </div>

                {/* EXPANDED DETAILS */}
                {selected === pack.id && (
                  <div className="mt-6 border-t border-gray-800 pt-4 text-xs font-mono text-gray-400">
                    <p>Issuer → {pack.issuer}</p>
                    <p>Issued → {format(new Date(pack.issuedAt * 1000), 'dd MMM yyyy')}</p>
                    <p>Merkle Root → {pack.vaultRoot}</p>

                    <pre className="bg-black/40 p-3 rounded mt-3 overflow-x-auto">
{`signature: valid
revoked:   ${pack.revoked ? 'YES' : 'NO'}
registry:  ${PROOF_PACK_REGISTRY}
verify:    ethers.utils.verifyMessage(...)`}
                    </pre>

                    <a
                      href={pack.vaultRoot}
                      target="_blank"
                      className="text-cyan-400 hover:text-cyan-200 mt-3 flex items-center gap-1"
                    >
                      <Hash className="w-3 h-3" /> View raw Merkle root
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}

