function isArchiveAssetApiHealthyOrSafelyDisabled(body) {
  if (!body || body.ok !== true) return false;

  if (body.assetUpload === true) {
    return body.privateArchive === false &&
      body.maxAssetBytes === 64 * 1024 * 1024 &&
      (body.primaryProvider ?? body.provider) === 'catbox' &&
      (!body.providerSelection || body.providerSelection === 'catbox-first-verified-kv-fallback') &&
      body.fallbackProvider === 'cloudflare-kv' &&
      body.fallbackTtlSeconds === 2592000;
  }

  // Safe-disabled is an expected configuration while the private archive
  // credential is absent. Do not confuse it with upload readiness.
  return body.assetUpload === false &&
    body.publicAssetUpload === false &&
    body.privateArchive === false &&
    body.privateArchiveConfigured === false &&
    body.maxAssetBytes === 0;
}

module.exports = { isArchiveAssetApiHealthyOrSafelyDisabled };
