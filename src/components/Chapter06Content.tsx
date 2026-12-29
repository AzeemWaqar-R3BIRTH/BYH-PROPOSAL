import { CONTENT_PILLARS } from '../data/byhProposalData';

export function Chapter06Content() {
  return (
    <section
      id="content"
      className="border-b border-white/10 bg-[#131317] py-16 sm:py-24 text-[#F3EFE6]"
    >
      <div className="mx-auto max-w-6xl px-6 space-y-14">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-medium tracking-wide text-[#DFB55B]">
            Chapter 06 · Content, Campaigns & Customer Retention
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F3EFE6] text-balance">
            Proving Craftsmanship Before the First Site Visit
          </h2>
          <p className="text-base leading-relaxed text-[#B5AFA4]">
            In bespoke furniture and interior fabrication, buyers hesitate when they cannot inspect material thickness, joinery precision, or finishing discipline. Our editorial engine turns B.Y.H World’s workshop and completed spaces into ongoing commercial proof.
          </p>
        </div>

        {/* Five Editorial Content Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CONTENT_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="rounded-lg border border-white/12 bg-[#18181E] p-6 space-y-3 print-avoid-break"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="font-mono-nums text-xs font-medium text-[#DFB55B]">
                  Pillar {pillar.number}
                </span>
                <span className="text-[11px] text-[#B5AFA4]">
                  {pillar.format}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#F3EFE6]">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#B5AFA4]">
                {pillar.objective}
              </p>
            </article>
          ))}

          {/* B2B Architect & Repeat-Client Retention Card */}
          <article className="rounded-lg border border-[#C8942B]/35 bg-[#1F1D18] p-6 text-[#F3EFE6] flex flex-col justify-between space-y-4 print-avoid-break">
            <div className="space-y-2.5">
              <span className="font-mono-nums text-xs font-medium text-[#DFB55B]">
                Trade & Retention Loop
              </span>
              <h3 className="font-display text-xl font-semibold text-[#F3EFE6]">
                Architect Partnerships & Phase-Two Commissions
              </h3>
              <p className="text-sm leading-relaxed text-[#B5AFA4]">
                Residential clients rarely furnish every room at once, and architects specify repeatedly across projects. Structured post-handover follow-up and trade sample kits convert single rooms into multi-year accounts.
              </p>
            </div>
            <p className="border-t border-white/12 pt-3 text-xs text-[#DFB55B]">
              Deliverables: Architect Dossier · Material Swatch Kit · 90-Day Post-Handover Check-in
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
