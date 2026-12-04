// TeraSaver content script — only runs on Terabox share domains (see manifest matches).
// Shows one small, dismissible floating button linking to terasaver.net. No data is collected or sent.
(function () {
  if (document.getElementById("terasaver-float-btn")) return;
  var btn = document.createElement("a");
  btn.id = "terasaver-float-btn";
  btn.href = "https://terasaver.net/terabox-video-downloader/?url=" + encodeURIComponent(location.href);
  btn.target = "_blank";
  btn.rel = "noopener";
  btn.textContent = "⬇ Download via TeraSaver";
  btn.title = "Open this link in TeraSaver (terasaver.net)";

  var close = document.createElement("span");
  close.id = "terasaver-float-close";
  close.textContent = "×";
  close.title = "Dismiss";
  close.addEventListener("click", function (e) {
    e.preventDefault(); e.stopPropagation();
    btn.remove();
    try { sessionStorage.setItem("terasaver-dismissed", "1"); } catch (_) {}
  });
  btn.appendChild(close);

  try { if (sessionStorage.getItem("terasaver-dismissed") === "1") return; } catch (_) {}
  // Wait for body, then attach once.
  function attach() { if (document.body) document.body.appendChild(btn); else setTimeout(attach, 300); }
  attach();
})();
