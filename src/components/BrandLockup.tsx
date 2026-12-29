import { AGENCY_CONFIG, CLIENT_PROFILE } from '../data/byhProposalData';

interface BrandLogoProps {
  variant?: 'light-surface' | 'dark-surface';
  size?: 'sm' | 'md' | 'lg';
}

export function ByhLogo({ variant = 'dark-surface', size = 'md' }: BrandLogoProps) {
  const heightClass =
    size === 'sm' ? 'h-9 sm:h-10' : size === 'lg' ? 'h-16 sm:h-20' : 'h-11 sm:h-13';

  if (variant === 'light-surface') {
    return (
      <span className="inline-flex items-center justify-center">
        <img
          src={CLIENT_PROFILE.logoLightPath}
          alt="B.Y.H World — Create Your Dream Space"
          referrerPolicy="no-referrer"
          className={`${heightClass} w-auto object-contain select-none`}
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center justify-center">
      <img
        src={CLIENT_PROFILE.logoPath}
        alt="B.Y.H World — Create Your Dream Space"
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto object-contain select-none print:hidden`}
      />
      <img
        src={CLIENT_PROFILE.logoLightPath}
        alt="B.Y.H World — Create Your Dream Space"
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto object-contain select-none hidden print:block`}
      />
    </span>
  );
}

export function RexMediaLogo({ variant = 'dark-surface', size = 'md' }: BrandLogoProps) {
  const heightClass =
    size === 'sm' ? 'h-6 sm:h-7' : size === 'lg' ? 'h-11 sm:h-12' : 'h-8 sm:h-9';

  if (variant === 'light-surface') {
    return (
      <span className="inline-flex items-center justify-center">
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
    <span className="inline-flex items-center justify-center">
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
    <div className="inline-flex flex-wrap items-center gap-5 sm:gap-6">
      <ByhLogo variant={variant} size="md" />
      <span
        aria-hidden="true"
        className={`h-8 w-px ${
          variant === 'dark-surface' ? 'bg-white/20 print:bg-[#141414]/20' : 'bg-[#141414]/20'
        }`}
      />
      <RexMediaLogo variant={variant} size="md" />
    </div>
  );
}
