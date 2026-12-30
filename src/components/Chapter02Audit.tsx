import {
  AUDIT_ASSETS_BUILT,
  AUDIT_OPPORTUNITIES,
  MATERIAL_DIVISIONS,
} from '../data/byhProposalData';

export function Chapter02Audit() {
  return (
    <section
      id="audit"
      className="border-b border-white/10 bg-[#131317] py-16 sm:py-24 text-[#F3EFE6]"
    >
      <div className="mx-auto max-w-6xl px-6 space-y-14">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-medium tracking-wide text-[#DFB55B]">
            Chapter 02 · Brand Audit & Growth Opportunities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F3EFE6] text-balance">
            Protecting What B.Y.H World Has Built While Closing the Digital Discovery Gap
          </h2>
          <p className="text-base leading-relaxed text-[#B5AFA4]">
            Every observation below distinguishes verified public evidence from items flagged for confirmation during technical onboarding. No follower counts, revenue figures, or internal metrics are assumed.
          </p>
        </div>

        {/* Two-column Assets Built vs Strategic Opportunities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Assets Already Built */}
          <div className="rounded-lg border border-white/12 bg-[#18181E] p-6 sm:p-8 space-y-6">
            <div className="border-b border-white/10 pb-4">
              <p className="text-xs font-medium text-[#B5AFA4]">
                Verified Foundation
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#F3EFE6]">
                Assets Already Built
              </h3>
            </div>

            <div className="space-y-6">
              {AUDIT_ASSETS_BUILT.map((asset, index) => (
                <article
                  key={asset.title}
                  className="border-b border-white/8 pb-5 last:border-b-0 last:pb-0 print-avoid-break"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="text-base font-semibold text-[#F3EFE6]">
                      0{index + 1}. {asset.title}
                    </h4>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-[#DFB55B]">
                    Evidence: {asset.evidence}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#B5AFA4]">
                    {asset.whyItMatters}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Strategic Opportunities */}
          <div className="rounded-lg border border-[#C8942B]/25 bg-[#18181E] p-6 sm:p-8 space-y-6">
            <div className="border-b border-white/10 pb-4">
              <p className="text-xs font-medium text-[#DFB55B]">
                Priority Upgrades
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#F3EFE6]">
                Strategic Opportunities
              </h3>
            </div>

            <div className="space-y-6">
              {AUDIT_OPPORTUNITIES.map((opp, index) => (
                <article
                  key={opp.title}
                  className="border-b border-white/8 pb-5 last:border-b-0 last:pb-0 print-avoid-break"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-semibold text-[#F3EFE6]">
                      0{index + 1}. {opp.title}
                    </h4>
                    <span className="text-xs font-medium text-[#DFB55B]/90">
                      {opp.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#B5AFA4]">
                    {opp.observation}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#F3EFE6]/90">
                    <span className="font-semibold text-[#DFB55B]">Commercial significance: </span>
                    {opp.commercialImpact}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Four Material Divisions Deep Dive */}
        <div className="rounded-lg border border-white/12 bg-[#0D0D10] p-6 sm:p-10 text-[#F3EFE6]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/12">
            <div>
              <p className="text-xs font-medium text-[#DFB55B]">
                Material Intelligence
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F3EFE6]">
                Turning Four Fabrication Divisions Into Digital Demand Pillars
              </h3>
            </div>
            <p className="text-xs text-[#B5AFA4] max-w-sm">
              Each division attracts a distinct buyer intent, requiring tailored visual storytelling, Reels, and landing pages.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MATERIAL_DIVISIONS.map((div, idx) => (
              <div
                key={div.id}
                className="flex flex-col justify-between border-t border-white/15 pt-5 space-y-4 print-avoid-break"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-nums text-xs text-[#DFB55B]">
                      Division 0{idx + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-xs border border-white/25"
                      style={{ backgroundColor: div.materialTone }}
                    />
                  </div>
                  <h4 className="font-display text-xl font-semibold text-[#F3EFE6]">
                    {div.name}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#B5AFA4]">
                    {div.craftFocus}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <p className="text-[11px] font-semibold text-[#DFB55B]">
                    Digital Opportunity
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#F3EFE6]/90">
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
