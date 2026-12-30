const DISCOVERY_JOURNEY = [
  {
    step: '01',
    stage: 'Intent & Local Search Discovery',
    channels: 'Google Search · Google Maps · AI Answer Engines',
    whatChanges:
      'Build verified Google Business Profile authority, accurate Karachi service geography, and consistent business details highlighting bespoke wood furniture, architectural metalwork, sculpted fibreglass, and structural glass.',
    outcome:
      'Qualified homeowners and architects searching Karachi interior fabrication find B.Y.H World alongside accurate material capabilities.',
  },
  {
    step: '02',
    stage: 'Social Showcase Validation',
    channels: '@byhworld Instagram · Curated Division Lookbooks',
    whatChanges:
      'Organize @byhworld with dedicated Story Highlights, pinned project showcases, and shareable mobile PDF lookbooks covering every material division and workshop craft process.',
    outcome:
      'Builds prior confidence so prospects arrive already convinced of B.Y.H World’s four material engineering standard.',
  },
  {
    step: '03',
    stage: 'Local Reputation & Maps Proof',
    channels: 'Google Business Profile · Post Handover Review Flow',
    whatChanges:
      'Verify showroom and studio listing details, publish architectural case studies, and collect genuine client reviews after project completion.',
    outcome:
      'Establishes transparent local trust without relying solely on private referrals.',
  },
  {
    step: '04',
    stage: 'Guided WhatsApp & Consultation Qualification',
    channels: 'Instagram DM Routing · WhatsApp Business Concierge',
    whatChanges:
      'Capture space type (Villa, Apartment, Commercial), required divisions (Wood, Metal, Fibreglass, Glass), and timeline before scheduling a site visit.',
    outcome:
      'Senior consultants enter every meeting with complete project context and higher conversion readiness.',
  },
];

export function Chapter05Discovery() {
  return (
    <section
      id="discovery"
      className="border-b border-white/10 bg-[#0D0D10] py-16 sm:py-24 text-[#F3EFE6]"
    >
      <div className="mx-auto max-w-6xl px-6 space-y-14">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-medium tracking-wide text-[#DFB55B]">
            Chapter 05 · Digital Discovery & Conversion Infrastructure
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F3EFE6] text-balance">
            Turning Instagram, Google Maps, and WhatsApp Into a Qualified Consultation Funnel
          </h2>
          <p className="text-base leading-relaxed text-[#B5AFA4]">
            Rather than promising artificial search rankings, Rex Media builds the verifiable foundation across organized social showcases, local business signals, and structured WhatsApp qualification that search platforms and discerning buyers reward.
          </p>
        </div>

        {/* Four Stage Customer Journey Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DISCOVERY_JOURNEY.map((item) => (
            <article
              key={item.step}
              className="rounded-lg border border-white/12 bg-[#16161B] p-6 flex flex-col justify-between space-y-5 print-avoid-break"
            >
              <div className="space-y-3">
                <span className="font-mono-nums text-xs font-medium text-[#DFB55B]">
                  Stage {item.step}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#F3EFE6]">
                  {item.stage}
                </h3>
                <p className="text-xs font-medium text-[#DFB55B]/85">
                  {item.channels}
                </p>
                <p className="text-sm leading-relaxed text-[#B5AFA4]">
                  {item.whatChanges}
                </p>
              </div>

              <div className="border-t border-white/10 pt-3">
                <p className="text-xs leading-relaxed text-[#F3EFE6]/90">
                  <span className="font-semibold text-[#DFB55B]">Commercial impact: </span>
                  {item.outcome}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Conversion Foundations */}
        <div className="rounded-lg border border-white/12 bg-[#151519] p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#DFB55B]">
                Conversion Engineering
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#F3EFE6]">
                Three Pillars of Inquiry Capture
              </h3>
              <p className="text-sm leading-relaxed text-[#B5AFA4]">
                Every visit from Instagram, Meta Ads, or Google Maps is routed toward measurable project scoping.
              </p>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="rounded-md border border-white/10 bg-[#1B1B20] p-4 space-y-2">
                <h4 className="text-sm font-semibold text-[#F3EFE6]">
                  Division PDF Lookbooks
                </h4>
                <p className="text-xs leading-relaxed text-[#B5AFA4]">
                  Curated mobile lookbooks for Wood, Metal, Fibreglass, and Glass let prospects review relevant craftsmanship directly from Instagram or WhatsApp.
                </p>
              </div>

              <div className="rounded-md border border-white/10 bg-[#1B1B20] p-4 space-y-2">
                <h4 className="text-sm font-semibold text-[#F3EFE6]">
                  WhatsApp Context Prefill
                </h4>
                <p className="text-xs leading-relaxed text-[#B5AFA4]">
                  Meta ad and profile links pass selected division, property zone, and scope summary directly into WhatsApp so teams respond faster.
                </p>
              </div>

              <div className="rounded-md border border-white/10 bg-[#1B1B20] p-4 space-y-2">
                <h4 className="text-sm font-semibold text-[#F3EFE6]">
                  Local Citation Clarity
                </h4>
                <p className="text-xs leading-relaxed text-[#B5AFA4]">
                  Consistent business name, address, hours, and verified reviews help Google Maps and AI assistants accurately reference B.Y.H World in Karachi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
