import test from 'node:test';
import assert from 'node:assert/strict';
import { GROWTH_LAYERS, INCLUDED_SERVICES } from '../data/byhProposalData';
import {
  MONTHLY_RETAINER_PKR,
  SCRATCH_UNLOCK_THRESHOLD,
  calculateScratchedRatio,
  convertPkrAmount,
  filterGrowthLayers,
  formatCurrencyAmount,
  getAdjacentLayerId,
  shouldUnlockScratchCard,
  validateConsultationForm,
} from './proposalLogic';

test('filterGrowthLayers returns all 8 stations for all and filters accurately by category', () => {
  assert.equal(filterGrowthLayers(GROWTH_LAYERS, 'all').length, 8);
  const creative = filterGrowthLayers(GROWTH_LAYERS, 'creative');
  assert.equal(creative.length, 2);
  assert.ok(creative.every((item) => item.category === 'creative'));
});

test('getAdjacentLayerId wraps cleanly in both directions', () => {
  const firstId = GROWTH_LAYERS[0].id;
  const lastId = GROWTH_LAYERS[GROWTH_LAYERS.length - 1].id;
  assert.equal(getAdjacentLayerId(GROWTH_LAYERS, firstId, 'prev'), lastId);
  assert.equal(getAdjacentLayerId(GROWTH_LAYERS, lastId, 'next'), firstId);
  assert.equal(getAdjacentLayerId(GROWTH_LAYERS, firstId, 'next'), GROWTH_LAYERS[1].id);
});

test('monthly retainer formats exact PKR 350,000 and converts currencies cleanly', () => {
  assert.equal(MONTHLY_RETAINER_PKR, 350000);
  assert.equal(formatCurrencyAmount(MONTHLY_RETAINER_PKR, 'PKR'), 'PKR 350,000');
  assert.ok(formatCurrencyAmount(MONTHLY_RETAINER_PKR, 'USD').startsWith('USD '));
  assert.ok(convertPkrAmount(MONTHLY_RETAINER_PKR, 'AED') > 0);
  assert.equal(INCLUDED_SERVICES.length, 8);
});

test('validateConsultationForm rejects empty or malformed fields and accepts valid WhatsApp or email', () => {
  const invalid = validateConsultationForm({
    fullName: ' ',
    contact: 'abc',
    projectScope: '',
    notes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.contact);
  assert.ok(invalid.errors.projectScope);

  const validEmail = validateConsultationForm({
    fullName: 'Azeem',
    contact: 'founder@company.com',
    projectScope: 'Full 6 Month Growth Retainer',
    notes: 'Interested in Wood and Glass division showcase',
  });
  assert.equal(validEmail.valid, true);

  const validPhone = validateConsultationForm({
    fullName: 'B.Y.H Leadership',
    contact: '+92 300 123 4567',
    projectScope: 'Social Showcase + Production',
    notes: '',
  });
  assert.equal(validPhone.valid, true);
});

test('scratch off reveal ratio and unlock threshold compute accurately', () => {
  assert.equal(calculateScratchedRatio([]), 0);
  assert.equal(calculateScratchedRatio([255, 255, 0, 0]), 0.5);
  assert.equal(shouldUnlockScratchCard(SCRATCH_UNLOCK_THRESHOLD - 0.01), false);
  assert.equal(shouldUnlockScratchCard(SCRATCH_UNLOCK_THRESHOLD), true);
  assert.equal(shouldUnlockScratchCard(0.75), true);
});
