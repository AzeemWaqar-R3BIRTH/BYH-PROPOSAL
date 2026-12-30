import { Download, Mail, MessageSquare, Phone, RotateCcw } from 'lucide-react';
import { AGENCY_CONFIG, CLIENT_PROFILE } from '../data/byhProposalData';
import { DualBrandLockup } from './BrandLockup';

interface Chapter08ActivationProps {
  onDownloadPdf: () => void;
  onOpenConsult: () => void;
  onReplayIntro: () => void;
}

export function Chapter08Activation({
  onDownloadPdf,
  onOpenConsult,
  onReplayIntro,
}: Chapter08ActivationProps) {
  return (
    <>
      <section
        id="activation"
        className="bg-[#141414] py-12 sm:py-24 print:pt-5 print:pb-3 print-avoid-break text-[#FAF8F4]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8 sm:space-y-12 print:space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 border-b border-white/15 pb-8 sm:pb-10 print:pb-2.5">
            <div className="max-w-2xl space-y-3 sm:space-y-4 print:space-y-1">
              <p className="text-xs print:text-[8.5px] font-medium tracking-wide text-[#DFB55B]">
                Chapter 08 · Executive Summary & Partnership Activation
              </p>
              <h2 className="font-display text-2xl sm:text-5xl print:text-xl font-semibold text-[#FAF8F4] text-balance">
                Ready to Build B.Y.H World’s Brand Authority and Inbound Growth System
              </h2>
              <p className="text-sm sm:text-base print:text-[8.2px] leading-relaxed print:leading-snug text-[#C9C3B8]">
                Download the formatted executive proposal PDF for internal leadership review, or schedule a scope alignment session directly with Rex Media to confirm launch dates, shoot logistics, and monthly execution priorities.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 no-print">
              <button
                type="button"
                onClick={onOpenConsult}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-md bg-[#C8942B] px-6 py-3 text-sm font-semibold text-[#141414] hover:bg-[#DFB55B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Strategy Consultation
              </button>

              <button
                type="button"
                onClick={onDownloadPdf}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-md border border-white/25 bg-[#1E1E20] px-5 py-3 text-sm font-medium text-[#FAF8F4] hover:border-[#C8942B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#DFB55B]" />
                <span>Print / Save Proposal PDF</span>
              </button>
            </div>
          </div>

          {/* Direct Rex Media Contact Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-4 gap-4 sm:gap-5 print:gap-3">
            <a
              href={AGENCY_CONFIG.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="print-flat-card rounded-lg border border-white/15 bg-[#1E1E20] p-4 sm:p-5 print:p-3 hover:border-[#C8942B] transition-colors space-y-1.5"
            >
              <MessageSquare className="h-4 w-4 text-[#DFB55B]" />
              <p className="text-xs print:text-[8px] text-[#C9C3B8]">WhatsApp Direct</p>
              <p className="font-mono-nums text-sm print:text-[9px] font-semibold text-[#FAF8F4]">
                {AGENCY_CONFIG.phoneDisplay}
              </p>
            </a>

            <a
              href={AGENCY_CONFIG.phoneLink}
              className="print-flat-card rounded-lg border border-white/15 bg-[#1E1E20] p-4 sm:p-5 print:p-3 hover:border-[#C8942B] transition-colors space-y-1.5"
            >
              <Phone className="h-4 w-4 text-[#DFB55B]" />
              <p className="text-xs print:text-[8px] text-[#C9C3B8]">Telephone</p>
              <p className="font-mono-nums text-sm print:text-[9px] font-semibold text-[#FAF8F4]">
                {AGENCY_CONFIG.phoneDisplay}
              </p>
            </a>

            <a
              href={`mailto:${AGENCY_CONFIG.email}?subject=${encodeURIComponent('B.Y.H World Growth Proposal Discussion')}`}
              className="print-flat-card rounded-lg border border-white/15 bg-[#1E1E20] p-4 sm:p-5 print:p-3 hover:border-[#C8942B] transition-colors space-y-1.5 break-all"
            >
              <Mail className="h-4 w-4 text-[#DFB55B]" />
              <p className="text-xs print:text-[8px] text-[#C9C3B8]">Agency Email</p>
              <p className="text-sm print:text-[9px] font-semibold text-[#FAF8F4]">
                {AGENCY_CONFIG.email}
              </p>
            </a>

            <a
              href={AGENCY_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="print-flat-card rounded-lg border border-white/15 bg-[#1E1E20] p-4 sm:p-5 print:p-3 hover:border-[#C8942B] transition-colors space-y-1.5"
            >
              <span className="inline-block font-mono-nums text-xs text-[#DFB55B]">
                IG
              </span>
              <p className="text-xs print:text-[8px] text-[#C9C3B8]">Rex Media Instagram</p>
              <p className="text-sm print:text-[9px] font-semibold text-[#FAF8F4]">
                {AGENCY_CONFIG.instagramHandle}
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#0E0E10] pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] print:py-4 text-[#C9C3B8] print-avoid-break">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col md:flex-row print:flex-row items-start md:items-center print:items-center justify-between gap-5 sm:gap-6">
          <DualBrandLockup variant="dark-surface" />

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-xs print:text-[8.5px]">
            <span>Prepared by {AGENCY_CONFIG.name}</span>
            <span aria-hidden="true">·</span>
            <a
              href={AGENCY_CONFIG.website}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#DFB55B] transition-colors"
            >
              rexmedia.ae
            </a>
            <span aria-hidden="true">·</span>
            <span>Client: {CLIENT_PROFILE.name}</span>
            <button
              type="button"
              onClick={onReplayIntro}
              className="no-print inline-flex min-h-[38px] items-center gap-1.5 rounded border border-white/15 px-3 py-1.5 text-xs font-medium text-[#FAF8F4] hover:border-[#C8942B] hover:text-[#DFB55B] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Replay 3D Intro</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
