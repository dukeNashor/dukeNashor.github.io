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
  enableWindowDrag: () => enableWindowDrag
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
function enableWindowDrag(panel, caption, signal) {
  const positions = {};
  let drag;
  const mode = () => panel.dataset.minimized === "true" ? "minimized" : "normal";
  const maximized = () => panel.dataset.maximized === "true" && mode() === "normal";
  const place = (position) => {
    const rect = panel.getBoundingClientRect();
    position.x = Math.max(0, Math.min(Math.max(0, innerWidth - rect.width), position.x));
    position.y = Math.max(0, Math.min(Math.max(0, innerHeight - rect.height), position.y));
    Object.assign(panel.style, { right: "auto", bottom: "auto", margin: "0" });
    (0, import_chunk_CMSEFQFQ.placeFixed)(panel, { left: position.x, top: position.y });
  };
  const update = () => {
    drag = void 0;
    for (const property of ["left", "top", "right", "bottom", "margin"]) panel.style.removeProperty(property);
    if (!maximized() && positions[mode()]) place(positions[mode()]);
    caption.style.cursor = maximized() ? "default" : "move";
  };
  caption.style.touchAction = "none";
  caption.querySelectorAll("img").forEach((img) => {
    img.draggable = false;
  });
  caption.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || maximized() || event.target.closest("button")) return;
    const rect = panel.getBoundingClientRect();
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, origin: { x: rect.left, y: rect.top }, moved: false };
    caption.setPointerCapture(event.pointerId);
    event.preventDefault();
  }, { signal });
  caption.addEventListener("pointermove", (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 4) drag.moved = true;
    if (!drag.moved) return;
    const position = { x: drag.origin.x + event.clientX - drag.x, y: drag.origin.y + event.clientY - drag.y };
    place(position);
    positions[mode()] = position;
  }, { signal });
  const release = (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    if (event.type === "pointercancel" && drag.moved) {
      positions[mode()] = drag.origin;
      place(drag.origin);
    }
    drag = void 0;
  };
  for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) caption.addEventListener(event, release, { signal });
  window.addEventListener("resize", update, { signal });
  update();
  return update;
}
