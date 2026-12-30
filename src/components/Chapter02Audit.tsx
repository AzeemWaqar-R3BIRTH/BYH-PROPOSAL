import {
  AUDIT_ASSETS_BUILT,
  AUDIT_OPPORTUNITIES,
  MATERIAL_DIVISIONS,
} from '../data/byhProposalData';

export function Chapter02Audit() {
  return (
    <section
      id="audit"
      className="border-b border-white/10 bg-[#131317] py-12 sm:py-24 print-break-before text-[#F3EFE6]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10 sm:space-y-14 print:space-y-4">
        <div className="max-w-3xl space-y-2.5 sm:space-y-3 print:space-y-1.5">
          <p className="text-xs print:text-[9px] font-medium tracking-wide text-[#DFB55B]">
            Chapter 02 · Brand Audit & Growth Opportunities
          </p>
          <h2 className="font-display text-2xl sm:text-4xl print:text-[1.75rem] print:leading-tight font-semibold text-[#F3EFE6] text-balance">
            Protecting What B.Y.H World Has Built While Closing the Digital Discovery Gap
          </h2>
          <p className="text-sm sm:text-base print:text-[9px] leading-relaxed text-[#B5AFA4]">
            Every observation below distinguishes verified public evidence from items flagged for confirmation during technical onboarding. No follower counts, revenue figures, or internal metrics are assumed.
          </p>
        </div>

        {/* Two-column Assets Built vs Strategic Opportunities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 print:grid-cols-2 gap-6 sm:gap-8 print:gap-3.5">
          {/* Assets Already Built */}
          <div className="rounded-lg border border-white/12 bg-[#18181E] p-5 sm:p-8 print:p-4 space-y-5 print:space-y-2.5 print-avoid-break">
            <div className="border-b border-white/10 pb-4 print:pb-2">
              <p className="text-xs print:text-[8.5px] font-medium text-[#B5AFA4]">
                Verified Foundation
              </p>
              <h3 className="mt-1 font-display text-2xl print:text-lg font-semibold text-[#F3EFE6]">
                Assets Already Built
              </h3>
            </div>

            <div className="space-y-6 print:space-y-2.5">
              {AUDIT_ASSETS_BUILT.map((asset, index) => (
                <article
                  key={asset.title}
                  className="border-b border-white/8 pb-5 print:pb-2.5 last:border-b-0 last:pb-0 print-avoid-break"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="text-base print:text-[9.5px] font-semibold text-[#F3EFE6]">
                      0{index + 1}. {asset.title}
                    </h4>
                  </div>
                  <p className="mt-1.5 print:mt-0.5 text-xs print:text-[8px] font-medium text-[#DFB55B]">
                    Evidence: {asset.evidence}
                  </p>
                  <p className="mt-2 print:mt-1 text-sm print:text-[8.2px] leading-relaxed print:leading-snug text-[#B5AFA4]">
                    {asset.whyItMatters}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Strategic Opportunities */}
          <div className="rounded-lg border border-[#C8942B]/25 bg-[#18181E] p-5 sm:p-8 print:p-4 space-y-5 print:space-y-2.5 print-avoid-break">
            <div className="border-b border-white/10 pb-4 print:pb-2">
              <p className="text-xs print:text-[8.5px] font-medium text-[#DFB55B]">
                Priority Upgrades
              </p>
              <h3 className="mt-1 font-display text-2xl print:text-lg font-semibold text-[#F3EFE6]">
                Strategic Opportunities
              </h3>
            </div>

            <div className="space-y-6 print:space-y-2.5">
              {AUDIT_OPPORTUNITIES.map((opp, index) => (
                <article
                  key={opp.title}
                  className="border-b border-white/8 pb-5 print:pb-2.5 last:border-b-0 last:pb-0 print-avoid-break"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base print:text-[9.5px] font-semibold text-[#F3EFE6]">
                      0{index + 1}. {opp.title}
                    </h4>
                    <span className="text-xs print:text-[7.5px] font-medium text-[#DFB55B]/90">
                      {opp.status}
                    </span>
                  </div>
                  <p className="mt-1.5 print:mt-0.5 text-sm print:text-[8.2px] leading-relaxed print:leading-snug text-[#B5AFA4]">
                    {opp.observation}
                  </p>
                  <p className="mt-2 print:mt-1 text-xs print:text-[8px] leading-relaxed print:leading-snug text-[#F3EFE6]/90">
                    <span className="font-semibold text-[#DFB55B]">Commercial significance: </span>
                    {opp.commercialImpact}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Four Material Divisions Deep Dive */}
        <div className="rounded-lg border border-white/12 bg-[#0D0D10] p-5 sm:p-10 print:p-4 text-[#F3EFE6] print-avoid-break">
          <div className="flex flex-col md:flex-row md:items-end print:flex-row print:items-end justify-between gap-4 pb-5 print:pb-2.5 border-b border-white/12">
            <div>
              <p className="text-xs print:text-[8.5px] font-medium text-[#DFB55B]">
                Material Intelligence
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl print:text-lg font-semibold text-[#F3EFE6]">
                Turning Four Fabrication Divisions Into Digital Demand Pillars
              </h3>
            </div>
            <p className="text-xs print:text-[8px] text-[#B5AFA4] max-w-sm">
              Each division attracts a distinct buyer intent, requiring tailored visual storytelling, Reels, and division lookbooks.
            </p>
          </div>

          <div className="mt-6 sm:mt-8 print:mt-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 print:grid-cols-4 gap-6 print:gap-3">
            {MATERIAL_DIVISIONS.map((div, idx) => (
              <div
                key={div.id}
                className="flex flex-col justify-between border-t border-white/15 pt-4 sm:pt-5 print:pt-2 space-y-3 print:space-y-1.5 print-avoid-break"
              >
                <div className="space-y-2.5 print:space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-nums text-xs print:text-[8px] text-[#DFB55B]">
                      Division 0{idx + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-xs border border-white/25"
                      style={{ backgroundColor: div.materialTone }}
                    />
                  </div>
                  <h4 className="font-display text-xl print:text-base font-semibold text-[#F3EFE6]">
                    {div.name}
                  </h4>
                  <p className="text-xs print:text-[8px] leading-relaxed print:leading-snug text-[#B5AFA4]">
                    {div.craftFocus}
                  </p>
                </div>

                <div className="pt-3 print:pt-1.5 border-t border-white/10">
                  <p className="text-[11px] print:text-[7.5px] font-semibold text-[#DFB55B]">
                    Digital Opportunity
                  </p>
                  <p className="mt-1 text-xs print:text-[8px] leading-relaxed print:leading-snug text-[#F3EFE6]/90">
                    {div.digitalOpportunity}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
