import { Check } from 'lucide-react';
import { useState } from 'react';
import {
  ADD_ON_OPTIONS,
  CLIENT_PROFILE,
  ROADMAP_PHASES,
} from '../data/byhProposalData';
import {
  BASE_RETAINER_PKR_RANGE,
  calculateInvestmentEstimate,
  formatCurrencyRange,
  type CurrencyCode,
} from '../utils/proposalLogic';

interface Chapter07CommercialProps {
  onOpenConsult: () => void;
}

const CURRENCIES: CurrencyCode[] = ['PKR', 'USD', 'AED'];

export function Chapter07Commercial({ onOpenConsult }: Chapter07CommercialProps) {
  const [currency, setCurrency] = useState<CurrencyCode>('PKR');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['showroom-web']);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const estimate = calculateInvestmentEstimate(
    BASE_RETAINER_PKR_RANGE,
    ADD_ON_OPTIONS,
    selectedAddOns,
    currency,
  );

  return (
    <section
      id="roadmap"
      className="border-b border-white/10 bg-[#0D0D10] py-16 sm:py-24 text-[#F3EFE6]"
    >
      <div className="mx-auto max-w-6xl px-6 space-y-16">
        {/* Section Intro */}
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-medium tracking-wide text-[#DFB55B]">
            Chapter 07 · Implementation Roadmap & Commercial Framework
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F3EFE6] text-balance">
            Ninety Day Execution Sequence and Modular Partnership Scope
          </h2>
          <p className="text-base leading-relaxed text-[#B5AFA4]">
            Designed for a {CLIENT_PROFILE.engagementDuration}. Figures below represent indicative scope ranges, and final monthly retainer and ad budgets are confirmed jointly following technical onboarding and shoot alignment.
          </p>
        </div>

        {/* 3-Phase Roadmap */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ROADMAP_PHASES.map((phase) => (
            <article
              key={phase.phase}
              className="rounded-lg border border-white/12 bg-[#16161B] p-6 sm:p-7 flex flex-col justify-between space-y-5 print-avoid-break"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono-nums text-xs font-semibold text-[#DFB55B]">
                    {phase.phase}
                  </span>
                  <span className="font-mono-nums text-xs text-[#B5AFA4]">
                    {phase.window}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#F3EFE6]">
                  {phase.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#B5AFA4]">
                  {phase.focus}
                </p>
              </div>

              <ul className="space-y-2 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#F3EFE6]/90">
                {phase.deliverables.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-[#DFB55B] font-bold">
                      ·
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Interactive Commercial Scope Estimator */}
        <div className="rounded-lg border border-white/12 bg-[#151519] p-6 sm:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="text-xs font-medium text-[#DFB55B]">
                Modular Scope Configurator
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F3EFE6]">
                Core Growth Retainer & Optional Accelerators
              </h3>
            </div>

            {/* Currency Switcher */}
            <div
              className="inline-flex items-center rounded-md border border-white/15 bg-[#0D0D10] p-1 self-start no-print"
              role="group"
              aria-label="Select currency"
            >
              {CURRENCIES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`rounded px-3 py-1.5 font-mono-nums text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    currency === code
                      ? 'bg-[#C8942B] text-[#111114]'
                      : 'text-[#B5AFA4] hover:text-[#F3EFE6]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Core + Add-ons */}
            <div className="lg:col-span-7 space-y-4">
              {/* Base Retainer Box */}
              <div className="rounded-md border border-white/12 bg-[#1B1B22] p-5 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-base font-semibold text-[#F3EFE6]">
                    Core 8 Layer Monthly Growth Retainer
                  </h4>
                  <span className="font-mono-nums text-sm font-semibold text-[#DFB55B]">
                    {formatCurrencyRange(BASE_RETAINER_PKR_RANGE, currency)} / mo
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#B5AFA4]">
                  Includes Brand & Creative Direction, Monthly Workshop/Site Production Day, Social Media Management (@byhworld), Meta/Google Campaign Management, Local SEO & Google Business Profile Optimization, and Monthly Commercial Reporting.
                </p>
              </div>

              {/* Optional Add-Ons */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B5AFA4]">
                  Optional Scope Modules (Select to Model Investment)
                </p>
                {ADD_ON_OPTIONS.map((addon) => {
                  const isChecked = selectedAddOns.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddOn(addon.id)}
                      aria-pressed={isChecked}
                      className={`w-full text-left rounded-md border p-4 transition-colors cursor-pointer flex items-start gap-3.5 ${
                        isChecked
                          ? 'border-[#C8942B] bg-[#1F1D18]'
                          : 'border-white/12 bg-[#18181E] hover:border-[#C8942B]/60'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                          isChecked
                            ? 'border-[#C8942B] bg-[#C8942B] text-[#111114]'
                            : 'border-white/30 bg-[#0D0D10]'
                        }`}
                      >
                        {isChecked && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <div className="flex-1 space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-sm font-semibold text-[#F3EFE6]">
                            {addon.name}
                          </span>
                          <span className="font-mono-nums text-xs font-semibold text-[#DFB55B]">
                            {formatCurrencyRange(addon.pkrRange, currency)} · {addon.cadence}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#B5AFA4]">
                          {addon.summary}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Live Summary Box */}
            <div
              data-testid="commercial-summary"
              className="lg:col-span-5 rounded-lg border border-[#C8942B]/35 bg-[#0D0D10] p-6 sm:p-8 text-[#F3EFE6] space-y-6"
            >
              <div className="border-b border-white/12 pb-4">
                <p className="text-xs font-medium text-[#DFB55B]">
                  Configured Estimate ({currency})
                </p>
                <h4 className="mt-1 font-display text-2xl font-semibold text-[#F3EFE6]">
                  Partnership Investment Summary
                </h4>
              </div>

              <dl className="space-y-4">
                <div className="flex flex-col gap-1 border-b border-white/10 pb-3">
                  <dt className="text-xs text-[#B5AFA4]">
                    Estimated Monthly Professional Retainer
                  </dt>
                  <dd className="font-mono-nums text-2xl font-semibold text-[#DFB55B]">
                    {estimate.monthlyFormatted}
                  </dd>
                </div>

                <div className="flex flex-col gap-1 border-b border-white/10 pb-3">
                  <dt className="text-xs text-[#B5AFA4]">
                    One Time Build & Trade Assets ({estimate.selectedCount} module{estimate.selectedCount === 1 ? '' : 's'} selected)
                  </dt>
                  <dd className="font-mono-nums text-lg font-medium text-[#F3EFE6]">
                    {estimate.oneTimeFormatted ?? 'None selected'}
                  </dd>
                </div>

                <div className="flex flex-col gap-1">
                  <dt className="text-xs text-[#B5AFA4]">
                    Paid Media Ad Spend (Meta & Google)
                  </dt>
                  <dd className="text-sm font-medium text-[#F3EFE6]">
                    Billed directly by client to ad platforms (recommended floor aligned during onboarding)
                  </dd>
                </div>
              </dl>

              <div className="pt-2 space-y-3 no-print">
                <button
                  type="button"
                  onClick={onOpenConsult}
                  className="w-full rounded-md bg-[#C8942B] px-5 py-3 text-sm font-semibold text-[#111114] hover:bg-[#DFB55B] transition-colors cursor-pointer"
                >
                  Confirm Scope & Book Strategy Call
                </button>
                <p className="text-[11px] leading-relaxed text-[#B5AFA4]">
                  Commercial terms: 6 month initial growth horizon · Final figures confirmed upon showroom & workshop scope walkthrough.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
