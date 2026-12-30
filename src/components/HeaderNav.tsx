import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderNavProps {
  onOpenConsult: () => void;
}

const NAV_LINKS = [
  { href: '#opportunity', label: 'Opportunity' },
  { href: '#audit', label: 'Brand Audit' },
  { href: '#competitors', label: 'Competitors' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#roadmap', label: 'Roadmap' },
];

export function HeaderNav({ onOpenConsult }: HeaderNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D0D10]/95 backdrop-blur-sm no-print pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-3.5 sm:py-4">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#opportunity"
          className="font-display text-xl font-semibold tracking-tight text-[#F3EFE6] whitespace-nowrap shrink-0"
        >
          B.Y.H World
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Proposal Chapters"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B5AFA4]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#F3EFE6] hover:underline underline-offset-4 decoration-[#C8942B] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsult}
            className="hidden sm:inline-flex items-center rounded-md bg-[#C8942B] px-4 py-2 text-xs font-semibold text-[#111114] hover:bg-[#DFB55B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex md:hidden min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-white/15 p-2 text-[#F3EFE6] hover:border-[#C8942B] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#131317] px-4 sm:px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-1 text-sm font-medium text-[#F3EFE6]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-white/8 last:border-b-0 hover:text-[#DFB55B]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsult();
              }}
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#C8942B] px-4 py-2.5 text-sm font-semibold text-[#111114] hover:bg-[#DFB55B] cursor-pointer"
            >
              Book Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
