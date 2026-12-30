import { Check } from 'lucide-react';
import { useState } from 'react';
import {
  CLIENT_PROFILE,
  INCLUDED_SERVICES,
  ROADMAP_PHASES,
} from '../data/byhProposalData';
import {
  MONTHLY_RETAINER_PKR,
  formatCurrencyAmount,
  type CurrencyCode,
} from '../utils/proposalLogic';
import { ScratchOffReveal } from './ScratchOffReveal';

interface Chapter07CommercialProps {
  onOpenConsult: () => void;
}

const CURRENCIES: CurrencyCode[] = ['PKR', 'USD', 'AED'];

export function Chapter07Commercial({ onOpenConsult }: Chapter07CommercialProps) {
  const [currency, setCurrency] = useState<CurrencyCode>('PKR');
  const formattedRetainer = formatCurrencyAmount(MONTHLY_RETAINER_PKR, currency);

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
            Ninety Day Execution Sequence and Monthly Partnership Retainer
          </h2>
          <p className="text-base leading-relaxed text-[#B5AFA4]">
            Designed for a {CLIENT_PROFILE.engagementDuration}. Scratch the gold foil card below to reveal the total monthly investment covering all included services.
          </p>
        </div>

        {/* Three Phase Roadmap */}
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

        {/* Included Services (names only) + Scratch Off Monthly Retainer Reveal */}
        <div className="rounded-lg border border-white/12 bg-[#151519] p-6 sm:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="text-xs font-medium text-[#DFB55B]">
                Commercial Scope
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F3EFE6]">
                Included Services & Monthly Retainer
              </h3>
            </div>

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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Included Services ONLY (no costs, no descriptions) */}
            <div className="lg:col-span-6 rounded-lg border border-white/12 bg-[#1B1B22] p-6 sm:p-8 space-y-5">
              <div className="border-b border-white/10 pb-3">
                <h4 className="font-display text-2xl font-semibold text-[#F3EFE6]">
                  Included Services
                </h4>
              </div>

              <ul className="space-y-3.5" aria-label="Included services">
                {INCLUDED_SERVICES.map((service) => (
                  <li
                    key={service}
                    className="flex items-center gap-3 text-sm sm:text-base font-medium text-[#F3EFE6]"
                  >
                    <Check
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#DFB55B]"
                    />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Gold Foil Scratch Card revealing PKR 350,000 Monthly Retainer */}
            <div className="lg:col-span-6 flex flex-col">
              <ScratchOffReveal
                formattedAmount={formattedRetainer}
                currency={currency}
                onConfirmRetainer={onOpenConsult}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
