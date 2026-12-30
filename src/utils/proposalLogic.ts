import type { GrowthCategory, GrowthLayer } from '../data/byhProposalData';

export type CurrencyCode = 'PKR' | 'USD' | 'AED';

export interface ConsultationFormInput {
  fullName: string;
  contact: string;
  projectScope: string;
  notes: string;
}

export interface ConsultationFormValidation {
  valid: boolean;
  errors: Partial<Record<keyof ConsultationFormInput, string>>;
}

const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rateFromPkr: number; roundTo: number }> = {
  PKR: { symbol: 'PKR', rateFromPkr: 1, roundTo: 1 },
  USD: { symbol: 'USD', rateFromPkr: 1 / 278, roundTo: 10 },
  AED: { symbol: 'AED', rateFromPkr: 1 / 75.7, roundTo: 50 },
};

export const MONTHLY_RETAINER_PKR = 350000;

export function filterGrowthLayers(
  layers: GrowthLayer[],
  category: GrowthCategory,
): GrowthLayer[] {
  if (category === 'all') {
    return layers;
  }
  return layers.filter((layer) => layer.category === category);
}

export function getAdjacentLayerId(
  layers: GrowthLayer[],
  currentId: string,
  direction: 'prev' | 'next',
): string {
  if (layers.length === 0) {
    return currentId;
  }
  const index = layers.findIndex((layer) => layer.id === currentId);
  if (index === -1) {
    return layers[0].id;
  }
  const offset = direction === 'next' ? 1 : -1;
  const nextIndex = (index + offset + layers.length) % layers.length;
  return layers[nextIndex].id;
}

export function convertPkrAmount(amountPkr: number, currency: CurrencyCode): number {
  const { rateFromPkr, roundTo } = CURRENCY_RATES[currency];
  const converted = amountPkr * rateFromPkr;
  return Math.round(converted / roundTo) * roundTo;
}

export function formatCurrencyAmount(amountPkr: number, currency: CurrencyCode): string {
  const { symbol } = CURRENCY_RATES[currency];
  const value = convertPkrAmount(amountPkr, currency).toLocaleString('en-US');
  return `${symbol} ${value}`;
}

export const SCRATCH_UNLOCK_THRESHOLD = 0.45;

export function calculateScratchedRatio(alphaValues: Uint8ClampedArray | number[]): number {
  if (alphaValues.length === 0) return 0;
  let cleared = 0;
  for (let i = 0; i < alphaValues.length; i += 1) {
    if (alphaValues[i] < 128) {
      cleared += 1;
    }
  }
  return cleared / alphaValues.length;
}

export function shouldUnlockScratchCard(
  scratchedRatio: number,
  threshold: number = SCRATCH_UNLOCK_THRESHOLD,
): boolean {
  return scratchedRatio >= threshold;
}

export function validateConsultationForm(
  input: ConsultationFormInput,
): ConsultationFormValidation {
  const errors: Partial<Record<keyof ConsultationFormInput, string>> = {};
  const trimmedName = input.fullName.trim();
  const trimmedContact = input.contact.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your name or studio name.';
  }

  const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
  const digitsOnly = trimmedContact.replace(/[^0-9]/g, '');
  const looksLikePhone = digitsOnly.length >= 7;

  if (!looksLikeEmail && !looksLikePhone) {
    errors.contact = 'Enter a valid WhatsApp number or email address.';
  }

  if (!input.projectScope.trim()) {
    errors.projectScope = 'Please choose an engagement focus.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
