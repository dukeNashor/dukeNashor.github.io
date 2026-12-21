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
  historyPageWorld: () => historyPageWorld,
  mountWatchHistory: () => mountWatchHistory,
  registerWatchHistoryMode: () => import_chunk_4KZSGRNI.registerWatchHistoryMode
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_L74S5WVH = require("./core-viewed-marker.js");
var import_chunk_4KZSGRNI = require("./core-watch-history-prefs.js");
var import_chunk_JEXANQ6S = require("./luna-header.js");
var import_chunk_ZFC6WNI5 = require("./core-core-config.js");
var import_chunk_A4RQWBVQ = require("./shared-shell-icon.js");
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
var historyTypes = [["all", "\u5168\u90E8"], ["archive", "\u89C6\u9891"], ["live", "\u76F4\u64AD"], ["article", "\u4E13\u680F"]];
var devices = { 1: "phone", 2: "pc", 3: "phone", 4: "pad", 5: "phone", 6: "pad", 7: "phone", 10: "pad", 11: "tv", 12: "phone", 13: "pad", 14: "pc", 33: "tv" };
var deviceNames = { phone: "\u624B\u673A", pc: "\u7535\u8111", pad: "\u5E73\u677F", tv: "\u7535\u89C6" };
var text = (value) => typeof value === "string" ? value.trim() : "";
var https = (value) => text(value).replace(/^\/\//, "https://").replace(/^http:/, "https:");
function clock(seconds) {
  const total = Math.max(0, Math.floor(seconds)), h = Math.floor(total / 3600), m = Math.floor(total % 3600 / 60), s = total % 60;
  const two = (value) => String(value).padStart(2, "0");
  return h ? `${h}:${two(m)}:${two(s)}` : `${two(m)}:${two(s)}`;
}
var withSpm = (href, extra = {}) => {
  try {
    const url = new URL(href);
    url.searchParams.set("spm_id_from", "333.1391.0.0");
    for (const [name, value] of Object.entries(extra)) url.searchParams.set(name, String(value));
    return url.href;
  } catch {
    return href;
  }
};
function historyHref(raw) {
  const history = raw?.history ?? {}, uri = https(raw?.uri), progress2 = Number(raw?.progress) || 0;
  switch (history.business) {
    case "archive":
    case "pgc": {
      const page = Number(history.page) || 1;
      return withSpm(uri || `https://www.bilibili.com/video/${text(history.bvid)}/`, page > 1 ? { p: page } : {});
    }
    case "article":
      return withSpm(uri || `https://www.bilibili.com/read/cv${Number(history.oid) || 0}/`);
    case "article-list":
      return withSpm(uri || `https://www.bilibili.com/read/cv${Number(history.cid) || 0}/`);
    case "live":
      return withSpm(uri || `https://live.bilibili.com/${Number(history.oid) || 0}/`, { live_from: "88001" });
    case "cheese":
      return withSpm(uri || `https://www.bilibili.com/cheese/play/ep${Number(history.epid) || 0}/`, progress2 > 0 ? { t: progress2 } : {});
    default:
      return uri || "https://www.bilibili.com/history";
  }
}
function historyViewedId(raw) {
  const history = raw?.history ?? {};
  if (history.business === "pgc") return Number(history.epid) > 0 ? `ep${Number(history.epid)}` : "";
  if (history.business !== "archive") return "";
  const parts = Number(raw?.videos) || 0, page = Number(history.page) || 1;
  return (0, import_chunk_AKDU5LI7.viewedIdFromBvid)(text(history.bvid), parts > 1 ? page : void 0);
}
function progress(raw) {
  const business = raw?.history?.business, duration = Number(raw?.duration) || 0, at = Number(raw?.progress);
  if (!["archive", "pgc", "cheese"].includes(business) || duration <= 0 || !Number.isFinite(at)) return null;
  if (at < 0) return { percent: 100, text: "\u5DF2\u770B\u5B8C" };
  const percent = Math.min(100, Math.max(1, Math.round(at / duration * 1e4) / 100));
  return { percent, text: `${clock(at)} / ${clock(duration)}` };
}
function badge(raw) {
  const business = raw?.history?.business, own = text(raw?.badge);
  if (business === "live") return Number(raw?.live_status) === 1 ? "\u76F4\u64AD\u4E2D" : "\u672A\u5F00\u64AD";
  if (business === "pgc") return own || "\u756A\u5267";
  if (business === "cheese") return own || "\u8BFE\u7A0B";
  if (business === "article") return own || "\u4E13\u680F";
  if (business === "article-list") return own || "\u6587\u96C6";
  return own;
}
function historyCard(raw) {
  const history = raw?.history, business = text(history?.business), kid = Number(raw?.kid);
  if (!business || !Number.isSafeInteger(kid) || kid <= 0) return null;
  const mid = Number(raw?.author_mid) || 0, episode = text(raw?.show_title) || text(raw?.new_desc);
  const cover = https(Array.isArray(raw?.covers) && raw.covers[0] ? raw.covers[0] : raw?.cover);
  const viewAt = Number(raw?.view_at) || 0, dt = Number(history?.dt);
  return {
    key: `${business}_${kid}`,
    business,
    title: text(raw?.title) || "\uFF08\u65E0\u6807\u9898\uFF09",
    href: historyHref(raw),
    cover,
    line: mid ? text(raw?.author_name) : episode,
    lineHref: mid ? `https://space.bilibili.com/${mid}` : "",
    viewAt,
    when: (0, import_chunk_JEXANQ6S.formatTimestamp)(viewAt),
    device: devices[dt] ?? null,
    badge: badge(raw),
    progress: progress(raw),
    viewedId: historyViewedId(raw),
    bvid: text(history?.bvid),
    aid: business === "archive" ? Number(history?.oid) || 0 : 0
  };
}
function dayOf(seconds) {
  const date2 = new Date(seconds * 1e3);
  return new Date(date2.getFullYear(), date2.getMonth(), date2.getDate()).getTime() / 1e3;
}
var date = (seconds) => (0, import_chunk_JEXANQ6S.formatTimestamp)(seconds).slice(0, 10);
function dayLabel(day, now = Date.now() / 1e3) {
  const today = dayOf(now), yesterday = dayOf(today - 43200);
  if (day === today) return `\u4ECA\u5929\uFF08${date(day)}\uFF09`;
  if (day === yesterday) return `\u6628\u5929\uFF08${date(day)}\uFF09`;
  return `${date(day)} \u661F\u671F${"\u65E5\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D"[new Date(day * 1e3).getDay()]}`;
}
function clearBusinesses(type) {
  return type === "archive" ? ["archive", "pgc", "cheese"] : type === "live" ? ["live"] : type === "article" ? ["article", "article-list"] : [""];
}
var api = "https://api.bilibili.com";
var firstCursor = { max: 0, viewAt: 0, business: "" };
var cursorUrl = (type, cursor) => `${api}/x/web-interface/history/cursor?max=${cursor.max}&view_at=${cursor.viewAt}&business=${encodeURIComponent(cursor.business)}&ps=20&type=${type}`;
var searchUrl = (type, keyword, page) => `${api}/x/web-interface/history/search?pn=${page}&keyword=${encodeURIComponent(keyword)}&business=${type}`;
var pausedUrl = `${api}/x/v2/history/shadow`;
var historyLeast = 212 + 216 + 24 + 8;
var historyNarrow = 760;
var blankProperty = "--ahp-blank";
var parse = (value) => value && typeof value === "object" && Number.isFinite(value.blank) ? { blank: Math.max(0, value.blank) } : {};
function startHistoryBounds(win) {
  const records = (0, import_chunk_JEXANQ6S.screenRecords)("BiliAtelier_HistoryLayoutByScreen", "BiliAtelier_HistoryLayout", parse);
  let saved = records.load();
  let cached;
  let observedStage = null;
  const invalidate = () => {
    cached = void 0;
  };
  const sizes = typeof ResizeObserver === "function" ? new ResizeObserver(invalidate) : null;
  sizes?.observe(win);
  window.addEventListener("resize", invalidate, { passive: true });
  const paint = () => {
    if (saved.blank === void 0) win.style.removeProperty(blankProperty);
    else win.style.setProperty(blankProperty, `${+(saved.blank / (0, import_chunk_CMSEFQFQ.zoomOf)(win)).toFixed(3)}px`);
    invalidate();
  };
  const change = (next) => {
    saved = next;
    records.save(saved);
    paint();
    (0, import_chunk_JEXANQ6S.notifyPageLayoutChanged)();
  };
  paint();
  window.addEventListener(import_chunk_CMSEFQFQ.zoomChanged, paint);
  (0, import_chunk_JEXANQ6S.onScreenChange)(() => {
    saved = records.load();
    paint();
    (0, import_chunk_JEXANQ6S.notifyPageLayoutChanged)();
  });
  (0, import_chunk_JEXANQ6S.startSideBounds)({
    measure(fresh = false) {
      if (!fresh && sizes && cached !== void 0) return cached;
      const stage = win.parentElement;
      if (sizes && stage !== observedStage) {
        if (observedStage) sizes.unobserve(observedStage);
        if (stage) sizes.observe(stage);
        observedStage = stage;
      }
      if (!stage || !win.isConnected || stage.clientWidth <= historyNarrow) {
        if (sizes) cached = null;
        return null;
      }
      const rect = win.getBoundingClientRect(), left = stage.getBoundingClientRect().left, zoom = (0, import_chunk_CMSEFQFQ.zoomOf)(stage);
      const result = rect.width ? { stage: { left, right: left + stage.clientWidth * zoom }, content: { left: rect.left, right: rect.right }, least: historyLeast * zoom } : null;
      if (sizes) cached = result;
      return result;
    },
    commit: (blank) => change({ blank }),
    reset: () => change({})
  });
  (0, import_chunk_JEXANQ6S.registerPageLayout)({ isDefault: () => saved.blank === void 0, reset: () => change({}) });
}
var w = "#atelier-history";
var watchHistoryCss = `
${w}{width:min(calc(100% - 32px),1680px);margin:12px auto 16px;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink);text-align:left;letter-spacing:normal;line-height:normal}
/* The blank the user dragged (bounds.ts), the same on both sides; a page
   too narrow for it takes it from the blank, not the window. */
${w}[style*="${blankProperty}:"]{width:max(min(${historyLeast}px,100%),calc(100% - 2 * var(${blankProperty})))}
${w} *{box-sizing:border-box}
${w} [hidden]{display:none!important}
${w} .ahp-toolbar{flex-wrap:nowrap}
${w} :is(.ahp-filters,.ahp-select){display:flex;align-items:center;gap:1px}
${w} .ahp-spring{flex:1 1 auto}
${w} .ahp-search{display:flex;align-items:center;gap:4px;margin:0 2px 0 8px}
${w} .ahp-field{position:relative;display:inline-flex;align-items:center}
${w} .ahp-field>.xp-field{width:220px;padding-right:20px}
${w} .ahp-clear{position:absolute;right:3px;top:50%;width:15px;height:15px;margin-top:-7px;padding:0;border:0;background:none;color:var(--xp-muted);font:bold 13px/15px Tahoma,sans-serif;cursor:default}
${w} .ahp-clear:hover{color:var(--xp-ink)}
${w} .ahp-main{display:grid;grid-template-columns:212px minmax(0,1fr);align-items:stretch;min-height:calc(100vh - ${import_chunk_AKDU5LI7.headerBottomCss} - 120px);background:var(--xp-window)}
${w} .ahp-taskcol{background:linear-gradient(var(--xp-gradient1),var(--xp-gradient2))}
${w} .ahp-tasks{position:sticky;top:calc(${import_chunk_AKDU5LI7.headerBottomCss} + 8px);overflow:visible;background:none}
${w} .ahp-tasks .xp-task-link[disabled]{color:var(--xp-graytext);text-decoration:none;cursor:default}
${w} .ahp-view{min-width:0;padding:6px 12px 0;background:var(--xp-window)}
${w} .ahp-group{margin:0 0 14px}
${w} .ahp-group-head{position:relative;margin:6px 0 9px;padding:0 0 3px;font:inherit;font-weight:bold;color:var(--xp-group-text)}
${w} .ahp-group-head::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(to right,var(--xp-group-text),transparent 80%)}
/* As many 216 px columns as fit, sharing what is left over: no blank at
   the right of a row. */
${w} .ahp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(216px,1fr));gap:12px 10px}
${w} .ahc{position:relative;display:flex;flex-direction:column;gap:2px;min-width:0;padding:3px;border:1px solid transparent;content-visibility:auto;contain-intrinsic-size:auto 210px}
${w} .ahc:hover{background:var(--atelier-hover)}
${w} .ahc[data-selected]{background:var(--atelier-selected);border-color:var(--xp-highlight)}
${w} .ahc-media{position:relative}
${w} .ahc-link{display:block;text-decoration:none}
${w} .ahc-thumb{position:relative;aspect-ratio:16/9;border:1px solid var(--xp-line);background:var(--xp-face);overflow:hidden}
${w} .ahc-cover{position:absolute;inset:0}
${w} .ahc-cover>img{display:block;width:100%;height:100%;object-fit:cover}
${w} .ahc-badge{position:absolute;left:3px;top:3px;padding:0 3px;color:var(--xp-caption-ink);background:var(--xp-caption)}
${w} .ahc-badge.ahc-live{background:var(--xp-live-bg,#b82e24);color:#fff}
${w} .ahc-time{position:absolute;right:3px;bottom:6px;padding:0 3px;color:#fff;background:#000b}
${w} .ahc-bar{position:absolute;left:0;right:0;bottom:0;height:3px;background:#0007}
${w} .ahc-bar>i{display:block;height:100%;background:var(--xp-highlight)}
${w} .ahc-check{position:absolute;left:4px;top:4px;z-index:3;margin:0;display:none}
${w}[data-selecting] .ahc-check{display:block}
${w}[data-selecting] .ahc-badge{display:none}
${w}[data-selecting] .ahc-media>.btnView{pointer-events:none}
${w} .ahc-title{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.6em;margin-top:2px;color:var(--xp-ink);text-decoration:none;overflow-wrap:anywhere}
${w} .ahc-title:hover{color:var(--xp-link-hover,var(--xp-task-link));text-decoration:underline}
${w} .ahc-line{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--xp-muted);text-decoration:none}
${w} a.ahc-line:hover{color:var(--xp-link-hover,var(--xp-task-link));text-decoration:underline}
${w} .ahc-when{display:flex;align-items:center;gap:4px;color:var(--xp-muted);white-space:nowrap}
${w} .ahp-foot{min-height:48px;padding:14px 0 20px;text-align:center;color:var(--xp-muted)}
${w} .ahp-guest{display:flex;flex-direction:column;align-items:center;gap:10px;padding:56px 0}
${w} .ahp-guest>p{margin:0}
${w} .ahp-status{position:sticky;bottom:0;z-index:2}
${w} .ahp-count{flex:1 1 auto}
${w} .ahp-record{flex:0 0 150px}
${w} .ahp-progress{flex:0 0 120px;padding:0 2px}
@media (max-width:${historyNarrow}px){
  ${w},${w}[style*="${blankProperty}:"]{width:calc(100% - 16px);margin:8px auto}
  ${w} .ahp-main{grid-template-columns:minmax(0,1fr)}
  ${w} .ahp-tasks{position:static;flex-direction:row;flex-wrap:wrap;padding:6px}
  ${w} .ahp-tasks .xp-task-group{flex:1 1 220px}
  ${w} .ahp-toolbar{flex-wrap:wrap}
  ${w} .ahp-field>.xp-field{width:150px}
  ${w} .ahp-grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}
}
`;
var deviceIcons = { phone: 310, pc: 16, pad: 314, tv: 249 };
var image = (src) => {
  const node = (0, import_chunk_JEXANQ6S.el)("img");
  node.alt = "";
  node.width = node.height = 16;
  return (0, import_chunk_CMSEFQFQ.bindSkinIcon)(node, src);
};
var ok = (body) => Number(body?.code) === 0;
var failure = (body, fallback) => typeof body?.message === "string" && body.message && body.message !== "0" ? body.message : fallback;
function historyPageWorld(attr) {
  const original = window.fetch;
  const parse2 = (value) => {
    try {
      return new URL(String(value), location.href);
    } catch {
      return null;
    }
  };
  const empty = (url) => {
    if (!url || url.hostname !== "api.bilibili.com" || document.documentElement.getAttribute(attr) !== "drawn") return null;
    if (url.pathname === "/x/web-interface/history/cursor") return { code: 0, message: "0", ttl: 1, data: { cursor: { max: 0, view_at: 0, business: "" }, tab: [], list: [] } };
    if (url.pathname === "/x/web-interface/history/search") return { code: 0, message: "0", ttl: 1, data: { has_more: false, list: [] } };
    if (url.pathname === "/x/v2/history/shadow") return { code: 0, message: "0", ttl: 1, data: false };
    return null;
  };
  window.fetch = function(...args) {
    const url = parse2(args[0] instanceof Request ? args[0].url : args[0]), body = empty(url);
    return body ? Promise.resolve(new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } })) : original.apply(this, args);
  };
  const urls = /* @__PURE__ */ new WeakMap(), open = XMLHttpRequest.prototype.open, send = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function(...args) {
    urls.set(this, String(args[1]));
    return open.apply(this, args);
  };
  XMLHttpRequest.prototype.send = function(...args) {
    const url = parse2(urls.get(this)), body = empty(url), xhr = this;
    if (!body) return send.apply(this, args);
    setTimeout(() => {
      const text2 = JSON.stringify(body);
      const define = (name, value) => Object.defineProperty(xhr, name, { configurable: true, value });
      define("readyState", 4);
      define("status", 200);
      define("statusText", "OK");
      define("responseURL", url.href);
      define("responseText", text2);
      define("response", xhr.responseType === "json" ? body : text2);
      define("getResponseHeader", (name) => /^content-type$/i.test(name) ? "application/json" : null);
      define("getAllResponseHeaders", () => "content-type: application/json\r\n");
      for (const name of ["readystatechange", "load", "loadend"]) xhr.dispatchEvent(new Event(name));
    }, 0);
  };
}
var mounted = false;
function mountWatchHistory() {
  if (mounted || !(0, import_chunk_4KZSGRNI.isHistoryLocation)() || !(0, import_chunk_4KZSGRNI.historyLunaEnabled)()) return;
  if (document.documentElement.getAttribute(import_chunk_4KZSGRNI.historyAttribute) !== "drawn" && !(0, import_chunk_4KZSGRNI.prepareWatchHistory)()) return;
  mounted = true;
  (0, import_chunk_CMSEFQFQ.ensureAppearance)();
  (0, import_chunk_JEXANQ6S.mountLunaHeader)("history");
  if (!document.getElementById("atelier-watch-history")) {
    const style = document.createElement("style");
    style.id = "atelier-watch-history";
    (0, import_chunk_CMSEFQFQ.setZoomedCss)(style, watchHistoryCss);
    (document.head || document.documentElement).append(style);
  }
  const loggedIn = (0, import_chunk_AKDU5LI7.biliLoggedIn)();
  let relay = null;
  if (loggedIn) relay = (0, import_chunk_JEXANQ6S.startPageRelay)("history", import_chunk_AKDU5LI7.endpoints.history);
  try {
    (0, import_chunk_AKDU5LI7.injectPageScript)(`(${historyPageWorld.toString()})(${JSON.stringify(import_chunk_4KZSGRNI.historyAttribute)});`);
  } catch {
  }
  const root = (0, import_chunk_JEXANQ6S.el)("section", "xp-window ahp");
  root.id = "atelier-history";
  root.setAttribute("aria-label", "\u5386\u53F2\u8BB0\u5F55");
  root.setAttribute("data-bili-blocker-ui", "true");
  const caption = root.appendChild((0, import_chunk_JEXANQ6S.el)("header", "xp-caption"));
  caption.append(image(import_chunk_CMSEFQFQ.ie_history_16_default));
  const title = caption.appendChild((0, import_chunk_JEXANQ6S.el)("h2", "xp-caption-title", "\u5386\u53F2\u8BB0\u5F55"));
  const toolbar = root.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-toolbar ahp-toolbar"));
  toolbar.setAttribute("role", "toolbar");
  toolbar.setAttribute("aria-label", "\u5386\u53F2\u8BB0\u5F55\u5DE5\u5177\u680F");
  const toolButton = (label, action, icon) => {
    const button = (0, import_chunk_JEXANQ6S.el)("button", "xp-tool");
    button.type = "button";
    if (icon) button.append(icon);
    button.append((0, import_chunk_JEXANQ6S.el)("span", "", label));
    button.addEventListener("click", () => {
      (0, import_chunk_CMSEFQFQ.sound)("click");
      action();
    });
    return button;
  };
  const filters = toolbar.appendChild((0, import_chunk_JEXANQ6S.el)("div", "ahp-filters"));
  filters.setAttribute("role", "radiogroup");
  filters.setAttribute("aria-label", "\u7C7B\u578B");
  const selectBar = toolbar.appendChild((0, import_chunk_JEXANQ6S.el)("div", "ahp-select"));
  selectBar.hidden = true;
  toolbar.append((0, import_chunk_JEXANQ6S.el)("span", "ahp-spring"));
  const search = toolbar.appendChild((0, import_chunk_JEXANQ6S.el)("form", "ahp-search"));
  search.setAttribute("role", "search");
  const searchLabel = search.appendChild((0, import_chunk_JEXANQ6S.el)("label", "ahp-search-label", "\u641C\u7D22"));
  const fieldBox = search.appendChild((0, import_chunk_JEXANQ6S.el)("span", "ahp-field"));
  const field = fieldBox.appendChild((0, import_chunk_JEXANQ6S.el)("input", "xp-field"));
  field.type = "text";
  field.placeholder = "\u641C\u7D22\u5386\u53F2\u8BB0\u5F55";
  field.autocomplete = "off";
  field.id = `ahp-search-${crypto.randomUUID()}`;
  searchLabel.htmlFor = field.id;
  const clearSearch = fieldBox.appendChild((0, import_chunk_JEXANQ6S.el)("button", "ahp-clear", "\xD7"));
  clearSearch.type = "button";
  clearSearch.title = "\u6E05\u9664\u641C\u7D22";
  clearSearch.setAttribute("aria-label", "\u6E05\u9664\u641C\u7D22");
  clearSearch.hidden = true;
  const go = search.appendChild((0, import_chunk_JEXANQ6S.el)("button", "xp-tool ahp-go"));
  go.type = "submit";
  go.append(image(import_chunk_CMSEFQFQ.ie_go_16_default), (0, import_chunk_JEXANQ6S.el)("span", "", "\u641C\u7D22"));
  const main = root.appendChild((0, import_chunk_JEXANQ6S.el)("div", "ahp-main"));
  const taskColumn = main.appendChild((0, import_chunk_JEXANQ6S.el)("div", "ahp-taskcol"));
  const tasks = taskColumn.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-taskpane ahp-tasks"));
  const view = main.appendChild((0, import_chunk_JEXANQ6S.el)("div", "ahp-view"));
  view.setAttribute("role", "list");
  view.setAttribute("aria-label", "\u5386\u53F2\u8BB0\u5F55");
  const groups = view.appendChild((0, import_chunk_JEXANQ6S.el)("div", "ahp-groups"));
  const foot = view.appendChild((0, import_chunk_JEXANQ6S.el)("div", "ahp-foot"));
  const statusBar = root.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-status ahp-status"));
  const countPane = statusBar.appendChild((0, import_chunk_JEXANQ6S.el)("span", "xp-status-pane ahp-count"));
  countPane.setAttribute("role", "status");
  const recordPane = statusBar.appendChild((0, import_chunk_JEXANQ6S.el)("span", "xp-status-pane ahp-record"));
  const progressPane = statusBar.appendChild((0, import_chunk_JEXANQ6S.el)("span", "xp-status-pane ahp-progress"));
  const progress2 = progressPane.appendChild((0, import_chunk_JEXANQ6S.el)("span", "xp-progress"));
  progress2.dataset.marquee = "";
  progress2.setAttribute("role", "progressbar");
  progress2.setAttribute("aria-label", "\u6B63\u5728\u8BFB\u53D6");
  progress2.append((0, import_chunk_JEXANQ6S.el)("i"));
  progressPane.hidden = true;
  const taskGroup = (label, special = false) => {
    const group = tasks.appendChild((0, import_chunk_JEXANQ6S.el)("section", "xp-task-group"));
    if (special) group.dataset.special = "";
    const head = group.appendChild((0, import_chunk_JEXANQ6S.el)("button", "xp-task-head", label));
    head.type = "button";
    head.setAttribute("aria-expanded", "true");
    head.addEventListener("click", () => {
      group.toggleAttribute("data-collapsed");
      head.setAttribute("aria-expanded", String(!group.hasAttribute("data-collapsed")));
    });
    return group.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-task-body"));
  };
  const taskLink = (body, label, icon, action) => {
    const node = typeof action === "string" ? (0, import_chunk_JEXANQ6S.el)("a", "xp-task-link") : (0, import_chunk_JEXANQ6S.el)("button", "xp-task-link");
    if (node instanceof HTMLAnchorElement) {
      node.href = action;
      node.target = "_blank";
      node.rel = "noopener noreferrer";
    } else {
      node.type = "button";
      node.addEventListener("click", () => {
        (0, import_chunk_CMSEFQFQ.sound)("click");
        action();
      });
    }
    const text2 = (0, import_chunk_JEXANQ6S.el)("span", "", label);
    node.append(icon, text2);
    body.append(node);
    return { node, text: text2 };
  };
  if (!loggedIn || !relay) {
    taskColumn.remove();
    toolbar.remove();
    countPane.textContent = "\u672A\u767B\u5F55";
    recordPane.remove();
    const guest = groups.appendChild((0, import_chunk_JEXANQ6S.el)("div", "ahp-guest"));
    guest.append((0, import_chunk_JEXANQ6S.el)("p", "", "\u767B\u5F55\u540E\u67E5\u770B\u5386\u53F2\u8BB0\u5F55"));
    const login = guest.appendChild((0, import_chunk_JEXANQ6S.el)("button", "xp-button", "\u767B\u5F55"));
    login.type = "button";
    login.addEventListener("click", () => {
      (0, import_chunk_CMSEFQFQ.sound)("click");
      (0, import_chunk_JEXANQ6S.openBiliLogin)();
    });
    place(root);
    return;
  }
  const actions = taskGroup("\u5386\u53F2\u8BB0\u5F55\u4EFB\u52A1", true);
  const pause = taskLink(actions, "\u6682\u505C\u8BB0\u5F55\u5386\u53F2", image(import_chunk_CMSEFQFQ.ie_history_16_default), () => void togglePaused());
  taskLink(actions, "\u6E05\u7A7A\u5386\u53F2", (0, import_chunk_A4RQWBVQ.shellIcon)(32, 16), () => void clearAll());
  const batch = taskLink(actions, "\u6279\u91CF\u5220\u9664", (0, import_chunk_A4RQWBVQ.shellIcon)(240, 16), () => setSelecting(true));
  taskLink(actions, "\u4E00\u952E\u5DF2\u770B", image(import_chunk_CMSEFQFQ.atelierIcons.viewed), () => void (0, import_chunk_L74S5WVH.markAllViewed)());
  const places = taskGroup("\u5176\u4ED6\u4F4D\u7F6E");
  taskLink(places, "\u7A0D\u540E\u518D\u770B", (0, import_chunk_A4RQWBVQ.shellIcon)(21, 16), "https://www.bilibili.com/watchlater/#/list");
  const mid = document.cookie.match(/(?:^|;\s*)DedeUserID=(\d+)/)?.[1] ?? "";
  taskLink(places, "\u6536\u85CF\u5939", image(import_chunk_CMSEFQFQ.ie_favorites_16_default), mid ? `https://space.bilibili.com/${mid}/favlist` : "https://www.bilibili.com/");
  taskLink(places, "\u52A8\u6001", (0, import_chunk_A4RQWBVQ.shellIcon)(14, 16), "https://t.bilibili.com/");
  let type = "all", keyword = "", cursor = firstCursor, page = 1;
  let generation = 0, loading = false, done = false, paused = null, selecting = false;
  const cards = /* @__PURE__ */ new Map();
  const selected = /* @__PURE__ */ new Set();
  let lastDay = -1, lastGrid = null;
  const filterButtons = historyTypes.map(([value, label]) => {
    const button = toolButton(label, () => {
      if (type !== value) {
        type = value;
        paintFilters();
        void reload();
      }
    });
    button.setAttribute("role", "radio");
    button.dataset.type = value;
    filters.append(button);
    return button;
  });
  const paintFilters = () => {
    for (const button of filterButtons) {
      const on = button.dataset.type === type;
      button.setAttribute("aria-pressed", String(on));
      button.setAttribute("aria-checked", String(on));
    }
  };
  paintFilters();
  const selectAll = toolButton("\u5168\u9009", () => {
    for (const key of cards.keys()) selected.add(key);
    paintSelection();
  });
  const deleteSelected = toolButton("\u5220\u9664\u6240\u9009", () => void removeSelected(), (0, import_chunk_A4RQWBVQ.shellIcon)(240, 16));
  const cancelSelect = toolButton("\u53D6\u6D88", () => setSelecting(false));
  selectBar.append(selectAll, deleteSelected, cancelSelect);
  search.addEventListener("submit", (event) => {
    event.preventDefault();
    (0, import_chunk_CMSEFQFQ.sound)("click");
    const next = field.value.trim();
    if (next === keyword) return;
    keyword = next;
    void reload();
  });
  field.addEventListener("input", () => {
    clearSearch.hidden = !field.value;
  });
  clearSearch.addEventListener("click", () => {
    (0, import_chunk_CMSEFQFQ.sound)("click");
    field.value = "";
    clearSearch.hidden = true;
    field.focus();
    if (keyword) {
      keyword = "";
      void reload();
    }
  });
  function paintCount() {
    const count = cards.size;
    countPane.textContent = selecting ? `${count} \u4E2A\u9879\u76EE\uFF0C\u5DF2\u9009\u62E9 ${selected.size} \u4E2A` : `${count} \u4E2A\u9879\u76EE`;
  }
  function paintPaused() {
    pause.text.textContent = paused ? "\u6062\u590D\u8BB0\u5F55\u5386\u53F2" : "\u6682\u505C\u8BB0\u5F55\u5386\u53F2";
    pause.node.toggleAttribute("disabled", paused === null);
    recordPane.textContent = paused === null ? "" : paused ? "\u5DF2\u6682\u505C\u8BB0\u5F55\u5386\u53F2" : "\u6B63\u5728\u8BB0\u5F55\u5386\u53F2";
  }
  function paintCardSelection(key, entry) {
    const on = selected.has(key);
    entry.check.checked = on;
    entry.element.toggleAttribute("data-selected", on);
    entry.element.setAttribute("aria-selected", String(on));
  }
  function paintSelectionSummary() {
    deleteSelected.lastElementChild.textContent = `\u5220\u9664\u6240\u9009\uFF08${selected.size}\uFF09`;
    deleteSelected.disabled = !selected.size;
    paintCount();
  }
  function paintSelection() {
    for (const [key, entry] of cards) paintCardSelection(key, entry);
    paintSelectionSummary();
  }
  function setSelecting(on) {
    const previouslySelected = [...selected];
    selecting = on;
    selected.clear();
    root.toggleAttribute("data-selecting", on);
    filters.hidden = on;
    selectBar.hidden = !on;
    batch.node.toggleAttribute("disabled", on);
    for (const key of previouslySelected) {
      const entry = cards.get(key);
      if (entry) paintCardSelection(key, entry);
    }
    paintSelectionSummary();
  }
  function paintFoot(text2) {
    foot.textContent = text2;
  }
  function render(card) {
    const element = (0, import_chunk_JEXANQ6S.el)("article", "ahc");
    element.dataset.key = card.key;
    element.setAttribute("role", "listitem");
    if (card.title) {
      element.dataset.xpTitle = card.title;
      element.setAttribute("aria-description", card.title);
    }
    element.setAttribute("aria-selected", "false");
    (0, import_chunk_CMSEFQFQ.trackContentVisibility)(element);
    const media = element.appendChild((0, import_chunk_JEXANQ6S.el)("div", "ahc-media"));
    if (card.viewedId) media.dataset.viewedId = card.viewedId;
    const link = media.appendChild((0, import_chunk_JEXANQ6S.el)("a", "ahc-link"));
    link.href = card.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const box = link.appendChild((0, import_chunk_JEXANQ6S.el)("div", "ahc-thumb"));
    const cover = box.appendChild((0, import_chunk_JEXANQ6S.el)("div", "ahc-cover"));
    if (card.cover) {
      const picture = cover.appendChild((0, import_chunk_JEXANQ6S.el)("img"));
      picture.alt = "";
      picture.loading = "lazy";
      picture.decoding = "async";
      picture.referrerPolicy = "no-referrer";
      picture.src = (0, import_chunk_JEXANQ6S.thumb)(card.cover, "432w_243h_1c");
    }
    if (card.badge) box.append((0, import_chunk_JEXANQ6S.el)("span", `ahc-badge${card.business === "live" && card.badge === "\u76F4\u64AD\u4E2D" ? " ahc-live" : ""}`, card.badge));
    if (card.progress) {
      box.append((0, import_chunk_JEXANQ6S.el)("span", "ahc-time", card.progress.text));
      const bar = box.appendChild((0, import_chunk_JEXANQ6S.el)("span", "ahc-bar"));
      bar.appendChild((0, import_chunk_JEXANQ6S.el)("i")).style.width = `${card.progress.percent}%`;
    }
    const check = media.appendChild((0, import_chunk_JEXANQ6S.el)("input", "xp-check ahc-check"));
    check.type = "checkbox";
    check.tabIndex = -1;
    check.setAttribute("aria-label", `\u9009\u62E9 ${card.title}`);
    const name = element.appendChild((0, import_chunk_JEXANQ6S.el)("a", "ahc-title", card.title));
    name.href = card.href;
    name.target = "_blank";
    name.rel = "noopener noreferrer";
    if (card.line) {
      const line = element.appendChild(card.lineHref ? (0, import_chunk_JEXANQ6S.el)("a", "ahc-line", card.line) : (0, import_chunk_JEXANQ6S.el)("span", "ahc-line", card.line));
      if (line instanceof HTMLAnchorElement) {
        line.href = card.lineHref;
        line.target = "_blank";
        line.rel = "noopener noreferrer";
      }
    }
    const when = element.appendChild((0, import_chunk_JEXANQ6S.el)("span", "ahc-when"));
    if (card.device) {
      const icon = when.appendChild((0, import_chunk_A4RQWBVQ.shellIcon)(deviceIcons[card.device], 16));
      icon.dataset.xpTitle = deviceNames[card.device];
      icon.setAttribute("role", "img");
      icon.setAttribute("aria-label", deviceNames[card.device]);
    }
    when.append((0, import_chunk_JEXANQ6S.el)("span", "", card.when));
    const entry = { card, element, check };
    element.addEventListener("click", (event) => {
      if (!selecting) return;
      event.preventDefault();
      event.stopPropagation();
      if (selected.has(card.key)) selected.delete(card.key);
      else selected.add(card.key);
      (0, import_chunk_CMSEFQFQ.sound)("click");
      paintCardSelection(card.key, entry);
      paintSelectionSummary();
    }, true);
    element.addEventListener("contextmenu", (event) => {
      if (selecting) return;
      event.preventDefault();
      const seen = !!card.viewedId && (0, import_chunk_ZFC6WNI5.isViewedVideo)(card.viewedId);
      (0, import_chunk_ZFC6WNI5.openMenu)([
        { label: "\u6253\u5F00", action: () => {
          location.href = card.href;
        } },
        { label: "\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00", bold: true, action: () => {
          window.open(card.href, "_blank", "noopener");
        } },
        "separator",
        { label: "\u7A0D\u540E\u518D\u770B", disabled: !card.aid, title: card.aid ? "" : "\u53EA\u6709\u89C6\u9891\u80FD\u52A0\u5165\u7A0D\u540E\u518D\u770B", action: () => void watchLater(card) },
        { label: seen ? "\u6807\u8BB0\u4E3A\u672A\u770B" : "\u6807\u8BB0\u4E3A\u5DF2\u770B", disabled: !card.viewedId, action: () => {
          (0, import_chunk_ZFC6WNI5.setViewedVideo)(card.viewedId, !seen);
        } },
        "separator",
        { label: "\u4ECE\u5386\u53F2\u8BB0\u5F55\u4E2D\u5220\u9664", action: () => void remove([card.key]) }
      ], { x: event.clientX, y: event.clientY });
    });
    cards.set(card.key, entry);
    return element;
  }
  function append(list) {
    const newGroups = document.createDocumentFragment();
    let existingGridFragment = null;
    const existingGridTarget = lastGrid;
    for (const raw of list) {
      const card = historyCard(raw);
      if (!card || cards.has(card.key)) continue;
      const day = dayOf(card.viewAt);
      if (day !== lastDay || !lastGrid) {
        lastDay = day;
        const group = (0, import_chunk_JEXANQ6S.el)("section", "ahp-group");
        group.append((0, import_chunk_JEXANQ6S.el)("h3", "ahp-group-head", dayLabel(day)));
        lastGrid = group.appendChild((0, import_chunk_JEXANQ6S.el)("div", "ahp-grid"));
        newGroups.append(group);
      }
      const element = render(card);
      if (lastGrid === existingGridTarget) {
        existingGridFragment ??= document.createDocumentFragment();
        existingGridFragment.append(element);
      } else {
        lastGrid.append(element);
      }
    }
    if (existingGridFragment && existingGridTarget) existingGridTarget.append(existingGridFragment);
    if (newGroups.childNodes.length) groups.append(newGroups);
    paintCount();
  }
  async function read(url, mine) {
    const stop = new AbortController(), timer = window.setTimeout(() => stop.abort(), 15e3);
    try {
      const body = await relay.read(url, stop.signal);
      if (mine !== generation) return null;
      return body;
    } finally {
      window.clearTimeout(timer);
    }
  }
  async function more() {
    if (loading || done) return;
    loading = true;
    progressPane.hidden = false;
    paintFoot("\u6B63\u5728\u52A0\u8F7D\u2026");
    const mine = generation;
    try {
      const body = await read(keyword ? searchUrl(type, keyword, page) : cursorUrl(type, cursor), mine);
      if (!body) return;
      if (Number(body.code) === -101) {
        paintFoot("\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55");
        done = true;
        return;
      }
      if (!ok(body)) throw new Error(failure(body, "\u8BFB\u53D6\u5931\u8D25"));
      const data = body.data ?? {}, list = Array.isArray(data.list) ? data.list : [];
      append(list);
      if (keyword) {
        page += 1;
        done = !list.length || !data.has_more;
      } else {
        const next = data.cursor ?? {};
        cursor = { max: Number(next.max) || 0, viewAt: Number(next.view_at) || 0, business: typeof next.business === "string" ? next.business : "" };
        done = !list.length || !cursor.max && !cursor.viewAt;
      }
      paintFoot(done ? cards.size ? "\u6CA1\u6709\u66F4\u591A\u4E86" : keyword ? `\u6CA1\u6709\u627E\u5230\u4E0E\u201C${keyword}\u201D\u6709\u5173\u7684\u8BB0\u5F55` : "\u8FD9\u91CC\u8FD8\u6CA1\u6709\u5386\u53F2\u8BB0\u5F55" : "");
    } catch (error) {
      if (mine !== generation) return;
      paintFoot(`\u8BFB\u53D6\u5931\u8D25\uFF1A${error?.message || error}`);
      done = true;
    } finally {
      if (mine === generation) {
        loading = false;
        progressPane.hidden = true;
      }
    }
    if (mine === generation && !done && foot.getBoundingClientRect().top < innerHeight + 600) void more();
  }
  function reload() {
    generation += 1;
    loading = false;
    done = false;
    cursor = firstCursor;
    page = 1;
    cards.clear();
    selected.clear();
    groups.replaceChildren();
    lastDay = -1;
    lastGrid = null;
    title.textContent = keyword ? `\u5386\u53F2\u8BB0\u5F55 - \u641C\u7D22\u201C${keyword}\u201D` : "\u5386\u53F2\u8BB0\u5F55";
    paintSelection();
    return more();
  }
  async function write(op, body, fallback) {
    const answer = await relay.write(op, { body });
    if (!ok(answer)) throw new Error(failure(answer, fallback));
    return answer;
  }
  async function remove(keys) {
    if (!keys.length) return;
    const feedback = (0, import_chunk_CMSEFQFQ.soundTask)();
    try {
      await write("history-delete", { kid: keys.join(",") }, "\u5220\u9664\u5931\u8D25");
    } catch (error) {
      feedback.finish("error");
      (0, import_chunk_CMSEFQFQ.showInfoLog)(`\u5220\u9664\u5931\u8D25\uFF1A${error.message}`, "error");
      return;
    }
    for (const key of keys) {
      const entry = cards.get(key);
      if (!entry) continue;
      const grid = entry.element.parentElement;
      entry.element.remove();
      cards.delete(key);
      selected.delete(key);
      if (grid && !grid.childElementCount) {
        grid.parentElement?.remove();
        if (grid === lastGrid) {
          lastGrid = null;
          lastDay = -1;
        }
      }
    }
    feedback.finish("delete");
    paintSelectionSummary();
    if (!cards.size && done) paintFoot(keyword ? `\u6CA1\u6709\u627E\u5230\u4E0E\u201C${keyword}\u201D\u6709\u5173\u7684\u8BB0\u5F55` : "\u8FD9\u91CC\u8FD8\u6CA1\u6709\u5386\u53F2\u8BB0\u5F55");
    else if (!done && foot.getBoundingClientRect().top < innerHeight + 600) void more();
  }
  async function removeSelected() {
    const keys = [...cards.keys()].filter((key) => selected.has(key));
    if (!keys.length) return;
    if (!await (0, import_chunk_AKDU5LI7.atelierConfirm)(`\u786E\u5B9E\u8981\u4ECE\u5386\u53F2\u8BB0\u5F55\u4E2D\u5220\u9664\u8FD9 ${keys.length} \u9879\u5417\uFF1F`, "\u786E\u8BA4\u5220\u9664")) return;
    await remove(keys);
    setSelecting(false);
  }
  async function clearAll() {
    const what = type === "all" ? "\u5168\u90E8\u5386\u53F2\u8BB0\u5F55" : `\u6240\u6709${historyTypes.find(([value]) => value === type)[1]}\u5386\u53F2\u8BB0\u5F55`;
    if (!await (0, import_chunk_AKDU5LI7.atelierConfirm)(`\u786E\u5B9E\u8981\u6E05\u7A7A${what}\u5417\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u80FD\u64A4\u9500\u3002`, "\u6E05\u7A7A\u5386\u53F2")) return;
    const feedback = (0, import_chunk_CMSEFQFQ.soundTask)();
    const results = await Promise.allSettled(clearBusinesses(type).map((business) => write("history-clear", { business }, "\u6E05\u7A7A\u5931\u8D25")));
    const failed = results.find((result) => result.status === "rejected");
    if (failed && results.every((result) => result.status === "rejected")) {
      feedback.finish("error");
      (0, import_chunk_CMSEFQFQ.showInfoLog)(`\u6E05\u7A7A\u5931\u8D25\uFF1A${failed.reason?.message ?? failed.reason}`, "error");
      return;
    }
    feedback.finish("delete");
    (0, import_chunk_CMSEFQFQ.showInfoLog)(`\u5DF2\u6E05\u7A7A${what}`, "success");
    void reload();
  }
  async function readPaused() {
    try {
      const body = await read(pausedUrl, generation);
      if (body && ok(body)) {
        paused = body.data === true;
        paintPaused();
      }
    } catch {
    }
  }
  async function togglePaused() {
    if (paused === null) return;
    const next = !paused;
    try {
      await write("history-pause", { switch: String(next) }, next ? "\u6682\u505C\u5931\u8D25" : "\u6062\u590D\u5931\u8D25");
    } catch (error) {
      (0, import_chunk_CMSEFQFQ.showInfoLog)(error.message, "error");
      return;
    }
    paused = next;
    paintPaused();
    (0, import_chunk_CMSEFQFQ.showInfoLog)(next ? "\u5DF2\u6682\u505C\u8BB0\u5F55\u5386\u53F2" : "\u5DF2\u6062\u590D\u8BB0\u5F55\u5386\u53F2", "success");
  }
  async function watchLater(card) {
    try {
      await write("watchlater", { aid: String(card.aid) }, "\u6DFB\u52A0\u5931\u8D25");
      (0, import_chunk_CMSEFQFQ.showInfoLog)("\u5DF2\u6DFB\u52A0\u5230\u7A0D\u540E\u518D\u770B", "success");
    } catch (error) {
      (0, import_chunk_CMSEFQFQ.showInfoLog)(`\u7A0D\u540E\u518D\u770B\uFF1A${error.message}`, "error");
    }
  }
  paintPaused();
  paintSelection();
  place(root);
  startHistoryBounds(root);
  if (typeof IntersectionObserver === "function") new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) void more();
  }, { rootMargin: "600px 0px" }).observe(foot);
  void reload();
  void readPaused();
}
function place(root) {
  const attach = () => {
    if (!document.body) {
      window.setTimeout(attach, 50);
      return;
    }
    const app = document.getElementById("app");
    if (app?.parentElement) app.before(root);
    else document.body.append(root);
    (0, import_chunk_CMSEFQFQ.observeCrispText)(root);
  };
  attach();
}
