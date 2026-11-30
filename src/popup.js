const api = globalThis.browser ?? globalThis.chrome;
const siteButton = document.querySelector("#site");
const allButton = document.querySelector("#all");
const status = document.querySelector("#status");
let hostname;
let disabled;

async function refresh() {
  const settings = await api.storage.local.get(["disabled", "paused"]);
  disabled = settings.disabled === true;
  const sitePaused = settings.paused?.[hostname] === true;
  siteButton.textContent = sitePaused ? "Resume on this site" : "Pause on this site";
  allButton.textContent = disabled ? "Resume everywhere" : "Pause everywhere";
  siteButton.disabled = !hostname || disabled;
  allButton.disabled = false;
}

async function change(update, message) {
  siteButton.disabled = allButton.disabled = true;
  try {
    await update();
    await refresh();
    status.textContent = message;
  } catch {
    status.textContent = "Could not update extension settings. Reopen the popup to try again.";
  }
}

siteButton.addEventListener("click", () => change(async () => {
  const { paused = {} } = await api.storage.local.get("paused");
  const updated = { ...paused, [hostname]: true };
  if (paused[hostname] === true) delete updated[hostname];
  await api.storage.local.set({ paused: updated });
}, "Site setting saved. Applies on your next visit."));

allButton.addEventListener("click", () => change(
  () => api.storage.local.set({ disabled: !disabled }),
  "Global setting saved. Applies on your next visit."
));

(async () => {
  const [tab] = await api.tabs.query({ active: true, currentWindow: true });
  if (tab?.url && /^https?:\/\//.test(tab.url)) hostname = new URL(tab.url).hostname;
  await refresh();
})().catch(() => {
  status.textContent = "Could not read extension settings.";
});
