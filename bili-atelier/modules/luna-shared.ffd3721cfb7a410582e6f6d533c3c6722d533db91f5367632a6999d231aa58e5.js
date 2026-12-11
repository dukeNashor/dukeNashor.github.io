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
  FeedInteractions: () => FeedInteractions,
  commentAreaCss: () => commentAreaCss,
  commentAreaStyles: () => commentAreaStyles,
  createCommentArea: () => createCommentArea,
  dynamicCardCss: () => dynamicCardCss,
  dynamicCardStyles: () => dynamicCardStyles,
  dynamicContentParts: () => dynamicContentParts,
  dynamicUrl: () => dynamicUrl,
  followButton: () => followButton,
  imageWindowCss: () => imageWindowCss,
  localFollowButton: () => localFollowButton,
  lunaDialogCss: () => lunaDialogCss,
  relationButton: () => relationButton,
  renderDynamicCard: () => renderDynamicCard,
  setFollowState: () => setFollowState,
  showImageWindow: () => showImageWindow,
  videoDialog: () => videoDialog
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_6DJ76TCN = require("./core-blocker-actions.js");
var import_chunk_C6VMXXLQ = require("./shared-ip-location.js");
var import_chunk_D7JLLO2C = require("./core-blocker-content-editor.js");
var import_chunk_MLCC5NWE = require("./luna-header.js");
var import_chunk_S4VSSIJQ = require("./core-core-config.js");
var import_chunk_2E2ISQFE = require("./shared-shell-icon.js");
var import_chunk_O6TKS443 = require("./core-core-bili-endpoints.js");
function remoteImage(title, url) {
  let name = "image";
  try {
    name = decodeURIComponent(new URL(url).pathname.split("/").pop() || name);
  } catch {
  }
  return { title, src: url, name, save: () => fetch(url, { referrerPolicy: "no-referrer" }).then((response) => {
    if (!response.ok) throw new Error(String(response.status));
    return response.blob();
  }) };
}
var edgeCursors = {
  n: "ns-resize",
  s: "ns-resize",
  e: "ew-resize",
  w: "ew-resize",
  ne: "nesw-resize",
  sw: "nesw-resize",
  nw: "nwse-resize",
  se: "nwse-resize"
};
var wireThickness = 4;
var current = null;
function showImageWindow(image3) {
  showImages([image3], 0);
}
function showImages(images, index) {
  if (images.length) (current ??= createImageWindow()).show(images, Math.min(Math.max(0, index), images.length - 1));
}
function createImageWindow() {
  const backdrop = (0, import_chunk_MLCC5NWE.el)("div", "vl-image-backdrop");
  const win = (0, import_chunk_MLCC5NWE.xpWindow)({ className: "vl-image-window", icon: (0, import_chunk_2E2ISQFE.shellIcon)(224, 16), title: "" });
  const root = win.root;
  root.setAttribute("data-bili-blocker-ui", "true");
  root.setAttribute("role", "dialog");
  const makeCapBtn = (kind, label) => {
    const btn = win.caption.appendChild((0, import_chunk_MLCC5NWE.el)("button", "xp-caption-button"));
    btn.type = "button";
    btn.dataset.kind = kind;
    btn.title = label;
    btn.setAttribute("aria-label", label);
    return btn;
  };
  const minBtn = makeCapBtn("minimize", "\u6700\u5C0F\u5316");
  const maxBtn = makeCapBtn("maximize", "\u6700\u5927\u5316");
  const close2 = makeCapBtn("close", "\u5173\u95ED");
  const view = win.body.appendChild((0, import_chunk_MLCC5NWE.el)("div", "vl-image-view"));
  const picture = view.appendChild((0, import_chunk_MLCC5NWE.el)("img"));
  picture.alt = "";
  picture.referrerPolicy = "no-referrer";
  picture.draggable = false;
  const status = win.body.appendChild((0, import_chunk_MLCC5NWE.el)("div", "xp-status vl-image-status"));
  const count2 = status.appendChild((0, import_chunk_MLCC5NWE.el)("span", "xp-status-pane vl-image-count"));
  const size = status.appendChild((0, import_chunk_MLCC5NWE.el)("span", "xp-status-pane"));
  status.appendChild((0, import_chunk_MLCC5NWE.el)("span", "xp-status-pane vl-status-spring"));
  const prev = status.appendChild((0, import_chunk_MLCC5NWE.xpButton)("\u4E0A\u4E00\u5F20", () => go(-1), "vl-image-prev"));
  const next = status.appendChild((0, import_chunk_MLCC5NWE.xpButton)("\u4E0B\u4E00\u5F20", () => go(1), "vl-image-next"));
  const save = status.appendChild((0, import_chunk_MLCC5NWE.xpButton)("\u4FDD\u5B58\u2026", () => void download()));
  let images = [], index = 0;
  (0, import_chunk_O6TKS443.observeCrispText)(root);
  const outline = (0, import_chunk_MLCC5NWE.el)("div", "vl-image-outline");
  outline.setAttribute("aria-hidden", "true");
  outline.setAttribute("data-bili-blocker-ui", "true");
  const wires = ["top", "bottom", "left", "right"].map((side) => outline.appendChild((0, import_chunk_MLCC5NWE.el)("div", `vl-image-wire vl-image-wire-${side}`)));
  let dragged = false, minimized = false, maximized = false, sized = false;
  let savedBox = null;
  let resizing = null;
  const center = () => {
    if (dragged || maximized || !root.isConnected) return;
    (0, import_chunk_O6TKS443.placeFixed)(root, { left: Math.max(0, Math.round((innerWidth - (0, import_chunk_O6TKS443.screenWidth)(root)) / 2)), top: Math.max(0, Math.round((innerHeight - (0, import_chunk_O6TKS443.screenHeight)(root)) / 2)) });
  };
  let zoomed = false;
  let boxW = 0, boxH = 0;
  let fitScale = 1, scale = 1;
  let panX = 0, panY = 0;
  let suppressClick = false;
  const paintStatus = () => {
    if (!picture.naturalWidth || !picture.naturalHeight) return;
    const base = `${picture.naturalWidth}\xD7${picture.naturalHeight}`;
    size.textContent = zoomed ? `${base} \xB7 ${Math.round(scale * 100)}%` : base;
  };
  const clampPan = () => {
    const imgW = picture.naturalWidth * scale;
    const imgH = picture.naturalHeight * scale;
    panX = imgW <= boxW ? (boxW - imgW) / 2 : Math.min(0, Math.max(boxW - imgW, panX));
    panY = imgH <= boxH ? (boxH - imgH) / 2 : Math.min(0, Math.max(boxH - imgH, panY));
  };
  const canPan = () => zoomed && (picture.naturalWidth * scale > boxW + 0.5 || picture.naturalHeight * scale > boxH + 0.5);
  const applyCanvas = () => {
    clampPan();
    const imgW = picture.naturalWidth * scale;
    const imgH = picture.naturalHeight * scale;
    picture.style.width = `${imgW}px`;
    picture.style.height = `${imgH}px`;
    picture.style.transform = `translate(${panX}px, ${panY}px)`;
    view.classList.toggle("vl-image-pannable", canPan());
    paintStatus();
  };
  const isSized = () => sized || maximized;
  const syncZoomIndicator = () => {
    if (zoomed) {
      view.dataset.zoom = "out";
      picture.title = "\u6EDA\u8F6E\u7F29\u653E\uFF0C\u5DE6\u952E\u62D6\u52A8\uFF0C\u5355\u51FB\u9002\u5E94\u7A97\u53E3";
    } else {
      const canZoomIn = picture.complete && picture.naturalWidth > 0 && picture.naturalHeight > 0 && (isSized() ? view.clientWidth < picture.naturalWidth || view.clientHeight < picture.naturalHeight : picture.clientWidth < picture.naturalWidth || picture.clientHeight < picture.naturalHeight);
      view.dataset.zoom = canZoomIn ? "in" : "";
      picture.title = view.dataset.zoom ? "\u5355\u51FB\u67E5\u770B\u5B9E\u9645\u5927\u5C0F\uFF0C\u6EDA\u8F6E\u53EF\u7F29\u653E" : "\u6EDA\u8F6E\u53EF\u7F29\u653E";
    }
  };
  const enterZoom = () => {
    if (zoomed) return true;
    const width = isSized() ? view.clientWidth : Math.max(view.clientWidth, picture.clientWidth);
    const height = isSized() ? view.clientHeight : Math.max(view.clientHeight, picture.clientHeight);
    if (!width || !height || !picture.naturalWidth || !picture.naturalHeight) return false;
    boxW = width;
    boxH = height;
    fitScale = Math.min(width / picture.naturalWidth, height / picture.naturalHeight);
    scale = fitScale;
    panX = (boxW - picture.naturalWidth * scale) / 2;
    panY = (boxH - picture.naturalHeight * scale) / 2;
    zoomed = true;
    if (!isSized()) {
      view.style.width = `${boxW}px`;
      view.style.height = `${boxH}px`;
    }
    view.classList.add("vl-image-actual");
    syncZoomIndicator();
    return true;
  };
  const refreshViewport = () => {
    if (minimized) return;
    if (zoomed && isSized()) {
      boxW = view.clientWidth || boxW;
      boxH = view.clientHeight || boxH;
      fitScale = picture.naturalWidth && picture.naturalHeight ? Math.min(boxW / picture.naturalWidth, boxH / picture.naturalHeight) : 1;
      applyCanvas();
    } else {
      syncZoomIndicator();
    }
  };
  const fit = () => {
    zoomed = false;
    boxW = boxH = 0;
    scale = fitScale = 1;
    panX = panY = 0;
    view.classList.remove("vl-image-actual", "vl-image-pannable", "vl-image-panning");
    view.style.removeProperty("width");
    view.style.removeProperty("height");
    picture.style.removeProperty("width");
    picture.style.removeProperty("height");
    picture.style.removeProperty("transform");
    syncZoomIndicator();
    paintStatus();
  };
  const paintWindowChrome = () => {
    root.toggleAttribute("data-minimized", minimized);
    root.toggleAttribute("data-maximized", maximized);
    root.toggleAttribute("data-sized", isSized());
    win.body.hidden = minimized;
    backdrop.hidden = minimized;
    minBtn.dataset.kind = minimized ? "restore" : "minimize";
    minBtn.title = minimized ? "\u8FD8\u539F" : "\u6700\u5C0F\u5316";
    minBtn.setAttribute("aria-label", minBtn.title);
    maxBtn.dataset.kind = maximized ? "restore" : "maximize";
    maxBtn.title = maximized ? "\u8FD8\u539F" : "\u6700\u5927\u5316";
    maxBtn.setAttribute("aria-label", maxBtn.title);
  };
  const clearExplicitSize = () => {
    sized = false;
    root.style.removeProperty("width");
    root.style.removeProperty("height");
  };
  const toggleMinimize = () => {
    resizing?.cancel();
    minimized = !minimized;
    (0, import_chunk_O6TKS443.sound)(minimized ? "minimize" : "restore");
    paintWindowChrome();
    if (!minimized) refreshViewport();
  };
  const toggleMaximize = () => {
    resizing?.cancel();
    if (minimized) minimized = false;
    if (!maximized) {
      const rect = root.getBoundingClientRect();
      savedBox = { left: rect.left, top: rect.top, width: rect.width, height: rect.height, sized, dragged };
      maximized = true;
      view.style.removeProperty("width");
      view.style.removeProperty("height");
      (0, import_chunk_O6TKS443.placeFixed)(root, { left: 0, top: 0, width: innerWidth, height: innerHeight });
      (0, import_chunk_O6TKS443.sound)("maximize");
    } else {
      maximized = false;
      if (savedBox?.sized) {
        sized = true;
        dragged = savedBox.dragged;
        (0, import_chunk_O6TKS443.placeFixed)(root, { left: savedBox.left, top: savedBox.top, width: savedBox.width, height: savedBox.height });
      } else {
        clearExplicitSize();
        dragged = savedBox?.dragged ?? false;
        if (savedBox?.dragged) (0, import_chunk_O6TKS443.placeFixed)(root, { left: savedBox.left, top: savedBox.top });
        else center();
      }
      savedBox = null;
      (0, import_chunk_O6TKS443.sound)("restore");
    }
    paintWindowChrome();
    if (zoomed && !isSized()) fit();
    else refreshViewport();
    if (!maximized && !sized && !dragged) center();
  };
  minBtn.addEventListener("click", toggleMinimize);
  maxBtn.addEventListener("click", toggleMaximize);
  win.caption.addEventListener("dblclick", (event) => {
    if (event.target.closest(".xp-caption-button")) return;
    if (minimized) toggleMinimize();
    else toggleMaximize();
  });
  const hitEdge = (x, y) => {
    if (minimized || maximized) return null;
    const rect = root.getBoundingClientRect();
    const z = (0, import_chunk_O6TKS443.zoomOf)(root), edge = 6 * z;
    if (x < rect.left - 2 * z || x > rect.right + 2 * z || y < rect.top - 2 * z || y > rect.bottom + 2 * z) return null;
    const left = x <= rect.left + edge, right = x >= rect.right - edge;
    const top = y <= rect.top + edge, bottom = y >= rect.bottom - edge;
    if (!left && !right && !top && !bottom) return null;
    if (top && left) return "nw";
    if (top && right) return "ne";
    if (bottom && left) return "sw";
    if (bottom && right) return "se";
    if (top) return "n";
    if (bottom) return "s";
    if (left) return "w";
    return "e";
  };
  const paintOutline = (box) => {
    const dot = (0, import_chunk_O6TKS443.currentPixelScale)().scale ? 1 : 1 / (window.devicePixelRatio || 1), tile = `${2 * dot}px`;
    const host = document.fullscreenElement ?? document.body;
    if (!outline.isConnected) host.append(outline);
    for (const wire of wires) wire.style.backgroundSize = `${tile} ${tile}`;
    (0, import_chunk_O6TKS443.placeFixed)(outline, box);
  };
  root.addEventListener("pointermove", (event) => {
    if (resizing) return;
    const edge = hitEdge(event.clientX, event.clientY);
    root.style.cursor = edge ? edgeCursors[edge] : "";
  });
  root.addEventListener("pointerleave", () => {
    if (!resizing) root.style.cursor = "";
  });
  root.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || resizing) return;
    const edge = hitEdge(event.clientX, event.clientY);
    if (!edge) return;
    event.preventDefault();
    event.stopPropagation();
    const startRect = root.getBoundingClientRect();
    const z = (0, import_chunk_O6TKS443.zoomOf)(root);
    const minW = Math.min(innerWidth, Math.round(240 * z));
    const minH = Math.min(innerHeight, Math.round(160 * z));
    const startX = event.clientX, startY = event.clientY;
    let draft = {
      left: Math.round(startRect.left),
      top: Math.round(startRect.top),
      width: Math.round(startRect.width),
      height: Math.round(startRect.height)
    };
    let moved = false;
    const computeBox = (cx, cy) => {
      const dx = cx - startX, dy = cy - startY;
      let left = startRect.left, top = startRect.top, right = startRect.right, bottom = startRect.bottom;
      if (edge.includes("w")) left = Math.min(right - minW, Math.max(0, startRect.left + dx));
      if (edge.includes("e")) right = Math.max(left + minW, Math.min(innerWidth, startRect.right + dx));
      if (edge.includes("n")) top = Math.min(bottom - minH, Math.max(0, startRect.top + dy));
      if (edge.includes("s")) bottom = Math.max(top + minH, Math.min(innerHeight, startRect.bottom + dy));
      return { left: Math.round(left), top: Math.round(top), width: Math.round(right - left), height: Math.round(bottom - top) };
    };
    paintOutline(draft);
    document.documentElement.style.cursor = edgeCursors[edge];
    root.setPointerCapture?.(event.pointerId);
    const cleanup = () => {
      outline.remove();
      document.documentElement.style.removeProperty("cursor");
      root.style.cursor = "";
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("pointerup", finish, true);
      window.removeEventListener("pointercancel", cancel, true);
      resizing = null;
    };
    const move = (next2) => {
      moved = true;
      draft = computeBox(next2.clientX, next2.clientY);
      paintOutline(draft);
    };
    const cancel = () => cleanup();
    const finish = (next2) => {
      if (moved) draft = computeBox(next2.clientX, next2.clientY);
      cleanup();
      if (!moved) return;
      sized = true;
      dragged = true;
      view.style.removeProperty("width");
      view.style.removeProperty("height");
      (0, import_chunk_O6TKS443.placeFixed)(root, draft);
      paintWindowChrome();
      refreshViewport();
    };
    resizing = { cancel };
    window.addEventListener("pointermove", move, true);
    window.addEventListener("pointerup", finish, true);
    window.addEventListener("pointercancel", cancel, true);
  }, true);
  picture.addEventListener("click", (event) => {
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    if (zoomed) {
      fit();
      center();
      return;
    }
    if (view.dataset.zoom !== "in") return;
    let rx = 0.5, ry = 0.5;
    if (isSized() && picture.naturalWidth && picture.naturalHeight) {
      const vw = view.clientWidth, vh = view.clientHeight;
      const ratio = Math.min(vw / picture.naturalWidth, vh / picture.naturalHeight);
      const drawW = picture.naturalWidth * ratio, drawH = picture.naturalHeight * ratio;
      const offX = (vw - drawW) / 2, offY = (vh - drawH) / 2;
      rx = drawW ? Math.min(1, Math.max(0, (event.offsetX - offX) / drawW)) : 0.5;
      ry = drawH ? Math.min(1, Math.max(0, (event.offsetY - offY) / drawH)) : 0.5;
    } else {
      const width = picture.clientWidth, height = picture.clientHeight;
      rx = width ? event.offsetX / width : 0.5;
      ry = height ? event.offsetY / height : 0.5;
    }
    if (!enterZoom()) return;
    scale = 1;
    panX = boxW / 2 - rx * picture.naturalWidth;
    panY = boxH / 2 - ry * picture.naturalHeight;
    applyCanvas();
  });
  view.addEventListener("wheel", (event) => {
    if (!picture.complete || !picture.naturalWidth || !picture.naturalHeight) return;
    event.preventDefault();
    event.stopPropagation();
    if (!zoomed && !enterZoom()) return;
    const rect = view.getBoundingClientRect(), z = (0, import_chunk_O6TKS443.zoomOf)(view);
    const cx = rect.width ? (event.clientX - rect.left) / z : boxW / 2;
    const cy = rect.height ? (event.clientY - rect.top) / z : boxH / 2;
    const ix = (cx - panX) / scale;
    const iy = (cy - panY) / scale;
    const steps = Math.min(3, Math.abs(event.deltaY) / 100 || 1);
    const factor = Math.pow(1.15, event.deltaY < 0 ? steps : -steps);
    const minScale = Math.min(0.5, fitScale * 0.5);
    const maxScale = Math.max(8, fitScale * 8);
    const nextScale = Math.min(maxScale, Math.max(minScale, scale * factor));
    scale = nextScale;
    panX = cx - ix * scale;
    panY = cy - iy * scale;
    applyCanvas();
  }, { passive: false });
  view.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || !picture.complete || resizing) return;
    event.preventDefault();
    const startX = event.clientX, startY = event.clientY;
    const startPanX = panX, startPanY = panY;
    let moved = false;
    view.setPointerCapture?.(event.pointerId);
    const move = (next2) => {
      const dx = next2.clientX - startX, dy = next2.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 4) {
        moved = true;
        if (canPan()) view.classList.add("vl-image-panning");
      }
      if (!moved || !canPan()) return;
      const z = (0, import_chunk_O6TKS443.zoomOf)(view);
      panX = startPanX + dx / z;
      panY = startPanY + dy / z;
      applyCanvas();
    };
    const done = () => {
      view.classList.remove("vl-image-panning");
      if (moved) {
        suppressClick = true;
        window.setTimeout(() => {
          suppressClick = false;
        }, 0);
      }
      view.removeEventListener("pointermove", move);
      view.removeEventListener("pointerup", done);
      view.removeEventListener("pointercancel", done);
    };
    view.addEventListener("pointermove", move);
    view.addEventListener("pointerup", done);
    view.addEventListener("pointercancel", done);
  });
  picture.addEventListener("load", () => {
    fit();
    center();
  });
  picture.addEventListener("error", () => {
    size.textContent = "\u56FE\u7247\u8BFB\u53D6\u5931\u8D25";
    view.dataset.zoom = "";
  });
  close2.addEventListener("click", () => {
    (0, import_chunk_O6TKS443.sound)("close");
    dispose();
  });
  let downInside = false;
  root.addEventListener("pointerdown", () => {
    downInside = true;
  }, true);
  const clearDown = () => {
    window.setTimeout(() => {
      downInside = false;
    }, 0);
  };
  window.addEventListener("pointerup", clearDown, true);
  window.addEventListener("pointercancel", clearDown, true);
  backdrop.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    downInside = false;
    event.preventDefault();
    event.stopPropagation();
  });
  backdrop.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (downInside) return;
    (0, import_chunk_O6TKS443.sound)("close");
    dispose();
  });
  const onViewportResize = () => {
    if (maximized && root.isConnected) {
      (0, import_chunk_O6TKS443.placeFixed)(root, { left: 0, top: 0, width: innerWidth, height: innerHeight });
      refreshViewport();
    } else if (!dragged) {
      center();
    }
  };
  window.addEventListener("resize", onViewportResize);
  const keys = (event) => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (resizing) {
        resizing.cancel();
        return;
      }
      (0, import_chunk_O6TKS443.sound)("close");
      dispose();
      return;
    }
    if (images.length < 2 || event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const target = event.target;
    if (target?.closest?.("input,textarea,select,[contenteditable]:not([contenteditable=false])")) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    go(event.key === "ArrowLeft" ? -1 : 1);
  };
  window.addEventListener("keydown", keys, true);
  function go(step) {
    const to = index + step;
    if (to < 0 || to >= images.length) return;
    index = to;
    paint();
  }
  function paint() {
    const image3 = images[index];
    win.title.textContent = image3.title;
    root.setAttribute("aria-label", image3.title);
    const several = images.length > 1;
    count2.hidden = prev.hidden = next.hidden = !several;
    count2.textContent = several ? `\u7B2C ${index + 1} / ${images.length} \u5F20` : "";
    prev.disabled = index === 0;
    next.disabled = index === images.length - 1;
    fit();
    view.dataset.zoom = "";
    size.textContent = "";
    save.disabled = false;
    picture.src = image3.src;
  }
  function dispose() {
    resizing?.cancel();
    for (const image3 of images) image3.dispose?.();
    images = [];
    outline.remove();
    backdrop.remove();
    root.remove();
    current = null;
    window.removeEventListener("keydown", keys, true);
    window.removeEventListener("pointerup", clearDown, true);
    window.removeEventListener("pointercancel", clearDown, true);
    window.removeEventListener("resize", onViewportResize);
  }
  async function download() {
    const image3 = images[index];
    if (!image3) return;
    try {
      const url = URL.createObjectURL(await image3.save());
      const link3 = (0, import_chunk_MLCC5NWE.el)("a");
      link3.href = url;
      link3.download = image3.name;
      document.body.append(link3);
      link3.click();
      link3.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1e4);
    } catch {
      (0, import_chunk_O6TKS443.showInfoLog)("\u4FDD\u5B58\u5931\u8D25\uFF0C\u53EF\u4EE5\u53F3\u952E\u56FE\u7247\u53E6\u5B58\u4E3A", "error");
    }
  }
  win.caption.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || maximized || resizing || event.target.closest(".xp-caption-button")) return;
    event.preventDefault();
    const rect = root.getBoundingClientRect(), dx = event.clientX - rect.left, dy = event.clientY - rect.top;
    dragged = true;
    win.caption.setPointerCapture?.(event.pointerId);
    const move = (next2) => {
      const z = (0, import_chunk_O6TKS443.zoomOf)(root);
      (0, import_chunk_O6TKS443.placeFixed)(root, { left: Math.round(Math.min(Math.max(next2.clientX - dx, 40 * z - rect.width), innerWidth - 40 * z)), top: Math.round(Math.min(Math.max(next2.clientY - dy, 0), innerHeight - 30 * z)) });
    };
    const done = () => {
      win.caption.removeEventListener("pointermove", move);
      win.caption.removeEventListener("pointerup", done);
      win.caption.removeEventListener("pointercancel", done);
    };
    win.caption.addEventListener("pointermove", move);
    win.caption.addEventListener("pointerup", done);
    win.caption.addEventListener("pointercancel", done);
  });
  return {
    show(list, from) {
      resizing?.cancel();
      for (const image3 of images) if (!list.includes(image3)) image3.dispose?.();
      images = list;
      index = from;
      dragged = false;
      minimized = false;
      maximized = false;
      savedBox = null;
      clearExplicitSize();
      paintWindowChrome();
      const host = document.fullscreenElement ?? document.body;
      if (!backdrop.isConnected) host.append(backdrop);
      if (!root.isConnected) host.append(root);
      paint();
      center();
    }
  };
}
var imageWindowCss = `
.vl-image-backdrop{position:fixed;inset:0;z-index:2147482999;background:transparent;pointer-events:auto}
.vl-image-outline{position:fixed;z-index:2147483001;margin:0;padding:0;border:0;pointer-events:none}
.vl-image-wire{position:absolute;background:repeating-conic-gradient(#fff 0 25%,#000 0 50%) 0 0/2px 2px;mix-blend-mode:difference}
.vl-image-wire-top{top:0;left:0;right:0;height:${wireThickness}px}
.vl-image-wire-bottom{bottom:0;left:0;right:0;height:${wireThickness}px}
.vl-image-wire-left{top:${wireThickness}px;bottom:${wireThickness}px;left:0;width:${wireThickness}px}
.vl-image-wire-right{top:${wireThickness}px;bottom:${wireThickness}px;right:0;width:${wireThickness}px}
.vl-image-window{position:fixed;z-index:2147483000;margin:0;${import_chunk_O6TKS443.xpFont};color:var(--xp-ink);text-align:left;letter-spacing:normal;pointer-events:auto}
.vl-image-window *{box-sizing:border-box}.vl-image-window [hidden]{display:none!important}
.vl-image-window>.vl-body{display:flex;flex-direction:column;min-width:0;min-height:0;flex:1 1 auto;background:var(--xp-face)}
.vl-image-window .vl-caption-icon{flex:none;display:inline-flex;width:16px;height:16px}
.vl-image-window[data-minimized]{height:auto!important;min-width:220px}
/* The picture at its own size, the whole window at most 90 % of the viewport. */
.vl-image-view{position:relative;width:100%;min-width:100%;display:flex;align-items:center;justify-content:center;line-height:0;background:#000;user-select:none;touch-action:none}
.vl-image-view>img{display:block;flex:0 0 auto;max-width:calc(90vw - 8px);max-height:calc(90vh - 64px);width:auto;height:auto;transform-origin:0 0;image-rendering:auto!important}
.vl-image-window[data-sized] .vl-image-view{flex:1 1 0;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;overflow:hidden}
.vl-image-window[data-sized] .vl-image-view:not(.vl-image-actual)>img{width:100%;height:100%;max-width:none;max-height:none;object-fit:contain}
.vl-image-window[data-sized] .vl-image-view.vl-image-actual{display:block}
.vl-image-view[data-zoom=in]>img{cursor:zoom-in}.vl-image-view[data-zoom=out]>img{cursor:zoom-out}
.vl-image-view.vl-image-actual{display:block;overflow:hidden}.vl-image-view.vl-image-actual>img{max-width:none;max-height:none;object-fit:fill}
.vl-image-view.vl-image-pannable>img{cursor:grab}.vl-image-view.vl-image-panning>img{cursor:grabbing}
.vl-image-status{display:flex;align-items:center;gap:2px}
.vl-image-status>.vl-status-spring{flex:1 1 auto}
.vl-image-status>.xp-button{flex:none}
`;
var pictureLinks = ".acm-pics>a.acm-pic[href],.adc-pics>a.adc-pic[href]";
var started = false;
function enablePictureWindow() {
  if (started || typeof document === "undefined") return;
  started = true;
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    const anchor = event.target instanceof Element ? event.target.closest(pictureLinks) : null, grid = anchor?.parentElement;
    if (!anchor || !grid || !(0, import_chunk_O6TKS443.readInterfacePrefs)().pictureWindow) return;
    event.preventDefault();
    const anchors = [...grid.querySelectorAll(":scope>a[href]")], title = grid.dataset.pictureTitle || "\u56FE\u7247";
    showImages(anchors.map((link3) => remoteImage(title, link3.href)), anchors.indexOf(anchor));
  });
}
var count = import_chunk_C6VMXXLQ.formatCount;
function node(tag, className = "", text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== void 0) element.textContent = text;
  return element;
}
function link2(href, className = "", text) {
  const anchor = node("a", className, text);
  if (href) {
    anchor.href = href;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  }
  return anchor;
}
function image2(src, className, alt = "") {
  const element = node("img", className);
  element.loading = "lazy";
  element.decoding = "async";
  element.alt = alt;
  element.referrerPolicy = "no-referrer";
  if (src) element.src = src;
  return element;
}
var typeLabels = {
  DYNAMIC_TYPE_AV: "\u89C6\u9891",
  DYNAMIC_TYPE_FORWARD: "\u8F6C\u53D1",
  DYNAMIC_TYPE_ARTICLE: "\u4E13\u680F",
  DYNAMIC_TYPE_LIVE_RCMD: "\u76F4\u64AD",
  DYNAMIC_TYPE_LIVE: "\u76F4\u64AD",
  DYNAMIC_TYPE_PGC: "\u756A\u5267",
  DYNAMIC_TYPE_PGC_UNION: "\u756A\u5267",
  DYNAMIC_TYPE_UGC_SEASON: "\u5408\u96C6",
  DYNAMIC_TYPE_MUSIC: "\u97F3\u9891",
  DYNAMIC_TYPE_COURSES_SEASON: "\u8BFE\u7A0B"
};
var additionalLabels = {
  ADDITIONAL_TYPE_VOTE: "\u6295\u7968",
  ADDITIONAL_TYPE_RESERVE: "\u9884\u7EA6",
  ADDITIONAL_TYPE_GOODS: "\u5546\u54C1",
  ADDITIONAL_TYPE_UPOWER_LOTTERY: "\u62BD\u5956",
  ADDITIONAL_TYPE_LOTTERY: "\u62BD\u5956",
  ADDITIONAL_TYPE_UGC: "\u89C6\u9891",
  ADDITIONAL_TYPE_COMMON: "\u76F8\u5173\u5185\u5BB9",
  ADDITIONAL_TYPE_MATCH: "\u8D5B\u4E8B"
};
var dynamicUrl = (raw) => `https://t.bilibili.com/${encodeURIComponent(String(raw?.id_str ?? ""))}`;
function richText(nodes, fallback) {
  const box = node("div", "adc-text");
  const list = Array.isArray(nodes) && nodes.length ? nodes : typeof fallback === "string" && fallback ? [{ type: "RICH_TEXT_NODE_TYPE_TEXT", text: fallback }] : [];
  for (const item of list) {
    const text = typeof item?.text === "string" ? item.text : typeof item?.orig_text === "string" ? item.orig_text : "";
    if (item?.type === "RICH_TEXT_NODE_TYPE_EMOJI" && item.emoji) {
      const emoji = image2((0, import_chunk_C6VMXXLQ.safeUrl)(item.emoji.webp_url || item.emoji.icon_url), item.emoji.size === 2 ? "adc-emoji adc-emoji-large" : "adc-emoji", text);
      emoji.title = text;
      box.append(emoji);
      continue;
    }
    const href = (0, import_chunk_C6VMXXLQ.safeUrl)(item?.jump_url) || (item?.type === "RICH_TEXT_NODE_TYPE_AT" && /^\d+$/.test(String(item?.rid)) ? `https://space.bilibili.com/${item.rid}` : "");
    const target = href && item?.type !== "RICH_TEXT_NODE_TYPE_TEXT" ? box.appendChild(link2(href, "adc-link")) : box;
    text.split("\n").forEach((part, index) => {
      if (index) target.append(node("br"));
      if (part) target.append(document.createTextNode(part));
    });
  }
  return list.length ? box : null;
}
function pictures(list) {
  const pics = (Array.isArray(list) ? list : []).map((pic) => (0, import_chunk_C6VMXXLQ.safeUrl)(pic?.url ?? pic?.src)).filter(Boolean).slice(0, 9);
  if (!pics.length) return null;
  enablePictureWindow();
  const grid = node("div", `adc-pics adc-pics-${pics.length === 1 ? 1 : pics.length === 2 || pics.length === 4 ? 2 : 3}`);
  for (const src of pics) {
    const anchor = link2(src, "adc-pic");
    anchor.append(image2((0, import_chunk_C6VMXXLQ.bilibiliThumb)(src, pics.length === 1 ? "520w" : "240w_240h_1c"), ""));
    grid.append(anchor);
  }
  return grid;
}
function media(options) {
  const panel = node("div", options.video ? "adc-media adc-video" : "adc-media");
  const anchor = panel.appendChild(link2(options.href, "adc-media-link"));
  const thumb = anchor.appendChild(node("div", "adc-thumb"));
  const cover = thumb.appendChild(node("div", "adc-cover"));
  const src = (0, import_chunk_C6VMXXLQ.bilibiliThumb)(options.cover, "320w_180h_1c");
  if (src) cover.append(image2(src, ""));
  if (options.duration) thumb.append(node("span", "adc-duration", options.duration));
  if (options.badge) thumb.append(node("span", "adc-badge", options.badge));
  const info = anchor.appendChild(node("div", "adc-media-info"));
  info.append(node("strong", "adc-media-title", typeof options.title === "string" && options.title ? options.title : "\uFF08\u65E0\u6807\u9898\uFF09"));
  for (const line of options.lines ?? []) if (line) info.append(node("span", "adc-media-line", line));
  return panel;
}
function major(raw) {
  const value = raw?.modules?.module_dynamic?.major, type = value?.type;
  if (!value) return null;
  if (type === "MAJOR_TYPE_ARCHIVE" && value.archive) {
    const archive = value.archive, play = count(archive.stat?.play), danmaku = count(archive.stat?.danmaku);
    const href = (0, import_chunk_C6VMXXLQ.safeUrl)(archive.jump_url) || (typeof archive.bvid === "string" ? `https://www.bilibili.com/video/${archive.bvid}` : "");
    const panel = media({
      href,
      cover: archive.cover,
      title: archive.title,
      duration: archive.duration_text,
      badge: archive.badge?.text === "\u6295\u7A3F\u89C6\u9891" ? "" : archive.badge?.text,
      video: true,
      lines: [[play && `\u64AD\u653E ${play}`, danmaku && `\u5F39\u5E55 ${danmaku}`].filter(Boolean).join(" \xB7 ")]
    });
    if (typeof archive.bvid === "string") panel.dataset.bvid = archive.bvid;
    return panel;
  }
  if (type === "MAJOR_TYPE_OPUS" && value.opus) {
    const box = node("div", "adc-opus");
    if (value.opus.title) box.append(node("strong", "adc-opus-title", value.opus.title));
    const text = richText(value.opus.summary?.rich_text_nodes, value.opus.summary?.text);
    if (text) box.append(text);
    if (value.opus.summary?.has_more && (0, import_chunk_C6VMXXLQ.safeUrl)(value.opus.jump_url)) box.append(link2((0, import_chunk_C6VMXXLQ.safeUrl)(value.opus.jump_url), "adc-more", "\u67E5\u770B\u5168\u6587"));
    const pics = pictures(value.opus.pics);
    if (pics) box.append(pics);
    return box;
  }
  if (type === "MAJOR_TYPE_DRAW" && value.draw) return pictures(value.draw.items);
  if (type === "MAJOR_TYPE_ARTICLE" && value.article) return media({ href: (0, import_chunk_C6VMXXLQ.safeUrl)(value.article.jump_url), cover: value.article.covers?.[0], title: value.article.title, lines: [value.article.desc, value.article.label], badge: "\u4E13\u680F" });
  if (type === "MAJOR_TYPE_LIVE_RCMD" && value.live_rcmd) {
    let info = {};
    try {
      info = JSON.parse(value.live_rcmd.content)?.live_play_info ?? {};
    } catch {
    }
    return media({
      href: (0, import_chunk_C6VMXXLQ.safeUrl)(info.link) || (info.room_id ? `https://live.bilibili.com/${info.room_id}` : ""),
      cover: info.cover,
      title: info.title,
      lines: [[info.area_name, info.watched_show?.text_large].filter(Boolean).join(" \xB7 ")],
      badge: info.live_status === 1 ? "\u76F4\u64AD\u4E2D" : "\u76F4\u64AD"
    });
  }
  if (type === "MAJOR_TYPE_LIVE" && value.live) return media({ href: (0, import_chunk_C6VMXXLQ.safeUrl)(value.live.jump_url), cover: value.live.cover, title: value.live.title, lines: [value.live.desc_first], badge: value.live.badge?.text || "\u76F4\u64AD" });
  if (type === "MAJOR_TYPE_PGC" && value.pgc) return media({
    href: (0, import_chunk_C6VMXXLQ.safeUrl)(value.pgc.jump_url),
    cover: value.pgc.cover,
    title: value.pgc.title,
    badge: value.pgc.badge?.text || "\u756A\u5267",
    lines: [[count(value.pgc.stat?.play) && `\u64AD\u653E ${count(value.pgc.stat.play)}`, count(value.pgc.stat?.danmaku) && `\u5F39\u5E55 ${count(value.pgc.stat.danmaku)}`].filter(Boolean).join(" \xB7 ")]
  });
  if (type === "MAJOR_TYPE_UGC_SEASON" && value.ugc_season) return media({
    href: (0, import_chunk_C6VMXXLQ.safeUrl)(value.ugc_season.jump_url),
    cover: value.ugc_season.cover,
    title: value.ugc_season.title,
    duration: value.ugc_season.duration_text,
    badge: "\u5408\u96C6",
    lines: [count(value.ugc_season.stat?.play) && `\u64AD\u653E ${count(value.ugc_season.stat.play)}`]
  });
  if (type === "MAJOR_TYPE_MUSIC" && value.music) return media({ href: (0, import_chunk_C6VMXXLQ.safeUrl)(value.music.jump_url), cover: value.music.cover, title: value.music.title, lines: [value.music.label], badge: "\u97F3\u9891" });
  if (type === "MAJOR_TYPE_COURSES" && value.courses) return media({ href: (0, import_chunk_C6VMXXLQ.safeUrl)(value.courses.jump_url), cover: value.courses.cover, title: value.courses.title, lines: [value.courses.sub_title, value.courses.desc], badge: "\u8BFE\u7A0B" });
  if (type === "MAJOR_TYPE_COMMON" && value.common) return media({ href: (0, import_chunk_C6VMXXLQ.safeUrl)(value.common.jump_url), cover: value.common.cover, title: value.common.title, lines: [value.common.desc], badge: value.common.badge?.text });
  if (type === "MAJOR_TYPE_NONE") return node("p", "adc-none", value.none?.tips || "\u6E90\u52A8\u6001\u5DF2\u5931\u6548");
  return null;
}
function elsewhere(raw, label) {
  const line = node("p", "adc-elsewhere", `${label} \xB7 `);
  line.append(link2(dynamicUrl(raw), "adc-link", "\u5728\u539F\u9875\u9762\u67E5\u770B"));
  return line;
}
function body(raw, linkTimes) {
  const box = node("div", "adc-body"), dynamic = raw?.modules?.module_dynamic;
  const text = richText(dynamic?.desc?.rich_text_nodes, dynamic?.desc?.text);
  if (text) box.append(text);
  const main = major(raw);
  if (main) box.append(main);
  else if (dynamic?.major && raw?.type !== "DYNAMIC_TYPE_FORWARD") box.append(elsewhere(raw, `\u6B64\u7C7B\u5185\u5BB9\uFF08${String(dynamic.major.type ?? "\u672A\u77E5").replace(/^MAJOR_TYPE_/, "")}\uFF09`));
  if (raw?.type === "DYNAMIC_TYPE_FORWARD") box.append(raw.orig ? renderDynamicCard(raw.orig, true, linkTimes) : node("p", "adc-none", "\u539F\u52A8\u6001\u5DF2\u5931\u6548"));
  const additional = dynamic?.additional?.type;
  if (additional) box.append(elsewhere(raw, `\u9644\u52A0\u5185\u5BB9\uFF1A${additionalLabels[additional] ?? "\u5176\u4ED6"}`));
  if (!text && !main && !box.childElementCount) box.append(elsewhere(raw, "\u6682\u4E0D\u652F\u6301\u7684\u52A8\u6001"));
  return box;
}
function renderDynamicCard(raw, nested = false, linkTimes = false) {
  const author = raw?.modules?.module_author ?? {}, card2 = node("article", nested ? "adc-card adc-nested" : "adc-card xp-window");
  if (!nested) card2.dataset.inactive = "";
  card2.dataset.dynamicId = String(raw?.id_str ?? "");
  const caption = card2.appendChild(node("header", nested ? "adc-caption" : "adc-caption xp-caption"));
  const uid = /^\d+$/.test(String(author.mid ?? "")) ? String(author.mid) : "";
  const space = uid ? `https://space.bilibili.com/${uid}/dynamic` : "";
  if (!nested) caption.appendChild(link2(space, "adc-face-link")).append(image2((0, import_chunk_C6VMXXLQ.bilibiliThumb)(author.face, "32w_32h_1c"), "adc-face", ""));
  caption.append(link2(space, "adc-name xp-caption-title", nested ? `@${author.name || uid || "\u672A\u77E5"}` : author.name || uid || "\u672A\u77E5"));
  if (author.pub_action) caption.append(node("span", "adc-action", author.pub_action));
  if (raw?.modules?.module_tag?.text) caption.append(node("span", "adc-pin", raw.modules.module_tag.text));
  caption.append(node("span", "adc-tag", typeLabels[raw?.type] ?? "\u52A8\u6001"));
  const content = card2.appendChild(body(raw, linkTimes));
  for (const grid of content.querySelectorAll(".adc-pics:not([data-picture-title])")) grid.dataset.pictureTitle = `\u52A8\u6001\u56FE\u7247 - ${author.name || uid || "\u672A\u77E5"}`;
  if (!nested) {
    const stat = raw?.modules?.module_stat ?? {}, actions = node("div", "adc-actions");
    for (const [label, key] of [["\u8F6C\u53D1", "forward"], ["\u8BC4\u8BBA", "comment"], ["\u70B9\u8D5E", "like"]]) {
      const button2 = actions.appendChild(node("button", `adc-button atelier-control adc-${key}`, label));
      button2.type = "button";
      button2.dataset.action = key;
      button2.dataset.label = label;
      button2.dataset.count = String(Math.max(0, Number(stat[key]?.count) || 0));
      const value = count(stat[key]?.count);
      if (value) button2.textContent = `${label} ${value}`;
      if (key === "like") button2.setAttribute("aria-pressed", String(stat.like?.status === true));
      if (stat[key]?.disabled || stat[key]?.forbidden) {
        button2.disabled = true;
        button2.title = key === "comment" ? "\u8FD9\u6761\u52A8\u6001\u7684\u8BC4\u8BBA\u533A\u5DF2\u5173\u95ED" : key === "like" ? "\u8FD9\u6761\u52A8\u6001\u4E0D\u80FD\u70B9\u8D5E" : "\u8FD9\u6761\u52A8\u6001\u4E0D\u80FD\u8F6C\u53D1";
      }
    }
    const last = node("div", "adc-last");
    if (content.lastElementChild) last.append(content.lastElementChild);
    last.append(actions);
    content.append(last);
  }
  const when = (0, import_chunk_MLCC5NWE.withTimestamp)(typeof author.pub_time === "string" ? author.pub_time.trim() : "", author.pub_ts);
  if (when && !nested || linkTimes) {
    const pane = card2.appendChild(node("footer", "adc-footer xp-status")).appendChild(node("span", "xp-status-pane"));
    const text = when ? `\u53D1\u5E03\u4E8E ${when}` : "\u67E5\u770B\u539F\u5E16";
    if (linkTimes) pane.append(link2(dynamicUrl(raw), "adc-link", text));
    else pane.textContent = text;
  }
  return card2;
}
function dynamicContentParts(raw) {
  const parts = [];
  for (let item = raw; item; item = item.orig) {
    const dynamic = item.modules?.module_dynamic, major2 = dynamic?.major;
    parts.push({ body: dynamic?.desc?.text || dynamic?.desc?.rich_text_nodes?.map((n) => n.text || "").join("") });
    if (!major2) continue;
    for (const key of ["archive", "pgc", "ugc_season", "opus", "article", "common", "music", "courses", "live"]) {
      const media2 = major2[key];
      if (media2) parts.push({
        title: media2.title,
        body: media2.summary?.text || media2.desc || media2.sub_title || media2.label || media2.desc_first,
        video: ["archive", "pgc", "ugc_season", "courses"].includes(key)
      });
    }
  }
  return parts;
}
function dynamicCardStyles(root) {
  const viewed = `${root} .adc-card:has(> .adc-body > .adc-video .btnIsView, > .adc-body > .adc-last > .adc-video .btnIsView)`;
  return `
${root}{display:flex;flex-direction:column;gap:8px;color:var(--xp-ink);${import_chunk_O6TKS443.xpFont};text-align:left}
${root} .adc-caption{gap:5px}
${root} .adc-face-link{flex:none;display:block}
${root} .adc-face{display:block;width:16px;height:16px;object-fit:cover}
${root} .adc-name{flex:0 1 auto!important;color:inherit!important;text-decoration:none}
${root} .adc-action{flex:none;white-space:nowrap}
${root} .adc-tag,${root} .adc-pin{flex:none;white-space:nowrap}
${root} .adc-caption>.adc-pin{margin-left:auto}${root} .adc-caption>.adc-action+.adc-tag,${root} .adc-caption>.adc-name+.adc-tag{margin-left:auto}
${root} .adc-pin::before,${root} .adc-pin+.adc-tag::before{content:"\xB7 "}
${root} .adc-card>.adc-body{background:var(--xp-face);border:1px solid var(--xp-edge);margin:1px 0 0}
${root} .adc-body{padding:7px 9px;display:flex;flex-direction:column;gap:7px;overflow-wrap:anywhere}
${root} .adc-text{white-space:normal}${root} :is(.adc-link,.adc-more){color:var(--xp-task-link)}${root} :is(.adc-link,.adc-more):hover{color:var(--xp-highlight)}
${root} .adc-emoji{width:20px;height:20px;vertical-align:text-bottom;image-rendering:auto}${root} .adc-emoji-large{width:40px;height:40px}
${root} .adc-opus{display:flex;flex-direction:column;gap:6px}${root} .adc-opus-title{font-weight:bold}
${root} .adc-pics{display:grid;gap:3px;max-width:420px}${root} .adc-pics-2{grid-template-columns:repeat(2,1fr)}${root} .adc-pics-3{grid-template-columns:repeat(3,1fr)}
${root} .adc-pic{display:block;border:1px solid var(--xp-edge);background:var(--xp-face);aspect-ratio:1;overflow:hidden}${root} .adc-pics-1 .adc-pic{aspect-ratio:auto;max-height:420px}
${root} :is(.adc-pic,.adc-cover) img{width:100%;height:100%;object-fit:cover;display:block;image-rendering:auto}
${root} .adc-media{position:relative;background:var(--xp-face);border:1px solid;border-color:var(--xp-shadow3d) var(--xp-light3d) var(--xp-light3d) var(--xp-shadow3d);box-shadow:inset 1px 1px var(--xp-dark3d)}
${root} .adc-media{--adc-pad:5px;--adc-cover-w:200px}
${root} .adc-media-link{display:flex;gap:9px;color:var(--xp-ink)!important;text-decoration:none;padding:var(--adc-pad)}
${root} .adc-thumb{position:relative;flex:0 0 var(--adc-cover-w);aspect-ratio:16/9}
${root} .adc-cover{height:100%;background:var(--xp-face);overflow:hidden}
${root} .adc-duration,${root} .adc-badge{position:absolute;${import_chunk_O6TKS443.xpFont};padding:0 3px;color:#fff;background:#000b}
${root} .adc-duration{right:2px;bottom:2px}${root} .adc-badge{left:2px;top:2px;color:var(--xp-caption-ink);background:var(--xp-caption)}
/* \u672A\u770B/\u5DF2\u770B stays in the panel, outside the video's link, 4px inside the
 * cover's top-right corner. No transform: it would stop Chrome snapping the
 * button's edges to device pixels. It is an opaque XP button the size of
 * \u8F6C\u53D1/\u8BC4\u8BBA/\u70B9\u8D5E; the marker's own rule makes it see-through. */
${root} .adc-video>.btnView{opacity:1;position:absolute;left:auto;top:calc(var(--adc-pad) + 4px);right:calc(100% - var(--adc-pad) - var(--adc-cover-w) + 4px);bottom:auto}
${root} .adc-media-info{display:flex;flex-direction:column;gap:3px;min-width:0}
${root} .adc-media-title{font-weight:bold;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
${root} .adc-media-line{color:var(--xp-muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
${root} .adc-nested{background:var(--xp-face);border:1px solid var(--xp-edge)}
${root} .adc-nested>.adc-caption{display:flex;align-items:center;gap:5px;padding:3px 8px 0;color:var(--xp-task-link)}
${root} .adc-nested .adc-name{font-weight:bold}
${root} :is(.adc-none,.adc-elsewhere){margin:0;color:var(--xp-muted)}
${root} .adc-last{display:flex;align-items:flex-end;gap:8px}
${root} .adc-last>:not(.adc-actions){flex:1;min-width:0}
${root} .adc-actions{flex:none;display:flex;gap:3px;margin-left:auto}
${root} .adc-actions .atelier-control{min-width:0}
${root} .adc-video>.btnView.atelier-control{min-width:0;min-height:23px;padding:2px 9px!important}
/* Cards keep the inactive caption bitmap but use the active caption's text. */
${root} .adc-card[data-inactive]>.xp-caption{color:var(--xp-caption-ink)}
${root} .adc-card[data-inactive]>.xp-caption .xp-caption-title{text-shadow:var(--xp-dot) var(--xp-dot) var(--xp-caption-shadow)}
/* The rest of the caption shares the title's font and shadow, in regular
 * weight: one size and baseline at every scale. */
${root} .adc-card[data-inactive]>.xp-caption>:is(.adc-action,.adc-pin,.adc-tag){font:var(--xp-caption-size)/var(--xp-line) var(--xp-caption-font);text-shadow:var(--xp-dot) var(--xp-dot) var(--xp-caption-shadow)}
/* A watched video's card wears silver's inactive window, Luna's only grey. */
${viewed}{border-image-source:var(--xp-grey-frame)}
${viewed}>.xp-caption{border-image-source:var(--xp-grey-caption);color:var(--xp-grey-caption-ink)}
${viewed}>.xp-caption :is(.xp-caption-title,.adc-action,.adc-pin,.adc-tag){text-shadow:none}
${viewed} .adc-body,${viewed} .adc-body :is(.adc-media-link,.adc-link,.adc-more,.adc-media-line){color:var(--xp-graytext)!important}
${root} .adc-forward-box{display:flex;align-items:center;gap:4px;margin:4px 0 0}
${root} .adc-forward-box input{flex:1;min-width:0}
${root} .adc-forward-box .atelier-control{min-width:0}
${root} .adc-footer{margin:0 -1px}
${root} .btnView{z-index:3}
`;
}
var dynamicCardCss = dynamicCardStyles("#atelier-feed");
function ok(raw) {
  if (!raw || raw.code !== 0) throw new import_chunk_O6TKS443.BiliActionError(typeof raw?.message === "string" && raw.message ? raw.message : "\u64CD\u4F5C\u5931\u8D25", Number(raw?.code) || 0);
  return raw.data ?? {};
}
var FeedInteractions = class {
  constructor(read2, write, signingKey, mid) {
    this.read = read2;
    this.write = write;
    this.signingKey = signingKey;
    this.mid = mid;
  }
  get(url, signal = new AbortController().signal) {
    return this.read(url, signal).then(ok, (error) => {
      throw error instanceof import_chunk_O6TKS443.BiliReadError ? new import_chunk_O6TKS443.BiliActionError(error.message, error.status) : error;
    });
  }
  async send(op, payload) {
    return ok(await this.write(op, payload));
  }
  like(dynId, on) {
    return this.send("like", { body: { dyn_id_str: dynId, up: on ? 1 : 2, spmid: "333.1365.0.0" } });
  }
  /** The page's own forward flow: submit check, then the scene-4 create. */
  async forward(dynId, text) {
    const content = { contents: text ? [{ raw_text: text, type: 1, biz_id: "" }] : [] };
    const upload = `${this.mid || 0}_${Math.floor(Date.now() / 1e3)}_${Math.floor(Math.random() * 9e3 + 1e3)}`;
    const request = { content, scene: 4, attach_card: null, upload_id: upload, meta: { app_meta: { from: "create.dynamic.web", mobi_app: "web" } }, option: { aigc: 2 } };
    await this.send("forward-check", { body: { content, scene: 4, attach_card: null, create_option: request.option } });
    return this.send("forward", { query: { platform: "web" }, body: { dyn_req: request, web_repost_src: { dyn_id_str: dynId } } });
  }
  comments(oid, type, mode, next = 0, signal) {
    return this.get(`https://api.bilibili.com/x/v2/reply/main?oid=${oid}&type=${type}&mode=${mode}&next=${next}&ps=20&plat=1`, signal);
  }
  replies(oid, type, root, page, signal) {
    return this.get(`https://api.bilibili.com/x/v2/reply/reply?oid=${oid}&type=${type}&root=${root}&pn=${page}&ps=10`, signal);
  }
  /** Signed the way the comment component signs its posts. */
  async post(options) {
    const body2 = { oid: options.oid, type: options.type, message: options.message, plat: 1, gaia_source: "main_web" };
    if (options.root) {
      body2.root = options.root;
      body2.parent = options.parent || options.root;
    }
    if (options.pictures?.length) body2.pictures = JSON.stringify(options.pictures);
    const signed = new URLSearchParams((0, import_chunk_D7JLLO2C.localFollowWbiQuery)({ web_location: "333.1365" }, await this.signingKey(new AbortController().signal)));
    return this.send("reply", { query: Object.fromEntries(signed), body: body2 });
  }
  likeReply(oid, type, rpid, on) {
    return this.send("reply-like", { body: { oid, type, rpid, action: on ? 1 : 0 } });
  }
  hateReply(oid, type, rpid, on) {
    return this.send("reply-hate", { body: { oid, type, rpid, action: on ? 1 : 0 } });
  }
  deleteReply(oid, type, rpid) {
    return this.send("reply-delete", { body: { oid, type, rpid } });
  }
  async reportReasons(oid, type, rpid) {
    const data = await this.get(`https://api.bilibili.com/x/v2/reply/report/metadata?oid=${oid}&type=${type}&rpid=${rpid}`);
    return (Array.isArray(data.reason_list) ? data.reason_list : []).filter((reason) => Number.isFinite(Number(reason?.tag_id)) && typeof reason?.tag_name === "string").map((reason) => ({ id: Number(reason.tag_id), name: reason.tag_name }));
  }
  report(oid, type, rpid, reason, content) {
    return this.send("reply-report", { body: { oid, type, rpid, reason, content, gaia_source: "main_web" } });
  }
  async upload(file) {
    const data = await this.send("upload", { body: { biz: "new_dyn", category: "daily" }, file });
    if (typeof data.image_url !== "string") throw new import_chunk_O6TKS443.BiliActionError("\u56FE\u7247\u4E0A\u4F20\u5931\u8D25");
    return { img_src: data.image_url, img_width: Number(data.image_width) || 0, img_height: Number(data.image_height) || 0, img_size: Number(data.img_size) || 0 };
  }
  /** A commenter's card, as Bilibili's own user card reads it. */
  userCard(mid, signal) {
    return this.get(`https://api.bilibili.com/x/web-interface/card?mid=${mid}`, signal);
  }
  /** 0 not followed, 1 悄悄关注, 2 关注, 6 互粉 (128 blocked). */
  async followState(mid) {
    return Number((await this.get(`https://api.bilibili.com/x/relation?fid=${mid}`)).attribute) || 0;
  }
  /** act 1 follows, 2 unfollows, 4 drops a 悄悄关注. */
  follow(mid, act) {
    return this.send("follow", { body: { fid: mid, act, re_src: 14, cross_domain: true, gaia_source: "main_web" } });
  }
  async followTags() {
    const data = await this.get("https://api.bilibili.com/x/relation/tags");
    return (Array.isArray(data) ? data : []).filter((tag) => Number.isFinite(Number(tag?.tagid))).map((tag) => ({ id: Number(tag.tagid), name: String(tag.name ?? "") }));
  }
  async userTags(mid) {
    const data = await this.get(`https://api.bilibili.com/x/relation/tag/user?fid=${mid}`);
    return Object.keys(data && typeof data === "object" ? data : {}).map(Number).filter(Number.isFinite);
  }
  setUserTags(mid, tags) {
    return this.send("follow-tags", { body: { fids: mid, tagids: tags.length ? tags.join(",") : "0" } });
  }
  /** Read once per page; the panel keeps the answer. */
  emotes() {
    return this.emotePackages ??= this.get("https://api.bilibili.com/x/emote/user/panel/web?business=reply").then(
      (data) => (Array.isArray(data.packages) ? data.packages : []).map((item) => ({
        id: Number(item?.id) || 0,
        name: String(item?.text ?? ""),
        icon: String(item?.url ?? ""),
        emotes: (Array.isArray(item?.emote) ? item.emote : []).filter((emote) => typeof emote?.text === "string").map((emote) => ({ text: emote.text, url: typeof emote.url === "string" ? emote.url : "", large: Number(emote?.meta?.size) === 2 }))
      })).filter((item) => item.emotes.length)
    ).catch((error) => {
      this.emotePackages = void 0;
      throw error;
    });
  }
};
function videoDialog(options) {
  return new Promise((resolve) => {
    (0, import_chunk_O6TKS443.ensureLunaTheme)();
    const before = document.activeElement;
    const dialog = (0, import_chunk_MLCC5NWE.el)("dialog", "atelier-dialog xp-window vl-dialog");
    dialog.setAttribute("data-bili-blocker-ui", "");
    const caption = dialog.appendChild((0, import_chunk_MLCC5NWE.el)("header", "xp-caption"));
    const heading = caption.appendChild((0, import_chunk_MLCC5NWE.el)("h2", "", options.title));
    heading.id = `vl-dialog-${crypto.randomUUID()}`;
    dialog.setAttribute("aria-labelledby", heading.id);
    const dismiss = caption.appendChild((0, import_chunk_MLCC5NWE.el)("button", "xp-caption-button"));
    dismiss.type = "button";
    dismiss.dataset.kind = "close";
    dismiss.title = "\u5173\u95ED";
    dismiss.setAttribute("aria-label", "\u5173\u95ED");
    const body2 = dialog.appendChild((0, import_chunk_MLCC5NWE.el)("div", "atelier-dialog-body"));
    const actions = dialog.appendChild((0, import_chunk_MLCC5NWE.el)("div", "atelier-dialog-actions"));
    let settled = false;
    const cleanup = (0, import_chunk_O6TKS443.observeCrispText)(dialog);
    const finish = (value2) => {
      if (settled) return;
      settled = true;
      cleanup();
      dialog.remove();
      if (before?.isConnected) before.focus();
      resolve(value2);
    };
    const value = options.build(body2, finish);
    const ok2 = actions.appendChild((0, import_chunk_MLCC5NWE.el)("button", "atelier-control xp-default", options.confirm ?? "\u786E\u5B9A"));
    ok2.type = "button";
    ok2.addEventListener("click", () => {
      const result = value();
      if (result === null) {
        (0, import_chunk_O6TKS443.sound)("error");
        return;
      }
      (0, import_chunk_O6TKS443.sound)("click");
      finish(result);
    });
    const cancel = actions.appendChild((0, import_chunk_MLCC5NWE.el)("button", "atelier-control", "\u53D6\u6D88"));
    cancel.type = "button";
    cancel.addEventListener("click", () => {
      (0, import_chunk_O6TKS443.sound)("click");
      finish(null);
    });
    dismiss.addEventListener("click", () => {
      (0, import_chunk_O6TKS443.sound)("close");
      finish(null);
    });
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      finish(null);
    });
    dialog.addEventListener("keydown", (event) => {
      event.stopPropagation();
      if (event.key === "Escape") {
        event.preventDefault();
        finish(null);
      }
    });
    document.body.append(dialog);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    (0, import_chunk_O6TKS443.sound)("open");
    (body2.querySelector("input,button") ?? ok2).focus();
  });
}
var lunaDialogCss = `.vl-dialog{width:min(360px,calc(100vw - 32px))}
.vl-dialog .vl-choice{display:flex;align-items:center;gap:2px;min-height:22px}
/* appearance:none boxes have no width of their own: the dialog's 100% must
   become the bitmap's size, never auto (0 px, so 1 \u679A/2 \u679A had no radio). */
.vl-dialog .vl-choice input[type=checkbox]{flex:none;width:var(--xp-checkbox-w,13px)!important}
.vl-dialog .vl-choice input[type=radio]{flex:none;width:var(--xp-radio-w,13px)!important}
.vl-dialog-row{display:flex;align-items:center;gap:12px;margin:0 0 8px}
.vl-dialog-note{margin:8px 0 0!important}
.vl-folders{display:flex;flex-direction:column;max-height:260px;overflow:auto;padding:2px 4px;margin:0 0 8px;background:var(--xp-window);border:1px solid var(--xp-edge)}
.vl-folder{justify-content:flex-start}.vl-folder-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vl-new-folder{gap:4px}.vl-new-folder input{flex:1;min-width:0;width:auto!important}
.vl-dialog .vl-muted{color:var(--xp-muted)}
`;
var followed = (attribute) => attribute === 1 || attribute === 2 || attribute === 6;
var blacklisted = (attribute) => attribute === 128;
var followLabel = (attribute) => attribute === 6 ? "\u5DF2\u4E92\u7C89" : attribute === 1 ? "\u6084\u6084\u5173\u6CE8" : attribute === 2 ? "\u5DF2\u5173\u6CE8" : "\uFF0B \u5173\u6CE8";
var states = /* @__PURE__ */ new Map();
var painters = /* @__PURE__ */ new WeakMap();
var repaint = (selector) => {
  for (const node3 of document.querySelectorAll(selector)) painters.get(node3)?.();
};
var knownFollowState = (mid) => states.get(mid);
function setFollowState(mid, attribute) {
  states.set(mid, attribute);
  repaint(`.vl-follow[data-follow-mid="${mid}"],.vl-relation[data-follow-mid="${mid}"]`);
}
var note = (message, tone) => (0, import_chunk_O6TKS443.showInfoLog)(message, tone);
function followButton(person, options, className = "") {
  const button2 = (0, import_chunk_MLCC5NWE.xpButton)("", () => void click(), `vl-follow ${className}`.trim());
  const paint = () => {
    const attribute = states.get(person.mid) ?? 0;
    button2.textContent = followLabel(attribute);
    button2.classList.toggle("xp-default", !followed(attribute));
    button2.setAttribute("aria-pressed", String(followed(attribute)));
    if (followed(attribute)) button2.append((0, import_chunk_MLCC5NWE.el)("span", "vl-drop"));
  };
  button2.dataset.followMid = person.mid;
  painters.set(button2, paint);
  if (!options.me) {
    button2.disabled = true;
    button2.title = "\u767B\u5F55\u540E\u53EF\u7528";
  }
  paint();
  async function click() {
    const attribute = states.get(person.mid) ?? 0;
    if (!followed(attribute)) {
      button2.disabled = true;
      try {
        await options.api.follow(person.mid, 1);
        setFollowState(person.mid, 2);
        note(`\u5DF2\u5173\u6CE8 ${person.name}`, "success");
      } catch (error) {
        note(options.failure(error), "error");
      } finally {
        button2.disabled = false;
        paint();
      }
      return;
    }
    (0, import_chunk_S4VSSIJQ.openMenu)([
      { label: "\u8BBE\u7F6E\u5206\u7EC4\u2026", action: () => void chooseTags(person, options) },
      "separator",
      { label: "\u53D6\u6D88\u5173\u6CE8", action: async () => {
        if (!await (0, import_chunk_O6TKS443.atelierConfirm)(`\u786E\u5B9A\u4E0D\u518D\u5173\u6CE8 ${person.name} \u5417\uFF1F`, "\u53D6\u6D88\u5173\u6CE8")) return;
        try {
          await options.api.follow(person.mid, attribute === 1 ? 4 : 2);
          setFollowState(person.mid, 0);
          note(`\u5DF2\u53D6\u6D88\u5173\u6CE8 ${person.name}`, "success");
        } catch (error) {
          note(options.failure(error), "error");
        }
      } }
    ], button2);
  }
  return button2;
}
async function chooseTags(person, options) {
  let tags, current2;
  try {
    [tags, current2] = await Promise.all([options.api.followTags(), options.api.userTags(person.mid)]);
  } catch (error) {
    note(options.failure(error), "error");
    return;
  }
  const picked = await videoDialog({ title: `\u8BBE\u7F6E\u5206\u7EC4 - ${person.name}`, build: (body2) => {
    const list = body2.appendChild((0, import_chunk_MLCC5NWE.el)("div", "vl-folders"));
    const boxes = tags.filter((tag) => tag.id !== 0 && tag.id !== -10).map((tag) => {
      const label = list.appendChild((0, import_chunk_MLCC5NWE.el)("label", "vl-choice vl-folder"));
      const box = label.appendChild((0, import_chunk_MLCC5NWE.el)("input"));
      box.type = "checkbox";
      box.checked = current2.includes(tag.id);
      label.append((0, import_chunk_MLCC5NWE.el)("span", "vl-folder-name", tag.name));
      return [tag.id, box];
    });
    if (!boxes.length) list.append((0, import_chunk_MLCC5NWE.el)("p", "vl-muted", "\u8FD8\u6CA1\u6709\u81EA\u5EFA\u5206\u7EC4\uFF1B\u4E0D\u52FE\u9009\u5C31\u7559\u5728\u9ED8\u8BA4\u5206\u7EC4\u3002"));
    return () => boxes.filter(([, box]) => box.checked).map(([id]) => id);
  } });
  if (!picked) return;
  try {
    await options.api.setUserTags(person.mid, picked);
    note("\u5206\u7EC4\u5DF2\u4FDD\u5B58", "success");
  } catch (error) {
    note(options.failure(error), "error");
  }
}
var watchingLocal = false;
function localFollowButton(person) {
  const button2 = (0, import_chunk_MLCC5NWE.el)("button", "atelier-control vl-local-follow");
  button2.type = "button";
  const on = () => (0, import_chunk_D7JLLO2C.localFollowSnapshot)().accounts.some((account) => account.uid === person.mid);
  const paint = () => {
    button2.textContent = on() ? "\u79FB\u9664\u672C\u5730\u5173\u6CE8" : "\u6DFB\u52A0\u672C\u5730\u5173\u6CE8";
    button2.setAttribute("aria-pressed", String(on()));
  };
  button2.addEventListener("click", () => {
    (0, import_chunk_O6TKS443.sound)("click");
    if (on()) (0, import_chunk_D7JLLO2C.removeLocalFollow)(person.mid);
    else {
      (0, import_chunk_D7JLLO2C.addLocalFollow)({ uid: person.mid, name: person.name, face: person.face });
      (0, import_chunk_D7JLLO2C.writeLocalFollowCache)(person.mid, { name: person.name, face: person.face });
    }
    paint();
  });
  button2.dataset.followMid = person.mid;
  painters.set(button2, paint);
  if (!watchingLocal) {
    watchingLocal = true;
    window.addEventListener(import_chunk_D7JLLO2C.localFollowChangedEvent, () => repaint(".vl-local-follow[data-follow-mid],.vl-relation[data-follow-mid]"));
  }
  paint();
  return button2;
}
var watchingRelation = false;
var isLocallyBlocked = (mid) => import_chunk_S4VSSIJQ.config.blocker.enabled && (0, import_chunk_D7JLLO2C.readRuleSnapshot)().precise_uid.some((uid) => String(uid) === mid);
function relationButton(person, options, className = "") {
  const button2 = (0, import_chunk_MLCC5NWE.xpButton)("", () => openRelationMenu(), `vl-relation ${className}`.trim());
  const isLocal = () => (0, import_chunk_D7JLLO2C.localFollowSnapshot)().accounts.some((account) => account.uid === person.mid);
  const paint = () => {
    const attribute = states.get(person.mid) ?? 0;
    const blocked = isLocallyBlocked(person.mid);
    const platBlack = blacklisted(attribute);
    const platFollow = followed(attribute);
    const localFollow = isLocal();
    let label = "\uFF0B \u5173\u6CE8";
    if (blocked) label = "\u5DF2\u5C4F\u853D";
    else if (platBlack) label = "\u5DF2\u62C9\u9ED1";
    else if (platFollow && localFollow) label = attribute === 6 ? "\u5DF2\u4E92\u7C89\xB7\u672C" : "\u5DF2\u5173\u6CE8\xB7\u672C";
    else if (platFollow) label = followLabel(attribute);
    else if (localFollow) label = "\u672C\u5730\u5173\u6CE8";
    button2.textContent = label;
    button2.append((0, import_chunk_MLCC5NWE.el)("span", "vl-drop"));
    button2.classList.toggle("xp-default", !blocked && !platBlack && !platFollow && !localFollow);
    button2.classList.toggle("vl-rel-blocked", blocked || platBlack);
    button2.setAttribute("aria-pressed", String(blocked || platBlack || platFollow || localFollow));
  };
  async function doPlatformFollow(on) {
    const attribute = states.get(person.mid) ?? 0;
    if (!on) {
      if (!await (0, import_chunk_O6TKS443.atelierConfirm)(`\u786E\u5B9A\u4E0D\u518D\u5173\u6CE8 ${person.name} \u5417\uFF1F`, "\u53D6\u6D88\u5173\u6CE8")) return;
    }
    button2.disabled = true;
    try {
      await options.api.follow(person.mid, on ? 1 : attribute === 1 ? 4 : 2);
      setFollowState(person.mid, on ? 2 : 0);
      note(on ? `\u5DF2\u5173\u6CE8 ${person.name}` : `\u5DF2\u53D6\u6D88\u5173\u6CE8 ${person.name}`, "success");
    } catch (error) {
      note(options.failure(error), "error");
    } finally {
      button2.disabled = false;
      paint();
    }
  }
  function doLocalFollow(on) {
    if (on) {
      (0, import_chunk_D7JLLO2C.addLocalFollow)({ uid: person.mid, name: person.name, face: person.face });
      (0, import_chunk_D7JLLO2C.writeLocalFollowCache)(person.mid, { name: person.name, face: person.face });
      note(`\u5DF2\u6DFB\u52A0\u672C\u5730\u5173\u6CE8\uFF1A${person.name}`, "success");
    } else {
      (0, import_chunk_D7JLLO2C.removeLocalFollow)(person.mid);
      note(`\u5DF2\u79FB\u9664\u672C\u5730\u5173\u6CE8\uFF1A${person.name}`, "success");
    }
    repaint(`.vl-local-follow[data-follow-mid="${person.mid}"],.vl-relation[data-follow-mid="${person.mid}"]`);
  }
  async function doLocalBlock() {
    const attribute = states.get(person.mid) ?? 0;
    const platFollow = followed(attribute) && !!options.me;
    const localFollow = isLocal();
    const extra = platFollow && localFollow ? "\u8FD9\u5C06\u540C\u65F6\u53D6\u6D88\u5E73\u53F0\u5173\u6CE8\u5E76\u79FB\u9664\u672C\u5730\u5173\u6CE8\u3002" : platFollow ? "\u8FD9\u5C06\u540C\u65F6\u53D6\u6D88\u5E73\u53F0\u5173\u6CE8\u3002" : localFollow ? "\u8FD9\u5C06\u540C\u65F6\u79FB\u9664\u672C\u5730\u5173\u6CE8\u3002" : "";
    const message = `\u786E\u5B9A\u5728\u672C\u5730\u5C4F\u853D UP \u4E3B\u300C${person.name}\u300D\uFF08UID: ${person.mid}\uFF09\u5417\uFF1F${extra}`;
    if (!await (0, import_chunk_O6TKS443.atelierConfirm)(message, "\u5C4F\u853D UP\uFF08\u672C\u5730\uFF09")) return;
    button2.disabled = true;
    try {
      if (platFollow) {
        await options.api.follow(person.mid, attribute === 1 ? 4 : 2);
        setFollowState(person.mid, 0);
      }
      if (localFollow) (0, import_chunk_D7JLLO2C.removeLocalFollow)(person.mid);
      (0, import_chunk_D7JLLO2C.addRuleItem)("precise_uid", person.mid);
      (0, import_chunk_O6TKS443.notifyBlockHistoryChanged)();
      note(`\u5DF2\u672C\u5730\u5C4F\u853D UP\uFF1A${person.name}`, "success");
    } catch (error) {
      note(options.failure(error), "error");
    } finally {
      button2.disabled = false;
      repaint(`.vl-relation[data-follow-mid="${person.mid}"]`);
    }
  }
  function doLocalUnblock() {
    const uid = Number(person.mid) || person.mid;
    (0, import_chunk_D7JLLO2C.removeRuleItem)("precise_uid", uid);
    (0, import_chunk_O6TKS443.removeHistoryByRules)([{ key: "precise_uid", value: uid }]);
    (0, import_chunk_O6TKS443.notifyBlockHistoryChanged)();
    note(`\u5DF2\u89E3\u9664\u672C\u5730\u5C4F\u853D\uFF1A${person.name}`, "success");
    repaint(`.vl-relation[data-follow-mid="${person.mid}"]`);
  }
  function openRelationMenu() {
    const attribute = states.get(person.mid) ?? 0;
    const blocked = isLocallyBlocked(person.mid);
    const platBlack = blacklisted(attribute);
    if (blocked) {
      (0, import_chunk_S4VSSIJQ.openMenu)([{ label: "\u89E3\u9664\u672C\u5730\u5C4F\u853D", action: doLocalUnblock }], button2);
      return;
    }
    if (platBlack) {
      const items2 = [{ label: "B \u7AD9\u8D26\u53F7\u5DF2\u62C9\u9ED1\u8BE5\u7528\u6237", disabled: true }];
      if (import_chunk_S4VSSIJQ.config.blocker.enabled) {
        items2.push("separator", { label: "\u540C\u65F6\u52A0\u5165\u672C\u5730\u5C4F\u853D", action: () => void doLocalBlock() });
      }
      (0, import_chunk_S4VSSIJQ.openMenu)(items2, button2);
      return;
    }
    const platFollow = followed(attribute);
    const localFollow = isLocal();
    const items = [];
    if (!options.me) {
      items.push({ label: "\u5E73\u53F0\u5173\u6CE8\uFF08\u767B\u5F55\u540E\u53EF\u7528\uFF09", disabled: true });
    } else if (!platFollow) {
      items.push({ label: "\u5E73\u53F0\u5173\u6CE8", action: () => void doPlatformFollow(true) });
    } else {
      items.push(
        { label: "\u8BBE\u7F6E\u5173\u6CE8\u5206\u7EC4\u2026", action: () => void chooseTags(person, options) },
        { label: "\u53D6\u6D88\u5E73\u53F0\u5173\u6CE8", action: () => void doPlatformFollow(false) }
      );
    }
    items.push(localFollow ? { label: "\u79FB\u9664\u672C\u5730\u5173\u6CE8", checked: true, action: () => doLocalFollow(false) } : { label: "\u6DFB\u52A0\u672C\u5730\u5173\u6CE8", action: () => doLocalFollow(true) });
    if (import_chunk_S4VSSIJQ.config.blocker.enabled) {
      items.push("separator", { label: "\u5C4F\u853D UP\uFF08\u672C\u5730\uFF09", action: () => void doLocalBlock() });
    }
    (0, import_chunk_S4VSSIJQ.openMenu)(items, button2);
  }
  button2.dataset.followMid = person.mid;
  painters.set(button2, paint);
  if (!watchingRelation) {
    watchingRelation = true;
    window.addEventListener(import_chunk_D7JLLO2C.localFollowChangedEvent, () => repaint(".vl-relation[data-follow-mid]"));
    window.addEventListener(import_chunk_O6TKS443.historyChangedEvent, () => repaint(".vl-relation[data-follow-mid]"));
  }
  paint();
  return button2;
}
var officialIcons = {
  0: "https://i0.hdslb.com/bfs/seed/jinkela/short/user-avatar/personal.svg",
  1: "https://i0.hdslb.com/bfs/seed/jinkela/short/user-avatar/business.svg"
};
var showDelay = 500;
var hideDelay = 300;
var hosts = /* @__PURE__ */ new WeakMap();
var reads = /* @__PURE__ */ new Map();
var stateReads = /* @__PURE__ */ new Set();
function markUserCard(anchor, seed) {
  anchor.dataset.userCard = seed.mid;
  anchor.dataset.userName = seed.name;
  anchor.dataset.userFace = seed.face;
  anchor.dataset.userLevel = String(seed.level || "");
  if (seed.location) anchor.dataset.userLocation = seed.location;
  else delete anchor.dataset.userLocation;
}
function enableUserCards(area, host) {
  hosts.set(area, host);
  start();
}
function hostOf(anchor) {
  for (let node3 = anchor; node3; node3 = node3.parentElement) {
    const host = hosts.get(node3);
    if (host) return host;
  }
  return void 0;
}
function read(api, mid) {
  let card2 = reads.get(mid);
  if (!card2) {
    card2 = api.userCard(mid).then((data) => {
      const raw = data?.card ?? {}, type = Number(raw.Official?.type), title = String(raw.Official?.title ?? "").trim();
      return {
        name: String(raw.name ?? ""),
        face: String(raw.face ?? ""),
        level: Number(raw.level_info?.current_level) || 0,
        sign: String(raw.sign ?? "").trim(),
        official: (type === 0 || type === 1) && title ? { type, title } : null,
        following: Number(raw.attention) || 0,
        fans: Number(data?.follower ?? raw.fans) || 0,
        likes: Number(data?.like_num) || 0
      };
    });
    card2.catch(() => {
      if (reads.get(mid) === card2) reads.delete(mid);
    });
    reads.set(mid, card2);
  }
  return card2;
}
var started2 = false;
var card = null;
var owner = null;
var pending = null;
var showTimer = 0;
var hideTimer = 0;
function start() {
  if (started2) return;
  started2 = true;
  const anchorOf = (target) => target instanceof Element ? target.closest("[data-user-card]") : null;
  const inside = (target) => !!card && target instanceof Node && card.contains(target);
  document.addEventListener("mouseover", (event) => {
    if (inside(event.target)) {
      clearTimeout(hideTimer);
      return;
    }
    const anchor = anchorOf(event.target);
    if (!anchor || !hostOf(anchor) || !(0, import_chunk_O6TKS443.readInterfacePrefs)().userCard) return;
    if (anchor === owner) {
      clearTimeout(hideTimer);
      return;
    }
    if (anchor === pending) return;
    clearTimeout(showTimer);
    pending = anchor;
    showTimer = window.setTimeout(() => {
      pending = null;
      if (anchor.isConnected) open(anchor);
    }, showDelay);
  });
  document.addEventListener("mouseout", (event) => {
    const from = anchorOf(event.target), into = event.relatedTarget;
    if (from && from === pending && anchorOf(into) !== from) {
      clearTimeout(showTimer);
      pending = null;
    }
    if (!card || !from && !inside(event.target)) return;
    if (inside(into) || owner && into instanceof Node && owner.contains(into)) return;
    clearTimeout(hideTimer);
    hideTimer = window.setTimeout(hideLater, hideDelay);
  });
  document.addEventListener("pointerdown", (event) => {
    if (card && !inside(event.target) && !(owner && event.target instanceof Node && owner.contains(event.target))) close();
  }, true);
  window.addEventListener("scroll", (event) => {
    if (card && !inside(event.target)) close();
  }, true);
  document.addEventListener("keydown", (event) => {
    if (card && event.key === "Escape") close();
  }, true);
  window.addEventListener(import_chunk_O6TKS443.interfaceChanged, () => {
    if (!(0, import_chunk_O6TKS443.readInterfacePrefs)().userCard) close();
  });
}
function hideLater() {
  if (pending || card?.querySelector("[data-menu-open]")) {
    hideTimer = window.setTimeout(hideLater, hideDelay);
    return;
  }
  close();
}
function close() {
  clearTimeout(hideTimer);
  clearTimeout(showTimer);
  pending = null;
  card?.remove();
  card = null;
  owner = null;
}
function open(anchor) {
  const host = hostOf(anchor), mid = anchor.dataset.userCard ?? "";
  if (!host || !/^\d+$/.test(mid)) return;
  close();
  const seed = {
    name: anchor.dataset.userName ?? "",
    face: anchor.dataset.userFace ?? "",
    level: Number(anchor.dataset.userLevel) || 0,
    location: (0, import_chunk_C6VMXXLQ.stripIpPrefix)(anchor.dataset.userLocation ?? "")
  };
  const space = `https://space.bilibili.com/${mid}`;
  const root = (0, import_chunk_MLCC5NWE.el)("div", "acm-card xp-menu");
  root.setAttribute("data-bili-blocker-ui", "");
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-label", seed.name || mid);
  root.dataset.mid = mid;
  const top = root.appendChild((0, import_chunk_MLCC5NWE.el)("div", "acm-card-top"));
  const avatar = top.appendChild((0, import_chunk_MLCC5NWE.link)("acm-card-face", "", space)).appendChild((0, import_chunk_MLCC5NWE.el)("img"));
  avatar.alt = "";
  avatar.referrerPolicy = "no-referrer";
  const info = top.appendChild((0, import_chunk_MLCC5NWE.el)("div", "acm-card-info"));
  const head = info.appendChild((0, import_chunk_MLCC5NWE.el)("div", "acm-card-head"));
  const name = head.appendChild((0, import_chunk_MLCC5NWE.link)("acm-card-name", "", space));
  const level = head.appendChild((0, import_chunk_MLCC5NWE.el)("span", "acm-card-level"));
  const where = head.appendChild((0, import_chunk_MLCC5NWE.el)("span", "acm-card-where atelier-ip-location"));
  const official = info.appendChild((0, import_chunk_MLCC5NWE.el)("div", "acm-card-official"));
  official.hidden = true;
  const sign = info.appendChild((0, import_chunk_MLCC5NWE.el)("p", "acm-card-sign"));
  sign.hidden = true;
  const stats = info.appendChild((0, import_chunk_MLCC5NWE.el)("div", "acm-card-stats", "\u6B63\u5728\u8BFB\u53D6\u2026"));
  let currentWhere = ((0, import_chunk_O6TKS443.readInterfacePrefs)().ipLocation ? (0, import_chunk_C6VMXXLQ.cachedUserIpLocation)(mid) : void 0) || seed.location;
  const paintWhere = () => {
    where.textContent = currentWhere ? `${level.textContent ? "\xB7 " : ""}${currentWhere}` : "";
    where.hidden = !currentWhere;
  };
  const paint = (person) => {
    avatar.src = (0, import_chunk_C6VMXXLQ.bilibiliThumb)(person.face, "96w_96h_1c");
    name.textContent = person.name || mid;
    level.textContent = person.level > 0 ? `Lv${person.level}` : "";
    paintWhere();
  };
  paint(seed);
  if (mid !== host.me) {
    const person = { mid, name: seed.name || mid, face: seed.face };
    const actions = root.appendChild((0, import_chunk_MLCC5NWE.el)("div", "acm-card-actions"));
    const options = { api: host.api, me: host.me, failure: host.failure };
    const follow = followButton(person, options);
    const whisper = host.me ? (0, import_chunk_MLCC5NWE.link)("xp-button", "\u79C1\u4FE1", `https://message.bilibili.com/#whisper/mid${mid}`) : (0, import_chunk_MLCC5NWE.xpButton)("\u79C1\u4FE1", () => {
    });
    if (!host.me) {
      whisper.disabled = true;
      whisper.title = "\u767B\u5F55\u540E\u53EF\u7528";
    }
    actions.append(follow, whisper, localFollowButton(person));
    if (host.me && knownFollowState(mid) === void 0) {
      follow.disabled = true;
      if (!stateReads.has(mid)) {
        stateReads.add(mid);
        host.api.followState(mid).then((attribute) => setFollowState(mid, attribute), () => {
          stateReads.delete(mid);
        }).finally(() => {
          for (const button2 of document.querySelectorAll(`.acm-card .vl-follow[data-follow-mid="${mid}"]`)) button2.disabled = knownFollowState(mid) === void 0;
        });
      }
    }
  }
  (document.fullscreenElement ?? document.body).append(root);
  card = root;
  owner = anchor;
  (0, import_chunk_O6TKS443.observeCrispText)(root);
  place(root, anchor);
  read(host.api, mid).then((data) => {
    if (card !== root) return;
    paint({ name: data.name || seed.name, face: data.face || seed.face, level: data.level || seed.level });
    if (data.official) {
      const icon = (0, import_chunk_MLCC5NWE.el)("img");
      icon.src = officialIcons[data.official.type];
      icon.alt = data.official.type === 0 ? "\u4E2A\u4EBA\u8BA4\u8BC1" : "\u673A\u6784\u8BA4\u8BC1";
      icon.referrerPolicy = "no-referrer";
      official.replaceChildren(icon, (0, import_chunk_MLCC5NWE.el)("span", "", data.official.title));
      official.hidden = false;
    }
    if (data.sign) {
      sign.textContent = data.sign;
      sign.hidden = false;
    }
    stats.replaceChildren((0, import_chunk_MLCC5NWE.link)("", `\u5173\u6CE8 ${(0, import_chunk_C6VMXXLQ.formatCount)(data.following) || 0}`, `${space}/fans/follow`), (0, import_chunk_MLCC5NWE.link)("", `\u7C89\u4E1D ${(0, import_chunk_C6VMXXLQ.formatCount)(data.fans) || 0}`, `${space}/fans/fans`), (0, import_chunk_MLCC5NWE.el)("span", "", `\u83B7\u8D5E ${(0, import_chunk_C6VMXXLQ.formatCount)(data.likes) || 0}`));
    place(root, anchor);
  }, () => {
    if (card === root) {
      stats.textContent = "\u8BFB\u53D6\u5931\u8D25";
      place(root, anchor);
    }
  });
  void (0, import_chunk_C6VMXXLQ.readUserIpLocation)(mid).then((loc) => {
    if (card !== root || !loc || loc === currentWhere) return;
    currentWhere = loc;
    paintWhere();
    place(root, anchor);
  });
}
function place(root, anchor) {
  const rect = anchor.getBoundingClientRect(), width = (0, import_chunk_O6TKS443.screenWidth)(root), height = (0, import_chunk_O6TKS443.screenHeight)(root);
  const across = document.documentElement.clientWidth || innerWidth, down = document.documentElement.clientHeight || innerHeight;
  const below = rect.bottom + 4;
  (0, import_chunk_O6TKS443.placeFixed)(root, { left: Math.max(4, Math.min(rect.left, across - width - 4)), top: below + height > down - 4 ? Math.max(4, rect.top - height - 4) : below });
}
var userCardCss = `
.acm-card{position:fixed;z-index:2147483645;box-sizing:border-box;width:280px;padding:8px;background:var(--xp-face);color:var(--xp-ink);${import_chunk_O6TKS443.xpFont};text-align:left}
.acm-card-top{display:flex;gap:9px}
.acm-card-face{flex:none;display:block;width:48px;height:48px;border:1px solid var(--xp-edge)}
.acm-card-face img{display:block;width:100%;height:100%;object-fit:cover;image-rendering:auto}
.acm-card-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.acm-card-head{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 5px;min-width:0}
.acm-card-name{min-width:0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:bold;color:var(--xp-task-link)!important;text-decoration:none!important}
.acm-card-name:hover{text-decoration:underline!important}
.acm-card-level{flex:none;color:var(--xp-group-text)}
.acm-card-where{flex:none;color:var(--xp-muted);white-space:nowrap}
.acm-card-official{display:flex;align-items:center;gap:3px;min-width:0;color:var(--xp-muted)}
.acm-card-official[hidden],.acm-card-sign[hidden],.acm-card-where[hidden]{display:none}
.acm-card-official img{flex:none;width:14px;height:14px;image-rendering:auto}
.acm-card-sign{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}
.acm-card-stats{display:flex;flex-wrap:wrap;gap:2px 10px;color:var(--xp-muted)}
.acm-card-stats a{color:var(--xp-task-link)!important;text-decoration:none!important}.acm-card-stats a:hover{text-decoration:underline!important}
.acm-card-actions{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px}
.acm-card-actions>*{min-width:0!important}
.acm-card .vl-drop{flex:none;width:0;height:0;margin-left:3px;border:3px solid transparent;border-top-color:currentColor;border-bottom:0}
`;
function node2(tag, className = "", text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== void 0) element.textContent = text;
  return element;
}
function button(label, className, action) {
  const element = node2("button", `atelier-control ${className}`, label);
  element.type = "button";
  element.addEventListener("click", () => action(element));
  return element;
}
var failure = (error) => error instanceof import_chunk_O6TKS443.BiliActionError && error.needsVerification ? "\u9700\u8981\u9A8C\u8BC1\uFF0C\u8BF7\u5728\u539F\u9875\u9762\u64CD\u4F5C" : error instanceof Error ? error.message : "\u64CD\u4F5C\u5931\u8D25";
function scrollBackToComment(element) {
  let scroller = element.parentElement;
  while (scroller && scroller !== document.body && scroller !== document.documentElement) {
    const overflowY = getComputedStyle(scroller).overflowY;
    if ((overflowY === "auto" || overflowY === "scroll") && scroller.scrollHeight > scroller.clientHeight + 1) break;
    scroller = scroller.parentElement;
  }
  if (scroller && scroller !== document.body && scroller !== document.documentElement) {
    const box = scroller.getBoundingClientRect(), rect2 = element.getBoundingClientRect();
    if (rect2.top < box.top) scroller.scrollTop = Math.max(0, scroller.scrollTop + (rect2.top - box.top) - 8);
    return;
  }
  const rect = element.getBoundingClientRect();
  if (rect.top < 0 && typeof window.scrollTo === "function") {
    window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 12) });
  }
}
var timestamp = /(?<![\d:])((?:\d{1,2}:)?[0-5]?\d:[0-5]\d)(?![\d:])/;
var seconds = (value) => value.split(":").reduce((total, part) => total * 60 + Number(part), 0);
function commentMessage(content, seek) {
  const box = node2("div", "acm-text"), message = typeof content?.message === "string" ? content.message : "";
  const emotes = content?.emote && typeof content.emote === "object" ? content.emote : {};
  const links = /* @__PURE__ */ new Map();
  for (const member of Array.isArray(content?.members) ? content.members : []) {
    if (/^\d+$/.test(String(member?.mid)) && typeof member?.uname === "string") links.set(`@${member.uname}`, `https://space.bilibili.com/${member.mid}`);
  }
  for (const [keyword, jump] of Object.entries(content?.jump_url && typeof content.jump_url === "object" ? content.jump_url : {})) {
    const url = (0, import_chunk_C6VMXXLQ.safeUrl)(jump?.pc_url) || `https://search.bilibili.com/all?keyword=${encodeURIComponent(keyword)}`;
    links.set(keyword, url);
  }
  const tokens = [...Object.keys(emotes), ...links.keys()].filter(Boolean).sort((a, b) => b.length - a.length);
  const pattern = tokens.length ? new RegExp(`(${tokens.map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`) : null;
  const plain = (value) => {
    if (!seek) {
      box.append(document.createTextNode(value));
      return;
    }
    value.split(new RegExp(timestamp.source, "g")).forEach((part, index) => {
      if (!part) return;
      if (index % 2 === 0) {
        box.append(document.createTextNode(part));
        return;
      }
      const jump = node2("a", "acm-link acm-seek", part);
      jump.href = "#";
      jump.title = `\u8DF3\u5230 ${part}`;
      jump.addEventListener("click", (event) => {
        event.preventDefault();
        seek(seconds(part));
      });
      box.append(jump);
    });
  };
  const text = (value) => value.split("\n").forEach((part, index) => {
    if (index) box.append(node2("br"));
    if (part) plain(part);
  });
  for (const piece of pattern ? message.split(pattern) : [message]) {
    if (!piece) continue;
    const emote = emotes[piece], url = (0, import_chunk_C6VMXXLQ.safeUrl)(emote?.url);
    if (url) {
      const image3 = node2("img", Number(emote?.meta?.size) === 2 ? "acm-emote acm-emote-large" : "acm-emote");
      image3.src = url;
      image3.alt = piece;
      image3.title = piece;
      image3.referrerPolicy = "no-referrer";
      image3.loading = "lazy";
      box.append(image3);
    } else if (links.has(piece)) {
      const link3 = node2("a", "acm-link", piece);
      link3.href = links.get(piece);
      link3.target = "_blank";
      link3.rel = "noopener noreferrer";
      box.append(link3);
    } else text(piece);
  }
  const pictures2 = (Array.isArray(content?.pictures) ? content.pictures : []).map((picture) => (0, import_chunk_C6VMXXLQ.safeUrl)(picture?.img_src)).filter(Boolean).slice(0, 9);
  if (pictures2.length) {
    const grid = node2("div", "acm-pics");
    for (const src of pictures2) {
      const link3 = grid.appendChild(node2("a", "acm-pic"));
      link3.href = src;
      link3.target = "_blank";
      link3.rel = "noopener noreferrer";
      const image3 = link3.appendChild(node2("img"));
      image3.src = (0, import_chunk_C6VMXXLQ.bilibiliThumb)(src, "160w_160h_1c");
      image3.alt = "";
      image3.referrerPolicy = "no-referrer";
      image3.loading = "lazy";
    }
    box.append(grid);
  }
  return box;
}
var emotePanel;
async function openEmotes(api, anchor, insert) {
  emotePanel?.close();
  const panel = node2("section", "acm-emotes xp-window");
  panel.setAttribute("data-bili-blocker-ui", "");
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "\u8868\u60C5");
  const caption = panel.appendChild(node2("header", "xp-caption"));
  caption.append(node2("span", "xp-caption-title", "\u8868\u60C5"));
  const close2 = caption.appendChild(button("", "xp-caption-button", () => done()));
  close2.className = "xp-caption-button";
  close2.dataset.kind = "close";
  close2.title = "\u5173\u95ED";
  const tabs = panel.appendChild(node2("div", "xp-tabs"));
  const grid = panel.appendChild(node2("div", "acm-emote-grid xp-tabpanel"));
  grid.textContent = "\u6B63\u5728\u8BFB\u53D6\u8868\u60C5\u2026";
  document.body.append(panel);
  const rect = anchor.getBoundingClientRect(), z = (0, import_chunk_O6TKS443.zoomOf)(panel);
  (0, import_chunk_O6TKS443.placeFixed)(panel, { left: Math.max(4, Math.min(rect.left, innerWidth - 336 * z)), top: rect.bottom + 4 + 260 * z > innerHeight ? Math.max(4, rect.top - 264 * z) : rect.bottom + 4 });
  const outside = (event) => {
    if (!event.composedPath().includes(panel) && !event.composedPath().includes(anchor)) done();
  };
  const escape = (event) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      done();
    }
  };
  function done() {
    panel.remove();
    document.removeEventListener("pointerdown", outside, true);
    document.removeEventListener("keydown", escape, true);
    if (emotePanel === entry) emotePanel = void 0;
  }
  const entry = { close: done };
  emotePanel = entry;
  document.addEventListener("pointerdown", outside, true);
  document.addEventListener("keydown", escape, true);
  let packages;
  try {
    packages = await api.emotes();
  } catch (error) {
    grid.textContent = `\u8868\u60C5\u8BFB\u53D6\u5931\u8D25\uFF1A${failure(error)}`;
    return;
  }
  const show = (item) => {
    for (const tab of tabs.children) tab.setAttribute("aria-selected", String(tab.dataset.id === String(item.id)));
    grid.replaceChildren(...item.emotes.map((emote) => {
      const cell = node2("button", emote.url ? "acm-emote-cell" : "acm-emote-cell acm-emote-text");
      cell.type = "button";
      cell.title = emote.text;
      if (emote.url) {
        const image3 = cell.appendChild(node2("img"));
        image3.src = emote.url;
        image3.alt = emote.text;
        image3.referrerPolicy = "no-referrer";
        image3.loading = "lazy";
      } else cell.textContent = emote.text;
      cell.addEventListener("click", () => insert(emote.text));
      return cell;
    }));
  };
  tabs.replaceChildren(...packages.map((item) => {
    const tab = node2("button", "xp-tab", item.name);
    tab.type = "button";
    tab.dataset.id = String(item.id);
    tab.addEventListener("click", () => show(item));
    return tab;
  }));
  if (packages[0]) show(packages[0]);
  else grid.textContent = "\u6CA1\u6709\u53EF\u7528\u7684\u8868\u60C5";
}
function composer(context, options) {
  const box = node2("div", "acm-compose");
  const field = box.appendChild(node2("textarea", "xp-field acm-input"));
  field.placeholder = options.placeholder;
  field.rows = 2;
  if (options.prefix) field.value = options.prefix;
  const thumbs = box.appendChild(node2("div", "acm-thumbs"));
  const row = box.appendChild(node2("div", "acm-compose-row"));
  const note2 = node2("span", "acm-note");
  const pictures2 = [];
  const insert = (text) => {
    const start2 = field.selectionStart ?? field.value.length, end = field.selectionEnd ?? start2;
    field.setRangeText(text, start2, end, "end");
    field.focus();
    refresh();
  };
  const emotes = button("\u8868\u60C5", "acm-tool", (target) => void openEmotes(context.api, target, insert));
  const input = node2("input");
  input.type = "file";
  input.accept = "image/png,image/jpeg,image/gif,image/webp";
  input.multiple = true;
  input.hidden = true;
  const images = button("\u56FE\u7247", "acm-tool", () => input.click());
  const send = button("\u53D1\u8868", "acm-send xp-default", () => void submit());
  row.append(emotes, images, input, note2, send);
  if (options.cancel) row.append(button("\u53D6\u6D88", "acm-cancel", () => options.cancel()));
  const refresh = () => {
    images.disabled = pictures2.length >= 9;
    send.disabled = pictures2.some((item) => !item.picture && !item.failed) || pictures2.some((item) => item.failed) || !field.value.trim() && !pictures2.length;
  };
  input.addEventListener("change", () => {
    for (const file of [...input.files ?? []].slice(0, 9 - pictures2.length)) {
      const element = thumbs.appendChild(node2("span", "acm-thumb"));
      const image3 = element.appendChild(node2("img"));
      image3.src = URL.createObjectURL(file);
      image3.alt = "";
      const item = { file, element };
      element.appendChild(button("\u2715", "acm-thumb-remove", () => {
        URL.revokeObjectURL(image3.src);
        element.remove();
        pictures2.splice(pictures2.indexOf(item), 1);
        refresh();
      })).title = "\u53BB\u6389\u8FD9\u5F20\u56FE\u7247";
      pictures2.push(item);
      context.api.upload(file).then((picture) => {
        item.picture = picture;
      }, () => {
        item.failed = true;
        element.dataset.failed = "";
        element.title = "\u4E0A\u4F20\u5931\u8D25\uFF0C\u8BF7\u53BB\u6389\u540E\u91CD\u8BD5";
      }).finally(refresh);
    }
    input.value = "";
    refresh();
  });
  field.addEventListener("input", refresh);
  field.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      if (!send.disabled) void submit();
    }
    if (event.key === "Escape" && options.cancel) {
      event.preventDefault();
      options.cancel();
    }
  });
  async function submit() {
    send.disabled = true;
    note2.textContent = "\u6B63\u5728\u53D1\u8868\u2026";
    try {
      await options.submit(field.value.trim(), pictures2.flatMap((item) => item.picture ? [item.picture] : []));
      field.value = options.prefix ?? "";
      thumbs.replaceChildren();
      pictures2.length = 0;
      note2.textContent = "";
    } catch (error) {
      note2.textContent = failure(error);
    }
    refresh();
  }
  refresh();
  return { box, focus: () => {
    field.focus();
    field.setSelectionRange(field.value.length, field.value.length);
  } };
}
function createCommentArea(context) {
  const area = node2("section", "adc-comments");
  area.setAttribute("aria-label", "\u8BC4\u8BBA");
  enableUserCards(area, { api: context.api, me: context.me, failure });
  enablePictureWindow();
  const head = area.appendChild(node2("div", "acm-head"));
  const title = head.appendChild(node2("strong", "acm-title", "\u8BC4\u8BBA"));
  const sorts = head.appendChild(node2("span", "acm-sorts"));
  const status = head.appendChild(node2("span", "acm-status"));
  const original = head.appendChild(node2("a", "acm-original", "\u5728\u539F\u9875\u9762\u67E5\u770B"));
  original.href = context.page;
  original.target = "_blank";
  original.rel = "noopener noreferrer";
  const name = `acm-sort-${crypto.randomUUID()}`;
  let mode = 3, next = 0, total = 0, loading = false, generation = 0;
  for (const [value, label] of [[3, "\u70ED\u95E8"], [2, "\u6700\u65B0"]]) {
    const choice = sorts.appendChild(node2("label", "acm-sort"));
    const radio = choice.appendChild(node2("input"));
    radio.type = "radio";
    radio.name = name;
    radio.checked = value === mode;
    radio.addEventListener("change", () => {
      if (radio.checked) {
        mode = value;
        void load(true);
      }
    });
    choice.append(document.createTextNode(label));
  }
  const say = (message, link3 = false) => {
    status.textContent = message;
    original.hidden = false;
    original.dataset.emphasis = String(link3);
  };
  const count2 = (value) => {
    total = Math.max(0, value);
    paintNotes();
    context.onCount(total);
  };
  const notes = new AbortController();
  function paintNotes() {
    title.textContent = `\u8BC4\u8BBA ${(0, import_chunk_C6VMXXLQ.formatCount)(total) || 0}`;
    const roots = [...list.querySelectorAll(".acm-item.acm-blocked")].filter((element) => !element.parentElement?.closest(".acm-blocked"));
    const note2 = (0, import_chunk_6DJ76TCN.localHiddenNote)(roots.length);
    if (note2) title.append(node2("span", "acm-hidden", note2));
    for (const open2 of area.querySelectorAll(".acm-open")) {
      open2.querySelector(".acm-hidden")?.remove();
      const thread = (0, import_chunk_6DJ76TCN.localHiddenNote)(open2.parentElement?.querySelectorAll(":scope > .acm-sub-item.acm-blocked").length ?? 0);
      if (thread) open2.append(node2("span", "acm-hidden", thread));
    }
  }
  (0, import_chunk_6DJ76TCN.onLocalHiddenNoteChange)(paintNotes, notes.signal);
  if (context.me) {
    const compose = composer(context, { placeholder: "\u53D1\u4E00\u6761\u53CB\u5584\u7684\u8BC4\u8BBA", submit: async (message, pictures2) => {
      const data = await context.api.post({ oid: context.oid, type: context.type, message, pictures: pictures2 });
      if (data.reply) list.prepend(item(data.reply, false));
      count2(total + 1);
    } });
    area.append(compose.box);
  }
  const list = area.appendChild(node2("div", "acm-list"));
  const more = area.appendChild(button("\u52A0\u8F7D\u66F4\u591A\u8BC4\u8BBA", "acm-more", () => void load(false)));
  more.hidden = true;
  let rules = context.blocking ? (0, import_chunk_6DJ76TCN.readRuleSnapshotWithHistoryAliases)() : null;
  const blocked = /* @__PURE__ */ new Set(), targets = /* @__PURE__ */ new WeakMap();
  const reveal = () => {
    for (const element of blocked) element.hidden = !(0, import_chunk_S4VSSIJQ.isShowingBlocked)();
  };
  window.addEventListener(import_chunk_S4VSSIJQ.blockedVisibilityChangedEvent, reveal);
  function guarded(element) {
    const target = targets.get(element);
    if (!rules || !target || blocked.has(element)) return element;
    const decision = (0, import_chunk_6DJ76TCN.decideBlockableItem)(target, rules);
    if (!decision) return element;
    (0, import_chunk_O6TKS443.recordBlockHistory)(target, decision);
    element.classList.add("acm-blocked");
    element.title = `Bili Atelier \u5DF2\u5C4F\u853D\uFF1A${decision.type} ${decision.matching}`;
    element.hidden = !(0, import_chunk_S4VSSIJQ.isShowingBlocked)();
    blocked.add(element);
    const control = element.querySelector(":scope > .acm-side .acm-block");
    if ((0, import_chunk_D7JLLO2C.isUserBlockDecision)(decision)) {
      element.dataset.userBlocked = "true";
      if (control) {
        delete control.dataset.confirmBlock;
        control.textContent = "\u5DF2\u5C4F\u853D";
        control.disabled = true;
      }
    }
    return element;
  }
  function rescan() {
    rules = context.blocking ? (0, import_chunk_6DJ76TCN.readRuleSnapshotWithHistoryAliases)() : null;
    for (const element of area.querySelectorAll(".acm-item")) guarded(element);
    paintNotes();
    context.onBlocked();
  }
  function item(reply, sub, pinned = false) {
    const element = node2("article", sub ? "acm-item acm-sub-item" : "acm-item");
    const rpid = String(reply?.rpid_str ?? reply?.rpid ?? ""), mid = String(reply?.mid_str ?? reply?.mid ?? reply?.member?.mid ?? "");
    element.dataset.rpid = rpid;
    const space = /^\d+$/.test(mid) ? `https://space.bilibili.com/${mid}` : "";
    const side = sub ? null : element.appendChild(node2("div", "acm-side"));
    const face = (side ?? element).appendChild(node2("a", "acm-face"));
    if (space) {
      face.href = space;
      face.target = "_blank";
      face.rel = "noopener noreferrer";
    }
    const avatar = face.appendChild(node2("img"));
    avatar.alt = "";
    avatar.referrerPolicy = "no-referrer";
    avatar.loading = "lazy";
    avatar.src = (0, import_chunk_C6VMXXLQ.bilibiliThumb)(reply?.member?.avatar, sub ? "32w_32h_1c" : "64w_64h_1c");
    const main = element.appendChild(node2("div", "acm-main"));
    const top = main.appendChild(node2("div", "acm-top"));
    const who = top.appendChild(node2("a", "acm-name", reply?.member?.uname || mid || "\u672A\u77E5\u7528\u6237"));
    if (space) {
      who.href = space;
      who.target = "_blank";
      who.rel = "noopener noreferrer";
    }
    const level = Number(reply?.member?.level_info?.current_level);
    const where = (0, import_chunk_C6VMXXLQ.stripIpPrefix)(reply?.reply_control?.location);
    if (space) for (const anchor of [face, who]) markUserCard(anchor, { mid, name: String(reply?.member?.uname ?? ""), face: String(reply?.member?.avatar ?? ""), level, location: where });
    const target = { kind: "comment", el: element, insertionEl: element, uid: Number(mid) || void 0, name: reply?.member?.uname, content: reply?.content?.message };
    targets.set(element, target);
    const canBlock = context.blocking && !(context.me && mid === context.me);
    if (mid && mid === context.owner) top.append(node2("span", "acm-badge", "UP"));
    if (Number.isFinite(level) && level > 0) top.append(node2("span", "acm-level", `Lv${level}`));
    if (where) top.append(node2("span", "acm-where", where));
    if (pinned) top.append(node2("span", "acm-badge", "\u7F6E\u9876"));
    if (side) {
      const sideActions = side.appendChild(node2("div", "acm-side-actions"));
      if (canBlock) sideActions.append((0, import_chunk_6DJ76TCN.createCommentUserBlockButton)(target, rescan, "acm-block"));
      const reportBtn = button("\u4E3E\u62A5", "acm-report", () => void report());
      if (!context.me) {
        reportBtn.disabled = true;
        reportBtn.title = "\u767B\u5F55\u540E\u53EF\u7528";
      }
      sideActions.append(reportBtn);
    } else {
      const subMore = button("\u22EF", "acm-sub-more", () => {
        const items = [];
        if (canBlock) {
          if (element.dataset.userBlocked === "true") {
            items.push({ label: "\u5DF2\u5C4F\u853D\u8BE5\u7528\u6237", disabled: true });
          } else {
            items.push({
              label: "\u5C4F\u853D\u8BE5\u7528\u6237",
              action: async () => {
                if (!await (0, import_chunk_O6TKS443.atelierConfirm)(`\u786E\u5B9A\u5C4F\u853D\u8BC4\u8BBA\u533A\u7528\u6237\u300C${who.textContent}\u300D\u5417\uFF1F`, "\u5C4F\u853D\u8BC4\u8BBA\u533A\u7528\u6237")) return;
                (0, import_chunk_6DJ76TCN.blockCommentUser)(target, rescan);
              }
            });
          }
          items.push("separator");
        }
        items.push({
          label: context.me ? "\u4E3E\u62A5\u8BC4\u8BBA" : "\u4E3E\u62A5\u8BC4\u8BBA\uFF08\u767B\u5F55\u540E\u53EF\u7528\uFF09",
          disabled: !context.me,
          action: () => void report()
        });
        (0, import_chunk_S4VSSIJQ.openMenu)(items, subMore);
      });
      subMore.title = "\u66F4\u591A\u64CD\u4F5C\uFF08\u5C4F\u853D / \u4E3E\u62A5\uFF09";
      subMore.setAttribute("aria-label", "\u66F4\u591A\u64CD\u4F5C");
      subMore.setAttribute("aria-haspopup", "menu");
      top.append(subMore);
    }
    main.append(commentMessage(reply?.content, context.seek));
    main.querySelector(":scope > .acm-text > .acm-pics")?.setAttribute("data-picture-title", `\u8BC4\u8BBA\u56FE\u7247 - ${reply?.member?.uname || mid || "\u672A\u77E5\u7528\u6237"}`);
    const meta = main.appendChild(node2("div", "acm-meta"));
    const when = (0, import_chunk_MLCC5NWE.formatTimestamp)(reply?.ctime) || String(reply?.reply_control?.time_desc ?? "").replace(/发布$/, "");
    meta.appendChild(node2("span", "acm-when", when));
    const actions = meta.appendChild(node2("span", "acm-actions"));
    let likes = Math.max(0, Number(reply?.like) || 0), action = Number(reply?.action) || 0;
    const like = button("", "acm-like", () => void toggle(1)), hate = button("\u8E29", "acm-hate", () => void toggle(2));
    const paint = () => {
      like.textContent = likes ? `\u70B9\u8D5E ${(0, import_chunk_C6VMXXLQ.formatCount)(likes)}` : "\u70B9\u8D5E";
      like.setAttribute("aria-pressed", String(action === 1));
      hate.setAttribute("aria-pressed", String(action === 2));
    };
    async function toggle(which) {
      if (!context.me) return;
      const before = { likes, action }, on = action !== which;
      if (which === 1) likes += on ? 1 : -1;
      else if (on && action === 1) likes -= 1;
      action = on ? which : 0;
      paint();
      try {
        await (which === 1 ? context.api.likeReply : context.api.hateReply).call(context.api, context.oid, context.type, rpid, on);
      } catch (error) {
        ({ likes, action } = before);
        paint();
        say(failure(error), true);
      }
    }
    paint();
    actions.append(like, hate, button("\u56DE\u590D", "acm-reply", () => openReply()));
    if (context.me && (mid === context.me || context.owner === context.me)) actions.append(button("\u5220\u9664", "acm-delete", () => void remove()));
    if (!context.me) for (const control of actions.querySelectorAll("button")) {
      control.disabled = true;
      control.title = "\u767B\u5F55\u540E\u53EF\u7528";
    }
    const topCollapse = sub ? null : actions.appendChild(button("\u6536\u8D77\u56DE\u590D", "acm-collapse acm-collapse-top", () => collapseReplies(false)));
    if (topCollapse) topCollapse.hidden = true;
    const replies = sub ? null : main.appendChild(node2("div", "acm-sub"));
    let replyBox = null;
    let collapseReplies = (_scrollIfNeeded) => {
    };
    function openReply() {
      if (!context.me) return;
      if (replyBox) {
        replyBox.remove();
        replyBox = null;
        return;
      }
      const root = sub ? String(reply?.root_str ?? reply?.root ?? "") : rpid;
      const compose = composer(context, {
        placeholder: `\u56DE\u590D @${reply?.member?.uname ?? ""}`,
        prefix: sub ? `\u56DE\u590D @${reply?.member?.uname ?? ""} :` : "",
        submit: async (message, pictures2) => {
          const data = await context.api.post({ oid: context.oid, type: context.type, message, root, parent: rpid, pictures: pictures2 });
          const host = sub ? element.parentElement : replies;
          if (data.reply && host) {
            const footer = host.querySelector(":scope > .acm-open, :scope > .acm-pager");
            const created = item(data.reply, true);
            if (footer) host.insertBefore(created, footer);
            else host.append(created);
          }
          count2(total + 1);
          replyBox?.remove();
          replyBox = null;
        },
        cancel: () => {
          replyBox?.remove();
          replyBox = null;
        }
      });
      replyBox = compose.box;
      replyBox.classList.add("acm-reply-box");
      main.append(replyBox);
      compose.focus();
    }
    async function remove() {
      if (!await (0, import_chunk_O6TKS443.atelierConfirm)("\u786E\u5B9A\u5220\u9664\u8FD9\u6761\u8BC4\u8BBA\u5417\uFF1F", "\u5220\u9664\u8BC4\u8BBA")) return;
      try {
        await context.api.deleteReply(context.oid, context.type, rpid);
        element.remove();
        count2(total - 1);
      } catch (error) {
        say(failure(error), true);
      }
    }
    async function report() {
      let reasons;
      try {
        reasons = await context.api.reportReasons(context.oid, context.type, rpid);
      } catch (error) {
        say(failure(error), true);
        return;
      }
      if (!reasons.length) {
        say("\u6CA1\u6709\u53EF\u9009\u7684\u4E3E\u62A5\u7406\u7531", true);
        return;
      }
      const reason = await (0, import_chunk_O6TKS443.atelierDialog)({ title: "\u4E3E\u62A5\u8BC4\u8BBA", message: "\u8BF7\u9009\u62E9\u4E3E\u62A5\u7406\u7531", choices: reasons.map((entry) => ({ value: String(entry.id), label: entry.name })) });
      if (reason === null) return;
      const detail = await (0, import_chunk_O6TKS443.atelierDialog)({ title: "\u4E3E\u62A5\u8BC4\u8BBA", message: "\u8865\u5145\u8BF4\u660E\uFF08\u53EF\u4E0D\u586B\uFF09", input: "", confirmLabel: "\u4E3E\u62A5" });
      if (detail === null) return;
      try {
        await context.api.report(context.oid, context.type, rpid, Number(reason), detail.trim());
        say("\u4E3E\u62A5\u5DF2\u63D0\u4EA4");
      } catch (error) {
        say(failure(error), true);
      }
    }
    if (replies) {
      let clearReplies = function() {
        for (const child of replies.querySelectorAll(".acm-sub-item")) blocked.delete(child);
        replies.replaceChildren();
      }, renderPreview = function(refreshNotes) {
        clearReplies();
        for (const child of preview.slice(0, 3)) replies.append(item(child, true));
        if (replyCount > Math.min(3, preview.length)) {
          const open2 = replies.appendChild(button(entryText(), "acm-open", () => {
            (0, import_chunk_O6TKS443.sound)("restore");
            void page(1);
          }));
          open2.classList.add("xp-tool");
        }
        if (topCollapse) topCollapse.hidden = true;
        delete replies.dataset.expanded;
        if (refreshNotes) paintNotes();
      };
      const preview = Array.isArray(reply?.replies) ? [...reply.replies] : [];
      const initialCount = Math.max(Number(reply?.rcount) || 0, preview.length);
      let replyCount = initialCount;
      let replyGeneration = 0;
      const entryText = () => {
        const base = replyCount === initialCount && reply?.reply_control?.sub_reply_entry_text ? String(reply.reply_control.sub_reply_entry_text) : `\u5171 ${replyCount} \u6761\u56DE\u590D`;
        return `${base}\uFF0C\u70B9\u51FB\u67E5\u770B`;
      };
      collapseReplies = (scrollIfNeeded) => {
        replyGeneration++;
        delete replies.dataset.loading;
        (0, import_chunk_O6TKS443.sound)("minimize");
        renderPreview(true);
        if (scrollIfNeeded) scrollBackToComment(element);
      };
      renderPreview(false);
      async function page(number) {
        const ticket = ++replyGeneration;
        replies.dataset.loading = "";
        try {
          const data = await context.api.replies(context.oid, context.type, rpid, number);
          if (ticket !== replyGeneration) return;
          const serverCount = Number(data.page?.count);
          if (Number.isFinite(serverCount) && serverCount > 0) replyCount = Math.max(replyCount, serverCount);
          const pages = Math.max(1, Math.ceil((serverCount || 0) / (Number(data.page?.size) || 10)));
          clearReplies();
          replies.append(...(Array.isArray(data.replies) ? data.replies : []).map((child) => item(child, true)));
          const pager = replies.appendChild(node2("div", "acm-pager"));
          if (pages > 1) {
            const prev = button("\u4E0A\u4E00\u9875", "acm-prev", () => void page(number - 1));
            const nextBtn = button("\u4E0B\u4E00\u9875", "acm-next", () => void page(number + 1));
            prev.disabled = number <= 1;
            nextBtn.disabled = number >= pages;
            pager.append(prev, node2("span", "", `\u7B2C ${number} / ${pages} \u9875`), nextBtn);
          }
          pager.append(button("\u6536\u8D77\u56DE\u590D", "acm-collapse acm-collapse-bottom", () => collapseReplies(true)));
          if (topCollapse) topCollapse.hidden = false;
          replies.dataset.expanded = "true";
          paintNotes();
        } catch (error) {
          if (ticket === replyGeneration) say(failure(error));
        } finally {
          if (ticket === replyGeneration) delete replies.dataset.loading;
        }
      }
    }
    return guarded(element);
  }
  async function load(first) {
    if (loading && !first) return;
    const ticket = ++generation;
    loading = true;
    more.hidden = true;
    say("\u6B63\u5728\u8BFB\u53D6\u8BC4\u8BBA\u2026");
    if (first) {
      next = 0;
      list.replaceChildren();
    }
    try {
      const data = await context.api.comments(context.oid, context.type, mode, next);
      if (ticket !== generation) return;
      const seen = new Set([...list.querySelectorAll(".acm-item")].map((element) => element.dataset.rpid));
      const tops = first ? [...Array.isArray(data.top_replies) ? data.top_replies : [], ...data.upper?.top ? [data.upper.top] : []] : [];
      for (const reply of tops) {
        const id = String(reply?.rpid_str ?? reply?.rpid);
        if (!seen.has(id)) {
          seen.add(id);
          list.append(item(reply, false, true));
        }
      }
      for (const reply of Array.isArray(data.replies) ? data.replies : []) {
        const id = String(reply?.rpid_str ?? reply?.rpid);
        if (!seen.has(id)) {
          seen.add(id);
          list.append(item(reply, false));
        }
      }
      if (Number.isFinite(Number(data.cursor?.all_count))) count2(Number(data.cursor.all_count));
      else paintNotes();
      next = Number(data.cursor?.next) || next + 1;
      more.hidden = !!data.cursor?.is_end;
      say(list.childElementCount ? "" : "\u8FD8\u6CA1\u6709\u8BC4\u8BBA");
    } catch (error) {
      if (ticket === generation) say(failure(error), true);
    } finally {
      if (ticket === generation) loading = false;
    }
  }
  void load(true);
  return { element: area, dispose: () => {
    generation++;
    notes.abort();
    window.removeEventListener(import_chunk_S4VSSIJQ.blockedVisibilityChangedEvent, reveal);
    emotePanel?.close();
    area.remove();
  } };
}
var commentAreaStyles = (root) => `
${root} .adc-comments{display:flex;flex-direction:column;gap:6px;margin:4px 0 0;padding:6px 8px;background:var(--xp-face);border:1px solid;border-color:var(--xp-shadow3d) var(--xp-light3d) var(--xp-light3d) var(--xp-shadow3d);box-shadow:inset 1px 1px var(--xp-dark3d)}
${root} .acm-head{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px}
${root} .acm-sorts{display:flex;gap:10px}${root} .acm-sort{display:inline-flex;align-items:center}
${root} .acm-status{flex:1;min-width:0;color:var(--xp-muted)}
${root} .acm-original{color:var(--xp-task-link)}${root} .acm-original[data-emphasis=true]{font-weight:bold}
${root} .acm-compose{display:flex;flex-direction:column;gap:4px}
${root} .acm-input{width:100%;min-height:40px;resize:vertical}
${root} .acm-compose-row{display:flex;align-items:center;gap:4px}${root} .acm-note{flex:1;min-width:0;color:var(--xp-danger)}
${root} .acm-compose-row .atelier-control{min-width:0}
${root} .acm-thumbs{display:flex;flex-wrap:wrap;gap:4px}${root} .acm-thumbs:empty{display:none}
${root} .acm-thumb{position:relative;width:56px;height:56px;border:1px solid var(--xp-edge);background:var(--xp-window)}
${root} .acm-thumb img{width:100%;height:100%;object-fit:cover;display:block;image-rendering:auto}
${root} .acm-thumb[data-failed]::after{content:"\u5931\u8D25";position:absolute;left:0;right:0;bottom:0;text-align:center;color:#fff;background:#a33024c0}
${root} .acm-thumb-remove{position:absolute;top:-6px;right:-6px;min-height:16px!important;padding:0 3px!important;line-height:14px!important}
${root} .acm-list{display:flex;flex-direction:column}
${root} .acm-item{display:flex;gap:8px;padding:6px 0;border-top:1px solid var(--xp-line)}
${root} .acm-list>.acm-item:first-child{border-top:0}
${root} .acm-side{flex:none;width:40px;display:flex;flex-direction:column;align-items:center;gap:3px}
${root} .acm-side-actions{display:flex;flex-direction:column;gap:2px;width:100%}
${root} .acm-side-actions .atelier-control{width:100%;min-width:0!important;min-height:19px!important;padding:0 2px!important}
${root} .acm-face{flex:none}${root} .acm-face img{display:block;width:32px;height:32px;object-fit:cover;image-rendering:auto}
${root} .acm-sub-item .acm-face img{width:16px;height:16px}
${root} .acm-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
${root} .acm-top{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
${root} .acm-name{font-weight:bold;color:var(--xp-ink)!important;text-decoration:none}
${root} .acm-sub-more{margin-left:auto;min-width:0!important;min-height:18px!important;padding:0 5px!important}
${root} .acm-badge{padding:0 3px;color:var(--xp-caption-ink);background:var(--xp-caption)}
${root} .acm-level{color:var(--xp-group-text)}
${root} .acm-where{display:inline-flex;align-items:center;padding:0 5px;min-height:17px;border:0 solid transparent;color:var(--xp-ink);background:var(--xp-fallback,var(--xp-face));${(0, import_chunk_O6TKS443.image)("button", 0)};image-rendering:pixelated;cursor:default;white-space:nowrap}
${root} .acm-text{overflow-wrap:anywhere}${root} .acm-link{color:var(--xp-task-link)}
${root} .acm-emote{width:20px;height:20px;vertical-align:text-bottom;image-rendering:auto}${root} .acm-emote-large{width:40px;height:40px}
${root} .acm-pics{display:flex;flex-wrap:wrap;gap:3px;margin-top:3px}${root} .acm-pic{display:block;width:80px;height:80px;border:1px solid var(--xp-edge)}
${root} .acm-pic img{width:100%;height:100%;object-fit:cover;display:block;image-rendering:auto}
${root} .acm-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap}${root} .acm-when{flex:1;min-width:0;color:var(--xp-muted)}
${root} .acm-actions{display:flex;gap:3px}${root} .acm-actions .atelier-control{min-width:0}
${root} .acm-sub{display:flex;flex-direction:column;margin-top:2px}
${root} .acm-sub:not(:empty){padding:0 6px;background:var(--xp-face);border:1px solid;border-color:var(--xp-shadow3d) var(--xp-light3d) var(--xp-light3d) var(--xp-shadow3d)}
${root} .acm-sub[data-loading]{opacity:.6}
${root} .acm-open{align-self:flex-start;margin:3px 0;color:var(--xp-task-link)}
${root} .acm-hidden{color:var(--xp-muted);font-weight:normal}
${root} .acm-pager{display:flex;align-items:center;gap:6px;padding:4px 0;flex-wrap:wrap}
${root} .acm-collapse-bottom{margin-left:auto}
${root} .acm-reply-box{margin-top:3px}
${root} .acm-more{align-self:center}
${root} .acm-blocked{outline:1px dashed #a33024;outline-offset:-1px}
${userCardCss}
.acm-emotes{position:fixed;z-index:2147483646;width:330px;${import_chunk_O6TKS443.xpFont}}
.acm-emotes .xp-tabs{overflow-x:auto;flex-wrap:nowrap}
.acm-emote-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(34px,1fr));gap:2px;height:190px;overflow:auto;padding:4px;margin:0 4px 4px}
.acm-emote-cell{display:grid;place-items:center;min-height:34px;padding:1px;border:1px solid transparent;background:transparent;cursor:default}
.acm-emote-cell:hover{border-color:var(--xp-highlight);background:color-mix(in srgb,var(--xp-highlight) 15%,transparent)}
.acm-emote-cell img{width:28px;height:28px;object-fit:contain;image-rendering:auto}
.acm-emote-text{grid-column:span 3;${import_chunk_O6TKS443.xpFont};color:var(--xp-ink)}
`;
var commentAreaCss = commentAreaStyles("#atelier-feed");
