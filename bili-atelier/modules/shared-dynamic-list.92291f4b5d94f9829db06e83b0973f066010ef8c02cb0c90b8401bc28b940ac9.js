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
  feedButton: () => feedButton,
  feedRules: () => feedRules,
  mountDynamicCards: () => mountDynamicCards
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_4IZY4NFG = require("./luna-shared.js");
var import_chunk_NNERAM7E = require("./core-blocker-actions.js");
var import_chunk_V6NA6H3M = require("./shared-ip-location.js");
var import_chunk_ZFC6WNI5 = require("./core-core-config.js");
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
function feedButton(label, action, title = "") {
  const element = document.createElement("button");
  element.type = "button";
  element.textContent = label;
  if (title) element.title = title;
  element.addEventListener("click", action);
  (0, import_chunk_ZFC6WNI5.styleAtelierAction)(element);
  return element;
}
var feedRules = () => import_chunk_ZFC6WNI5.config.blocker.enabled ? (0, import_chunk_NNERAM7E.readRuleSnapshotWithHistoryAliases)() : null;
function mountDynamicCards(list, interactions, mid, linkTimes = false, remove = (card) => card.remove()) {
  function blockDecision(raw, parts, rules) {
    if (!rules) return null;
    const owner = raw?.modules?.module_author ?? {}, holder = document.createElement("div");
    const item = { kind: "dynamic", el: holder, insertionEl: holder, uid: Number(owner.mid) || void 0, name: owner.name, parts, content: parts.find((p) => p.body)?.body, title: parts.find((p) => p.title)?.title };
    const decision = (0, import_chunk_NNERAM7E.decideBlockableItem)(item, rules);
    if (decision) (0, import_chunk_AKDU5LI7.recordBlockHistory)(item, decision);
    return decision;
  }
  function render(raw, rules) {
    const parts = (0, import_chunk_4IZY4NFG.dynamicContentParts)(raw);
    const decision = blockDecision(raw, parts, rules);
    if (decision && !decision.fold) return null;
    const card = (0, import_chunk_4IZY4NFG.renderDynamicCard)(raw, false, linkTimes);
    cards.set(card, raw);
    (0, import_chunk_NNERAM7E.foldContent)(card, String(raw.id_str), !!decision?.fold);
    if (rules) (0, import_chunk_NNERAM7E.cardRuleMenu)(card, "dynamic", raw.modules?.module_dynamic?.desc?.text || parts.find((p) => p.title)?.title || parts.find((p) => p.body)?.body || "", (0, import_chunk_4IZY4NFG.dynamicUrl)(raw));
    if (!mid) for (const control of card.querySelectorAll('.adc-actions [data-action="like"],.adc-actions [data-action="forward"]')) {
      control.disabled = true;
      control.title = "\u767B\u5F55\u540E\u53EF\u7528";
    }
    return card;
  }
  const cards = /* @__PURE__ */ new WeakMap();
  let comments;
  const label = (control, total) => {
    control.dataset.count = String(Math.max(0, total));
    control.textContent = total > 0 ? `${control.dataset.label} ${(0, import_chunk_V6NA6H3M.formatCount)(total)}` : control.dataset.label;
  };
  const failure = (error) => error instanceof import_chunk_AKDU5LI7.BiliActionError && error.needsVerification ? "\u9700\u8981\u9A8C\u8BC1\uFF0C\u8BF7\u5728\u539F\u9875\u9762\u64CD\u4F5C" : error instanceof Error ? error.message : "\u64CD\u4F5C\u5931\u8D25";
  function note(card, message, sticky = false) {
    const footer = card.querySelector(":scope > .adc-footer");
    const original = footer?.querySelector(".xp-status-pane:last-child");
    if (!original) return;
    original.hidden = true;
    let status = footer.querySelector(".adc-status-message");
    if (!status) {
      status = document.createElement("span");
      status.className = "adc-status-message xp-status-pane";
      original.before(status);
    }
    if (sticky) status.dataset.sticky = message;
    status.textContent = message;
    window.clearTimeout(Number(status.dataset.timer));
    if (!sticky) status.dataset.timer = String(window.setTimeout(() => {
      if (status.dataset.sticky) status.textContent = status.dataset.sticky;
      else {
        status.remove();
        original.hidden = false;
      }
    }, 5e3));
  }
  function refilter(keep) {
    const rules = feedRules();
    for (const card of list.querySelectorAll(".adc-card.xp-window")) {
      const raw = cards.get(card);
      if (!raw) continue;
      const parts = (0, import_chunk_4IZY4NFG.dynamicContentParts)(raw);
      const decision = blockDecision(raw, parts, rules);
      (0, import_chunk_NNERAM7E.foldContent)(card, String(raw.id_str), !!decision?.fold);
      if (!decision || decision.fold) continue;
      if (card === keep) note(card, "\u5DF2\u5C4F\u853D\uFF0C\u5237\u65B0\u540E\u4E0D\u518D\u663E\u793A\u8FD9\u5F20\u5361\u7247", true);
      else remove(card);
    }
  }
  const syncRules = () => refilter();
  window.addEventListener("atelier-sync-applied", syncRules);
  async function like(card, raw, control) {
    const on = control.getAttribute("aria-pressed") !== "true", before = Number(control.dataset.count) || 0;
    control.setAttribute("aria-pressed", String(on));
    label(control, before + (on ? 1 : -1));
    control.disabled = true;
    try {
      await interactions.like(String(raw.id_str), on);
    } catch (error) {
      control.setAttribute("aria-pressed", String(!on));
      label(control, before);
      note(card, failure(error));
    } finally {
      control.disabled = false;
    }
  }
  function forward(card, raw, control) {
    const open = card.querySelector(".adc-forward-box");
    if (open) {
      open.remove();
      return;
    }
    const box = document.createElement("div");
    box.className = "adc-forward-box";
    const field = box.appendChild(document.createElement("input"));
    field.type = "text";
    field.maxLength = 1e3;
    field.placeholder = "\u8F6C\u53D1\u8BED\uFF08\u53EF\u4E0D\u586B\uFF09";
    const send = box.appendChild(feedButton("\u8F6C\u53D1", () => void submit(), "\u8F6C\u53D1\u8FD9\u6761\u52A8\u6001"));
    box.append(feedButton("\u53D6\u6D88", () => box.remove()));
    const elsewhere = box.appendChild(document.createElement("a"));
    elsewhere.className = "adc-link";
    elsewhere.textContent = "\u5728\u539F\u9875\u9762\u8F6C\u53D1";
    elsewhere.href = (0, import_chunk_4IZY4NFG.dynamicUrl)(raw);
    elsewhere.target = "_blank";
    elsewhere.rel = "noopener noreferrer";
    field.addEventListener("keydown", (event) => {
      if (event.key === "Enter") void submit();
      if (event.key === "Escape") box.remove();
    });
    async function submit() {
      if (send.disabled) return;
      send.disabled = true;
      field.disabled = true;
      try {
        await interactions.forward(String(raw.id_str), field.value.trim());
        label(control, (Number(control.dataset.count) || 0) + 1);
        box.remove();
        note(card, "\u5DF2\u8F6C\u53D1");
      } catch (error) {
        send.disabled = false;
        field.disabled = false;
        note(card, failure(error));
      }
    }
    card.insertBefore(box, card.querySelector(":scope > .adc-footer"));
    field.focus();
  }
  function comment(card, raw, control) {
    const same = comments?.card === card;
    closeComments();
    if (same) return;
    const oid = String(raw?.basic?.comment_id_str ?? ""), type = Number(raw?.basic?.comment_type);
    if (!/^\d+$/.test(oid) || !Number.isFinite(type)) {
      window.open((0, import_chunk_4IZY4NFG.dynamicUrl)(raw), "_blank", "noopener");
      return;
    }
    const area = (0, import_chunk_4IZY4NFG.createCommentArea)({
      api: interactions,
      me: mid ?? "",
      owner: String(raw?.modules?.module_author?.mid ?? ""),
      oid,
      type,
      page: (0, import_chunk_4IZY4NFG.dynamicUrl)(raw),
      blocking: import_chunk_ZFC6WNI5.config.blocker.enabled,
      onCount: (total) => label(control, total),
      onBlocked: () => refilter(card)
    });
    card.insertBefore(area.element, card.querySelector(":scope > .adc-footer"));
    control.setAttribute("aria-expanded", "true");
    comments = { card, dispose() {
      area.dispose();
      control.setAttribute("aria-expanded", "false");
    } };
  }
  function click(event) {
    const control = event.target.closest(".adc-actions [data-action]");
    const card = control?.closest(".adc-card.xp-window"), raw = card && cards.get(card);
    if (!control || !card || !raw || control.disabled) return;
    if (control.dataset.action === "like") void like(card, raw, control);
    else if (control.dataset.action === "forward") {
      (0, import_chunk_CMSEFQFQ.sound)("click");
      forward(card, raw, control);
    } else {
      (0, import_chunk_CMSEFQFQ.sound)(comments?.card === card ? "minimize" : "restore");
      comment(card, raw, control);
    }
  }
  list.addEventListener("click", click);
  function closeComments() {
    comments?.dispose();
    comments = void 0;
  }
  return {
    render,
    closeComments,
    prune() {
      if (comments && !list.contains(comments.card)) closeComments();
    },
    dispose() {
      closeComments();
      list.removeEventListener("click", click);
      window.removeEventListener("atelier-sync-applied", syncRules);
    }
  };
}
