(async () => {
  if (globalThis.recipePrintRedirectStarted) return;
  globalThis.recipePrintRedirectStarted = true;
  const api = globalThis.browser ?? globalThis.chrome;
  const page = new URL(location.href);
  try {
    const { disabled, paused = {} } = await api.storage.local.get(["disabled", "paused"]);
    if (disabled === true || paused[page.hostname] === true) return;
    const target = globalThis.recipePrintRedirect.findPrintUrl(document, page);
    if (target && location.href === page.href) location.replace(target);
  } catch {
    // Keep the article open if preferences or detection are unavailable.
  }
})();
