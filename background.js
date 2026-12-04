const SITE = "https://terasaver.net";
const DOMAINS = ["terabox.com","terabox.app","1024terabox.com","teraboxshare.com","teraboxlink.com","terafileshare.com","terasharefile.com","terasharelink.com"];

function isTeraboxUrl(raw) {
  try {
    const u = new URL(raw);
    const host = u.hostname.toLowerCase().replace(/^www\./, "");
    return DOMAINS.some(d => host === d || host.endsWith("." + d));
  } catch { return false; }
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "terasaver-download",
    title: "Download with TeraSaver",
    contexts: ["link", "page"],
    documentUrlPatterns: ["https://*/*", "http://*/*"]
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId !== "terasaver-download") return;
  const target = info.linkUrl || info.pageUrl || "";
  if (target && isTeraboxUrl(target)) {
    chrome.tabs.create({ url: SITE + "/terabox-video-downloader/?url=" + encodeURIComponent(target) });
  } else {
    chrome.tabs.create({ url: SITE + "/terabox-video-downloader/" });
  }
});
