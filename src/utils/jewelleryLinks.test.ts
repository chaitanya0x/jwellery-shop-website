import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_NAME,
  JEWELLERY_CATEGORIES,
  NAV_LINKS,
  STORE_MAPS_URL,
  WHY_CHOOSE_FEATURES,
  buildCategoryWhatsAppUrl,
  buildWhatsAppUrl,
  filterCategories,
  shouldSkipIntroLoader,
} from './jewelleryLinks';

test('buildWhatsAppUrl formats number and encodes default message accurately', () => {
  const url = buildWhatsAppUrl();
  assert.ok(url.startsWith('https://wa.me/918866247430?text='));
  assert.equal(
    decodeURIComponent(url.split('?text=')[1]),
    'Hello Mahendra Jewellers! I visited your website and would like to know more about your jewellery collections.'
  );
});

test('buildWhatsAppUrl handles empty/whitespace message by falling back to default message', () => {
  const url = buildWhatsAppUrl('   ');
  assert.equal(url, buildWhatsAppUrl());
});

test('buildCategoryWhatsAppUrl embeds category title cleanly', () => {
  const url = buildCategoryWhatsAppUrl('Bridal Jewellery');
  assert.ok(url.startsWith('https://wa.me/918866247430?text='));
  assert.ok(decodeURIComponent(url).includes('Bridal Jewellery collection'));
});

test('STORE_MAPS_URL matches exact provided Google Maps store link', () => {
  assert.equal(STORE_MAPS_URL, 'https://maps.app.goo.gl/aJYVBQcEbfBY5rFk8?g_st=ac');
});

test('JEWELLERY_CATEGORIES contains all 8 required categories', () => {
  const titles = JEWELLERY_CATEGORIES.map((c) => c.title);
  assert.deepEqual(titles, [
    'Gold Jewellery',
    'Diamond Jewellery',
    'Bridal Jewellery',
    'Traditional Jewellery',
    'Necklaces',
    'Rings',
    'Earrings',
    'Bangles',
  ]);
});

test('filterCategories returns all 8 or filtered subsets accurately', () => {
  assert.equal(filterCategories(JEWELLERY_CATEGORIES, 'all').length, 8);
  assert.equal(filterCategories(JEWELLERY_CATEGORIES, 'heritage').length, 4);
  assert.equal(filterCategories(JEWELLERY_CATEGORIES, 'forms').length, 4);
});

test('NAV_LINKS contains exact 5 navigation sections and brand name matches', () => {
  assert.equal(BRAND_NAME, 'MAHENDRA JEWELLERS');
  assert.deepEqual(
    NAV_LINKS.map((l) => l.label),
    ['Home', 'About Us', 'Collections', 'Why Choose Us', 'Contact']
  );
  assert.equal(WHY_CHOOSE_FEATURES.length, 4);
});

test('shouldSkipIntroLoader respects reduced motion and ?autostart=1', () => {
  assert.equal(shouldSkipIntroLoader('?autostart=1', false), true);
  assert.equal(shouldSkipIntroLoader('', true), true);
  assert.equal(shouldSkipIntroLoader('', false), false);
});
