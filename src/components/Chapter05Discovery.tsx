const DISCOVERY_JOURNEY = [
  {
    step: '01',
    stage: 'Intent & Search Discovery',
    channels: 'Google Search · Google Maps · AI Answer Engines (GEO/AIO)',
    whatChanges:
      'Structure byhworld.com with clear schema markup, Karachi service geography, and division level pages for bespoke wood furniture, architectural metalwork, sculpted fibreglass, and structural glass.',
    outcome:
      'Qualified homeowners and architects searching Karachi interior fabrication find B.Y.H World alongside accurate material capabilities.',
  },
  {
    step: '02',
    stage: 'Digital Showroom Validation',
    channels: 'byhworld.com Multi Division Galleries · @byhworld',
    whatChanges:
      'Replace the current placeholder domain state with dedicated division showcases, project specifications, and workshop craft documentation.',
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
    channels: 'Interactive Scope Form · WhatsApp Business Concierge',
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
            Turning byhworld.com and Local Search Into a Qualified Consultation Funnel
          </h2>
          <p className="text-base leading-relaxed text-[#B5AFA4]">
            Rather than promising artificial search rankings, Rex Media builds the verifiable technical foundation across clean site architecture, local business signals, and structured WhatsApp qualification that search engines and discerning buyers reward.
          </p>
        </div>

        {/* 4-Stage Customer Journey Grid */}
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

        {/* Technical & Conversion Foundations */}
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
                Every visit from Instagram, Meta Ads, or Google Search is routed toward measurable project scoping.
              </p>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="rounded-md border border-white/10 bg-[#1B1B20] p-4 space-y-2">
                <h4 className="text-sm font-semibold text-[#F3EFE6]">
                  Division Landing Pages
                </h4>
                <p className="text-xs leading-relaxed text-[#B5AFA4]">
                  Separate URLs for Wood, Metal, Fibreglass, and Glass allow ad traffic and Google searches to land directly on relevant craft examples.
                </p>
              </div>

              <div className="rounded-md border border-white/10 bg-[#1B1B20] p-4 space-y-2">
                <h4 className="text-sm font-semibold text-[#F3EFE6]">
                  WhatsApp Context Prefill
                </h4>
                <p className="text-xs leading-relaxed text-[#B5AFA4]">
                  Website enquiry buttons pass selected division, property zone, and scope summary directly into WhatsApp so teams respond faster.
                </p>
              </div>

              <div className="rounded-md border border-white/10 bg-[#1B1B20] p-4 space-y-2">
                <h4 className="text-sm font-semibold text-[#F3EFE6]">
                  AI & Entity Clarity (GEO)
                </h4>
                <p className="text-xs leading-relaxed text-[#B5AFA4]">
                  Structured Schema business, service, and FAQ data helps AI assistants accurately cite B.Y.H World’s capabilities in Karachi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
