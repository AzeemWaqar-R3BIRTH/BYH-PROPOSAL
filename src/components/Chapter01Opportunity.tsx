import { ArrowDownRight, Download } from 'lucide-react';
import {
  CHAPTER_01_CONSEQUENCES,
  CHAPTER_01_GAINS,
  CLIENT_PROFILE,
  MATERIAL_DIVISIONS,
} from '../data/byhProposalData';
import { DualBrandLockup } from './BrandLockup';

interface Chapter01OpportunityProps {
  onDownloadPdf: () => void;
  onExploreArchitecture: () => void;
}

export function Chapter01Opportunity({
  onDownloadPdf,
  onExploreArchitecture,
}: Chapter01OpportunityProps) {
  return (
    <section
      id="opportunity"
      className="border-b border-white/10 bg-[#0D0D10] py-12 sm:py-24 print:py-4 text-[#F3EFE6]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Seamless Dual Brand Lockup & Proposal Metadata */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between print:flex-row print:items-center print:justify-between gap-4 sm:gap-6 pb-8 sm:pb-10 print:pb-5 border-b border-white/10">
          <DualBrandLockup variant="dark-surface" />
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#B5AFA4] print:justify-end print:text-[9.5px]">
            <span>Chapter 01: The Business Opportunity</span>
            <span aria-hidden="true">·</span>
            <span>Prepared for {CLIENT_PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{CLIENT_PROFILE.city}, {CLIENT_PROFILE.country}</span>
          </div>
        </div>

        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-8 lg:gap-12 print:gap-6 pt-8 sm:pt-12 print:pt-6 items-stretch">
          <div className="lg:col-span-7 print:col-span-7 flex flex-col justify-between space-y-6 sm:space-y-8 print:space-y-4">
            <div className="space-y-4 sm:space-y-6 print:space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#DFB55B]">
                {CLIENT_PROFILE.fullName} · “{CLIENT_PROFILE.tagline}”
              </p>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] print:text-[2.35rem] font-semibold leading-[1.08] tracking-tight text-[#F3EFE6] text-balance">
                Four Material Divisions Under One Roof. Does Your Digital Presence Reflect That Craft?
              </h1>

              <p className="max-w-2xl text-sm sm:text-lg print:text-[10.5px] leading-relaxed text-[#B5AFA4]">
                B.Y.H World brings Wood, Metal, Fibreglass, and Glass fabrication together for bespoke residential and commercial spaces in Karachi. Yet online, prospects still encounter limited local search discovery and an unstructured digital showcase, allowing standardized retail showrooms to capture early buyer attention.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2 no-print">
              <button
                type="button"
                onClick={onExploreArchitecture}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#C8942B] px-6 py-3 text-sm font-semibold text-[#111114] hover:bg-[#DFB55B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore 8 Layer Growth System</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onDownloadPdf}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-md border border-white/20 bg-[#17171C] px-5 py-3 text-sm font-medium text-[#F3EFE6] hover:border-[#C8942B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#DFB55B]" />
                <span>Download Proposal PDF</span>
              </button>
            </div>
          </div>

          {/* Right Architectural Profile & Four Material Divisions Matrix */}
          <div className="lg:col-span-5 print:col-span-5 rounded-lg border border-white/12 bg-[#151519] p-5 sm:p-8 print:p-4 flex flex-col justify-between print-avoid-break">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 print:pb-2">
                <h2 className="font-display text-xl print:text-lg font-semibold text-[#F3EFE6]">
                  Verified Client Brief
                </h2>
                <span className="font-mono-nums text-xs print:text-[9px] text-[#DFB55B]">
                  {CLIENT_PROFILE.targetSubdomain}
                </span>
              </div>

              <dl className="grid grid-cols-1 gap-2.5 print:gap-1.5 text-sm print:text-[9.5px]">
                <div className="flex flex-col sm:flex-row sm:justify-between print:flex-row print:justify-between gap-0.5 sm:gap-4 border-b border-white/8 pb-2 print:pb-1.5">
                  <dt className="text-[#B5AFA4]">Brand</dt>
                  <dd className="font-medium sm:text-right print:text-right text-[#F3EFE6]">
                    {CLIENT_PROFILE.name} ({CLIENT_PROFILE.fullName})
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between print:flex-row print:justify-between gap-0.5 sm:gap-4 border-b border-white/8 pb-2 print:pb-1.5">
                  <dt className="text-[#B5AFA4]">Market</dt>
                  <dd className="font-medium sm:text-right print:text-right text-[#F3EFE6]">
                    Karachi, Pakistan
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between print:flex-row print:justify-between gap-0.5 sm:gap-4 border-b border-white/8 pb-2 print:pb-1.5">
                  <dt className="text-[#B5AFA4]">Instagram</dt>
                  <dd className="font-medium sm:text-right print:text-right">
                    <a
                      href={CLIENT_PROFILE.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#DFB55B] hover:underline"
                    >
                      {CLIENT_PROFILE.instagramHandle}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between print:flex-row print:justify-between gap-0.5 sm:gap-4 border-b border-white/8 pb-2 print:pb-1.5">
                  <dt className="text-[#B5AFA4]">Material Scope</dt>
                  <dd className="font-medium sm:text-right print:text-right text-[#F3EFE6]">
                    Wood, Metal, Fibreglass & Glass
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between print:flex-row print:justify-between gap-0.5 sm:gap-4">
                  <dt className="text-[#B5AFA4]">Commercial Focus</dt>
                  <dd className="font-medium sm:text-right print:text-right text-[#F3EFE6]">
                    B2C Villas & B2B Trade
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 print:mt-3.5 pt-4 print:pt-3 border-t border-white/10">
              <p className="text-xs print:text-[9px] font-medium text-[#B5AFA4] mb-2.5 print:mb-2">
                Four Core Fabrication Divisions
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5 print:gap-2">
                {MATERIAL_DIVISIONS.map((division) => (
                  <div
                    key={division.id}
                    className="rounded-md border border-white/10 bg-[#1B1B20] px-3 py-2.5 print:px-2.5 print:py-2"
                  >
                    <p className="text-xs print:text-[9.5px] font-semibold text-[#F3EFE6]">
                      {division.name}
                    </p>
                    <p className="mt-0.5 text-[11px] print:text-[8.5px] leading-snug text-[#B5AFA4] line-clamp-2">
                      {division.craftFocus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Consequences vs Immediate Commercial Gains */}
        <div className="mt-10 sm:mt-16 print:mt-6 grid grid-cols-1 lg:grid-cols-2 print:grid-cols-2 gap-6 sm:gap-8 print:gap-4">
          <div className="rounded-lg border border-white/12 bg-[#151519] p-5 sm:p-8 print:p-5 print-avoid-break">
            <div className="pb-4 print:pb-2.5 border-b border-white/10">
              <p className="text-xs print:text-[9px] font-medium text-[#B5AFA4]">
                Cost of Digital Inaction
              </p>
              <h2 className="mt-1 font-display text-2xl print:text-xl font-semibold text-[#F3EFE6]">
                Four Commercial Risks If Left Unaddressed
              </h2>
            </div>
            <ol className="mt-5 print:mt-3.5 space-y-4 sm:space-y-5 print:space-y-3">
              {CHAPTER_01_CONSEQUENCES.map((item, idx) => (
                <li key={item.title} className="grid grid-cols-[1.75rem_1fr] gap-2.5 sm:gap-3">
                  <span className="font-mono-nums text-xs print:text-[9.5px] font-medium text-[#DFB55B] pt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-sm print:text-[10px] font-semibold text-[#F3EFE6]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm print:text-[9px] leading-relaxed text-[#B5AFA4]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-lg border border-[#C8942B]/30 bg-[#19181D] p-5 sm:p-8 print:p-5 text-[#F3EFE6] print-accent-panel print-avoid-break">
            <div className="pb-4 print:pb-2.5 border-b border-white/12">
              <p className="text-xs print:text-[9px] font-medium text-[#DFB55B]">
                Partnership Objective
              </p>
              <h2 className="mt-1 font-display text-2xl print:text-xl font-semibold text-[#F3EFE6]">
                Four Immediate Gains We Build Toward
              </h2>
            </div>
            <ol className="mt-5 print:mt-3.5 space-y-4 sm:space-y-5 print:space-y-3">
              {CHAPTER_01_GAINS.map((item, idx) => (
                <li key={item.title} className="grid grid-cols-[1.75rem_1fr] gap-2.5 sm:gap-3">
                  <span className="font-mono-nums text-xs print:text-[9.5px] font-medium text-[#DFB55B] pt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-sm print:text-[10px] font-semibold text-[#F3EFE6]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm print:text-[9px] leading-relaxed text-[#B5AFA4]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
