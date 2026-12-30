import { Download, Mail, MessageSquare, Phone, RotateCcw } from 'lucide-react';
import { AGENCY_CONFIG, CLIENT_PROFILE } from '../data/byhProposalData';
import { DualBrandLockup } from './BrandLockup';
import { ScratchOffReveal } from './ScratchOffReveal';

interface Chapter08ActivationProps {
  onDownloadPdf: () => void;
  onOpenConsult: () => void;
  onClaimAllocation: () => void;
  onReplayIntro: () => void;
}

export function Chapter08Activation({
  onDownloadPdf,
  onOpenConsult,
  onClaimAllocation,
  onReplayIntro,
}: Chapter08ActivationProps) {
  return (
    <>
      <section
        id="activation"
        className="bg-[#141414] py-16 sm:py-24 text-[#FAF8F4]"
      >
        <div className="mx-auto max-w-6xl px-6 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-white/15 pb-10">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-medium tracking-wide text-[#DFB55B]">
                Chapter 08 · Executive Summary & Partnership Activation
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF8F4] text-balance">
                Ready to Build B.Y.H World’s Digital Showroom and Inbound Growth System
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#C9C3B8]">
                Download the formatted executive proposal PDF for internal leadership review, or schedule a scope alignment session directly with Rex Media to confirm launch dates, shoot logistics, and website architecture for byhworld.com.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 no-print">
              <button
                type="button"
                onClick={onOpenConsult}
                className="inline-flex items-center justify-center rounded-md bg-[#C8942B] px-6 py-3 text-sm font-semibold text-[#141414] hover:bg-[#DFB55B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Strategy Consultation
              </button>

              <button
                type="button"
                onClick={onDownloadPdf}
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-[#1E1E20] px-5 py-3 text-sm font-medium text-[#FAF8F4] hover:border-[#C8942B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#DFB55B]" />
                <span>Print / Save Proposal PDF</span>
              </button>
            </div>
          </div>

          <ScratchOffReveal onClaimAllocation={onClaimAllocation} />

          {/* Direct Rex Media Contact Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <a
              href={AGENCY_CONFIG.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/15 bg-[#1E1E20] p-5 hover:border-[#C8942B] transition-colors space-y-2"
            >
              <MessageSquare className="h-4 w-4 text-[#DFB55B]" />
              <p className="text-xs text-[#C9C3B8]">WhatsApp Direct</p>
              <p className="font-mono-nums text-sm font-semibold text-[#FAF8F4]">
                {AGENCY_CONFIG.phoneDisplay}
              </p>
            </a>

            <a
              href={AGENCY_CONFIG.phoneLink}
              className="rounded-lg border border-white/15 bg-[#1E1E20] p-5 hover:border-[#C8942B] transition-colors space-y-2"
            >
              <Phone className="h-4 w-4 text-[#DFB55B]" />
              <p className="text-xs text-[#C9C3B8]">Telephone</p>
              <p className="font-mono-nums text-sm font-semibold text-[#FAF8F4]">
                {AGENCY_CONFIG.phoneDisplay}
              </p>
            </a>

            <a
              href={`mailto:${AGENCY_CONFIG.email}?subject=${encodeURIComponent('B.Y.H World Growth Proposal Discussion')}`}
              className="rounded-lg border border-white/15 bg-[#1E1E20] p-5 hover:border-[#C8942B] transition-colors space-y-2"
            >
              <Mail className="h-4 w-4 text-[#DFB55B]" />
              <p className="text-xs text-[#C9C3B8]">Agency Email</p>
              <p className="text-sm font-semibold text-[#FAF8F4]">
                {AGENCY_CONFIG.email}
              </p>
            </a>

            <a
              href={AGENCY_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/15 bg-[#1E1E20] p-5 hover:border-[#C8942B] transition-colors space-y-2"
            >
              <span className="inline-block font-mono-nums text-xs text-[#DFB55B]">
                IG
              </span>
              <p className="text-xs text-[#C9C3B8]">Rex Media Instagram</p>
              <p className="text-sm font-semibold text-[#FAF8F4]">
                {AGENCY_CONFIG.instagramHandle}
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#0E0E10] py-10 text-[#C9C3B8]">
        <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <DualBrandLockup variant="dark-surface" />

          <div className="flex flex-wrap items-center gap-4 text-xs">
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
              className="no-print inline-flex items-center gap-1.5 rounded border border-white/15 px-3 py-1.5 text-xs font-medium text-[#FAF8F4] hover:border-[#C8942B] hover:text-[#DFB55B] transition-colors cursor-pointer"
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
