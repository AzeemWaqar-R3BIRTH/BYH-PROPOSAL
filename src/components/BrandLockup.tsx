import { AGENCY_CONFIG, CLIENT_PROFILE } from '../data/byhProposalData';

interface BrandLogoProps {
  variant?: 'light-surface' | 'dark-surface';
  size?: 'sm' | 'md' | 'lg';
}

export function ByhLogo({ variant = 'dark-surface', size = 'md' }: BrandLogoProps) {
  const heightClass =
    size === 'sm'
      ? 'h-8 sm:h-10'
      : size === 'lg'
      ? 'h-14 sm:h-20'
      : 'h-10 sm:h-12 print:h-11';

  if (variant === 'light-surface') {
    return (
      <span className="inline-flex items-center justify-center shrink-0">
        <img
          src={CLIENT_PROFILE.logoLightPath}
          alt="B.Y.H World, Create Your Dream Space"
          referrerPolicy="no-referrer"
          className={`${heightClass} w-auto object-contain select-none`}
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center justify-center shrink-0">
      <img
        src={CLIENT_PROFILE.logoPath}
        alt="B.Y.H World, Create Your Dream Space"
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto object-contain select-none print:hidden`}
      />
      <img
        src={CLIENT_PROFILE.logoLightPath}
        alt="B.Y.H World, Create Your Dream Space"
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto object-contain select-none hidden print:block`}
      />
    </span>
  );
}

export function RexMediaLogo({ variant = 'dark-surface', size = 'md' }: BrandLogoProps) {
  const heightClass =
    size === 'sm'
      ? 'h-5 sm:h-7'
      : size === 'lg'
      ? 'h-10 sm:h-12'
      : 'h-7 sm:h-9 print:h-8';

  if (variant === 'light-surface') {
    return (
      <span className="inline-flex items-center justify-center shrink-0">
        <img
          src={AGENCY_CONFIG.logoLightPath}
          alt="Rex Media"
          referrerPolicy="no-referrer"
          className={`${heightClass} w-auto object-contain select-none`}
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center justify-center shrink-0">
      <img
        src={AGENCY_CONFIG.logoPath}
        alt="Rex Media"
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto object-contain select-none print:hidden`}
      />
      <img
        src={AGENCY_CONFIG.logoLightPath}
        alt="Rex Media"
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto object-contain select-none hidden print:block`}
      />
    </span>
  );
}

export function DualBrandLockup({ variant = 'dark-surface' }: { variant?: 'light-surface' | 'dark-surface' }) {
  return (
    <div className="inline-flex flex-nowrap items-center gap-3.5 sm:gap-6 print:gap-5 shrink-0">
      <ByhLogo variant={variant} size="md" />
      <span
        aria-hidden="true"
        className={`h-7 sm:h-8 w-px shrink-0 ${
          variant === 'dark-surface' ? 'bg-white/20 print:bg-[#141414]/25' : 'bg-[#141414]/25'
        }`}
      />
      <RexMediaLogo variant={variant} size="md" />
    </div>
  );
}
