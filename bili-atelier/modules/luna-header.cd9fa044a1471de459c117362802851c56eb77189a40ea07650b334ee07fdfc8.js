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
  captionButton: () => captionButton,
  compactBar: () => compactBar,
  dockCompactBar: () => dockCompactBar,
  dropArrow: () => dropArrow,
  el: () => el,
  foldKey: () => foldKey,
  foldable: () => foldable,
  formatDate: () => formatDate,
  formatDuration: () => formatDuration,
  formatTimestamp: () => formatTimestamp,
  iconUrl: () => iconUrl,
  icons: () => icons,
  link: () => link,
  mountLunaHeader: () => mountLunaHeader,
  notifyPageLayoutChanged: () => notifyPageLayoutChanged,
  onScreenChange: () => onScreenChange,
  openBiliLogin: () => openBiliLogin,
  readFolded: () => readFolded,
  registerPageLayout: () => registerPageLayout,
  screenRecords: () => screenRecords,
  shortCount: () => shortCount,
  startPageRelay: () => startPageRelay,
  startSideBounds: () => startSideBounds,
  thumb: () => thumb,
  tool: () => tool,
  unmountLunaHeader: () => unmountLunaHeader,
  videoUrl: () => videoUrl,
  viewedButton: () => viewedButton,
  weekday: () => weekday,
  withTimestamp: () => withTimestamp,
  writeFolded: () => writeFolded,
  xpButton: () => xpButton,
  xpWindow: () => xpWindow
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_ZFC6WNI5 = require("./core-core-config.js");
var import_chunk_A4RQWBVQ = require("./shared-shell-icon.js");
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
function el(tag, className = "", text) {
  const node2 = document.createElement(tag);
  if (className) node2.className = className;
  if (text !== void 0) node2.textContent = text;
  return node2;
}
function link(className, text, href, newTab2 = true) {
  const node2 = el("a", className, text);
  node2.href = href;
  if (newTab2) {
    node2.target = "_blank";
    node2.rel = "noopener noreferrer";
  }
  return node2;
}
function xpWindow(options) {
  const root = el("section", `xp-window vl-window ${options.className}`);
  root.setAttribute("aria-label", options.label ?? options.title);
  const caption = root.appendChild(el("header", "xp-caption"));
  const icon = caption.appendChild(el("span", "vl-caption-icon"));
  icon.append(options.icon);
  const title = caption.appendChild(el("h2", "xp-caption-title", options.title));
  const body = root.appendChild(el("div", "vl-body"));
  return { root, caption, icon, title, body };
}
function captionButton(caption, kind, label, action) {
  const button = caption.appendChild(el("button", "xp-caption-button"));
  button.type = "button";
  button.dataset.kind = kind;
  button.title = label;
  button.setAttribute("aria-label", label);
  button.addEventListener("click", () => {
    (0, import_chunk_CMSEFQFQ.sound)("click");
    action();
  });
  return button;
}
var foldKey = "BiliAtelier_VideoWindows";
var perSkinWindowFolds = /* @__PURE__ */ new Set(["episodes", "list", "pod", "rec", "season", "up", "danmaku"]);
var foldStorageKey = (name) => perSkinWindowFolds.has(name) ? (0, import_chunk_CMSEFQFQ.skinStorageKey)(foldKey) : foldKey;
var readFolded = (name, fallback = false) => {
  const stored = typeof GM_getValue === "function" ? GM_getValue(foldStorageKey(name), {}) : {};
  return typeof stored?.[name] === "boolean" ? stored[name] : fallback;
};
var writeFolded = (name, folded) => {
  if (typeof GM_setValue !== "function") return;
  const key = foldStorageKey(name);
  GM_setValue(key, { ...GM_getValue(key, {}) ?? {}, [name]: folded });
};
function foldable(win, name) {
  let folded = readFolded(name);
  const toggle = () => {
    folded = !folded;
    (0, import_chunk_CMSEFQFQ.sound)(folded ? "minimize" : "restore");
    writeFolded(name, folded);
    paint();
  };
  const button = captionButton(win.caption, "minimize", "\u6700\u5C0F\u5316", toggle);
  win.caption.addEventListener("click", (event) => {
    if (!event.target.closest(".xp-caption-button")) toggle();
  });
  const paint = () => {
    win.body.hidden = folded;
    win.root.toggleAttribute("data-folded", folded);
    button.dataset.kind = folded ? "restore" : "minimize";
    button.title = folded ? "\u8FD8\u539F" : "\u6700\u5C0F\u5316";
    button.setAttribute("aria-label", button.title);
    button.setAttribute("aria-expanded", String(!folded));
  };
  paint();
  let mounted = win.root.isConnected;
  const syncSkin = () => {
    if (win.root.isConnected) mounted = true;
    else if (mounted) {
      window.removeEventListener(import_chunk_CMSEFQFQ.skinDriverChanged, syncSkin);
      window.removeEventListener(import_chunk_CMSEFQFQ.appearanceChanged, syncSkin);
      return;
    }
    const next = readFolded(name);
    if (next === folded) return;
    folded = next;
    paint();
  };
  window.addEventListener(import_chunk_CMSEFQFQ.skinDriverChanged, syncSkin);
  window.addEventListener(import_chunk_CMSEFQFQ.appearanceChanged, syncSkin);
  return button;
}
function tool(label, icon, title = "") {
  const button = el("button", "xp-tool");
  button.type = "button";
  button.addEventListener("click", () => (0, import_chunk_CMSEFQFQ.sound)("click"));
  if (icon) button.append(icon);
  if (label) button.append(el("span", "vl-tool-label", label));
  if (title) button.title = title;
  return button;
}
var dropArrow = () => el("span", "vl-drop");
function xpButton(label, action, className = "") {
  const button = el("button", `xp-button ${className}`.trim(), label);
  button.type = "button";
  button.addEventListener("click", () => {
    (0, import_chunk_CMSEFQFQ.sound)("click");
    action();
  });
  return button;
}
function viewedButton(id, label = (viewed) => viewed ? "\u5DF2\u770B" : "\u672A\u770B") {
  const button = el("button", "vl-viewed");
  button.type = "button";
  button.dataset.viewedId = id;
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    (0, import_chunk_ZFC6WNI5.toggleViewedVideo)(id);
  });
  const paint = () => {
    const viewed = (0, import_chunk_ZFC6WNI5.isViewedVideo)(id);
    button.textContent = label(viewed);
    button.setAttribute("aria-pressed", String(viewed));
    button.classList.toggle("btnIsView", viewed);
  };
  button.atelierPaint = paint;
  paint();
  (0, import_chunk_ZFC6WNI5.styleAtelierAction)(button);
  return button;
}
var repaintViewedButtons = () => {
  for (const button of document.querySelectorAll(".vl-viewed")) button.atelierPaint?.();
};
window.addEventListener(import_chunk_ZFC6WNI5.viewedMarksChanged, repaintViewedButtons);
window.addEventListener("atelier-sync-applied", repaintViewedButtons);
function formatDuration(seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0)), h = Math.floor(total / 3600), m = Math.floor(total % 3600 / 60), s = total % 60;
  const two2 = (value) => String(value).padStart(2, "0");
  return h ? `${h}:${two2(m)}:${two2(s)}` : `${two2(m)}:${two2(s)}`;
}
function formatDate(seconds) {
  const value = Number(seconds);
  if (!Number.isFinite(value) || value <= 0) return "";
  const date = new Date(value * 1e3), two2 = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${two2(date.getMonth() + 1)}-${two2(date.getDate())} ${two2(date.getHours())}:${two2(date.getMinutes())}`;
}
function shortCount(value) {
  const number2 = Number(value);
  if (!Number.isFinite(number2) || number2 <= 0) return "0";
  for (const [size, unit] of [[1e8, "\u4EBF"], [1e4, "\u4E07"]]) {
    if (number2 >= size) {
      const scaled = number2 / size;
      return `${scaled >= 1e3 ? Math.round(scaled) : Number(scaled.toFixed(1))}${unit}`;
    }
  }
  return String(Math.round(number2));
}
var weekday = (seconds) => `\u5468${"\u65E5\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D"[new Date(seconds * 1e3).getDay()]}`;
var videoUrl = (bvid, p) => `https://www.bilibili.com/video/${bvid}/${p && p > 1 ? `?p=${p}` : ""}`;
function thumb(url, size) {
  const value = typeof url === "string" ? url.replace(/^\/\//, "https://").replace(/^http:/, "https:") : "";
  return /^https:\/\/[^/]*hdslb\.com\//.test(value) && !value.includes("@") ? `${value}@${size}.webp` : value;
}
function pixelIcon(parts, label = "") {
  const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "vl-icon");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("shape-rendering", "crispEdges");
  if (label) svg.setAttribute("aria-label", label);
  else svg.setAttribute("aria-hidden", "true");
  for (const [d, fill] of parts) {
    const path = svg.appendChild(document.createElementNS(ns, "path"));
    path.setAttribute("d", d);
    path.setAttribute("fill", fill === "ink" ? "currentColor" : fill);
  }
  return svg;
}
var iconParts = {
  like: [["M6 1h2v5H6zM4 6h9v1H4zM3 7h11v6H3zM1 7h2v7H1z", "#2b5fb4"], ["M7 2h1v4H7zM4 8h9v4H4z", "#8db5ef"], ["M2 8h1v5H2z", "#173a78"]],
  coin: [["M5 1h6v1H5zM3 2h10v1H3zM2 3h12v10H2zM3 13h10v1H3zM5 14h6v1H5z", "#a8740a"], ["M5 3h6v1H5zM4 4h8v8H4zM5 12h6v1H5z", "#f2c43a"], ["M7 5h2v6H7zM6 6h4v1H6zM6 9h4v1H6z", "#a8740a"]],
  star: [["M7 1h2v3h-2zM6 4h4v2H6zM1 6h14v2H1zM3 8h10v2H3zM4 10h8v2H4zM3 12h4v2H3zM9 12h4v2H9zM2 14h3v1H2zM11 14h3v1h-3z", "#b07d0a"], ["M7 3h2v3H7zM3 7h10v1H3zM4 8h8v2H4zM5 10h6v2H5z", "#f6cf3e"]],
  share: [["M9 1h1v1h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v1H9V8H7v1H5v1H4v2H3v2H2V9h1V7h1V6h2V5h3z", "#2f7d22"], ["M9 3h1v1h1v1h1v1h-1v1h-1v1H9V7H6v1H5v1H4V8h1V7h1V6h3z", "#86cf55"]],
  more: [["M2 7h3v3H2zM7 7h3v3H7zM12 7h3v3h-3z", "ink"]],
  bubble: [["M2 2h12v1H2zM1 3h14v7H1zM2 10h12v1H2zM4 11h3v1H4zM4 12h2v1H4zM4 13h1v1H4z", "#1f4f9c"], ["M2 3h12v7H2zM5 11h1v1H5z", "#ffffff"], ["M4 6h2v2H4zM7 6h2v2H7zM10 6h2v2h-2z", "#1f4f9c"]],
  fontColor: [["M7 1h2v1H7zM6 2h4v1H6zM6 3h1v2H6zM9 3h1v2H9zM5 5h1v3H5zM10 5h1v3h-1zM6 6h4v1H6zM4 8h1v3H4zM11 8h1v3h-1zM3 10h2v1H3zM11 10h2v1h-2z", "ink"], ["M1 13h14v3H1z", "#e01818"]]
};
var icons = Object.fromEntries(Object.keys(iconParts).map((name) => [name, () => pixelIcon(iconParts[name])]));
function iconUrl(name, ink) {
  const paths = iconParts[name].map(([d, fill]) => `<path d="${d}" fill="${fill === "ink" ? ink : fill}"/>`).join("");
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" shape-rendering="crispEdges">${paths}</svg>`)}")`;
}
function pageRelayWorld(channel, reads, writes) {
  const original = window.fetch;
  const post = (message) => window.postMessage({ channel, ...message }, location.origin);
  const readable = (url) => !!url && url.protocol === "https:" && Object.prototype.hasOwnProperty.call(reads, url.hostname) && reads[url.hostname].includes(url.pathname);
  const risk = () => {
    const player = window.player;
    try {
      return { eab_x: player?.isPaused?.() ? 2 : 1, ramval: player?.getMediaInfo?.()?.absolutePlayTime ?? 0, source: "web_normal", ga: 1, statistics: '{"appId":100,"platform":5}', spmid: "333.788.0.0" };
    } catch {
      return {};
    }
  };
  const reading = /* @__PURE__ */ new Map();
  window.addEventListener("message", (event) => {
    const data = event.data;
    if (event.origin !== location.origin || data?.channel !== channel) return;
    if (data.kind === "abort") reading.get(data.id)?.abort();
    else if (data.kind === "read") {
      let url = null;
      try {
        url = new URL(String(data.url));
      } catch {
      }
      if (!readable(url)) {
        post({ kind: "read-result", id: data.id, status: 0, error: "\u65E0\u6548\u8BFB\u53D6" });
        return;
      }
      const controller = new AbortController();
      reading.set(data.id, controller);
      const credentials = /(^|\.)bilibili\.com$/.test(url.hostname) ? "include" : "omit";
      original.call(window, url.href, { credentials, signal: controller.signal }).then(async (response) => post({ kind: "read-result", id: data.id, status: response.status, body: response.ok ? await response.json() : null })).catch((error) => post({ kind: "read-result", id: data.id, status: 0, error: String(error?.message || error) })).finally(() => reading.delete(data.id));
    } else if (data.kind === "write") {
      const spec = Object.prototype.hasOwnProperty.call(writes, data.op) ? writes[data.op] : null;
      const answer = (message) => post({ kind: "write-result", id: data.id, ...message });
      const csrf = document.cookie.match(/(?:^|;\s*)bili_jct=([^;]+)/)?.[1] ?? "";
      if (!spec) {
        answer({ status: 0, error: "\u4E0D\u5141\u8BB8\u7684\u64CD\u4F5C" });
        return;
      }
      if (!csrf) {
        answer({ status: 0, error: "\u8BF7\u5148\u767B\u5F55" });
        return;
      }
      const [path, encoding, where, withRisk] = spec, url = new URL("https://api.bilibili.com" + path);
      for (const [name, value] of Object.entries(data.query ?? {})) if (typeof value === "string") url.searchParams.set(name, value);
      if (where === "query") url.searchParams.set("csrf", csrf);
      const fields = { ...withRisk ? risk() : {}, ...data.body ?? {} };
      if (where === "body") fields.csrf = csrf;
      const scalar = (value) => typeof value === "string" || typeof value === "number" || typeof value === "boolean";
      let body, headers;
      if (encoding === "json") {
        body = JSON.stringify(fields);
        headers = { "Content-Type": "application/json" };
      } else if (encoding === "form") {
        const form = new URLSearchParams();
        for (const [name, value] of Object.entries(fields)) if (scalar(value)) form.set(name, String(value));
        body = form;
        headers = { "Content-Type": "application/x-www-form-urlencoded" };
      } else {
        if (!(data.file instanceof Blob)) {
          answer({ status: 0, error: "\u6CA1\u6709\u6587\u4EF6" });
          return;
        }
        const form = new FormData();
        form.append("file_up", data.file);
        for (const [name, value] of Object.entries(fields)) if (scalar(value)) form.append(name, String(value));
        body = form;
      }
      original.call(window, url.href, { method: "POST", credentials: "include", headers, body }).then(async (response) => answer({ status: response.status, body: response.ok ? await response.json() : null })).catch((error) => answer({ status: 0, error: String(error?.message || error) }));
    }
  });
}
function startPageRelay(name, permissions) {
  const channel = `atelier-${name}-${crypto.randomUUID()}`;
  const reads = /* @__PURE__ */ new Map(), writes = /* @__PURE__ */ new Map();
  window.addEventListener("message", (event) => {
    const data = event.data;
    if (event.origin !== location.origin || data?.channel !== channel) return;
    const waiters = data.kind === "read-result" ? reads : data.kind === "write-result" ? writes : null;
    const waiter = waiters?.get(data.id);
    if (!waiter) return;
    waiters.delete(data.id);
    if (waiters === reads) {
      if (data.error) waiter.reject(new import_chunk_AKDU5LI7.BiliReadError(`\u7F51\u7EDC\u8BFB\u53D6\u5931\u8D25\uFF1A${data.error}`));
      else if (data.status < 200 || data.status >= 300) waiter.reject(new import_chunk_AKDU5LI7.BiliReadError(`\u8BFB\u53D6\u5931\u8D25\uFF1AHTTP ${data.status}`, data.status));
      else waiter.resolve(data.body);
    } else {
      if (data.error) waiter.reject(new import_chunk_AKDU5LI7.BiliActionError(data.error));
      else if (data.status < 200 || data.status >= 300) waiter.reject(new import_chunk_AKDU5LI7.BiliActionError(`\u8BF7\u6C42\u5931\u8D25\uFF1AHTTP ${data.status}`, data.status));
      else waiter.resolve(data.body);
    }
  });
  (0, import_chunk_AKDU5LI7.injectPageScript)(`(${pageRelayWorld.toString()})(${JSON.stringify(channel)}, ${JSON.stringify(permissions.reads)}, ${JSON.stringify(permissions.writes)});`);
  const send = (message) => window.postMessage({ channel, ...message }, location.origin);
  return {
    channel,
    read: (value, signal) => new Promise((resolve, reject) => {
      const url = (0, import_chunk_AKDU5LI7.allowedRead)(permissions, value), id = crypto.randomUUID();
      if (signal.aborted) {
        reject(new DOMException("\u8BFB\u53D6\u5DF2\u505C\u6B62", "AbortError"));
        return;
      }
      reads.set(id, { resolve, reject });
      signal.addEventListener("abort", () => {
        if (!reads.delete(id)) return;
        send({ kind: "abort", id });
        reject(new DOMException("\u8BFB\u53D6\u5DF2\u505C\u6B62", "AbortError"));
      }, { once: true });
      send({ kind: "read", id, url });
    }),
    write: (op, payload) => new Promise((resolve, reject) => {
      const id = crypto.randomUUID();
      writes.set(id, { resolve, reject });
      send({ kind: "write", id, op, ...payload });
    })
  };
}
var pageLayoutChanged = "atelier-page-layout-changed";
var layout = null;
function registerPageLayout(next) {
  layout = next;
  notifyPageLayoutChanged();
}
var currentPageLayout = () => layout;
var notifyPageLayoutChanged = () => window.dispatchEvent(new Event(pageLayoutChanged));
function node(tag, className = "", text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== void 0) element.textContent = text;
  return element;
}
var hoverDelay = 250;
var MenuChain = class {
  constructor(host, signal) {
    this.host = host;
    this.panels = [];
    this.timer = 0;
    document.addEventListener("pointerdown", (event) => {
      if (this.panels.length && !event.composedPath().some((target) => this.panels.includes(target)) && !event.target?.closest?.("[data-menu-anchor]")) this.close();
    }, { capture: true, signal });
    document.addEventListener("keydown", (event) => this.key(event), { capture: true, signal });
    window.addEventListener("resize", () => this.close(), { signal });
    window.addEventListener("blur", () => this.close(), { signal });
  }
  get isOpen() {
    return this.panels.length > 0;
  }
  /** Opens a top menu under (or, right aligned, ending at) an anchor. */
  open(items, anchor, options = {}) {
    this.close();
    this.onClose = options.onClose;
    const rect = anchor.getBoundingClientRect();
    const panel = this.panel(items, 0, options.focus ?? false);
    this.place(panel, () => ({ x: options.align === "right" ? rect.right - (0, import_chunk_CMSEFQFQ.screenWidth)(panel) : rect.left, y: rect.bottom }));
    (0, import_chunk_CMSEFQFQ.sound)("menu");
  }
  close() {
    window.clearTimeout(this.timer);
    if (!this.panels.length) return;
    for (const panel of this.panels) panel.remove();
    this.panels = [];
    const done = this.onClose;
    this.onClose = void 0;
    done?.();
  }
  place(panel, at) {
    const { x, y } = at();
    (0, import_chunk_CMSEFQFQ.placeFixed)(panel, { left: Math.max(2, Math.min(x, innerWidth - (0, import_chunk_CMSEFQFQ.screenWidth)(panel) - 2)), top: Math.max(2, Math.min(y, innerHeight - (0, import_chunk_CMSEFQFQ.screenHeight)(panel) - 2)) });
  }
  panel(source, depth, focus) {
    const panel = node("div", "xp-menu lh-pop");
    panel.setAttribute("role", "menu");
    panel.setAttribute("data-bili-blocker-ui", "true");
    for (const old of this.panels.splice(depth)) old.remove();
    this.panels[depth] = panel;
    this.host.append(panel);
    (0, import_chunk_CMSEFQFQ.observeCrispText)(panel);
    const fill = (items) => {
      panel.replaceChildren(...items.map((item) => item === "-" ? node("div", "xp-menu-separator") : this.row(item, panel, depth)));
      if (!items.length) panel.append(this.row({ label: "\uFF08\u7A7A\uFF09", disabled: true }, panel, depth));
      if (focus) this.rows(panel)[0]?.focus({ preventScroll: true });
    };
    if (source instanceof Promise) {
      panel.append(this.row({ label: "\u6B63\u5728\u8BFB\u53D6\u2026", disabled: true }, panel, depth));
      source.then(
        (items) => {
          if (panel.isConnected) {
            const before = panel.getBoundingClientRect();
            fill(items);
            this.place(panel, () => ({ x: before.left, y: before.top }));
          }
        },
        (error) => {
          if (panel.isConnected) fill([{ label: `\u8BFB\u53D6\u5931\u8D25\uFF1A${error instanceof Error ? error.message : error}`, disabled: true }]);
        }
      );
    } else fill(source);
    return panel;
  }
  row(item, panel, depth) {
    const row = item.href && !item.disabled ? node("a", "xp-menu-item lh-item") : node("button", "xp-menu-item lh-item");
    if (row instanceof HTMLAnchorElement) {
      row.href = item.href;
      row.target = "_blank";
      row.rel = "noopener noreferrer";
    } else row.type = "button";
    row.setAttribute("role", item.checked === void 0 ? "menuitem" : "menuitemcheckbox");
    if (item.checked !== void 0) row.setAttribute("aria-checked", String(item.checked));
    row.append(node("span", "lh-check", item.checked ? "\u2713" : ""));
    const glyph = row.appendChild(node("span", "lh-item-icon"));
    if (typeof item.icon === "string") {
      const image2 = glyph.appendChild(node("img"));
      image2.alt = "";
      (0, import_chunk_CMSEFQFQ.bindSkinIcon)(image2, item.icon);
    } else if (item.icon) glyph.append(item.icon);
    row.append(node("span", item.bold || item.count ? "lh-item-label lh-bold" : "lh-item-label", item.label));
    if (item.count) row.append(node("span", "lh-count", `(${item.count > 99 ? "99+" : item.count})`));
    if (item.note) row.append(node("span", "lh-item-note", item.note));
    if (item.items) {
      row.append(node("span", "lh-sub"));
      row.setAttribute("aria-haspopup", "menu");
    }
    if (item.title) row.title = item.title;
    if (item.disabled) {
      row.setAttribute("aria-disabled", "true");
      if (row instanceof HTMLButtonElement) row.disabled = true;
    }
    const openSub = (focus) => {
      if (!item.items || item.disabled) return;
      if (row.dataset.open !== void 0 && this.panels[depth + 1]) return;
      for (const sibling of panel.querySelectorAll("[data-open]")) delete sibling.dataset.open;
      row.dataset.open = "";
      const sub = this.panel(item.items(), depth + 1, focus);
      const rect = row.getBoundingClientRect();
      const width = (0, import_chunk_CMSEFQFQ.screenWidth)(sub), lap = 3 * (0, import_chunk_CMSEFQFQ.zoomOf)(sub);
      this.place(sub, () => ({ x: rect.right + width > innerWidth ? rect.left - width + lap : rect.right - lap, y: rect.top - lap }));
    };
    row.addEventListener("pointerenter", () => {
      window.clearTimeout(this.timer);
      if (item.items) this.timer = window.setTimeout(() => openSub(false), hoverDelay);
      else this.timer = window.setTimeout(() => {
        for (const panelBelow of this.panels.splice(depth + 1)) panelBelow.remove();
        for (const open of panel.querySelectorAll("[data-open]")) delete open.dataset.open;
      }, hoverDelay);
    });
    row.addEventListener("click", (event) => {
      if (item.disabled) {
        event.preventDefault();
        return;
      }
      if (item.items) {
        event.preventDefault();
        window.clearTimeout(this.timer);
        openSub(true);
        return;
      }
      (0, import_chunk_CMSEFQFQ.sound)("click");
      if (!item.href) {
        event.preventDefault();
        item.action?.();
      }
      this.close();
    });
    row.atelierOpenSub = openSub;
    return row;
  }
  rows(panel) {
    return [...panel.querySelectorAll(".lh-item:not([aria-disabled=true])")];
  }
  key(event) {
    if (!this.panels.length) return;
    const panel = this.panels.find((each) => each.contains(document.activeElement)) ?? this.panels[this.panels.length - 1];
    const rows = this.rows(panel), index = rows.indexOf(document.activeElement);
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      if (this.panels.length > 1 && panel !== this.panels[0]) {
        this.panels.pop()?.remove();
        this.rows(this.panels[this.panels.length - 1]).find((row) => row.dataset.open !== void 0)?.focus();
      } else this.close();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      rows[(index + (event.key === "ArrowUp" ? -1 : 1) + rows.length) % rows.length]?.focus();
    } else if (event.key === "ArrowRight" && index >= 0 && rows[index].atelierOpenSub && rows[index].getAttribute("aria-haspopup")) {
      event.preventDefault();
      rows[index].atelierOpenSub(true);
    } else if (event.key === "ArrowLeft" && panel !== this.panels[0]) {
      event.preventDefault();
      const depth = this.panels.indexOf(panel);
      for (const below of this.panels.splice(depth)) below.remove();
      this.rows(this.panels[this.panels.length - 1]).find((row) => row.dataset.open !== void 0)?.focus();
    }
  }
};
var UnreadNumber = 1;
var RedDot = 2;
var NoReminder = 3;
var number = (value) => Math.max(0, Number(value) || 0);
function unreadBadge(feed, single, setting) {
  const notify = [UnreadNumber, RedDot, NoReminder].includes(Number(setting?.msg_notify)) ? Number(setting.msg_notify) : UnreadNumber;
  const folded = Number(setting?.show_unfollowed_msg) === 1;
  const people = number(single?.follow_unread) + (folded ? 0 : number(single?.unfollow_unread));
  const services = number(single?.biz_msg_follow_unread) + (folded ? 0 : number(single?.biz_msg_unfollow_unread));
  const entries = {
    reply: { count: number(feed?.reply), dot: false },
    at: { count: number(feed?.at), dot: false },
    like: { count: number(feed?.like), dot: false },
    // 系统通知 the account chose to see as a dot.
    system: { count: number(feed?.sys_msg), dot: Number(feed?.sys_msg_style) === 1 },
    // Messages from people are counted; from service accounts only a dot.
    whisper: people > 0 ? { count: people, dot: false } : { count: services, dot: true }
  };
  let numbers = 0, dots = 0;
  for (const entry of Object.values(entries)) if (entry.dot) dots += entry.count;
  else numbers += entry.count;
  if (notify === NoReminder) {
    for (const entry of Object.values(entries)) entry.count = 0;
    return { count: 0, dot: false, entries };
  }
  if (notify === RedDot) return { count: 0, dot: numbers > 0, entries };
  return numbers === 0 && dots > 0 ? { count: 0, dot: true, entries } : { count: numbers, dot: false, entries };
}
function dynamicOffsets(cookie, mid) {
  const read2 = (name) => {
    const value = new RegExp(`(?:^|;\\s*)${name}_${mid}=([^;]*)`).exec(cookie)?.[1] ?? "";
    return value && value !== "undefined" ? decodeURIComponent(value) : "";
  };
  const offsets = { all: read2("bp_t_offset"), video: read2("bp_video_offset"), article: read2("bp_article_offset") };
  return { ...offsets, first: !offsets.all && !offsets.video && !offsets.article };
}
var api = "https://api.bilibili.com";
var vc = "https://api.vc.bilibili.com";
var foldKey2 = "BiliAtelier_HeaderFolded";
var headerFoldEvent = "atelier-header-fold";
function el2(tag, className = "", text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== void 0) element.textContent = text;
  return element;
}
var image = (src, size = 24) => {
  const node2 = el2("img", "lh-icon");
  node2.width = node2.height = size;
  node2.alt = "";
  node2.draggable = false;
  return (0, import_chunk_CMSEFQFQ.bindSkinIcon)(node2, src);
};
var titled = (label, key) => {
  const span = el2("span");
  span.append(label + "(", el2("u", "", key), ")");
  return span;
};
var newTab = (href) => window.open(href, "_blank", "noopener");
var video = () => (0, import_chunk_A4RQWBVQ.shellIcon)(224, 16);
function when(seconds) {
  const value = Number(seconds) * 1e3;
  if (!Number.isFinite(value) || value <= 0) return "";
  const date = new Date(value), today = /* @__PURE__ */ new Date(), day = 864e5;
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  return value >= start ? "\u4ECA\u5929" : value >= start - day ? "\u6628\u5929" : `${date.getMonth() + 1}-${date.getDate()}`;
}
function openBiliLogin() {
  const native = document.querySelector(".header-avatar-unlogin-wrap,.header-login-entry");
  if (native) native.click();
  else location.href = `https://passport.bilibili.com/login?gourl=${encodeURIComponent(location.href)}`;
}
function createLunaHeader(options) {
  const { read: read2 } = options;
  const loggedIn = (0, import_chunk_AKDU5LI7.biliLoggedIn)();
  const header = el2("header", "lh");
  header.setAttribute("data-bili-blocker-ui", "true");
  header.setAttribute("aria-label", "Bili Atelier \u9876\u680F");
  const lifetime = new AbortController();
  const chain = new MenuChain(header, lifetime.signal);
  let me = { mid: document.cookie.match(/(?:^|;\s*)DedeUserID=(\d+)/)?.[1] ?? "", name: "", face: "", level: 0 };
  const bar = header.appendChild(el2("div", "lh-band lh-menubar"));
  bar.setAttribute("role", "menubar");
  const menus = bar.appendChild(el2("nav", "lh-menus"));
  let active = null;
  const openFrom = (anchor, items, align = "left", focus = false) => {
    active?.removeAttribute("data-open");
    active = anchor;
    anchor.setAttribute("data-open", "");
    chain.open(items(), anchor, { align, focus, onClose: () => {
      anchor.removeAttribute("data-open");
      if (active === anchor) active = null;
    } });
  };
  const toggleFrom = (anchor, items, align = "left") => {
    if (active === anchor && chain.isOpen) chain.close();
    else openFrom(anchor, items, align);
  };
  const openers = {};
  const menu = (id, label2, key, items) => {
    const button2 = menus.appendChild(el2("button", "lh-menu-title"));
    button2.type = "button";
    button2.append(titled(label2, key));
    button2.setAttribute("data-menu-anchor", "");
    button2.setAttribute("aria-haspopup", "menu");
    button2.addEventListener("click", () => toggleFrom(button2, items));
    button2.addEventListener("pointerenter", () => {
      if (chain.isOpen && active && active !== button2 && active.classList.contains("lh-menu-title")) openFrom(button2, items);
    });
    openers[key.toLowerCase()] = () => openFrom(button2, items, "left", true);
    return button2;
  };
  const brand = bar.appendChild(el2("div", "lh-brand"));
  const fold = bar.appendChild(el2("button", "lh-fold"));
  fold.type = "button";
  const compact = el2("div", "lh-compact");
  compact.setAttribute("role", "toolbar");
  compact.setAttribute("aria-label", "\u7D27\u51D1\u5DE5\u5177\u680F");
  compact.setAttribute("data-bili-blocker-ui", "true");
  const readFolded2 = () => typeof GM_getValue === "function" && GM_getValue((0, import_chunk_CMSEFQFQ.skinStorageKey)(foldKey2), false) === true;
  let folded = readFolded2();
  const paintFold = () => {
    header.toggleAttribute("data-folded", folded);
    fold.title = folded ? "\u5C55\u5F00\u5DE5\u5177\u680F" : "\u6298\u53E0\u5DE5\u5177\u680F";
    fold.setAttribute("aria-label", fold.title);
    fold.setAttribute("aria-expanded", String(!folded));
    compact.hidden = !folded || !(0, import_chunk_CMSEFQFQ.readInterfacePrefs)().compactBar;
  };
  const toggleFold = () => {
    folded = !folded;
    chain.close();
    (0, import_chunk_CMSEFQFQ.sound)(folded ? "minimize" : "restore");
    if (typeof GM_setValue === "function") GM_setValue((0, import_chunk_CMSEFQFQ.skinStorageKey)(foldKey2), folded);
    paintFold();
    header.dispatchEvent(new Event(headerFoldEvent));
  };
  const syncFold = () => {
    const next = readFolded2();
    if (next === folded) return;
    folded = next;
    paintFold();
    header.dispatchEvent(new Event(headerFoldEvent));
  };
  fold.addEventListener("click", toggleFold);
  paintFold();
  window.addEventListener(import_chunk_CMSEFQFQ.interfaceChanged, paintFold, { signal: lifetime.signal });
  window.addEventListener(import_chunk_CMSEFQFQ.skinDriverChanged, syncFold, { signal: lifetime.signal });
  window.addEventListener(import_chunk_CMSEFQFQ.appearanceChanged, syncFold, { signal: lifetime.signal });
  const channels = [
    { label: "\u9996\u9875", href: "https://www.bilibili.com/" },
    "-",
    { label: "\u756A\u5267", href: "https://www.bilibili.com/anime/" },
    { label: "\u76F4\u64AD", href: "https://live.bilibili.com/" },
    { label: "\u6E38\u620F\u4E2D\u5FC3", href: "https://game.bilibili.com/platform" },
    { label: "\u4F1A\u5458\u8D2D", href: "https://show.bilibili.com/platform/home.html?msource=pc_web" },
    { label: "\u6F2B\u753B", href: "https://manga.bilibili.com/" },
    { label: "\u8D5B\u4E8B", href: "https://www.bilibili.com/match/home/" },
    "-",
    { label: "\u5168\u90E8\u5206\u533A", items: () => [
      ["\u52A8\u753B", "douga"],
      ["\u756A\u5267", "anime"],
      ["\u56FD\u521B", "guochuang"],
      ["\u97F3\u4E50", "music"],
      ["\u821E\u8E48", "dance"],
      ["\u6E38\u620F", "game"],
      ["\u77E5\u8BC6", "knowledge"],
      ["\u79D1\u6280", "tech"],
      ["\u8FD0\u52A8", "sports"],
      ["\u6C7D\u8F66", "car"],
      ["\u751F\u6D3B", "life"],
      ["\u7F8E\u98DF", "food"],
      ["\u52A8\u7269\u5708", "animal"],
      ["\u9B3C\u755C", "kichiku"],
      ["\u65F6\u5C1A", "fashion"],
      ["\u8D44\u8BAF", "information"],
      ["\u5A31\u4E50", "ent"],
      ["\u5F71\u89C6", "cinephile"],
      ["\u7EAA\u5F55\u7247", "documentary"],
      ["\u7535\u5F71", "movie"],
      ["\u7535\u89C6\u5267", "tv"]
    ].map(([label2, slug]) => ({ label: label2, href: `https://www.bilibili.com/c/${slug}/` })) },
    "-",
    { label: "\u4E0B\u8F7D\u5BA2\u6237\u7AEF", href: "https://app.bilibili.com/" }
  ];
  menu("channel", "\u9891\u9053", "C", () => channels);
  menu("favorites", "\u6536\u85CF", "A", () => loggedIn ? favorites() : [{ label: "\u767B\u5F55\u540E\u67E5\u770B\u6536\u85CF\u5939", action: openBiliLogin }]);
  menu("view", "\u67E5\u770B", "V", () => {
    const mode = (0, import_chunk_AKDU5LI7.currentPageMode)(), wide = document.documentElement.getAttribute("data-atelier-screen") === "wide";
    const skinLabel = (0, import_chunk_CMSEFQFQ.currentSkinId)() === "aero" ? "Aero" : "Luna";
    return [
      { label: "\u591C\u95F4\u6A21\u5F0F", checked: (0, import_chunk_AKDU5LI7.isNightMode)(), title: loggedIn ? "" : import_chunk_AKDU5LI7.guestNightHint, action: () => {
        void (0, import_chunk_AKDU5LI7.toggleBiliNight)();
      } },
      ...mode ? [{ label: mode.native() ? `${skinLabel} \u9875\u9762` : "\u539F\u751F\u9875\u9762", action: () => mode.setNative(!mode.native()) }] : [],
      ...options.page === "video" ? ["-", { label: "\u5BBD\u5C4F", checked: wide, action: () => document.querySelector(".bpx-player-ctrl-wide")?.click() }] : []
    ];
  });
  menu("tools", "\u5DE5\u5177", "T", () => [
    ...import_chunk_CMSEFQFQ.atelierAreas.map((area) => ({ label: area.label, icon: import_chunk_CMSEFQFQ.atelierIcons[area.id], bold: area.id === "settings", action: () => (0, import_chunk_CMSEFQFQ.openAtelier)(area.id) })),
    "-",
    { label: "\u4E34\u65F6\u663E\u793A\u88AB\u5C4F\u853D\u9879", checked: (0, import_chunk_ZFC6WNI5.isShowingBlocked)(), action: import_chunk_ZFC6WNI5.toggleBlockedVisibility }
  ]);
  async function favorites() {
    const groups = await read2(`${api}/x/v3/fav/folder/list4navigate`);
    const folders = (Array.isArray(groups) ? groups : []).flatMap((group) => Array.isArray(group?.mediaListResponse?.list) ? group.mediaListResponse.list : []);
    return [
      { label: "\u6253\u5F00\u6211\u7684\u6536\u85CF\u5939", icon: import_chunk_CMSEFQFQ.ie_favorites_16_default, href: `https://space.bilibili.com/${me.mid}/favlist` },
      "-",
      ...folders.slice(0, 30).map((folder) => ({
        label: String(folder?.title ?? ""),
        icon: (0, import_chunk_A4RQWBVQ.skinFolderImage)(16),
        note: String(Number(folder?.media_count) || 0),
        items: () => folderItems(Number(folder?.id), Number(folder?.media_count) || 0)
      }))
    ];
  }
  async function folderItems(id, total) {
    const data = await read2(`${api}/x/v3/fav/resource/list4navigate?platform=web&media_id=${id}`);
    const medias = Array.isArray(data?.medias) ? data.medias : Array.isArray(data) ? data : [];
    return [
      ...medias.slice(0, 10).map((media) => ({ label: String(media?.title ?? ""), icon: video(), href: media?.bvid ? `https://www.bilibili.com/video/${media.bvid}/` : String(media?.link ?? `https://www.bilibili.com/`) })),
      "-",
      { label: `\u6253\u5F00\u8FD9\u4E2A\u6536\u85CF\u5939\uFF08\u5171 ${total} \u4E2A\uFF09`, href: `https://space.bilibili.com/${me.mid}/favlist?fid=${id}` }
    ];
  }
  const toolbar = header.appendChild(el2("div", "lh-band lh-toolbar xp-toolbar"));
  toolbar.setAttribute("role", "toolbar");
  toolbar.setAttribute("aria-label", "\u6807\u51C6\u6309\u94AE");
  const label = (text) => el2("span", "lh-tool-label", text);
  const button = (icon, text, action, showText = true) => {
    const control = toolbar.appendChild(el2("button", "xp-tool lh-tool"));
    control.type = "button";
    control.append(image(icon));
    if (showText) control.append(label(text));
    else control.title = text;
    control.setAttribute("aria-label", text);
    control.addEventListener("click", action);
    return control;
  };
  const link2 = (icon, text, href) => {
    const control = toolbar.appendChild(el2("a", "xp-tool lh-tool"));
    control.href = href;
    control.target = "_blank";
    control.rel = "noopener noreferrer";
    control.append(image(icon), label(text));
    return control;
  };
  const split = (main, text, items, parent = toolbar) => {
    const arrow = parent.appendChild(el2("button", "xp-tool lh-split"));
    arrow.type = "button";
    arrow.setAttribute("aria-label", `${text}\u5217\u8868`);
    arrow.setAttribute("data-menu-anchor", "");
    arrow.append(el2("span", "lh-drop"));
    arrow.addEventListener("click", () => {
      if (!loggedIn) {
        openBiliLogin();
        return;
      }
      toggleFrom(arrow, items);
    });
    main.classList.add("lh-split-main");
  };
  const separator = (parent = toolbar) => parent.appendChild(el2("span", "xp-tool-separator"));
  button(import_chunk_CMSEFQFQ.ie_back_default, "\u540E\u9000", () => history.back());
  button(import_chunk_CMSEFQFQ.ie_forward_default, "\u524D\u8FDB", () => history.forward(), false);
  separator();
  link2(import_chunk_CMSEFQFQ.ie_home_default, "\u9996\u9875", "https://www.bilibili.com/");
  const dynamic = link2(import_chunk_CMSEFQFQ.ie_media_default, "\u52A8\u6001", "https://t.bilibili.com/");
  const openMessages = (anchor) => {
    if (!loggedIn) {
      openBiliLogin();
      return;
    }
    toggleFrom(anchor, () => refreshCounts(true).then(messageItems, messageItems));
  };
  const messages = button(import_chunk_CMSEFQFQ.ie_mail_default, "\u6D88\u606F", () => openMessages(messages));
  messages.setAttribute("data-menu-anchor", "");
  messages.setAttribute("aria-haspopup", "menu");
  split(link2(import_chunk_CMSEFQFQ.ie_history_default, "\u5386\u53F2", "https://www.bilibili.com/history"), "\u5386\u53F2", historyItems);
  split(link2(import_chunk_CMSEFQFQ.ie_notes_default, "\u7A0D\u540E\u518D\u770B", "https://www.bilibili.com/watchlater/#/list"), "\u7A0D\u540E\u518D\u770B", laterItems);
  separator();
  link2(import_chunk_CMSEFQFQ.ie_new_window_default, "\u6295\u7A3F", "https://member.bilibili.com/platform/upload/video/frame");
  const resetLayout = async () => {
    const layout2 = currentPageLayout();
    if (!layout2 || layout2.isDefault()) return;
    if (await (0, import_chunk_AKDU5LI7.atelierDialog)({ title: "\u91CD\u7F6E\u5E03\u5C40", message: "\u8981\u628A\u8FD9\u4E9B\u7A97\u53E3\u5728\u8FD9\u5757\u5C4F\u5E55\u4E0A\u7684\u5927\u5C0F\u90FD\u6062\u590D\u6210\u9ED8\u8BA4\u503C\u5417\uFF1F", confirmLabel: "\u662F", cancelLabel: "\u5426" }) === null) return;
    layout2.reset();
  };
  const resets = [];
  resets.push([separator(), button(import_chunk_CMSEFQFQ.views_default, "\u91CD\u7F6E\u5E03\u5C40", resetLayout)]);
  const mini = (control, icon, text) => {
    control.classList.add("xp-tool", "lh-tool", "lh-mini");
    const head = control.appendChild(el2("span", "lh-mini-head"));
    head.append(image(icon, 24));
    control.append(el2("span", "lh-mini-label", text));
    control.title = text;
    control.setAttribute("aria-label", text);
    return compact.appendChild(control);
  };
  const miniLink = (icon, text, href) => {
    const control = mini(el2("a"), icon, text);
    control.href = href;
    control.target = "_blank";
    control.rel = "noopener noreferrer";
    return control;
  };
  const miniButton = (icon, text, action) => {
    const control = mini(el2("button"), icon, text);
    control.type = "button";
    control.addEventListener("click", action);
    return control;
  };
  miniLink(import_chunk_CMSEFQFQ.ie_home_default, "\u9996\u9875", "https://www.bilibili.com/");
  const miniDynamic = miniLink(import_chunk_CMSEFQFQ.ie_media_default, "\u52A8\u6001", "https://t.bilibili.com/");
  const miniMessages = miniButton(import_chunk_CMSEFQFQ.ie_mail_default, "\u6D88\u606F", () => openMessages(miniMessages));
  miniMessages.setAttribute("data-menu-anchor", "");
  miniMessages.setAttribute("aria-haspopup", "menu");
  split(miniLink(import_chunk_CMSEFQFQ.ie_history_default, "\u5386\u53F2", "https://www.bilibili.com/history"), "\u5386\u53F2", historyItems, compact);
  split(miniLink(import_chunk_CMSEFQFQ.ie_notes_default, "\u7A0D\u540E\u518D\u770B", "https://www.bilibili.com/watchlater/#/list"), "\u7A0D\u540E\u518D\u770B", laterItems, compact);
  resets.push([separator(compact), miniButton(import_chunk_CMSEFQFQ.views_default, "\u91CD\u7F6E\u5E03\u5C40", resetLayout)]);
  const paintReset = () => {
    const layout2 = currentPageLayout();
    for (const [line, reset] of resets) {
      line.hidden = reset.hidden = !layout2;
      reset.disabled = !layout2 || layout2.isDefault();
    }
  };
  paintReset();
  window.addEventListener(pageLayoutChanged, paintReset, { signal: lifetime.signal });
  let unread = unreadBadge(null, null, null);
  const entry = (label2, kind, href) => {
    const { count, dot } = unread.entries[kind];
    return { label: label2, href, ...dot ? { bold: count > 0 } : { count } };
  };
  function messageItems() {
    return [
      entry("\u56DE\u590D\u6211\u7684", "reply", "https://message.bilibili.com/#/reply"),
      entry("@ \u6211\u7684", "at", "https://message.bilibili.com/#/at"),
      entry("\u6536\u5230\u7684\u8D5E", "like", "https://message.bilibili.com/#/love"),
      entry("\u7CFB\u7EDF\u901A\u77E5", "system", "https://message.bilibili.com/#/system"),
      entry("\u6211\u7684\u6D88\u606F", "whisper", "https://message.bilibili.com/#/whisper"),
      "-",
      { label: "\u6253\u5F00\u6D88\u606F\u4E2D\u5FC3", href: "https://message.bilibili.com/" }
    ];
  }
  async function historyItems() {
    const data = await read2(`${api}/x/web-interface/history/cursor?ps=10&type=archive`);
    const list2 = Array.isArray(data?.list) ? data.list : [];
    return [
      ...list2.slice(0, 10).map((item) => {
        const bvid = item?.history?.bvid, page = Number(item?.history?.page) || 1;
        const href = typeof item?.uri === "string" && /^https?:\/\//.test(item.uri) ? item.uri : bvid ? `https://www.bilibili.com/video/${bvid}/${page > 1 ? `?p=${page}` : ""}` : "https://www.bilibili.com/history";
        return { label: String(item?.title ?? ""), icon: video(), note: when(item?.view_at), href };
      }),
      ...list2.length ? ["-"] : [],
      { label: "\u67E5\u770B\u5168\u90E8\u5386\u53F2\u8BB0\u5F55", href: "https://www.bilibili.com/history" }
    ];
  }
  async function laterItems() {
    const data = await read2(`${api}/x/v2/history/toview/web`);
    const list2 = Array.isArray(data?.list) ? data.list : [], total = Number(data?.count) || list2.length;
    return [
      ...list2.slice(0, 10).map((item) => ({ label: String(item?.title ?? ""), icon: video(), href: `https://www.bilibili.com/list/watchlater?bvid=${encodeURIComponent(String(item?.bvid ?? ""))}&oid=${Number(item?.aid) || ""}` })),
      ...list2.length ? ["-"] : [],
      { label: `\u67E5\u770B\u5168\u90E8\u7A0D\u540E\u518D\u770B\uFF08\u5171 ${total} \u4E2A\uFF09`, href: "https://www.bilibili.com/watchlater/#/list" }
    ];
  }
  const paintCount = (control, text, count, dot = false) => {
    const target = control.querySelector(".lh-tool-label");
    target.replaceChildren(text);
    target.classList.toggle("lh-bold", count > 0 || dot);
    if (count > 0 && !dot) target.append(el2("span", "lh-count", ` (${count > 99 ? "99+" : count})`));
  };
  const paintMini = (control, text, count, dot, unit, some) => {
    control.querySelector(".lh-count")?.remove();
    const news = dot ? "\u2022" : count > 0 ? count > 99 ? "99+" : String(count) : "";
    if (news) (control.querySelector(".lh-mini-head") ?? control).append(el2("span", "lh-count", news));
    control.querySelector(".lh-mini-label")?.classList.toggle("lh-bold", count > 0 || dot);
    const tip = dot ? `${text}\uFF08${some}\uFF09` : count > 0 ? `${text}\uFF08${count} ${unit}\uFF09` : text;
    control.title = tip;
    control.setAttribute("aria-label", tip);
  };
  const address = header.appendChild(el2("form", "lh-band lh-address"));
  address.setAttribute("role", "search");
  const fieldLabel = address.appendChild(el2("label", "lh-address-label"));
  fieldLabel.append(titled("\u641C\u7D22", "D"));
  const combo = address.appendChild(el2("div", "lh-combo"));
  const field = combo.appendChild(el2("input", "lh-search"));
  field.type = "search";
  field.name = "keyword";
  field.autocomplete = "off";
  field.placeholder = "\u641C\u7D22\u89C6\u9891\u3001UP \u4E3B\u6216\u756A\u5267";
  field.id = `lh-search-${crypto.randomUUID()}`;
  fieldLabel.htmlFor = field.id;
  const dropdown = combo.appendChild(el2("button", "lh-combo-button"));
  dropdown.type = "button";
  dropdown.tabIndex = -1;
  dropdown.setAttribute("aria-label", "\u641C\u7D22\u5EFA\u8BAE");
  const go = address.appendChild(el2("button", "xp-tool lh-go"));
  go.type = "submit";
  go.append(image(import_chunk_CMSEFQFQ.ie_go_16_default, 16), el2("span", "", "\u8F6C\u5230"));
  const list = el2("div", "lh-autocomplete");
  list.hidden = true;
  list.setAttribute("role", "listbox");
  header.append(list);
  let suggestions = [], pick = -1, ticket = 0, suggestTimer = 0;
  const search = (keyword) => {
    hideList();
    newTab(keyword.trim() ? `https://search.bilibili.com/all?keyword=${encodeURIComponent(keyword.trim())}` : "https://search.bilibili.com/");
  };
  address.addEventListener("submit", (event) => {
    event.preventDefault();
    (0, import_chunk_CMSEFQFQ.sound)("click");
    search(pick >= 0 ? suggestions[pick] : field.value);
  });
  const hideList = () => {
    list.hidden = true;
    pick = -1;
  };
  const showList = () => {
    list.replaceChildren(...suggestions.map((text, index) => {
      const row = el2("div", index === pick ? "lh-suggest lh-hot" : "lh-suggest", text);
      row.setAttribute("role", "option");
      row.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        field.value = text;
        search(text);
      });
      return row;
    }));
    list.hidden = !suggestions.length;
    const rect = combo.getBoundingClientRect();
    (0, import_chunk_CMSEFQFQ.placeFixed)(list, { left: rect.left, top: rect.bottom, width: rect.width });
  };
  const suggest = () => {
    const term = field.value.trim(), mine = ++ticket;
    if (!term) {
      suggestions = [];
      hideList();
      return;
    }
    read2(`${api}/x/web-interface/suggest?term=${encodeURIComponent(term)}&main_ver=v1`).then((data) => {
      if (mine !== ticket) return;
      suggestions = (Array.isArray(data?.result?.tag) ? data.result.tag : []).map((tag) => String(tag?.value ?? "")).filter(Boolean).slice(0, 10);
      pick = -1;
      showList();
    }, () => {
      if (mine === ticket) hideList();
    });
  };
  field.addEventListener("input", () => {
    window.clearTimeout(suggestTimer);
    suggestTimer = window.setTimeout(suggest, 150);
  });
  field.addEventListener("keydown", (event) => {
    if (list.hidden || !suggestions.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = pick + (event.key === "ArrowUp" ? -1 : 1);
      pick = next >= suggestions.length ? -1 : next < -1 ? suggestions.length - 1 : next;
      showList();
    } else if (event.key === "Escape") {
      event.preventDefault();
      hideList();
    }
  });
  field.addEventListener("blur", () => window.setTimeout(hideList, 100));
  dropdown.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    if (list.hidden) {
      field.focus();
      suggest();
    } else hideList();
  });
  go.addEventListener("pointerdown", () => hideList());
  function paintBrand() {
    brand.replaceChildren();
    if (!loggedIn) {
      const login = brand.appendChild(el2("button", "xp-button lh-login", "\u767B\u5F55"));
      login.type = "button";
      login.addEventListener("click", () => {
        (0, import_chunk_CMSEFQFQ.sound)("click");
        openBiliLogin();
      });
      brand.classList.add("lh-brand-guest");
      return;
    }
    const face = brand.appendChild(el2("button", "lh-face-button"));
    face.type = "button";
    face.title = me.name || "\u6211\u7684\u8D26\u53F7";
    face.setAttribute("aria-label", "\u8D26\u53F7\u83DC\u5355");
    face.setAttribute("data-menu-anchor", "");
    const picture = face.appendChild(el2("img", "lh-face"));
    picture.alt = "";
    picture.referrerPolicy = "no-referrer";
    if (me.face) picture.src = me.face.replace(/^http:/, "https:") + (/hdslb\.com\//.test(me.face) && !me.face.includes("@") ? "@48w_48h_1c.webp" : "");
    face.addEventListener("click", () => toggleFrom(face, () => [
      { label: me.name || "\u6211\u7684\u8D26\u53F7", bold: true, note: me.level ? `Lv${me.level}` : "", href: `https://space.bilibili.com/${me.mid}` },
      "-",
      { label: "\u4E2A\u4EBA\u7A7A\u95F4", href: `https://space.bilibili.com/${me.mid}` },
      { label: "\u6295\u7A3F\u7BA1\u7406", href: "https://member.bilibili.com/platform/upload-manager/article" },
      { label: "\u6211\u7684\u6536\u85CF", href: `https://space.bilibili.com/${me.mid}/favlist` },
      { label: "B\u5E01\u94B1\u5305", href: "https://pay.bilibili.com/pay-v2-web/bcoin_index" },
      { label: "\u8D26\u53F7\u8BBE\u7F6E", href: "https://account.bilibili.com/account/home" }
    ], "right"));
  }
  paintBrand();
  header.addEventListener("keydown", (event) => {
    if (!event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key.toLowerCase();
    if (key === "d") {
      event.preventDefault();
      field.focus();
      field.select();
      return;
    }
    if (openers[key]) {
      event.preventDefault();
      openers[key]();
    }
  });
  let lastCounts = 0;
  async function refreshCounts(force = false) {
    if (!loggedIn || !force && Date.now() - lastCounts < 6e4) return;
    lastCounts = Date.now();
    const seen = dynamicOffsets(document.cookie, me.mid);
    const [setting, feed, single, entrance] = await Promise.allSettled([
      read2(`${vc}/link_setting/v1/link_setting/get?build=0&mobi_app=web&msg_notify=1&show_unfollowed_msg=1`),
      read2(`${vc}/x/im/web/msgfeed/unread?build=0&mobi_app=web`),
      read2(`${vc}/session_svr/v1/session_svr/single_unread?build=0&mobi_app=web&unread_type=0`),
      read2(`${api}/x/web-interface/dynamic/entrance?alltype_offset=${encodeURIComponent(seen.all)}&video_offset=${encodeURIComponent(seen.video)}&article_offset=${encodeURIComponent(seen.article)}`)
    ]);
    if (feed.status === "fulfilled" && single.status === "fulfilled") {
      unread = unreadBadge(feed.value, single.value, setting.status === "fulfilled" ? setting.value : null);
      paintCount(messages, "\u6D88\u606F", unread.count, unread.dot);
      paintMini(miniMessages, "\u6D88\u606F", unread.count, unread.dot, "\u6761\u672A\u8BFB", "\u6709\u672A\u8BFB");
    }
    if (entrance.status === "fulfilled") {
      const count = Math.max(0, Number(entrance.value?.update_info?.item?.count) || 0);
      paintCount(dynamic, "\u52A8\u6001", count, seen.first && count > 0);
      paintMini(miniDynamic, "\u52A8\u6001", count, seen.first && count > 0, "\u6761\u66F4\u65B0", "\u6709\u66F4\u65B0");
    }
  }
  async function loadAccount() {
    if (!loggedIn) return;
    try {
      const data = await read2(`${api}/x/web-interface/nav`);
      if (data?.isLogin) {
        me = { mid: String(data.mid ?? me.mid), name: String(data.uname ?? ""), face: String(data.face ?? ""), level: Number(data.level_info?.current_level) || 0 };
        paintBrand();
      }
    } catch {
    }
  }
  void loadAccount();
  void refreshCounts(true);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") void refreshCounts();
  }, { signal: lifetime.signal });
  const interval = window.setInterval(() => {
    if (document.visibilityState === "visible") void refreshCounts();
  }, 6e4);
  return { element: header, compact, close: () => {
    lifetime.abort();
    window.clearInterval(interval);
    window.clearTimeout(suggestTimer);
    chain.close();
    hideList();
  } };
}
function startHeaderBridge() {
  const relay = startPageRelay("header", import_chunk_AKDU5LI7.endpoints.header);
  return async (url) => {
    const stop = new AbortController(), timer = window.setTimeout(() => stop.abort(), 1e4);
    try {
      const body = await relay.read(url, stop.signal);
      if (body?.code !== 0) throw new Error(typeof body?.message === "string" && body.message ? body.message : "\u8BFB\u53D6\u5931\u8D25");
      return body.data;
    } catch (error) {
      throw stop.signal.aborted ? new Error("\u8BFB\u53D6\u8D85\u65F6") : error;
    } finally {
      window.clearTimeout(timer);
    }
  };
}
var aeroNavArrow = (path) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14'><path d='${path}' fill='#fff' stroke='#0a3566' stroke-opacity='.55' stroke-width='.6'/></svg>`)}")`;
var aeroBackGlyph = aeroNavArrow("M11.5 6H5.6l2.4-2.5L6.8 2.3 2.2 7l4.6 4.7 1.2-1.2L5.6 8h5.9z");
var aeroForwardGlyph = aeroNavArrow("M2.5 6h5.9L6 3.5l1.2-1.2L11.8 7l-4.6 4.7L6 10.5 8.4 8H2.5z");
var aeroFoldChevron = (path) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='12' height='10' viewBox='0 0 12 10'><path d='${path}' fill='none' stroke='#000' stroke-opacity='.45' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/><path d='${path}' fill='none' stroke='#fff' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/></svg>`)}")`;
var aeroFoldUp = aeroFoldChevron("M2.5 6.8L6 3.3 9.5 6.8");
var aeroFoldDown = aeroFoldChevron("M2.5 3.3L6 6.8 9.5 3.3");
var lunaHeaderCss = `
.lh{position:fixed;top:0;left:0;right:0;z-index:1002;display:flex;flex-direction:column;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink);text-align:left;background:var(--xp-face);border-bottom:1px solid var(--xp-shadow3d);box-shadow:0 1px var(--xp-light3d),0 2px 3px #0002;user-select:none}
.lh *{box-sizing:border-box}
.lh [hidden]{display:none!important}
.lh-band{display:flex;align-items:center;min-width:0;margin:0;border-top:1px solid var(--xp-light3d);border-bottom:1px solid var(--xp-shadow3d)}
.lh-band:first-child{border-top:0}
.lh-menubar{height:22px;padding:0 0 0 2px}
.lh-menus{display:flex;align-items:center;flex:1;min-width:0}
.lh-menu-title{${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink);height:20px;padding:0 7px;margin:0;border:0;border-radius:0;background:transparent;cursor:default}
.lh-menu-title:hover,.lh-menu-title[data-open]{background:var(--xp-highlight);color:var(--xp-highlight-ink)}
.lh u{text-decoration:underline}
/* The fold button: Luna's scroll bar arrows, up to fold, down to unfold. */
.lh-fold{flex:none;align-self:center;width:var(--xp-arrow-w,17px);height:var(--xp-arrow-h,17px);margin:0 4px;padding:0;border:0;background:var(--xp-arrow-0) center/100% 100% no-repeat;image-rendering:pixelated;cursor:default}
.lh-fold:hover{background-image:var(--xp-arrow-1)}.lh-fold:active{background-image:var(--xp-arrow-2)}
/* Folded, nothing of the header shows but the button, floating where it
   was: the menu bar keeps its place unseen, and lets the pointer through. */
.lh[data-folded]{visibility:hidden}
.lh[data-folded]>:is(.lh-toolbar,.lh-address),.lh[data-folded] .lh-autocomplete{display:none!important}
.lh[data-folded] .lh-fold{visibility:visible;background-image:var(--xp-arrow-4)}.lh[data-folded] .lh-fold:hover{background-image:var(--xp-arrow-5)}.lh[data-folded] .lh-fold:active{background-image:var(--xp-arrow-6)}
html:is([data-atelier-screen=web],[data-atelier-screen=full]) .lh{visibility:hidden!important;pointer-events:none!important;--xp-crisp:none}
html:is([data-atelier-screen=web],[data-atelier-screen=full]) .lh[data-folded] .lh-fold{visibility:hidden}
/* Menus opened from the compact bar show though the folded header does not. */
.lh[data-folded] .lh-pop{visibility:visible}
/* The compact bar (header.ts, part 4) at the top of the page's right column:
   a left-aligned XP toolbar band, sticky at the column's top. Shows 24px icons
   with full labels stacked underneath when wide enough, and falls back to spacious
   icon-only buttons in narrow sidebars via container queries. */
.lh-compact{position:sticky;top:0;z-index:3;container-type:inline-size;box-sizing:border-box;display:flex;flex-wrap:nowrap;align-items:stretch;gap:6px;min-width:0;margin:0 0 8px;padding:3px 5px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink);text-align:left;letter-spacing:normal;background:var(--xp-face);border:1px solid;border-color:var(--xp-light3d) var(--xp-shadow3d) var(--xp-shadow3d) var(--xp-light3d);border-radius:0;box-shadow:none;pointer-events:auto;user-select:none}
.lh-compact::-webkit-scrollbar{display:none}
.lh-compact *{box-sizing:border-box}
.lh-compact [hidden],.lh-compact[hidden],html:is([data-atelier-screen=web],[data-atelier-screen=full]) .lh-compact{display:none!important}
.lh-compact .lh-mini{flex:none;flex-direction:column;justify-content:center;gap:2px;min-height:42px;padding:3px 5px}
.lh-compact .lh-mini-head{display:inline-flex;align-items:center;justify-content:center;gap:2px}
.lh-compact .lh-mini-label{white-space:nowrap}
.lh-compact .lh-split{flex:none;align-self:stretch;min-height:28px;padding:0 3px;margin-left:-7px}
.lh-compact .lh-split-main{padding-right:3px}
.lh-compact .xp-tool-separator{margin:2px 0}
@container (max-width:344px){.lh-compact .lh-mini{min-height:30px;padding:2px 5px}.lh-compact .lh-mini-label{display:none}}
@container (max-width:260px){.lh-compact .lh-mini{padding:2px 3px}}
.lh-brand{flex:none;align-self:stretch;display:flex;align-items:center;justify-content:center;width:42px;border-left:1px solid var(--xp-shadow3d);border-right:1px solid var(--xp-light3d);box-shadow:inset 1px 0 var(--xp-light3d),inset -1px 0 var(--xp-shadow3d);background:var(--xp-window)}
.lh-brand-guest{width:auto;padding:0 3px;background:var(--xp-face)}
.lh-face-button{display:flex;align-items:center;justify-content:center;width:100%;height:100%;padding:0;margin:0;border:0;background:transparent;cursor:default}
.lh-face-button[data-open]{background:var(--xp-highlight)}
.lh-face{display:block;width:20px;height:20px;border:1px solid var(--xp-edge);object-fit:cover;background:var(--xp-face)}
.lh-login{min-height:19px!important;padding:0 6px!important}
.lh-toolbar{gap:1px;padding:2px 4px;border-width:1px 0;flex-wrap:nowrap;overflow:hidden}
.lh-tool{gap:4px;min-height:36px;padding:2px 6px 2px 4px;color:var(--xp-ink)!important;text-decoration:none!important}
.lh-tool:disabled{color:var(--xp-graytext)!important}
.lh-tool:disabled .lh-icon{filter:grayscale(1);opacity:.5}
.lh-tool[data-open],.lh-split[data-open]{border-image-source:var(--xp-tool-2)}
.lh-split-main{padding-right:4px}
.lh-split{min-height:36px;padding:0 3px;margin-left:-1px}
.lh-icon{flex:none;image-rendering:pixelated}
.lh-bold{font-weight:bold}
.lh-count{color:var(--xp-task-link);font-weight:bold}
.lh-drop{display:block;width:0;height:0;border:3px solid transparent;border-top-color:currentColor;border-bottom:0}
.lh-address{gap:4px;height:26px;padding:0 4px}
.lh-address-label{flex:none;padding:0 2px 0 3px;color:var(--xp-muted)}
.lh-combo{position:relative;flex:1;min-width:0;display:flex;height:21px;background:var(--xp-window);border:1px solid var(--xp-edge)}
.lh-search{flex:1;min-width:0;height:19px;padding:0 3px;margin:0;border:0;border-radius:0;outline:0;background:transparent;box-shadow:none;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)}
.lh-search::-webkit-search-cancel-button{display:none}
.lh-search::placeholder{color:var(--xp-graytext)}
.lh-combo-button{flex:none;width:var(--xp-combo-w,15px);height:19px;padding:0;margin:0;border:0;background:var(--xp-combo-0) center/100% 100% no-repeat;image-rendering:pixelated;cursor:default}
.lh-combo-button:hover{background-image:var(--xp-combo-1)}
.lh-go{gap:3px;min-height:21px;padding:0 6px 0 3px}
.lh-pop{position:fixed;z-index:1003;min-width:180px;max-height:calc(100vh - 8px);overflow:auto}
.lh-item{gap:4px!important;padding-right:10px!important;text-decoration:none!important}
a.lh-item{color:var(--xp-ink)}
.lh-item[data-open]{background:var(--xp-highlight);color:var(--xp-highlight-ink)}
.lh-item[aria-disabled=true]{color:var(--xp-graytext)!important;background:transparent!important}
.lh-check{flex:none;width:12px;text-align:center}
.lh-item-icon{flex:none;display:inline-flex;width:16px;height:16px}.lh-item-icon img{width:16px;height:16px;image-rendering:pixelated}
.lh-item-label{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:300px}
.lh-item .lh-count{margin-left:6px}
.lh-item-note{flex:none;margin-left:18px;color:var(--xp-muted)}
.lh-item:is(:hover,:focus,[data-open]) :is(.lh-count,.lh-item-note){color:inherit}
.lh-sub{flex:none;width:0;height:0;margin-left:12px;border:4px solid transparent;border-left-color:currentColor;border-right:0}
.lh-autocomplete{position:fixed;z-index:1003;background:var(--xp-window);border:1px solid var(--xp-ink);box-shadow:2px 2px 2px #0005}
.lh-suggest{padding:1px 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:default}
.lh-suggest:hover,.lh-hot{background:var(--xp-highlight);color:var(--xp-highlight-ink)}
html[data-atelier-skin=aero] .lh{background:var(--xp-aero-glass);border-bottom-color:var(--xp-aero-glass-border);box-shadow:inset 0 -1px 0 var(--xp-aero-glass-inner),0 3px 12px rgba(0,0,0,0.2)}
html[data-atelier-skin=aero] .lh-band{border-top-color:rgba(255,255,255,0.24);border-bottom-color:rgba(0,0,0,0.14)}
html[data-atelier-skin=aero] .lh-menubar{color:var(--xp-caption-ink);text-shadow:var(--xp-aero-glass-glow)}
html[data-atelier-skin=aero] .lh-fold{width:22px;height:18px;margin:0 5px;border:1px solid rgba(255,255,255,0.28);border-radius:3px;background:${aeroFoldUp} center/12px 10px no-repeat,linear-gradient(180deg,rgba(255,255,255,0.28) 0%,rgba(255,255,255,0.10) 48%,rgba(0,0,0,0.06) 50%,rgba(255,255,255,0.14) 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,0.45),0 1px 2px rgba(0,0,0,0.18);image-rendering:auto;transition:background-color .15s ease,border-color .15s ease,box-shadow .15s ease}
html[data-atelier-skin=aero] .lh-fold:hover{background-image:${aeroFoldUp},linear-gradient(180deg,rgba(155,220,255,0.58) 0%,rgba(70,165,245,0.42) 48%,rgba(25,115,210,0.46) 50%,rgba(85,180,255,0.48) 100%);border-color:rgba(160,224,255,0.88);box-shadow:inset 0 1px 0 rgba(255,255,255,0.75),0 0 6px rgba(72,185,255,0.7)}
html[data-atelier-skin=aero] .lh-fold:active{background-image:${aeroFoldUp},linear-gradient(180deg,rgba(40,120,205,0.65) 0%,rgba(22,88,168,0.62) 50%,rgba(42,124,210,0.64) 100%);border-color:rgba(120,195,255,0.85);box-shadow:inset 0 1px 2px rgba(0,0,0,0.35)}
html[data-atelier-skin=aero] .lh[data-folded] .lh-fold{background-color:var(--xp-aero-glass);background-image:${aeroFoldDown},linear-gradient(180deg,rgba(255,255,255,0.28) 0%,rgba(255,255,255,0.08) 48%,rgba(0,0,0,0.06) 50%,rgba(255,255,255,0.12) 100%);border-color:var(--xp-aero-glass-border);box-shadow:inset 0 1px 0 var(--xp-aero-glass-inner),0 2px 8px rgba(0,0,0,0.34)}
html[data-atelier-skin=aero] .lh[data-folded] .lh-fold:hover{background-image:${aeroFoldDown},linear-gradient(180deg,rgba(155,220,255,0.58) 0%,rgba(70,165,245,0.42) 48%,rgba(25,115,210,0.46) 50%,rgba(85,180,255,0.48) 100%);border-color:rgba(160,224,255,0.88);box-shadow:inset 0 1px 0 rgba(255,255,255,0.75),0 0 6px rgba(72,185,255,0.7)}
html[data-atelier-skin=aero] .lh[data-folded] .lh-fold:active{background-image:${aeroFoldDown},linear-gradient(180deg,rgba(40,120,205,0.65) 0%,rgba(22,88,168,0.62) 50%,rgba(42,124,210,0.64) 100%)}
html[data-atelier-skin=aero] .lh-menu-title{color:inherit;border-radius:3px;transition:background-color .15s ease}
html[data-atelier-skin=aero] .lh-menu-title:hover,html[data-atelier-skin=aero] .lh-menu-title[data-open]{background:var(--xp-aero-nav-selected);color:var(--xp-ink);text-shadow:none}
html[data-atelier-skin=aero] .lh-brand{border-radius:3px;background:rgba(255,255,255,0.18);border-color:rgba(255,255,255,0.28);box-shadow:none}
html[data-atelier-skin=aero] .lh-face{border-radius:2px;border-color:rgba(255,255,255,0.65)}
html[data-atelier-skin=aero] .lh-toolbar{background:var(--xp-aero-bar-bg);gap:2px;padding:3px 6px}
html[data-atelier-skin=aero] .lh-tool{min-height:30px;padding:2px 8px 2px 6px;border-radius:3px}
html[data-atelier-skin=aero] .lh-split{min-height:30px;border-radius:0 3px 3px 0}
html[data-atelier-skin=aero] .lh-toolbar>.lh-tool:is([aria-label="\u540E\u9000"],[aria-label="\u524D\u8FDB"]){width:27px;min-width:27px;height:27px;min-height:27px;padding:0;border:0;border-radius:50%;background:0 0/108px 27px no-repeat;box-shadow:none;transition:none}
html[data-atelier-skin=aero] .lh-toolbar>.lh-tool[aria-label="\u540E\u9000"]{background-image:var(--aero-nav-back,${aeroBackGlyph})}
html[data-atelier-skin=aero] .lh-toolbar>.lh-tool[aria-label="\u524D\u8FDB"]{background-image:var(--aero-nav-forward,${aeroForwardGlyph})}
html[data-atelier-skin=aero] .lh-toolbar>.lh-tool:is([aria-label="\u540E\u9000"],[aria-label="\u524D\u8FDB"]):hover{background-position:-27px 0}
html[data-atelier-skin=aero] .lh-toolbar>.lh-tool:is([aria-label="\u540E\u9000"],[aria-label="\u524D\u8FDB"]):active{background-position:-54px 0}
html[data-atelier-skin=aero] .lh-toolbar>.lh-tool:is([aria-label="\u540E\u9000"],[aria-label="\u524D\u8FDB"]):disabled{background-position:-81px 0}
html[data-atelier-skin=aero] .lh-toolbar>.lh-tool:is([aria-label="\u540E\u9000"],[aria-label="\u524D\u8FDB"])>*{display:none}
html[data-atelier-skin=aero] .lh-address{height:28px;padding:0 6px;background:var(--xp-aero-glass);color:var(--xp-caption-ink)}
html[data-atelier-skin=aero] .lh-address-label{color:inherit;text-shadow:var(--xp-aero-glass-glow)}
html[data-atelier-skin=aero] .lh-combo{height:22px;border-radius:3px;border-color:rgba(20,44,74,0.52);background:color-mix(in srgb,var(--xp-window) 90%,transparent);box-shadow:inset 0 1px 2px rgba(0,0,0,0.12),0 1px 0 rgba(255,255,255,0.45)}
html[data-atelier-skin=aero] .lh-combo:focus-within{border-color:var(--xp-highlight);background:var(--xp-window);box-shadow:0 0 5px rgba(72,176,255,0.75)}
html[data-atelier-skin=aero] .lh-go{color:var(--xp-caption-ink)!important;text-shadow:var(--xp-aero-glass-glow)}
html[data-atelier-skin=aero] .lh-go:hover{color:var(--xp-ink)!important;text-shadow:none}
html[data-atelier-skin=aero] .lh-autocomplete{border-radius:3px;border-color:var(--xp-edge);box-shadow:0 4px 14px rgba(0,0,0,0.26)}
html[data-atelier-skin=aero] .lh-compact{border-radius:5px;background:var(--xp-aero-bar-bg);border-color:var(--xp-edge);box-shadow:0 2px 8px rgba(0,0,0,0.14)}
html[data-atelier-skin=aero][data-atelier-dpi-mode=fractional] :is(.lh-icon,.lh-item-icon img,.lh-fold,.lh-combo-button,.lh-toolbar>.lh-tool:is([aria-label="\u540E\u9000"],[aria-label="\u524D\u8FDB"])){image-rendering:auto}
html[data-atelier-skin=aero][data-atelier-dpi-mode=integer] .lh-toolbar>.lh-tool:is([aria-label="\u540E\u9000"],[aria-label="\u524D\u8FDB"]){image-rendering:pixelated}
`;
var giveUpMs = 1e4;
var current = null;
var compactBar = () => current?.compact ?? null;
function dockCompactBar(column) {
  const bar = current?.compact;
  if (!bar || !column || column.firstElementChild === bar) return;
  column.prepend(bar);
}
var read = null;
function mountLunaHeader(page) {
  if (current) return;
  (0, import_chunk_AKDU5LI7.prepareLunaHeader)();
  (0, import_chunk_CMSEFQFQ.zoomWholePage)();
  const root = document.documentElement;
  const fail = (error) => {
    current?.element.remove();
    current?.compact.remove();
    current = null;
    (0, import_chunk_CMSEFQFQ.zoomWholePage)(false);
    root.removeAttribute(import_chunk_AKDU5LI7.lunaHeaderAttribute);
    root.style.removeProperty(import_chunk_AKDU5LI7.headerHeightVar);
    (0, import_chunk_ZFC6WNI5.warnLog)("Luna \u9876\u680F\u6CA1\u80FD\u753B\u51FA\u6765\uFF0C\u5DF2\u6062\u590D B \u7AD9\u539F\u6765\u7684\u9876\u680F", error);
  };
  const timer = window.setTimeout(() => {
    if (!current?.element.isConnected) fail();
  }, giveUpMs);
  try {
    read ??= startHeaderBridge();
  } catch (error) {
    window.clearTimeout(timer);
    fail(error);
    return;
  }
  const attach = () => {
    if (!document.body) {
      window.setTimeout(attach, 50);
      return;
    }
    try {
      (0, import_chunk_CMSEFQFQ.ensureAppearance)();
      if (!document.getElementById("atelier-luna-header")) {
        const style = document.createElement("style");
        style.id = "atelier-luna-header";
        (0, import_chunk_CMSEFQFQ.setZoomedCss)(style, lunaHeaderCss);
        (document.head || document.documentElement).append(style);
      }
      current = createLunaHeader({ page, read });
      document.body.append(current.element);
      const releaseHeader = (0, import_chunk_CMSEFQFQ.observeCrispText)(current.element), releaseCompact = (0, import_chunk_CMSEFQFQ.observeCrispText)(current.compact);
      window.clearTimeout(timer);
      const measure = () => {
        const element = current?.element;
        if (!element) return;
        const folded = element.hasAttribute("data-folded"), height = folded ? 0 : element.offsetHeight;
        if (height > 0 || folded) root.style.setProperty(import_chunk_AKDU5LI7.headerHeightVar, `${height}px`);
      };
      measure();
      const sizes = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
      sizes?.observe(current.element);
      const close = current.close;
      current.close = () => {
        sizes?.disconnect();
        releaseHeader();
        releaseCompact();
        close();
      };
      current.element.addEventListener(headerFoldEvent, () => {
        measure();
        window.dispatchEvent(new Event("resize"));
      });
      if (page === "feed") followStickyPanels();
    } catch (error) {
      window.clearTimeout(timer);
      fail(error);
    }
  };
  attach();
}
function unmountLunaHeader() {
  current?.close();
  current?.element.remove();
  current?.compact.remove();
  current = null;
  (0, import_chunk_CMSEFQFQ.zoomWholePage)(false);
  document.documentElement.removeAttribute(import_chunk_AKDU5LI7.lunaHeaderAttribute);
  document.documentElement.style.removeProperty(import_chunk_AKDU5LI7.headerHeightVar);
}
function followStickyPanels() {
  const fix = () => {
    for (const element of document.querySelectorAll("aside > *, aside > * > *")) {
      if (element.dataset.atelierSticky !== void 0) continue;
      const style = getComputedStyle(element);
      if (style.position !== "sticky" || style.top !== "72px") continue;
      element.dataset.atelierSticky = "";
      element.style.setProperty("top", `calc(var(${import_chunk_AKDU5LI7.headerHeightVar}, 64px) + 8px)`, "important");
    }
  };
  for (const delay of [500, 2e3, 6e3]) window.setTimeout(fix, delay);
}
var two = (value) => String(value).padStart(2, "0");
function formatTimestamp(seconds) {
  const value = Number(seconds);
  if (!Number.isFinite(value) || value <= 0) return "";
  const date = new Date(value * 1e3);
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())} ${two(date.getHours())}:${two(date.getMinutes())}:${two(date.getSeconds())}`;
}
function withTimestamp(text, seconds) {
  const stamp = formatTimestamp(seconds);
  return text && stamp ? `${text}\uFF08${stamp}\uFF09` : text || stamp;
}
var slotKey = (skin = (0, import_chunk_CMSEFQFQ.currentSkinId)(), ratio = (0, import_chunk_CMSEFQFQ.ratioKey)((0, import_chunk_CMSEFQFQ.screenRatio)())) => skin === "xp" ? ratio : `${skin}:${ratio}`;
function screenRecords(key, legacyKey, parse) {
  const stored = () => typeof GM_getValue === "function" && typeof GM_setValue === "function";
  const all = () => {
    const value = stored() ? GM_getValue(key, {}) : {};
    return value && typeof value === "object" ? { ...value } : {};
  };
  let slot = slotKey();
  return {
    /** The record for the active skin & screen now; save() writes that one. */
    load() {
      slot = slotKey();
      const records = all();
      const legacy = legacyKey && stored() ? GM_getValue(legacyKey, void 0) : void 0;
      if (legacy !== void 0) {
        const xpSlot = (0, import_chunk_CMSEFQFQ.ratioKey)((0, import_chunk_CMSEFQFQ.screenRatio)());
        if (!(xpSlot in records)) records[xpSlot] = legacy;
        GM_setValue(key, records);
        if (typeof GM_deleteValue === "function") GM_deleteValue(legacyKey);
      }
      return parse(records[slot]);
    },
    /** Only this skin & screen's record: another skin or screen keeps its own. */
    save(value) {
      if (stored()) GM_setValue(key, { ...all(), [slot]: value });
    }
  };
}
function onScreenChange(change) {
  let slot = slotKey(), ratio = (0, import_chunk_CMSEFQFQ.ratioKey)((0, import_chunk_CMSEFQFQ.screenRatio)()), query;
  const watch = () => {
    query?.removeEventListener("change", check);
    query = window.matchMedia?.(`(resolution: ${(0, import_chunk_CMSEFQFQ.screenRatio)()}dppx)`);
    query?.addEventListener("change", check);
  };
  function check() {
    const nextRatio = (0, import_chunk_CMSEFQFQ.ratioKey)((0, import_chunk_CMSEFQFQ.screenRatio)());
    if (nextRatio !== ratio || query && !query.matches) {
      ratio = nextRatio;
      watch();
    }
    const next = slotKey();
    if (next === slot) return;
    slot = next;
    change();
  }
  watch();
  window.addEventListener("resize", check);
  window.addEventListener(import_chunk_CMSEFQFQ.skinDriverChanged, check);
  window.addEventListener("atelier-appearance-changed", check);
}
var inside = 4;
var outside = 2;
var blankOf = (m) => (m.content.left - m.stage.left + (m.stage.right - m.content.right)) / 2;
var blankMax = (m) => Math.max(0, (m.stage.right - m.stage.left - m.least) / 2);
function dragBlank(start, dx, side, max) {
  return Math.round(Math.min(Math.max(start + (side === "left" ? dx : -dx), 0), max));
}
function hitBound(m, x, y, top, bottom, unit = 1) {
  if (y < top || y >= bottom) return null;
  if (x >= m.content.left - outside * unit && x < m.content.left + inside * unit) return "left";
  if (x >= m.content.right - inside * unit && x < m.content.right + outside * unit) return "right";
  return null;
}
var attribute = "data-atelier-bounds";
var sideBoundsCss = `
.atelier-bound-bar{position:fixed;z-index:2147483646;width:${inside}px;margin:0;padding:0;border:0;pointer-events:none;background:repeating-conic-gradient(#fff 0 25%,#000 0 50%) 0 0/2px 2px;mix-blend-mode:difference}
:is(html[${attribute}],html[${attribute}] *){cursor:ew-resize!important}
html[${attribute}=drag] *{user-select:none!important}
.atelier-bound-sheet{position:fixed;inset:0;z-index:2147483647}
`;
var covers = "dialog,[role=dialog],[role=menu],header.lh,.vl-menu-host,.xp-tooltip";
function startSideBounds(host) {
  const root = document.documentElement;
  if (!document.getElementById("atelier-side-bounds")) {
    const style = document.createElement("style");
    style.id = "atelier-side-bounds";
    style.textContent = sideBoundsCss;
    (document.head || root).append(style);
  }
  const bars = [0, 1].map(() => {
    const bar = document.createElement("div");
    bar.className = "atelier-bound-bar";
    bar.setAttribute("aria-hidden", "true");
    bar.setAttribute("data-bili-blocker-ui", "true");
    return bar;
  });
  const show = (left, right, minimumTop = 0) => {
    const top = Math.max((0, import_chunk_AKDU5LI7.headerScreenHeight)(), minimumTop), height = Math.max(0, innerHeight - top);
    const dot = (0, import_chunk_CMSEFQFQ.currentPixelScale)().scale ? 1 : 1 / (window.devicePixelRatio || 1), tile = `${2 * dot}px`;
    bars.forEach((bar, index) => {
      if (!bar.isConnected) document.body.append(bar);
      bar.style.backgroundSize = `${tile} ${tile}`;
      (0, import_chunk_CMSEFQFQ.placeFixed)(bar, { left: index ? right - inside * (0, import_chunk_CMSEFQFQ.zoomOf)(bar) : left, top, height });
    });
  };
  const hide = () => {
    for (const bar of bars) bar.remove();
  };
  const setState = (state) => {
    if (state) {
      if (root.getAttribute(attribute) !== state) root.setAttribute(attribute, state);
    } else root.removeAttribute(attribute);
  };
  const covered = (x, y) => !!document.elementFromPoint?.(x, y)?.closest(covers);
  let trackScroll = false;
  function hit(x, y, fresh = false) {
    const m = host.measure(fresh);
    if (!m) return null;
    trackScroll = m.top !== void 0;
    const side = hitBound(m, x, y, Math.max((0, import_chunk_AKDU5LI7.headerScreenHeight)(), m.top ?? 0), innerHeight, (0, import_chunk_CMSEFQFQ.zoomOf)(document.body));
    return side && !covered(x, y) ? { m, side } : null;
  }
  let dragging = false, cancelDrag = null, hover = null, frame = 0;
  onScreenChange(() => cancelDrag?.());
  const repaintHover = () => {
    frame = 0;
    if (dragging) return;
    const found = hover && hover.pointerType !== "touch" && !hover.buttons ? hit(hover.clientX, hover.clientY, false) : null;
    if (found) {
      show(found.m.content.left, found.m.content.right, found.m.top);
      setState("hover");
    } else if (root.getAttribute(attribute) === "hover") {
      hide();
      setState("");
    }
  };
  window.addEventListener("pointermove", (event) => {
    hover = event;
    frame ||= requestAnimationFrame(repaintHover);
  }, { passive: true });
  document.addEventListener("pointerleave", () => {
    hover = null;
    frame ||= requestAnimationFrame(repaintHover);
  });
  window.addEventListener("scroll", () => {
    if (hover && (trackScroll || root.getAttribute(attribute) === "hover")) frame ||= requestAnimationFrame(repaintHover);
  }, { passive: true });
  window.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || dragging) return;
    const found = hit(event.clientX, event.clientY, true);
    if (!found) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const { m, side } = found, start = blankOf(m), max = blankMax(m), x = event.clientX;
    const sheet = document.body.appendChild(document.createElement("div"));
    sheet.className = "atelier-bound-sheet";
    sheet.setAttribute("data-bili-blocker-ui", "true");
    dragging = true;
    setState("drag");
    let blank = Math.round(start), moveFrame = 0, last = x;
    const place = () => {
      moveFrame = 0;
      blank = dragBlank(start, last - x, side, max);
      show(m.stage.left + blank, m.stage.right - blank, m.top);
    };
    show(m.content.left, m.content.right, m.top);
    const move = (next) => {
      last = next.clientX;
      moveFrame ||= requestAnimationFrame(place);
    };
    const finish = (apply) => {
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("pointerup", up, true);
      window.removeEventListener("pointercancel", cancel, true);
      window.removeEventListener("blur", cancel);
      window.removeEventListener("keydown", key, true);
      cancelAnimationFrame(moveFrame);
      sheet.remove();
      hide();
      dragging = false;
      cancelDrag = null;
      setState("");
      if (apply) {
        blank = dragBlank(start, last - x, side, max);
        if (Math.abs(blank - start) >= 1) host.commit(blank);
      }
      frame ||= requestAnimationFrame(repaintHover);
    };
    const up = () => finish(true), cancel = () => finish(false);
    cancelDrag = cancel;
    const key = (next) => {
      if (next.key === "Escape") {
        next.preventDefault();
        next.stopImmediatePropagation();
        cancel();
      }
    };
    window.addEventListener("pointermove", move, true);
    window.addEventListener("pointerup", up, true);
    window.addEventListener("pointercancel", cancel, true);
    window.addEventListener("blur", cancel);
    window.addEventListener("keydown", key, true);
  }, true);
  window.addEventListener("dblclick", (event) => {
    if (!hit(event.clientX, event.clientY, true)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    hide();
    setState("");
    host.reset();
  }, true);
}
