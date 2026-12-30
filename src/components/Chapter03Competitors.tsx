import { useState } from 'react';
import { COMPETITORS } from '../data/byhProposalData';

const THREE_ADVANTAGES = [
  {
    number: '01',
    title: 'Single Source Four Material Execution',
    description:
      'While national retailers standardize around catalog wood and boutique studios subcontract metalwork and glazing, B.Y.H World can own the narrative of unified Wood, Metal, Fibreglass, and Glass accountability.',
  },
  {
    number: '02',
    title: 'Bespoke Architectural Range Beyond Catalog Sizing',
    description:
      'Homeowners in DHA and Clifton renovating villas or executive offices rarely fit off the shelf modular dimensions. Custom engineered spatial fabrication eliminates dead corners and material mismatches.',
  },
  {
    number: '03',
    title: 'Dual Consumer & Architect Trade Positioning',
    description:
      'Instead of competing only for retail walk ins against Habitt or ChenOne, B.Y.H World can operate as both a direct client studio and the preferred fabrication house for Karachi architects.',
  },
];

export function Chapter03Competitors() {
  const [selectedCompetitorId, setSelectedCompetitorId] = useState(COMPETITORS[0].id);
  const activeCompetitor =
    COMPETITORS.find((c) => c.id === selectedCompetitorId) ?? COMPETITORS[0];

  return (
    <section
      id="competitors"
      className="border-b border-white/10 bg-[#0D0D10] py-16 sm:py-24 text-[#F3EFE6]"
    >
      <div className="mx-auto max-w-6xl px-6 space-y-14">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-medium tracking-wide text-[#DFB55B]">
            Chapter 03 · Competitive Landscape (Karachi Market)
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F3EFE6] text-balance">
            How B.Y.H World Competes Against National Retailers and DHA Boutique Studios
          </h2>
          <p className="text-base leading-relaxed text-[#B5AFA4]">
            Five verified market benchmarks across Karachi’s furniture and interior design ecosystem, assessed strictly on positioning, digital presentation, and custom fabrication scope without fabricated performance figures.
          </p>
        </div>

        {/* Interactive Competitor Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2" role="tablist" aria-label="Karachi Competitors">
            {COMPETITORS.map((comp) => {
              const isSelected = comp.id === activeCompetitor.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCompetitorId(comp.id)}
                  className={`w-full text-left rounded-md border px-4 py-3.5 transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#C8942B] bg-[#C8942B] text-[#111114]'
                      : 'border-white/12 bg-[#16161B] text-[#F3EFE6] hover:border-[#C8942B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{comp.name}</span>
                    <span
                      className={`text-[11px] font-medium ${
                        isSelected ? 'text-[#111114]/80' : 'text-[#DFB55B]'
                      }`}
                    >
                      {comp.tier}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-xs truncate ${
                      isSelected ? 'text-[#111114]/80' : 'text-[#B5AFA4]'
                    }`}
                  >
                    {comp.locationContext}
                  </p>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="lg:col-span-8 rounded-lg border border-white/12 bg-[#16161B] p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-medium text-[#DFB55B]">
                  {activeCompetitor.tier} · {activeCompetitor.locationContext}
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F3EFE6]">
                  {activeCompetitor.name}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B5AFA4]">
                  Positioning
                </h4>
                <p className="text-sm leading-relaxed text-[#F3EFE6]">
                  {activeCompetitor.positioning}
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B5AFA4]">
                  Competitive Advantage
                </h4>
                <p className="text-sm leading-relaxed text-[#F3EFE6]">
                  {activeCompetitor.competitiveAdvantage}
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B5AFA4]">
                  Market Opportunity for B.Y.H World
                </h4>
                <p className="text-sm leading-relaxed text-[#B5AFA4]">
                  {activeCompetitor.marketOpportunity}
                </p>
              </div>

              <div className="rounded-md border border-[#C8942B]/35 bg-[#1F1D18] p-4 space-y-1.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#DFB55B]">
                  Rex Media Counter Strategy
                </h4>
                <p className="text-sm leading-relaxed text-[#F3EFE6]">
                  {activeCompetitor.counterStrategy}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Matrix Table */}
        <div className="overflow-x-auto rounded-lg border border-white/12 bg-[#16161B]">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/12 bg-[#1D1D24] text-xs font-semibold text-[#F3EFE6]">
                <th className="py-3.5 px-4">Competitor / Benchmark</th>
                <th className="py-3.5 px-4">Digital Presence & Catalogue</th>
                <th className="py-3.5 px-4">Reels & Video</th>
                <th className="py-3.5 px-4">Local Search Discovery</th>
                <th className="py-3.5 px-4">Multi Material Fabrication</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {COMPETITORS.map((comp) => (
                <tr key={comp.id} className="hover:bg-white/[0.03]">
                  <td className="py-3.5 px-4 font-semibold text-[#F3EFE6]">
                    {comp.name}
                  </td>
                  <td className="py-3.5 px-4 text-[#B5AFA4]">
                    {comp.digitalMaturity.digitalCatalog}
                  </td>
                  <td className="py-3.5 px-4 text-[#B5AFA4]">
                    {comp.digitalMaturity.reelsAndVideo}
                  </td>
                  <td className="py-3.5 px-4 text-[#B5AFA4]">
                    {comp.digitalMaturity.localDiscovery}
                  </td>
                  <td className="py-3.5 px-4 text-[#B5AFA4]">
                    {comp.digitalMaturity.customFabrication}
                  </td>
                </tr>
              ))}
              <tr className="bg-[#1F1D18] text-[#F3EFE6] border-t border-[#C8942B]/40">
                <td className="py-3.5 px-4 font-semibold text-[#DFB55B]">
                  B.Y.H World (Target State)
                </td>
                <td className="py-3.5 px-4">
                  4 Division Social, Maps & Trade Showcase
                </td>
                <td className="py-3.5 px-4">
                  Workshop Craft + Space Reveals
                </td>
                <td className="py-3.5 px-4">
                  Verified Karachi Maps, SEO & GEO
                </td>
                <td className="py-3.5 px-4 font-medium text-[#DFB55B]">
                  Wood + Metal + Fibreglass + Glass
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Three Defensible Advantages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {THREE_ADVANTAGES.map((adv) => (
            <div
              key={adv.number}
              className="rounded-lg border border-white/12 bg-[#16161B] p-6 space-y-3 print-avoid-break"
            >
              <span className="font-mono-nums text-xs font-medium text-[#DFB55B]">
                Advantage {adv.number}
              </span>
              <h3 className="font-display text-xl font-semibold text-[#F3EFE6]">
                {adv.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#B5AFA4]">
                {adv.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
