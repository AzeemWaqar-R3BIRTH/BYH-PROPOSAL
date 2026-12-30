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
      className="border-b border-white/10 bg-[#0D0D10] py-12 sm:py-24 print-break-before text-[#F3EFE6]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10 sm:space-y-14 print:space-y-3">
        <div className="max-w-3xl space-y-2.5 sm:space-y-3 print:space-y-1.5">
          <p className="text-xs print:text-[9px] font-medium tracking-wide text-[#DFB55B]">
            Chapter 03 · Competitive Landscape (Karachi Market)
          </p>
          <h2 className="font-display text-2xl sm:text-4xl print:text-[1.7rem] print:leading-tight font-semibold text-[#F3EFE6] text-balance">
            How B.Y.H World Competes Against National Retailers and DHA Boutique Studios
          </h2>
          <p className="text-sm sm:text-base print:text-[8.8px] leading-relaxed print:leading-snug text-[#B5AFA4]">
            Five verified market benchmarks across Karachi’s furniture and interior design ecosystem, assessed strictly on positioning, digital presentation, and custom fabrication scope without fabricated performance figures.
          </p>
        </div>

        {/* Interactive Competitor Breakdown (screen only) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start print:hidden">
          <div
            className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0 snap-x"
            role="tablist"
            aria-label="Karachi Competitors"
          >
            {COMPETITORS.map((comp) => {
              const isSelected = comp.id === activeCompetitor.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCompetitorId(comp.id)}
                  className={`min-w-[205px] lg:min-w-0 lg:w-full shrink-0 snap-start text-left rounded-md border px-4 py-3 sm:py-3.5 transition-colors cursor-pointer ${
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

        {/* Print-only Full Five-Competitor Executive Dossier + B.Y.H Target Card (symmetrical 2x3) */}
        <div className="hidden print:grid print:grid-cols-2 print:gap-2.5">
          {COMPETITORS.map((comp) => (
            <article
              key={comp.id}
              className="rounded-lg border border-white/12 bg-[#16161B] p-2.5 space-y-1 print-avoid-break"
            >
              <div className="border-b border-white/10 pb-1">
                <p className="text-[7.2px] font-medium text-[#DFB55B]">
                  {comp.tier} · {comp.locationContext}
                </p>
                <h3 className="font-display text-sm font-semibold text-[#F3EFE6] leading-tight">
                  {comp.name}
                </h3>
              </div>
              <div className="space-y-1 text-[7.6px] leading-snug">
                <p className="text-[#F3EFE6]">
                  <span className="font-semibold text-[#DFB55B]">Positioning: </span>
                  {comp.positioning}
                </p>
                <p className="text-[#B5AFA4]">
                  <span className="font-semibold text-[#F3EFE6]">Opportunity: </span>
                  {comp.marketOpportunity}
                </p>
                <p className="text-[#F3EFE6]">
                  <span className="font-semibold text-[#DFB55B]">Counter Strategy: </span>
                  {comp.counterStrategy}
                </p>
              </div>
            </article>
          ))}
          <article className="rounded-lg border border-[#C8942B]/50 bg-[#1F1D18] p-2.5 space-y-1 print-accent-panel print-avoid-break">
            <div className="border-b border-white/10 pb-1">
              <p className="text-[7.2px] font-medium text-[#DFB55B]">
                Target Benchmark · Karachi Market
              </p>
              <h3 className="font-display text-sm font-semibold text-[#F3EFE6] leading-tight">
                B.Y.H World Strategic Position
              </h3>
            </div>
            <div className="space-y-1 text-[7.6px] leading-snug">
              <p className="text-[#F3EFE6]">
                <span className="font-semibold text-[#DFB55B]">Core Edge: </span>
                Integrated Wood, Metal, Fibreglass, and Glass fabrication under one accountable studio.
              </p>
              <p className="text-[#B5AFA4]">
                <span className="font-semibold text-[#F3EFE6]">Channel Priority: </span>
                Organized Instagram portfolio, Google Maps visibility, division PDF lookbooks, and qualified WhatsApp scoping.
              </p>
              <p className="text-[#F3EFE6]">
                <span className="font-semibold text-[#DFB55B]">Audience Focus: </span>
                DHA & Clifton residential villas alongside Karachi architects and commercial studios.
              </p>
            </div>
          </article>
        </div>

        {/* Mobile Stacked Comparison Cards (no horizontal pan required) */}
        <div className="space-y-3 md:hidden print:hidden">
          {COMPETITORS.map((comp) => (
            <article
              key={comp.id}
              className="rounded-lg border border-white/12 bg-[#16161B] p-4 space-y-2.5"
            >
              <div className="flex items-baseline justify-between gap-2 border-b border-white/10 pb-2">
                <h3 className="text-sm font-semibold text-[#F3EFE6]">{comp.name}</h3>
                <span className="text-[11px] text-[#DFB55B]">{comp.tier}</span>
              </div>
              <dl className="grid grid-cols-1 gap-2 text-xs">
                <div>
                  <dt className="text-[#B5AFA4]">Digital Presence & Catalogue</dt>
                  <dd className="text-[#F3EFE6]">{comp.digitalMaturity.digitalCatalog}</dd>
                </div>
                <div>
                  <dt className="text-[#B5AFA4]">Reels & Video</dt>
                  <dd className="text-[#F3EFE6]">{comp.digitalMaturity.reelsAndVideo}</dd>
                </div>
                <div>
                  <dt className="text-[#B5AFA4]">Local Search Discovery</dt>
                  <dd className="text-[#F3EFE6]">{comp.digitalMaturity.localDiscovery}</dd>
                </div>
                <div>
                  <dt className="text-[#B5AFA4]">Multi Material Fabrication</dt>
                  <dd className="text-[#F3EFE6]">{comp.digitalMaturity.customFabrication}</dd>
                </div>
              </dl>
            </article>
          ))}
          <article className="rounded-lg border border-[#C8942B]/45 bg-[#1F1D18] p-4 space-y-2.5">
            <div className="border-b border-white/10 pb-2">
              <h3 className="text-sm font-semibold text-[#DFB55B]">
                B.Y.H World (Target State)
              </h3>
            </div>
            <dl className="grid grid-cols-1 gap-2 text-xs">
              <div>
                <dt className="text-[#B5AFA4]">Digital Presence & Catalogue</dt>
                <dd className="text-[#F3EFE6]">4 Division Social, Maps & Trade Showcase</dd>
              </div>
              <div>
                <dt className="text-[#B5AFA4]">Reels & Video</dt>
                <dd className="text-[#F3EFE6]">Workshop Craft + Space Reveals</dd>
              </div>
              <div>
                <dt className="text-[#B5AFA4]">Local Search Discovery</dt>
                <dd className="text-[#F3EFE6]">Verified Karachi Maps, SEO & GEO</dd>
              </div>
              <div>
                <dt className="text-[#B5AFA4]">Multi Material Fabrication</dt>
                <dd className="font-semibold text-[#DFB55B]">Wood + Metal + Fibreglass + Glass</dd>
              </div>
            </dl>
          </article>
        </div>

        {/* Desktop & Print Comparison Matrix Table */}
        <div className="hidden md:block print:block overflow-x-auto rounded-lg border border-white/12 bg-[#16161B] print-avoid-break">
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
        <div className="grid grid-cols-1 md:grid-cols-3 print:grid-cols-3 gap-5 sm:gap-6 print:gap-2.5">
          {THREE_ADVANTAGES.map((adv) => (
            <div
              key={adv.number}
              className="rounded-lg border border-white/12 bg-[#16161B] p-5 sm:p-6 print:p-3 space-y-2.5 print:space-y-1 print-avoid-break"
            >
              <span className="font-mono-nums text-xs print:text-[8px] font-medium text-[#DFB55B]">
                Advantage {adv.number}
              </span>
              <h3 className="font-display text-xl print:text-sm font-semibold text-[#F3EFE6] leading-snug">
                {adv.title}
              </h3>
              <p className="text-sm print:text-[7.5px] leading-relaxed print:leading-snug text-[#B5AFA4]">
                {adv.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
