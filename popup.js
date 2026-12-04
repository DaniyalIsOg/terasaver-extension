const SITE = "https://terasaver.net";
const DOMAINS = ["terabox.com","terabox.app","1024terabox.com","teraboxshare.com","teraboxlink.com","terafileshare.com","terasharefile.com","terasharelink.com"];

const TOOLS = [
  ["Terabox Video Downloader", SITE + "/terabox-video-downloader/"],
  ["Terabox File Downloader", SITE + "/terabox-file-downloader/"],
  ["Terabox Bulk Downloader", SITE + "/terabox-bulk-downloader/"],
  ["Terabox Link Checker", SITE + "/terabox-link-checker/"],
  ["X Video Downloader", SITE + "/x-video-downloader/"],
  ["Pinterest Video Downloader", SITE + "/pinterest-video-downloader/"],
  ["YouTube Thumbnail Downloader", SITE + "/youtube-thumbnail-downloader/"],
];

const input = document.getElementById("linkInput");
const errorEl = document.getElementById("error");

function isTeraboxUrl(raw) {
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "https:" && u.protocol !== "http:") return false;
    const host = u.hostname.toLowerCase().replace(/^www\./, "");
    return DOMAINS.some(d => host === d || host.endsWith("." + d));
  } catch { return false; }
}
function showError(msg) { errorEl.textContent = msg; errorEl.hidden = !msg; }
function openTool(url) { chrome.tabs.create({ url }); }

function saveToHistory(link) {
  chrome.storage.local.get({ history: [] }, ({ history }) => {
    const next = [link, ...history.filter(h => h !== link)].slice(0, 10);
    chrome.storage.local.set({ history: next }, renderHistory);
  });
}
function renderHistory() {
  chrome.storage.local.get({ history: [] }, ({ history }) => {
    const ul = document.getElementById("history");
    const empty = document.getElementById("noHistory");
    ul.innerHTML = "";
    empty.hidden = history.length > 0;
    history.forEach(link => {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent = link; span.title = link;
      const btn = document.createElement("button");
      btn.textContent = "Open";
      btn.addEventListener("click", () => {
        input.value = link;
        download();
      });
      li.append(span, btn);
      ul.appendChild(li);
    });
  });
}
function download() {
  const link = input.value.trim();
  if (!link) { showError("Paste a Terabox link first."); return; }
  if (!isTeraboxUrl(link)) {
    showError("That doesn't look like a Terabox link. Supported domains: " + DOMAINS.join(", "));
    return;
  }
  showError("");
  saveToHistory(link);
  openTool(SITE + "/terabox-video-downloader/?url=" + encodeURIComponent(link));
}

document.getElementById("downloadBtn").addEventListener("click", download);
input.addEventListener("keydown", e => { if (e.key === "Enter") download(); });
document.getElementById("pasteBtn").addEventListener("click", async () => {
  try { input.value = (await navigator.clipboard.readText()).trim(); showError(""); input.focus(); }
  catch { showError("Clipboard access blocked — paste with Ctrl+V / Cmd+V instead."); }
});
document.getElementById("copyBtn").addEventListener("click", async () => {
  if (!input.value.trim()) { showError("Nothing to copy yet."); return; }
  try { await navigator.clipboard.writeText(input.value.trim()); showError(""); } catch { input.select(); document.execCommand("copy"); }
});
document.getElementById("clearHistory").addEventListener("click", () => {
  chrome.storage.local.set({ history: [] }, renderHistory);
});

// Tool buttons
const toolsEl = document.getElementById("tools");
TOOLS.forEach(([name, url], i) => {
  const a = document.createElement("a");
  a.href = url; a.textContent = name; a.target = "_blank"; a.rel = "noopener";
  if (i === 0) a.classList.add("full");
  a.addEventListener("click", e => { e.preventDefault(); openTool(url); });
  toolsEl.appendChild(a);
});

// Footer links open in a tab (popup links need explicit handling)
document.querySelectorAll("footer a").forEach(a => {
  a.addEventListener("click", e => { e.preventDefault(); openTool(a.href); });
});

// Prefill from the active tab if it's a Terabox share page
chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
  const url = tabs[0] && tabs[0].url;
  if (url && isTeraboxUrl(url)) input.value = url;
});

renderHistory();
