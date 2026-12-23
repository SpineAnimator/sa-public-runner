const test = require('node:test');
const assert = require('node:assert/strict');
const { isArchiveAssetApiHealthyOrSafelyDisabled } = require('../scripts/archive-worker-health-contract.cjs');

test('accepts an explicitly safe-disabled asset API without claiming uploads are ready', () => {
  assert.equal(isArchiveAssetApiHealthyOrSafelyDisabled({
    ok: true,
    assetUpload: false,
    publicAssetUpload: false,
    privateArchive: false,
    privateArchiveConfigured: false,
    maxAssetBytes: 0
  }), true);
});

test('accepts a fully configured asset API only when its provider contract is complete', () => {
  assert.equal(isArchiveAssetApiHealthyOrSafelyDisabled({
    ok: true,
    assetUpload: true,
    privateArchive: false,
    maxAssetBytes: 64 * 1024 * 1024,
    primaryProvider: 'catbox',
    providerSelection: 'catbox-first-verified-kv-fallback',
    fallbackProvider: 'cloudflare-kv',
    fallbackTtlSeconds: 2592000
  }), true);
});

test('rejects partial or unsafe disabled configurations', () => {
  assert.equal(isArchiveAssetApiHealthyOrSafelyDisabled({
    ok: true, assetUpload: false, publicAssetUpload: true,
    privateArchive: false, privateArchiveConfigured: false, maxAssetBytes: 0
  }), false);
  assert.equal(isArchiveAssetApiHealthyOrSafelyDisabled({
    ok: true, assetUpload: false, publicAssetUpload: false,
    privateArchive: true, privateArchiveConfigured: false, maxAssetBytes: 0
  }), false);
  assert.equal(isArchiveAssetApiHealthyOrSafelyDisabled({ ok: false, assetUpload: false }), false);
});
