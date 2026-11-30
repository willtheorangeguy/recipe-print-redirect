(() => {
  function containsRecipe(value) {
    const pending = [value];
    while (pending.length) {
      const item = pending.pop();
      if (!item || typeof item !== "object") continue;
      if ([item["@type"]].flat().some(type =>
        ["Recipe", "https://schema.org/Recipe", "http://schema.org/Recipe"].includes(type)
      )) return true;
      for (const child of Object.values(item)) pending.push(child);
    }
    return false;
  }

  const wprmPrint = /\/wprm_print\/[^/]+\/?$/;
  const tastyPrint = /\/print\/\d+\/?$/;

  function isPrint(url) {
    return wprmPrint.test(url.pathname) || tastyPrint.test(url.pathname);
  }

  function findPrintUrl(doc, page) {
    if (isPrint(page)) return null;
    if (doc.referrer) {
      const previous = new URL(doc.referrer);
      if (previous.origin === page.origin && isPrint(previous)) return null;
    }
    const includesRecipe = [...doc.querySelectorAll('script[type="application/ld+json"]')].some(script => {
      try {
        return containsRecipe(JSON.parse(script.textContent));
      } catch {
        return false;
      }
    });
    if (!includesRecipe) return null;

    const destinations = new Map();
    for (const link of doc.querySelectorAll("a[href]")) {
      let candidate;
      try {
        candidate = new URL(link.getAttribute("href"), doc.baseURI || page.href);
      } catch {
        continue;
      }
      if (candidate.origin !== page.origin || candidate.username || candidate.password) continue;
      const suffix = candidate.pathname.match(tastyPrint);
      const article = page.pathname.replace(/\/$/, "");
      const isTasty = suffix && link.classList.contains("tasty-recipes-print-button") &&
        candidate.pathname.slice(0, suffix.index) === article;
      if (!wprmPrint.test(candidate.pathname) && !isTasty) continue;
      candidate.hash = "";
      const key = candidate.pathname.replace(/\/$/, "") + candidate.search;
      destinations.set(key, candidate.href);
    }
    return destinations.size === 1 ? destinations.values().next().value : null;
  }

  if (typeof module !== "undefined") module.exports = { findPrintUrl };
  else globalThis.recipePrintRedirect = { findPrintUrl };
})();
