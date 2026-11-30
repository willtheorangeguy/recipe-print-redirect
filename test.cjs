const assert = require("node:assert/strict");
const { test } = require("node:test");
const { findPrintUrl } = require("./src/detect.js");
const page = new URL("https://example.com/pancakes/");
const schema = '{"@graph":[{"@type":["Thing","Recipe"]}]}';

function documentFor(links, metadata = schema, referrer = "") {
  return {
    referrer,
    querySelectorAll(selector) {
      if (selector.startsWith("script")) return [{ textContent: metadata }];
      return links.map(([href, tasty]) => ({
        getAttribute: () => href,
        classList: { contains: () => tasty }
      }));
    }
  };
}

test("uses a published WP Recipe Maker link and deduplicates fragments", () => {
  const doc = documentFor([["/wprm_print/a#print"], ["/wprm_print/a"]]);
  assert.equal(findPrintUrl(doc, page), "https://example.com/wprm_print/a");
});

test("uses a Tasty Recipes button scoped to the current article", () => {
  const doc = documentFor([["print/123/", true], ["/other/print/789/", true]]);
  assert.equal(findPrintUrl(doc, page), "https://example.com/pancakes/print/123/");
});

test("keeps ambiguous, invalid and unsupported articles open", () => {
  for (const doc of [
    documentFor([["/wprm_print/a"], ["/wprm_print/b"]]),
    documentFor([["/wprm_print/a"]], "{"),
    documentFor([["/wprm_print/a"]], '{"@type":"Article"}'),
    documentFor([["https://other.com/wprm_print/a"], ["print/123/"], ["javascript:void(0)"]]),
    documentFor([])
  ]) assert.equal(findPrintUrl(doc, page), null);
});

test("skips print pages and returns from a publisher print page", () => {
  const doc = documentFor([["/wprm_print/a"]]);
  assert.equal(findPrintUrl(doc, new URL("/wprm_print/b", page)), null);
  assert.equal(findPrintUrl({ ...doc, referrer: "https://example.com/wprm_print/b" }, page), null);
});
