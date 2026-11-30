const api = globalThis.browser ?? globalThis.chrome;
const siteButton = document.querySelector("#site");
const allButton = document.querySelector("#all");
const status = document.querySelector("#status");
const allPattern = "*://*/*";
const scriptFiles = ["detect.js", "content.js"];
let page;

let paused;
let siteEnabled;
let allEnabled;

async function refresh() {
  const scripts = await api.scripting.getRegisteredContentScripts();
  allEnabled = scripts.some(script => script.id === "all") &&
    await api.permissions.contains({ origins: [allPattern] });
  const sitePattern = page && `*://${page.hostname}/*`;
  siteEnabled = Boolean(page && (allEnabled || (
    scripts.some(script => script.matches.includes(sitePattern)) &&
    await api.permissions.contains({ origins: [sitePattern] })
  )));
  ({ paused = {} } = await api.storage.local.get("paused"));
  siteButton.textContent = siteEnabled && paused[page.hostname] !== true
    ? "Pause on this site" : "Enable on this site";
  allButton.textContent = allEnabled ? "Disable on all websites" : "Enable on all websites";
  siteButton.disabled = !page;
  allButton.disabled = false;
}

async function register(id, pattern) {
  const [existing] = await api.scripting.getRegisteredContentScripts({ ids: [id] });
  if (existing) return;
  await api.scripting.registerContentScripts([{
    id, matches: [pattern], js: scriptFiles, runAt: "document_end", persistAcrossSessions: true
  }]);
}

async function run(action) {
  siteButton.disabled = allButton.disabled = true;
  status.textContent = "";
  try {
    await action();
  } catch {
    status.textContent = "Could not change website access. Check the browser’s extension settings.";
  }
  await refresh();
}

siteButton.addEventListener("click", () => run(async () => {
  const hostname = page.hostname;
  const shouldPause = siteEnabled && paused[hostname] !== true;
  if (!shouldPause && !siteEnabled) {
    const pattern = `*://${hostname}/*`;
    if (!await api.permissions.request({ origins: [pattern] })) {
      status.textContent = "Website access was declined.";
      return;
    }
    const id = "site-" + Array.from(hostname, character => character.charCodeAt(0).toString(16)).join("");
    await register(id, pattern);
  }
  const latest = (await api.storage.local.get("paused")).paused ?? {};
  if (shouldPause) latest[hostname] = true;
  else delete latest[hostname];
  await api.storage.local.set({ paused: latest });
  status.textContent = shouldPause ? "Paused here." : "Enabled here. Applies on your next visit.";
}));

allButton.addEventListener("click", () => run(async () => {
  if (allEnabled) {
    await api.scripting.unregisterContentScripts({ ids: ["all"] });
    await api.permissions.remove({ origins: [allPattern] });
    status.textContent = "All-websites mode is disabled.";
    return;
  }
  if (!await api.permissions.request({ origins: [allPattern] })) {
    status.textContent = "Website access was declined.";
    return;
  }
  await register("all", allPattern);
  status.textContent = "Enabled on all websites. Applies on your next visit.";
}));

(async () => {
  const [tab] = await api.tabs.query({ active: true, currentWindow: true });
  if (tab?.url && /^https?:\/\//.test(tab.url)) page = new URL(tab.url);
  await refresh();
})().catch(() => {
  status.textContent = "Could not read extension settings.";
});
