// Bili Atelier 用户脚本
// Copyright © 2026 dukeNashor
//
// 本作品采用知识共享「署名-非商业性使用-相同方式共享 4.0 国际」许可证
// （Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International，
// CC BY-NC-SA 4.0）授权，许可证正文：
// https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode
//
// 概括如下（以许可证正文为准）：
// - 可以复制、修改、再发布，但不得用于商业目的。
// - 再发布时（包括修改后的版本）须署名「Bili Atelier by dukeNashor」，
//   附上 https://dukenashor.github.io/bili-atelier/ ，并说明是否做过修改。
// - 修改后的版本须以同一许可证发布。
//
// 本声明自 0.3.2 之后发布的版本起适用；0.3.2 及更早的版本按当时声明的
// MIT 许可证提供。安卓应用基于 PiliPlus，按 GPL-3.0 提供，不适用本声明。
//
// 不适用本许可证的部分
// --------------------
// 以下部分不是 dukeNashor 的作品，本许可证不适用于它们，版权归各自的权利人。
//
// 1. qrcode 1.5.4，Copyright (c) 2012 Ryan Day，MIT 许可证。
// 2. dijkstrajs 1.0.3，Copyright (C) 2008 Wyatt Baldwin，MIT 许可证。
//    以上两个库的许可证全文附在脚本末尾。
// 3. Fugue Icons，作者 Yusuke Kamiyamane（https://p.yusukekamiyamane.com/），
//    CC BY 3.0 许可证（https://creativecommons.org/licenses/by/3.0/）。
// 4. Windows XP 的《Bliss》壁纸、Luna 主题图案、图标、声音和 Windows Media Player 9 的按钮
//    图案，归 Microsoft 所有；XP 宋体（SimSun）的点阵字形，归其字体权利人所有。
//    来源见 src/ui/assets 下各目录的 NOTICE.md 和 manifest.json。

var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  closeCastWindow: () => closeCastWindow,
  openCastWindow: () => openCastWindow
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_4EY5SBXT = require("./core-cast-protocol.js");
var import_chunk_Q5NLT7K5 = require("./shared-ui-window-drag.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
function pageGlobal() {
  try {
    if (typeof unsafeWindow !== "undefined" && unsafeWindow) return unsafeWindow;
  } catch {
  }
  return typeof window !== "undefined" ? window : {};
}
function findLocalVideoElement() {
  if (typeof document === "undefined") return null;
  const candidates = [
    ".bpx-player-video-area video",
    "#live-player video",
    ".live-player-mounter video",
    "video"
  ];
  for (const selector of candidates) {
    const el2 = document.querySelector(selector);
    if (el2) return el2;
  }
  return null;
}
function readLocalVideoPositionSec() {
  const video = findLocalVideoElement();
  if (!video || !Number.isFinite(video.currentTime) || video.currentTime < 0) return 0;
  return Math.floor(video.currentTime);
}
function pauseLocalVideo() {
  const video = findLocalVideoElement();
  if (!video) return false;
  try {
    if (!video.paused) video.pause();
    return true;
  } catch {
    return false;
  }
}
function seekLocalVideo(positionSec) {
  const video = findLocalVideoElement();
  if (!video || !Number.isFinite(positionSec) || positionSec < 0) return false;
  try {
    video.currentTime = positionSec;
    return true;
  } catch {
    return false;
  }
}
function cleanTitle(raw) {
  if (typeof raw !== "string") return void 0;
  const cleaned = raw.replace(/_哔哩哔哩_bilibili$/i, "").replace(/\s*-\s*哔哩哔哩直播.*$/i, "").replace(/\s+/g, " ").trim();
  return cleaned || void 0;
}
function numId(raw) {
  const n = typeof raw === "number" ? raw : typeof raw === "string" ? Number(raw) : NaN;
  return Number.isSafeInteger(n) && n > 0 ? n : void 0;
}
function extractCurrentPageCastMedia(options = {}) {
  const loc = options.locationObj ?? (typeof location !== "undefined" ? location : null);
  if (!loc) return null;
  const protocol = options.protocol ?? "auto";
  const win = pageGlobal();
  const urlRoomId = (0, import_chunk_4EY5SBXT.extractLiveRoomIdFromLocation)(loc);
  if (urlRoomId) {
    const neptune = win.__NEPTUNE_IS_MY_WAIFU__;
    const roomInfo = neptune?.roomInfoRes?.data?.room_info;
    const anchorInfo = neptune?.roomInfoRes?.data?.anchor_info?.base_info;
    const realRoomId = numId(roomInfo?.room_id) ?? urlRoomId;
    const roomTitle = cleanTitle(roomInfo?.title);
    const uname = cleanTitle(anchorInfo?.uname);
    const domTitle = cleanTitle(
      typeof document !== "undefined" ? document.querySelector(".room-info-ctnr .title-length-limit, .live-title .text")?.textContent || document.title : ""
    );
    const title = roomTitle ? uname ? `${roomTitle} - ${uname}` : roomTitle : domTitle || `\u76F4\u64AD\u95F4 ${realRoomId}`;
    return {
      kind: "live",
      protocol,
      roomId: realRoomId,
      title,
      positionSec: 0
    };
  }
  if (loc.hostname.toLowerCase() !== "www.bilibili.com") return null;
  const state = options.lunaState ?? win.__INITIAL_STATE__ ?? null;
  const positionSec = readLocalVideoPositionSec();
  if (/^\/bangumi\/play\//i.test(loc.pathname) || state?.kind === "bangumi") {
    const epInfo = state?.epInfo ?? {};
    const mediaInfo = state?.mediaInfo ?? {};
    const epMatch = /\/bangumi\/play\/ep(\d+)/i.exec(loc.pathname);
    const ssMatch = /\/bangumi\/play\/ss(\d+)/i.exec(loc.pathname);
    const epId = numId(state?.epId) ?? numId(epInfo?.id) ?? numId(epInfo?.ep_id) ?? (epMatch ? Number(epMatch[1]) : void 0);
    const seasonId = numId(state?.seasonId) ?? numId(mediaInfo?.season_id) ?? (ssMatch ? Number(ssMatch[1]) : void 0);
    const cid = numId(state?.cid) ?? numId(epInfo?.cid);
    const aid = numId(state?.aid) ?? numId(epInfo?.aid);
    const rawList = Array.isArray(state?.epList) ? state.epList : Array.isArray(state?.episodes) ? state.episodes : [];
    const parts = [];
    let partIndex;
    for (let i = 0; i < rawList.length; i++) {
      const ep = rawList[i];
      const pCid = numId(ep?.cid);
      if (!pCid) continue;
      const pEpId = numId(ep?.id) ?? numId(ep?.ep_id);
      if (epId && pEpId === epId || cid && pCid === cid) {
        partIndex = parts.length;
      }
      parts.push({
        cid: pCid,
        ...numId(ep?.aid) ? { aid: numId(ep.aid) } : {},
        ...pEpId ? { epId: pEpId } : {},
        page: i + 1,
        title: cleanTitle(ep?.showTitle || ep?.longTitle || ep?.titleFormat || ep?.title)
      });
    }
    if (!epId && !cid) return null;
    const title = cleanTitle(epInfo?.share_copy) || cleanTitle([mediaInfo?.title, epInfo?.titleFormat || epInfo?.longTitle].filter(Boolean).join(" ")) || cleanTitle(typeof document !== "undefined" ? document.title : "");
    return {
      kind: "pgc",
      protocol,
      ...aid ? { aid } : {},
      ...cid ? { cid } : {},
      ...epId ? { epId } : {},
      ...seasonId ? { seasonId } : {},
      ...title ? { title } : {},
      positionSec,
      ...partIndex !== void 0 ? { partIndex } : {},
      ...parts.length ? { parts } : {}
    };
  }
  if (/^\/(?:video|list)\//i.test(loc.pathname) || state?.bvid || state?.aid) {
    const videoData = state?.videoData ?? {};
    const bvMatch = /\/video\/(BV[0-9A-Za-z]+)/i.exec(loc.pathname);
    const avMatch = /\/video\/av(\d+)/i.exec(loc.pathname);
    const searchParams = new URLSearchParams(loc.search || "");
    const searchBvid = searchParams.get("bvid");
    const bvid = typeof state?.bvid === "string" && state.bvid.trim() || typeof videoData?.bvid === "string" && videoData.bvid.trim() || (bvMatch ? bvMatch[1] : void 0) || (searchBvid && /^BV[0-9A-Za-z]+$/i.test(searchBvid) ? searchBvid : void 0);
    const aid = numId(state?.aid) ?? numId(videoData?.aid) ?? (avMatch ? Number(avMatch[1]) : void 0);
    if (!bvid && !aid) return null;
    const rawPages = Array.isArray(videoData?.pages) ? videoData.pages : [];
    const curPageNum = numId(state?.p) ?? numId(searchParams.get("p")) ?? 1;
    let cid = numId(state?.cid) ?? numId(videoData?.cid);
    const parts = [];
    let partIndex;
    for (let i = 0; i < rawPages.length; i++) {
      const p = rawPages[i];
      const pCid = numId(p?.cid);
      if (!pCid) continue;
      const pageNum = numId(p?.page) ?? i + 1;
      if (cid && pCid === cid || !cid && pageNum === curPageNum) {
        partIndex = parts.length;
        cid = pCid;
      }
      parts.push({
        cid: pCid,
        ...aid ? { aid } : {},
        page: pageNum,
        title: cleanTitle(p?.part)
      });
    }
    if (parts.length && partIndex === void 0) {
      partIndex = Math.min(Math.max(0, curPageNum - 1), parts.length - 1);
      cid = parts[partIndex]?.cid ?? cid;
    }
    const title = cleanTitle(videoData?.title) || cleanTitle(typeof document !== "undefined" ? document.title : "");
    return {
      kind: "ugc",
      protocol,
      ...bvid ? { bvid } : {},
      ...aid ? { aid } : {},
      ...cid ? { cid } : {},
      ...title ? { title } : {},
      positionSec,
      ...partIndex !== void 0 ? { partIndex } : {},
      ...parts.length ? { parts } : {}
    };
  }
  return null;
}
var WINDOW_ID = "bili-atelier-cast-window";
var STYLE_ID = "bili-atelier-cast-style";
var DEFAULT_NVA_VOD_QUALITIES = [
  { qn: 120, label: "4K" },
  { qn: 116, label: "1080P60" },
  { qn: 112, label: "1080P+" },
  { qn: 80, label: "1080P" },
  { qn: 64, label: "720P" },
  { qn: 32, label: "480P" }
];
var DEFAULT_NVA_LIVE_QUALITIES = [
  { qn: 1e4, label: "\u539F\u753B" },
  { qn: 400, label: "\u84DD\u5149" },
  { qn: 250, label: "\u8D85\u6E05" },
  { qn: 150, label: "\u9AD8\u6E05" }
];
var activeInstance = null;
function ensureCastStyle() {
  (0, import_chunk_CMSEFQFQ.ensureLunaTheme)();
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  const id = `#${WINDOW_ID}`;
  (0, import_chunk_CMSEFQFQ.setZoomedCss)(
    style,
    `
${id}{position:fixed;z-index:2147483610;top:64px;right:28px;width:430px;max-width:calc(100vw - 24px);max-height:calc(100vh - 96px);isolation:isolate;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink);text-align:left;letter-spacing:normal;white-space:normal}
${id}[data-maximized=true]{inset:0;width:auto;max-width:none;height:auto;max-height:none;box-shadow:none}
${id}[data-maximized=true] .cast-body{flex:1;max-height:none}
${id}[data-minimized=true]{inset:auto 12px 12px auto;width:min(300px,calc(100vw - 24px));height:auto;max-height:none;margin:0}
${id}[data-minimized=true] :is(.cast-body,.cast-status-bar){display:none}
${id} .luna-caption-actions{display:flex;gap:2px;align-items:center}
${id},${id} *{box-sizing:border-box}
${id} [hidden]{display:none!important}
${(0, import_chunk_CMSEFQFQ.xpButtonCss)(`${id} button.cast-btn`)}
${(0, import_chunk_CMSEFQFQ.xpFieldCss)(`${id} input[type="text"],${id} textarea,${id} select`)}
${(0, import_chunk_CMSEFQFQ.xpSelectCss)(`${id} select`)}
${(0, import_chunk_CMSEFQFQ.xpCheckCss)(`${id} input[type="checkbox"]`, "checkbox")}
${id} .cast-body{display:flex;flex-direction:column;gap:8px;padding:10px;background:var(--xp-face);overflow:auto;max-height:calc(100vh - 134px)}
${id} .cast-group{border:1px solid var(--xp-line);background:var(--xp-window);padding:8px;display:flex;flex-direction:column;gap:7px}
${id} .cast-group-head{display:flex;align-items:center;justify-content:space-between;gap:6px;padding-bottom:4px;border-bottom:1px solid var(--xp-line)}
${id} .cast-group-title{font-weight:bold;color:var(--xp-group-text,var(--xp-ink))}
${id} .cast-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
${id} .cast-title{font-weight:bold;word-break:break-word}
${id} .cast-muted{color:var(--xp-muted)}
${id} .cast-error{color:var(--xp-danger,#b91c1c);word-break:break-word}
${id} .cast-tag{display:inline-flex;align-items:center;padding:1px 6px;border:1px solid var(--xp-line);background:var(--xp-face);font-size:11px;line-height:1.4}
${id} .cast-tag.primary{background:color-mix(in srgb,var(--xp-highlight) 20%,var(--xp-window));border-color:var(--xp-highlight)}
${id} .cast-tag.warn{background:color-mix(in srgb,#d97706 18%,var(--xp-window));border-color:#d97706}
${id} .cast-seek-row{display:flex;align-items:center;gap:6px}
${id} .cast-seek-row input[type="range"]{flex:1;min-width:0;margin:0}
${id} .cast-clock{font-variant-numeric:tabular-nums;white-space:nowrap}
${id} .cast-device{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid var(--xp-line);background:var(--xp-face)}
${id} .cast-device.active{border-color:var(--xp-highlight);background:color-mix(in srgb,var(--xp-highlight) 14%,var(--xp-window))}
${id} .cast-device-meta{min-width:0;flex:1;display:flex;flex-direction:column;gap:2px}
${id} .cast-device-name{font-weight:bold;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
${id} .cast-field{flex:1;min-width:0}
${id} .cast-paste{width:100%;min-height:66px;resize:vertical;font-family:monospace}
${id} .cast-status-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 8px;border-top:1px solid var(--xp-line);background:var(--xp-face);color:var(--xp-muted);font-size:11px}
`
  );
  (document.head || document.documentElement).appendChild(style);
}
function el(tag, className = "", text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== void 0) node.textContent = text;
  return node;
}
function mkBtn(label, onClick, title = "") {
  const btn = el("button", "cast-btn", label);
  btn.type = "button";
  if (title) btn.title = title;
  btn.addEventListener("click", () => {
    (0, import_chunk_CMSEFQFQ.sound)("click");
    onClick();
  });
  return btn;
}
function closeCastWindow() {
  activeInstance?.close();
}
function openCastWindow(options = {}) {
  if (activeInstance) {
    activeInstance.refreshContext(options);
    return;
  }
  ensureCastStyle();
  (0, import_chunk_CMSEFQFQ.sound)("open");
  const abort = new AbortController();
  const root = el("section", "xp-window");
  root.id = WINDOW_ID;
  root.setAttribute("data-bili-blocker-ui", "true");
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-label", "\u6295\u5C4F\u5230\u7535\u89C6");
  const caption = root.appendChild(el("header", "luna-caption xp-caption"));
  const iconImg = caption.appendChild(el("img"));
  iconImg.src = import_chunk_CMSEFQFQ.atelierIcons.tv;
  iconImg.alt = "";
  caption.appendChild(el("h2", "xp-caption-title", "\u6295\u5C4F\u5230\u7535\u89C6"));
  const captionActions = caption.appendChild(el("div", "luna-caption-actions"));
  const mkCaptionBtn = (kind, label, action) => {
    const btn = captionActions.appendChild(el("button", "luna-caption-button xp-caption-button"));
    btn.type = "button";
    btn.dataset.kind = kind;
    btn.title = label;
    btn.setAttribute("aria-label", label);
    btn.addEventListener("click", action);
    return btn;
  };
  let updateWindowPosition = () => {
  };
  const minimizeBtn = mkCaptionBtn("minimize", "\u6700\u5C0F\u5316", () => {
    const minimized = root.dataset.minimized !== "true";
    root.dataset.minimized = String(minimized);
    updateWindowPosition();
    minimizeBtn.title = minimized ? "\u5C55\u5F00\u7A97\u53E3" : "\u6700\u5C0F\u5316";
    minimizeBtn.setAttribute("aria-label", minimizeBtn.title);
    (0, import_chunk_CMSEFQFQ.sound)(minimized ? "minimize" : "restore");
  });
  const maximizeBtn = mkCaptionBtn("maximize", "\u6700\u5927\u5316", () => {
    root.dataset.minimized = "false";
    minimizeBtn.title = "\u6700\u5C0F\u5316";
    minimizeBtn.setAttribute("aria-label", minimizeBtn.title);
    const maximized = root.dataset.maximized !== "true";
    root.dataset.maximized = String(maximized);
    updateWindowPosition();
    maximizeBtn.title = maximized ? "\u8FD8\u539F\u7A97\u53E3" : "\u6700\u5927\u5316";
    maximizeBtn.setAttribute("aria-label", maximizeBtn.title);
    maximizeBtn.dataset.kind = maximized ? "restore" : "maximize";
    (0, import_chunk_CMSEFQFQ.sound)(maximized ? "maximize" : "restore");
  });
  mkCaptionBtn("close", "\u5173\u95ED\u7A97\u53E3", () => closeCastWindow());
  const body = root.appendChild(el("div", "cast-body"));
  const footer = root.appendChild(el("div", "cast-status-bar"));
  const footerLeft = footer.appendChild(el("span", "", "\u5C31\u7EEA"));
  const footerRight = footer.appendChild(el("span", "", ""));
  const settingsFooterBtn = footer.appendChild(mkBtn("\u6865\u63A5\u8BBE\u7F6E", () => (0, import_chunk_CMSEFQFQ.openAtelier)("cast"), "\u6253\u5F00 Atelier \u6295\u5C4F\u6865\u63A5\u8BBE\u7F6E"));
  settingsFooterBtn.style.minHeight = "19px";
  document.body.appendChild(root);
  updateWindowPosition = (0, import_chunk_Q5NLT7K5.enableWindowDrag)(root, caption, abort.signal);
  const stopCrisp = (0, import_chunk_CMSEFQFQ.observeCrispText)(root);
  let currentOptions = options;
  let devices = [];
  let lastDeviceId;
  let status = null;
  let loading = false;
  let scanning = false;
  let errorMsg = "";
  let draggingSeek = false;
  let draggingVolume = false;
  let pollTimer = null;
  const setFooter = (left, right = "") => {
    footerLeft.textContent = left;
    footerRight.textContent = right;
  };
  const resolvePageMedia = () => {
    if (currentOptions.mediaOverride !== void 0) return currentOptions.mediaOverride;
    return extractCurrentPageCastMedia({
      lunaState: currentOptions.lunaState,
      protocol: (0, import_chunk_4EY5SBXT.getCastPrefs)().preferredProtocol
    });
  };
  const stopPolling = () => {
    if (pollTimer !== null) {
      window.clearInterval(pollTimer);
      pollTimer = null;
    }
  };
  const ensurePolling = () => {
    stopPolling();
    if (!(0, import_chunk_4EY5SBXT.getBridgeConfig)()) return;
    pollTimer = window.setInterval(() => {
      if (document.hidden || draggingSeek || draggingVolume) return;
      if (!status?.active) return;
      void pollStatusQuietly();
    }, 2e3);
  };
  async function pollStatusQuietly() {
    try {
      status = await (0, import_chunk_4EY5SBXT.getCastStatus)();
      errorMsg = "";
      render();
    } catch {
    }
  }
  async function syncFromBridge(triggerScan = false) {
    const cfg = (0, import_chunk_4EY5SBXT.getBridgeConfig)();
    if (!cfg) {
      devices = [];
      status = null;
      render();
      return;
    }
    loading = true;
    errorMsg = "";
    setFooter(`\u6B63\u5728\u8FDE\u63A5 ${cfg.deviceName || cfg.url}\u2026`);
    render();
    try {
      const [devRes, stRes] = await Promise.all([
        triggerScan ? (0, import_chunk_4EY5SBXT.scanBridgeDevices)(3200) : (0, import_chunk_4EY5SBXT.listBridgeDevices)(),
        (0, import_chunk_4EY5SBXT.getCastStatus)()
      ]);
      devices = devRes.devices;
      lastDeviceId = devRes.lastDeviceId ?? (0, import_chunk_4EY5SBXT.getCastPrefs)().lastDeviceId;
      status = stRes;
      setFooter(`\u5DF2\u8FDE\u63A5\u6865\u63A5\uFF1A${cfg.deviceName || cfg.url}`, `${devices.length} \u53F0\u8BBE\u5907`);
      ensurePolling();
    } catch (err) {
      errorMsg = err instanceof Error ? err.message : String(err);
      setFooter("\u8FDE\u63A5\u5931\u8D25");
    } finally {
      loading = false;
      scanning = false;
      render();
    }
  }
  async function castPageToDevice(device) {
    const media = resolvePageMedia() ?? status?.media ?? null;
    if (!media) {
      (0, import_chunk_CMSEFQFQ.showInfoLog)("\u5F53\u524D\u9875\u9762\u6CA1\u6709\u53EF\u6295\u5C4F\u7684\u89C6\u9891\u6216\u76F4\u64AD\u95F4", "warning");
      return;
    }
    loading = true;
    errorMsg = "";
    setFooter(`\u6B63\u5728\u6295\u5C4F\u5230 ${device.name}\u2026`);
    render();
    try {
      pauseLocalVideo();
      const prefs = (0, import_chunk_4EY5SBXT.getCastPrefs)();
      const req = {
        ...media,
        deviceId: device.id,
        protocol: prefs.preferredProtocol
      };
      status = await (0, import_chunk_4EY5SBXT.startBridgeCast)(req);
      lastDeviceId = device.id;
      (0, import_chunk_CMSEFQFQ.showInfoLog)(`\u5DF2\u6295\u5C4F\u5230 ${device.name}`, "success", 2800);
      setFooter(`\u6B63\u5728\u6295\u5C4F\uFF1A${device.name}`);
      ensurePolling();
    } catch (err) {
      errorMsg = err instanceof Error ? err.message : String(err);
      (0, import_chunk_CMSEFQFQ.showInfoLog)(errorMsg, "error", 4500);
      setFooter("\u6295\u5C4F\u5931\u8D25");
    } finally {
      loading = false;
      render();
    }
  }
  async function runControl(req, toast) {
    errorMsg = "";
    try {
      status = await (0, import_chunk_4EY5SBXT.sendCastControl)(req);
      if (toast) (0, import_chunk_CMSEFQFQ.showInfoLog)(toast, "info", 2200);
      render();
    } catch (err) {
      errorMsg = err instanceof Error ? err.message : String(err);
      (0, import_chunk_CMSEFQFQ.showInfoLog)(errorMsg, "error", 4e3);
      render();
    }
  }
  function renderUnpaired() {
    const box = body.appendChild(el("div", "cast-group"));
    const head = box.appendChild(el("div", "cast-group-head"));
    head.appendChild(el("span", "cast-group-title", "\u5C1A\u672A\u914D\u5BF9\u624B\u673A\u6295\u5C4F\u6865\u63A5"));
    box.appendChild(
      el(
        "div",
        "cast-muted",
        "\u5728 Android \u7AEF PiliPlus \u6253\u5F00\u300C\u8BBE\u7F6E \u203A Atelier \u203A \u6295\u5C4F\u4E0E\u7F51\u9875\u7AEF\u6865\u63A5\u300D\uFF0C\u5F00\u542F\u5F00\u5173\u5E76\u70B9\u51FB\u300C\u590D\u5236\u914D\u5BF9 JSON\u300D\uFF0C\u7C98\u8D34\u5230\u4E0B\u65B9\u5373\u53EF\u5F00\u59CB\u6295\u5C4F\uFF1A"
      )
    );
    const textarea = box.appendChild(el("textarea", "cast-paste"));
    textarea.placeholder = '\u7C98\u8D34\u914D\u5BF9 JSON\uFF08{"schema":"bili-atelier-cast-bridge",...}\uFF09\u6216 atelier-cast://pair?... \u94FE\u63A5';
    const row = box.appendChild(el("div", "cast-row"));
    row.appendChild(
      mkBtn("\u4FDD\u5B58\u5E76\u8FDE\u63A5", () => {
        try {
          (0, import_chunk_4EY5SBXT.saveBridgeConfig)(textarea.value);
          (0, import_chunk_CMSEFQFQ.showInfoLog)("\u5DF2\u4FDD\u5B58\u624B\u673A\u6295\u5C4F\u6865\u63A5\u914D\u7F6E", "success", 2600);
          void syncFromBridge(true);
        } catch (err) {
          errorMsg = err instanceof Error ? err.message : String(err);
          render();
        }
      })
    );
    row.appendChild(mkBtn("\u524D\u5F80\u5B8C\u6574\u8BBE\u7F6E", () => (0, import_chunk_CMSEFQFQ.openAtelier)("cast")));
    if (errorMsg) {
      box.appendChild(el("div", "cast-error", errorMsg));
    }
    setFooter("\u672A\u914D\u5BF9");
  }
  function renderSessionGroup() {
    const active = Boolean(status?.active && status?.device);
    const pageMedia = resolvePageMedia();
    const displayMedia = active ? status?.media ?? pageMedia : pageMedia ?? status?.media ?? null;
    const isLive = displayMedia?.kind === "live";
    const box = body.appendChild(el("div", "cast-group"));
    const head = box.appendChild(el("div", "cast-group-head"));
    head.appendChild(
      el(
        "span",
        "cast-group-title",
        active ? `\u6B63\u5728\u6295\u5C4F\uFF1A${status.device.name}` : displayMedia ? "\u5F53\u524D\u9875\u9762\u5185\u5BB9" : "\u6295\u5C4F\u9065\u63A7\u5668"
      )
    );
    if (active) {
      const stateLabel = {
        playing: "\u64AD\u653E\u4E2D",
        paused: "\u5DF2\u6682\u505C",
        loading: "\u7F13\u51B2\u4E2D",
        ended: "\u5DF2\u64AD\u5B8C",
        error: "\u51FA\u9519"
      };
      head.appendChild(el("span", "cast-tag primary", stateLabel[status.state] || "\u5DF2\u8FDE\u63A5"));
    }
    if (displayMedia) {
      box.appendChild(el("div", "cast-title", displayMedia.title || "\u672A\u547D\u540D\u5185\u5BB9"));
      const tags = box.appendChild(el("div", "cast-row"));
      const kindMap = { ugc: "\u89C6\u9891", pgc: "\u756A\u5267/\u5F71\u89C6", live: "\u76F4\u64AD" };
      tags.appendChild(el("span", "cast-tag", kindMap[displayMedia.kind]));
      if (status?.protocol === "nva") {
        tags.appendChild(el("span", "cast-tag primary", "\u54D4\u54E9\u5FC5\u8FDE \xB7 \u5F39\u5E55"));
      } else if (status?.protocol === "dlna") {
        tags.appendChild(el("span", "cast-tag", "\u6807\u51C6 DLNA"));
      }
      if (status?.transportMode === "direct") {
        tags.appendChild(el("span", "cast-tag", "\u7535\u89C6\u76F4\u8FDE\uFF08\u9501\u5C4F\u4E0D\u65AD\uFF09"));
      } else if (status?.transportMode === "proxy") {
        tags.appendChild(el("span", "cast-tag warn", "\u624B\u673A\u4EE3\u7406\u8F6C\u53D1\u4E2D\uFF08\u4FDD\u6301\u524D\u53F0\uFF09"));
      }
    } else {
      box.appendChild(
        el("div", "cast-muted", "\u6253\u5F00\u4EFB\u610F B \u7AD9\u89C6\u9891\u3001\u756A\u5267\u6216\u76F4\u64AD\u95F4\u540E\u5373\u53EF\u70B9\u51FB\u4E0B\u65B9\u7535\u89C6\u8BBE\u5907\u4E00\u952E\u6295\u5C4F\u3002")
      );
    }
    if (status?.notice) box.appendChild(el("div", "cast-muted", status.notice));
    if (errorMsg || status?.error) box.appendChild(el("div", "cast-error", errorMsg || status?.error || ""));
    if (!active && pageMedia) {
      const preferredDev = devices.find((d) => d.id === lastDeviceId) ?? devices[0];
      if (preferredDev) {
        const quickRow = box.appendChild(el("div", "cast-row"));
        const quickBtn = mkBtn(
          `\u4E00\u952E\u6295\u5C4F\u5230\uFF1A${preferredDev.name}`,
          () => void castPageToDevice(preferredDev)
        );
        quickBtn.classList.add("xp-default");
        quickBtn.disabled = loading;
        quickRow.appendChild(quickBtn);
      }
    }
    if (!active || !status) return;
    if (!isLive) {
      const seekRow = box.appendChild(el("div", "cast-seek-row"));
      const curLabel = seekRow.appendChild(el("span", "cast-clock", (0, import_chunk_4EY5SBXT.formatCastClock)(status.positionSec)));
      const range = seekRow.appendChild(el("input"));
      range.type = "range";
      range.min = "0";
      range.max = String(Math.max(1, status.durationSec || status.positionSec || 1));
      range.value = String(Math.min(status.positionSec, Number(range.max)));
      range.disabled = status.durationSec <= 0;
      range.addEventListener("input", () => {
        draggingSeek = true;
        curLabel.textContent = (0, import_chunk_4EY5SBXT.formatCastClock)(Number(range.value));
      });
      range.addEventListener("change", () => {
        draggingSeek = false;
        void runControl({ action: "seek", positionSec: Number(range.value) });
      });
      seekRow.appendChild(
        el("span", "cast-clock", status.durationSec > 0 ? (0, import_chunk_4EY5SBXT.formatCastClock)(status.durationSec) : "--:--")
      );
    } else {
      box.appendChild(el("div", "cast-muted", "\u76F4\u64AD\u5B9E\u65F6\u64AD\u653E\u4E2D"));
    }
    const ctrlRow = box.appendChild(el("div", "cast-row"));
    if (!isLive) {
      ctrlRow.appendChild(
        mkBtn(
          "-15s",
          () => void runControl({ action: "seek", positionSec: Math.max(0, status.positionSec - 15) })
        )
      );
    }
    const isPlaying = status.state === "playing";
    const playPauseBtn = mkBtn(
      isPlaying ? "\u6682\u505C" : "\u7EE7\u7EED",
      () => void runControl({ action: isPlaying ? "pause" : "resume" })
    );
    playPauseBtn.classList.add("xp-default");
    ctrlRow.appendChild(playPauseBtn);
    if (!isLive) {
      ctrlRow.appendChild(
        mkBtn("+15s", () => void runControl({ action: "seek", positionSec: status.positionSec + 15 }))
      );
    }
    ctrlRow.appendChild(mkBtn("\u505C\u6B62", () => void runControl({ action: "stop" }, "\u5DF2\u505C\u6B62\u6295\u5C4F")));
    if (!isLive && status.positionSec > 0) {
      ctrlRow.appendChild(
        mkBtn(
          "\u540C\u6B65\u8FDB\u5EA6\u56DE\u672C\u5730",
          () => {
            const pos = status?.positionSec ?? 0;
            const ok = seekLocalVideo(pos);
            void runControl({ action: "stop" });
            (0, import_chunk_CMSEFQFQ.showInfoLog)(
              ok ? `\u5DF2\u5C06\u7535\u89C6\u8FDB\u5EA6 ${(0, import_chunk_4EY5SBXT.formatCastClock)(pos)} \u540C\u6B65\u56DE\u7F51\u9875\u64AD\u653E\u5668` : "\u672A\u627E\u5230\u672C\u9875\u89C6\u9891\u64AD\u653E\u5668",
              ok ? "success" : "warning",
              3e3
            );
          },
          "\u505C\u6B62\u6295\u5C4F\u5E76\u5C06\u7535\u89C6\u64AD\u653E\u65F6\u95F4\u540C\u6B65\u5230\u672C\u9875\u64AD\u653E\u5668"
        )
      );
    }
    if (status.capabilities?.volume ?? status.device?.protocols?.length) {
      const volRow = box.appendChild(el("div", "cast-seek-row"));
      volRow.appendChild(el("span", "", "\u97F3\u91CF"));
      const curVol = status.volume ?? 50;
      volRow.appendChild(
        mkBtn("-", () => void runControl({ action: "volume", volume: Math.max(0, curVol - 5) }))
      );
      const volRange = volRow.appendChild(el("input"));
      volRange.type = "range";
      volRange.min = "0";
      volRange.max = "100";
      volRange.value = String(curVol);
      const volText = volRow.appendChild(el("span", "cast-clock", `${curVol}%`));
      volRange.addEventListener("input", () => {
        draggingVolume = true;
        volText.textContent = `${volRange.value}%`;
      });
      volRange.addEventListener("change", () => {
        draggingVolume = false;
        void runControl({ action: "volume", volume: Number(volRange.value) });
      });
      volRow.appendChild(
        mkBtn("+", () => void runControl({ action: "volume", volume: Math.min(100, curVol + 5) }))
      );
    }
    if (status.protocol === "nva") {
      const nvaRow = box.appendChild(el("div", "cast-row"));
      const dmLabel = nvaRow.appendChild(el("label", "cast-row"));
      const dmCheck = dmLabel.appendChild(el("input"));
      dmCheck.type = "checkbox";
      dmCheck.checked = status.danmakuEnabled !== false;
      dmCheck.addEventListener("change", () => {
        void runControl({ action: "danmaku", enabled: dmCheck.checked });
      });
      dmLabel.appendChild(el("span", "", "\u7535\u89C6\u5F39\u5E55"));
      const speeds = status.supportedSpeeds?.length ? status.supportedSpeeds : [0.5, 0.75, 1, 1.25, 1.5, 2];
      const speedSel = nvaRow.appendChild(el("select"));
      speedSel.title = "\u7535\u89C6\u500D\u901F";
      for (const s of speeds) {
        const opt = speedSel.appendChild(el("option", "", `${s}x`));
        opt.value = String(s);
        if (Math.abs((status.speed ?? 1) - s) < 0.01) opt.selected = true;
      }
      speedSel.addEventListener("change", () => {
        void runControl({ action: "speed", speed: Number(speedSel.value) });
      });
    }
    const qualities = status.availableQualities?.length ? status.availableQualities : status.protocol === "nva" ? isLive ? DEFAULT_NVA_LIVE_QUALITIES : DEFAULT_NVA_VOD_QUALITIES : [];
    if (qualities.length) {
      const qRow = box.appendChild(el("div", "cast-row"));
      qRow.appendChild(el("span", "", "\u753B\u8D28\uFF1A"));
      for (const q of qualities) {
        const btn = mkBtn(
          q.label,
          () => void runControl({ action: "quality", qn: q.qn }, `\u5207\u6362\u753B\u8D28\uFF1A${q.label}`)
        );
        if (status.currentQn === q.qn) btn.setAttribute("aria-pressed", "true");
        qRow.appendChild(btn);
      }
    }
    const parts = displayMedia?.parts ?? [];
    if (parts.length > 1) {
      const pIdx = Math.min(Math.max(0, displayMedia?.partIndex ?? 0), parts.length - 1);
      const partRow = box.appendChild(el("div", "cast-row"));
      const prevBtn = mkBtn(
        "\u4E0A\u4E00P",
        () => void runControl({ action: "switchPart", partIndex: pIdx - 1 })
      );
      prevBtn.disabled = pIdx <= 0;
      partRow.appendChild(prevBtn);
      const sel = partRow.appendChild(el("select", "cast-field"));
      parts.forEach((p, idx) => {
        const opt = sel.appendChild(
          el("option", "", `P${p.page ?? idx + 1} ${p.title || `\u7B2C${idx + 1}\u96C6`}`)
        );
        opt.value = String(idx);
        if (idx === pIdx) opt.selected = true;
      });
      sel.addEventListener("change", () => {
        void runControl({ action: "switchPart", partIndex: Number(sel.value) });
      });
      const nextBtn = mkBtn(
        "\u4E0B\u4E00P",
        () => void runControl({ action: "switchPart", partIndex: pIdx + 1 })
      );
      nextBtn.disabled = pIdx >= parts.length - 1;
      partRow.appendChild(nextBtn);
    }
  }
  function renderDevicesGroup() {
    const box = body.appendChild(el("div", "cast-group"));
    const head = box.appendChild(el("div", "cast-group-head"));
    head.appendChild(el("span", "cast-group-title", "\u5C40\u57DF\u7F51\u7535\u89C6\u8BBE\u5907"));
    const headBtns = head.appendChild(el("div", "cast-row"));
    const scanBtn = mkBtn(scanning ? "\u626B\u63CF\u4E2D\u2026" : "\u626B\u63CF\u7535\u89C6", () => {
      scanning = true;
      void syncFromBridge(true);
    });
    scanBtn.disabled = scanning || loading;
    headBtns.appendChild(scanBtn);
    const prefs = (0, import_chunk_4EY5SBXT.getCastPrefs)();
    const prefRow = box.appendChild(el("div", "cast-row"));
    prefRow.appendChild(el("span", "cast-muted", "\u534F\u8BAE\u504F\u597D\uFF1A"));
    const prefSel = prefRow.appendChild(el("select"));
    const prefChoices = [
      ["auto", "\u81EA\u52A8\uFF08\u4F18\u5148\u54D4\u54E9\u5FC5\u8FDE\uFF0C\u5931\u8D25\u56DE\u9000 DLNA\uFF09"],
      ["nva", "\u4EC5\u54D4\u54E9\u5FC5\u8FDE\uFF08\u4E91\u89C6\u542C\u5C0F\u7535\u89C6\uFF09"],
      ["dlna", "\u4EC5\u6807\u51C6 DLNA"]
    ];
    for (const [val, label] of prefChoices) {
      const opt = prefSel.appendChild(el("option", "", label));
      opt.value = val;
      if (prefs.preferredProtocol === val) opt.selected = true;
    }
    prefSel.addEventListener("change", () => {
      (0, import_chunk_4EY5SBXT.saveCastPrefs)({ preferredProtocol: prefSel.value });
    });
    const probeRow = box.appendChild(el("div", "cast-row"));
    const probeInput = probeRow.appendChild(el("input", "cast-field"));
    probeInput.type = "text";
    probeInput.placeholder = "\u624B\u52A8\u63A2\u6D4B\u7535\u89C6 IP\uFF08\u5982 192.168.42.155\uFF09";
    const probeBtn = mkBtn("\u63A2\u6D4B", async () => {
      const target = probeInput.value.trim();
      if (!target) return;
      loading = true;
      errorMsg = "";
      setFooter(`\u6B63\u5728\u63A2\u6D4B ${target}\u2026`);
      render();
      try {
        const res = await (0, import_chunk_4EY5SBXT.probeBridgeDevice)(target);
        devices = res.devices;
        if (res.found.length) {
          (0, import_chunk_CMSEFQFQ.showInfoLog)(`\u5DF2\u53D1\u73B0 ${res.found.length} \u4E2A\u6295\u5C4F\u670D\u52A1`, "success", 2800);
          probeInput.value = "";
        } else {
          (0, import_chunk_CMSEFQFQ.showInfoLog)(`\u672A\u5728 ${target} \u53D1\u73B0\u6295\u5C4F\u670D\u52A1`, "warning", 3500);
        }
      } catch (err) {
        errorMsg = err instanceof Error ? err.message : String(err);
      } finally {
        loading = false;
        render();
      }
    });
    probeBtn.disabled = loading;
    probeRow.appendChild(probeBtn);
    if (!devices.length) {
      box.appendChild(
        el(
          "div",
          "cast-muted",
          loading ? "\u6B63\u5728\u83B7\u53D6\u8BBE\u5907\u5217\u8868\u2026" : "\u6682\u672A\u53D1\u73B0\u7535\u89C6\u8BBE\u5907\u3002\u70B9\u51FB\u201C\u626B\u63CF\u7535\u89C6\u201D\u6216\u5728\u4E0A\u65B9\u8F93\u5165\u7535\u89C6 IP\uFF08\u5982 192.168.42.155\uFF09\u624B\u52A8\u63A2\u6D4B\u3002"
        )
      );
      return;
    }
    for (const dev of devices) {
      const isCurrent = Boolean(status?.active && status.device?.id === dev.id);
      const row = box.appendChild(el("div", `cast-device${isCurrent ? " active" : ""}`));
      const meta = row.appendChild(el("div", "cast-device-meta"));
      meta.appendChild(el("div", "cast-device-name", dev.name));
      meta.appendChild(el("div", "cast-muted", `${dev.host}:${dev.port}`));
      const tags = meta.appendChild(el("div", "cast-row"));
      if (dev.supportsNva) tags.appendChild(el("span", "cast-tag primary", "\u54D4\u54E9\u5FC5\u8FDE"));
      if (dev.supportsDlna) tags.appendChild(el("span", "cast-tag", "DLNA"));
      if (dev.id === lastDeviceId) tags.appendChild(el("span", "cast-tag", "\u4E0A\u6B21\u8FDE\u63A5"));
      const castBtn = mkBtn(isCurrent ? "\u91CD\u6295" : "\u6295\u5C4F", () => void castPageToDevice(dev));
      castBtn.disabled = loading;
      row.appendChild(castBtn);
    }
  }
  function render() {
    body.replaceChildren();
    if (!(0, import_chunk_4EY5SBXT.getBridgeConfig)()) {
      renderUnpaired();
      return;
    }
    renderSessionGroup();
    renderDevicesGroup();
  }
  const onConfigChanged = () => void syncFromBridge(false);
  window.addEventListener(import_chunk_4EY5SBXT.castConfigChanged, onConfigChanged, { signal: abort.signal });
  const onKeyDown = (e) => {
    if (e.key === "Escape") closeCastWindow();
  };
  window.addEventListener("keydown", onKeyDown, { signal: abort.signal });
  activeInstance = {
    root,
    refreshContext(nextOptions) {
      if (nextOptions) currentOptions = nextOptions;
      if (root.dataset.minimized === "true") {
        root.dataset.minimized = "false";
        minimizeBtn.title = "\u6700\u5C0F\u5316";
        minimizeBtn.setAttribute("aria-label", minimizeBtn.title);
        updateWindowPosition();
      }
      render();
      void syncFromBridge(false);
    },
    close() {
      if (!activeInstance) return;
      activeInstance = null;
      (0, import_chunk_CMSEFQFQ.sound)("close");
      stopPolling();
      abort.abort();
      stopCrisp();
      root.remove();
    }
  };
  render();
  void syncFromBridge(false);
}
