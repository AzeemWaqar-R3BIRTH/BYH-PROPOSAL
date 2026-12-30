import test from 'node:test';
import assert from 'node:assert/strict';
import { ADD_ON_OPTIONS, GROWTH_LAYERS } from '../data/byhProposalData';
import {
  BASE_RETAINER_PKR_RANGE,
  SCRATCH_UNLOCK_THRESHOLD,
  calculateInvestmentEstimate,
  calculateScratchedRatio,
  filterGrowthLayers,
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

test('calculateInvestmentEstimate separates monthly retainer from one time add ons and converts currencies', () => {
  const baseOnly = calculateInvestmentEstimate(
    BASE_RETAINER_PKR_RANGE,
    ADD_ON_OPTIONS,
    [],
    'PKR',
  );
  assert.equal(baseOnly.monthlyFormatted, 'PKR 240,000 to 340,000');
  assert.equal(baseOnly.oneTimeFormatted, null);
  assert.equal(baseOnly.selectedCount, 0);

  const withWebsiteAndShoot = calculateInvestmentEstimate(
    BASE_RETAINER_PKR_RANGE,
    ADD_ON_OPTIONS,
    ['showroom-web', 'shoot-day'],
    'USD',
  );
  assert.equal(withWebsiteAndShoot.selectedCount, 2);
  assert.ok(withWebsiteAndShoot.monthlyFormatted.startsWith('USD '));
  assert.ok(withWebsiteAndShoot.oneTimeFormatted?.startsWith('USD '));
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
    contact: 'founder@byhworld.com',
    projectScope: 'Full 6 Month Growth Retainer',
    notes: 'Interested in Wood and Glass division showcase',
  });
  assert.equal(validEmail.valid, true);

  const validPhone = validateConsultationForm({
    fullName: 'B.Y.H Leadership',
    contact: '+92 300 123 4567',
    projectScope: 'Digital Showroom + Production',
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
