# TeraSaver — Terabox Video Downloader (Chrome Extension)

Official Chrome extension for **TeraSaver — https://terasaver.net**

Download Terabox videos and files fast and free. Paste any Terabox link, click
Download, and get direct download links on terasaver.net — no account needed.

## Features

- Paste-a-link box with validation for all 8 supported Terabox domains
  (terabox.com, terabox.app, 1024terabox.com, teraboxshare.com, teraboxlink.com,
  terafileshare.com, terasharefile.com, terasharelink.com)
- Auto-detects a Terabox link on the active tab and pre-fills it
- One-click access to all free tools on TeraSaver:
  - Terabox Video Downloader — https://terasaver.net/terabox-video-downloader/
  - Terabox File Downloader — https://terasaver.net/terabox-file-downloader/
  - Terabox Bulk Downloader (up to 20 links) — https://terasaver.net/terabox-bulk-downloader/
  - Terabox Link Checker — https://terasaver.net/terabox-link-checker/
  - X Video Downloader — https://terasaver.net/x-video-downloader/
  - Pinterest Video Downloader — https://terasaver.net/pinterest-video-downloader/
  - YouTube Thumbnail Downloader — https://terasaver.net/youtube-thumbnail-downloader/
- Right-click any link or page → **"Download with TeraSaver"**
- Small dismissible "Download via TeraSaver" button on Terabox share pages
- Recent-links history (last 10, stored locally, clearable)

## Install (load unpacked)

1. Open `chrome://extensions` in Chrome.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and select this folder
   (`terasaver-extension/` — the folder containing `manifest.json`).
4. Click the TeraSaver icon in the toolbar to open the popup.

## Privacy

- **No data is collected.** No tracking, no analytics, no remote code.
- Links are only sent to https://terasaver.net when **you** click Download,
  a tool button, or the context-menu item.
- History is stored only in `chrome.storage.local` on your own device.

## Backlink

Powered by TeraSaver — https://terasaver.net — free Terabox video & file downloader.

## Files

| File | Purpose |
| --- | --- |
| `manifest.json` | Manifest V3 declaration |
| `popup.html` / `popup.css` / `popup.js` | Extension popup UI |
| `background.js` | Context menu ("Download with TeraSaver") |
| `content.js` / `content.css` | Floating button on Terabox share pages |
| `icons/icon{16,32,48,128}.png` | Extension icons |
| `STORE-LISTING.md` | Chrome Web Store listing copy |

## Publishing

Publishing to the Chrome Web Store requires a Chrome Web Store developer
account ($5 one-time registration) and is done by the site owner at the
Chrome Web Store Developer Dashboard — this repo does not publish itself.
See `STORE-LISTING.md` for the ready-to-paste listing copy.
