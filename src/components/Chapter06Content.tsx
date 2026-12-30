import { CONTENT_PILLARS } from '../data/byhProposalData';

export function Chapter06Content() {
  return (
    <section
      id="content"
      className="border-b border-white/10 bg-[#131317] py-12 sm:py-24 print:pt-6 text-[#F3EFE6]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10 sm:space-y-14 print:space-y-3">
        <div className="max-w-3xl space-y-2.5 sm:space-y-3 print:space-y-1">
          <p className="text-xs print:text-[8.5px] font-medium tracking-wide text-[#DFB55B]">
            Chapter 06 · Content, Campaigns & Customer Retention
          </p>
          <h2 className="font-display text-2xl sm:text-4xl print:text-[1.55rem] print:leading-tight font-semibold text-[#F3EFE6] text-balance">
            Proving Craftsmanship Before the First Site Visit
          </h2>
          <p className="text-sm sm:text-base print:text-[8.5px] leading-relaxed print:leading-snug text-[#B5AFA4]">
            In bespoke furniture and interior fabrication, buyers hesitate when they cannot inspect material thickness, joinery precision, or finishing discipline. Our editorial engine turns B.Y.H World’s workshop and completed spaces into ongoing commercial proof.
          </p>
        </div>

        {/* Five Editorial Content Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 print:grid-cols-3 gap-5 sm:gap-6 print:gap-2.5">
          {CONTENT_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="rounded-lg border border-white/12 bg-[#18181E] p-5 sm:p-6 print:p-2.5 space-y-2.5 print:space-y-1 print-avoid-break"
            >
              <div className="flex flex-wrap items-center justify-between gap-1 border-b border-white/10 pb-2 print:pb-1">
                <span className="font-mono-nums text-xs print:text-[7.5px] font-medium text-[#DFB55B]">
                  Pillar {pillar.number}
                </span>
                <span className="text-[11px] print:text-[7px] text-[#B5AFA4]">
                  {pillar.format}
                </span>
              </div>
              <h3 className="font-display text-xl print:text-sm font-semibold text-[#F3EFE6] leading-snug">
                {pillar.title}
              </h3>
              <p className="text-sm print:text-[7.6px] leading-relaxed print:leading-snug text-[#B5AFA4]">
                {pillar.objective}
              </p>
            </article>
          ))}

          {/* B2B Architect & Repeat-Client Retention Card */}
          <article className="rounded-lg border border-[#C8942B]/35 bg-[#1F1D18] p-5 sm:p-6 print:p-2.5 text-[#F3EFE6] flex flex-col justify-between space-y-3 print:space-y-1.5 print-accent-panel print-avoid-break">
            <div className="space-y-2 print:space-y-1">
              <span className="font-mono-nums text-xs print:text-[7.5px] font-medium text-[#DFB55B]">
                Trade & Retention Loop
              </span>
              <h3 className="font-display text-xl print:text-sm font-semibold text-[#F3EFE6] leading-snug">
                Architect Partnerships & Phase Two Commissions
              </h3>
              <p className="text-sm print:text-[7.6px] leading-relaxed print:leading-snug text-[#B5AFA4]">
                Residential clients rarely furnish every room at once, and architects specify repeatedly across projects. Structured post handover follow up and trade sample kits convert single rooms into multi year accounts.
              </p>
            </div>
            <p className="border-t border-white/12 pt-2.5 print:pt-1 text-xs print:text-[7.2px] text-[#DFB55B]">
              Deliverables: Architect Dossier · Material Swatch Kit · 90 Day Post Handover Review
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
