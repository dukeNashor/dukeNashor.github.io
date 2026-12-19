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
  enableWindowDrag: () => enableWindowDrag,
  localFeedIdentity: () => localFeedIdentity,
  localFeedLuna: () => localFeedLuna,
  localFeedPrefsKey: () => localFeedPrefsKey,
  openLocalFollowGroups: () => openLocalFollowGroups,
  parseLocalFeedPrefs: () => parseLocalFeedPrefs,
  setLocalFeedLuna: () => setLocalFeedLuna
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_SRFMDTGV = require("./shared-ip-location.js");
var import_chunk_XNB6TDTM = require("./core-blocker-content-editor.js");
var import_chunk_T22WBS26 = require("./shared-shell-icon.js");
var import_chunk_2DEKNVLQ = require("./core-core-bili-endpoints.js");
function parseLocalFeedPrefs(value) {
  const raw = value;
  return { view: ["online", "local", "mixed"].includes(raw?.view) ? raw.view : "online", group: typeof raw?.group === "string" ? raw.group : "", native: raw?.native === true };
}
function localFeedIdentity() {
  const mid = document.cookie.match(/(?:^|;\s*)DedeUserID=(\d+)/)?.[1];
  return mid ? `account:${mid}` : "guest";
}
var localFeedPrefsKey = (identity = localFeedIdentity()) => `BiliAtelier_LocalFeedPrefs_${identity}`;
function localFeedLuna() {
  return typeof GM_getValue === "function" && !parseLocalFeedPrefs(GM_getValue(localFeedPrefsKey(), null)).native;
}
function setLocalFeedLuna(luna) {
  if (typeof GM_setValue !== "function") return;
  const key = localFeedPrefsKey();
  GM_setValue(key, { ...parseLocalFeedPrefs(GM_getValue(key, null)), native: !luna });
}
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
    (0, import_chunk_2DEKNVLQ.placeFixed)(panel, { left: position.x, top: position.y });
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
var windowClass = "atelier-groups-window";
var names = new Intl.Collator("zh-CN-u-co-pinyin", { sensitivity: "base", numeric: true });
var current = null;
function openLocalFollowGroups(options = {}) {
  (0, import_chunk_2DEKNVLQ.sound)("open");
  if (current) {
    current.focus(options.group, options.search);
    return;
  }
  (0, import_chunk_2DEKNVLQ.ensureLunaTheme)();
  ensureStyle();
  const events = new AbortController();
  const panel = document.createElement("section");
  panel.className = `${windowClass} xp-window`;
  panel.setAttribute("data-bili-blocker-ui", "");
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "\u7BA1\u7406\u672C\u5730\u5206\u7EC4");
  const caption = panel.appendChild(document.createElement("header"));
  caption.className = "xp-caption";
  caption.append((0, import_chunk_T22WBS26.shellIcon)(import_chunk_T22WBS26.shellFolderIcon, 16), Object.assign(document.createElement("h2"), { textContent: "\u7BA1\u7406\u672C\u5730\u5206\u7EC4" }));
  const close = caption.appendChild(document.createElement("button"));
  close.type = "button";
  close.className = "xp-caption-button";
  close.dataset.kind = "close";
  close.title = "\u5173\u95ED";
  close.setAttribute("aria-label", "\u5173\u95ED");
  const body = panel.appendChild(document.createElement("div"));
  body.className = "agw-body";
  const search = body.appendChild(document.createElement("input"));
  search.type = "search";
  search.className = "agw-search";
  search.placeholder = "\u6635\u79F0 / UID";
  search.setAttribute("aria-label", "\u641C\u7D22\u672C\u5730\u5173\u6CE8");
  search.value = options.search ?? "";
  const sheet = body.appendChild(document.createElement("div"));
  sheet.className = "agw-sheet";
  const table = sheet.appendChild(document.createElement("table"));
  table.setAttribute("role", "grid");
  table.setAttribute("aria-label", "\u672C\u5730\u5173\u6CE8 \xD7 \u5206\u7EC4");
  const status = panel.appendChild(document.createElement("div"));
  status.className = "xp-status";
  status.setAttribute("role", "status");
  const statusText = status.appendChild(Object.assign(document.createElement("span"), { className: "xp-status-pane" }));
  let focusGroup = options.group ?? "", focusKey = "", menu = null;
  const name = (account) => (0, import_chunk_XNB6TDTM.readLocalFollowCache)(account.uid).name || account.name || account.uid;
  const label = (group, groups) => groups.filter((other) => other.name === group.name).length > 1 ? `${group.name} (${group.id.slice(0, 6)})` : group.name;
  function rows() {
    const query = search.value.trim().toLowerCase();
    return (0, import_chunk_XNB6TDTM.localFollowSnapshot)().accounts.filter((account) => !query || name(account).toLowerCase().includes(query) || account.uid === query).sort((a, b) => names.compare(name(a), name(b)) || a.uid.length - b.uid.length || (a.uid < b.uid ? -1 : 1));
  }
  function attempt(action, cue) {
    try {
      action();
      (0, import_chunk_2DEKNVLQ.sound)(cue);
      statusText.textContent = "";
    } catch (error) {
      (0, import_chunk_2DEKNVLQ.sound)("error");
      statusText.textContent = error instanceof Error ? error.message : "\u672C\u5730\u5206\u7EC4\u6CA1\u6709\u4FDD\u5B58";
    }
  }
  const cell = (row, column) => table.querySelector(`[data-row="${row}"][data-column="${column}"]`);
  const byKey = (key) => [...table.querySelectorAll("[data-key]")].find((node) => node.dataset.key === key);
  const header = (group) => byKey(`group:${group}`);
  function focusCell(target) {
    if (!target) return;
    for (const other of table.querySelectorAll("[data-row]")) other.tabIndex = other === target ? 0 : -1;
    focusKey = target.dataset.key;
    target.focus();
  }
  function render() {
    const snapshot = (0, import_chunk_XNB6TDTM.localFollowSnapshot)(), groups = snapshot.groups, list = rows();
    if (focusGroup && !groups.some((group) => group.id === focusGroup)) focusGroup = "";
    const hadFocus = table.contains(document.activeElement), left = sheet.scrollLeft, top = sheet.scrollTop;
    const head = document.createElement("thead"), headRow = head.insertRow();
    const corner = headRow.appendChild(document.createElement("th"));
    corner.className = "agw-corner";
    corner.textContent = "UP \u4E3B";
    corner.scope = "col";
    groups.forEach((group, index) => {
      const th = headRow.appendChild(document.createElement("th"));
      th.scope = "col";
      th.className = "agw-group";
      th.title = `${group.name}
\u70B9\u51FB\u6253\u5F00\u5206\u7EC4\u83DC\u5355`;
      Object.assign(th.dataset, { row: "0", column: String(index + 1), key: `group:${group.id}`, group: group.id });
      if (group.id === focusGroup) th.setAttribute("aria-current", "true");
      th.append((0, import_chunk_T22WBS26.shellIcon)(group.icon, 16), Object.assign(document.createElement("span"), { textContent: label(group, groups) }));
      th.addEventListener("click", () => openMenu(th, group, index, groups.length));
    });
    const create = headRow.appendChild(document.createElement("th"));
    create.scope = "col";
    create.className = "agw-group agw-new";
    create.textContent = "\u65B0\u5EFA\u5206\u7EC4\u2026";
    Object.assign(create.dataset, { row: "0", column: String(groups.length + 1), key: "new" });
    create.addEventListener("click", () => void createGroup());
    const tbody = document.createElement("tbody");
    list.forEach((account, rowIndex) => {
      const row = tbody.insertRow();
      const th = row.appendChild(document.createElement("th"));
      th.scope = "row";
      th.className = "agw-name";
      th.title = `${name(account)}
UID\uFF1A${account.uid}`;
      const face = th.appendChild(document.createElement("img"));
      face.alt = "";
      face.loading = "lazy";
      face.decoding = "async";
      face.referrerPolicy = "no-referrer";
      face.src = (0, import_chunk_SRFMDTGV.bilibiliThumb)((0, import_chunk_XNB6TDTM.readLocalFollowCache)(account.uid).face || account.face, "32w_32h_1c") || import_chunk_2DEKNVLQ.atelierIcons.app;
      th.append(Object.assign(document.createElement("span"), { textContent: name(account) }));
      groups.forEach((group, index) => {
        const td = row.insertCell(), member = account.groupIds.includes(group.id);
        td.className = "agw-cell";
        Object.assign(td.dataset, { row: String(rowIndex + 1), column: String(index + 1), key: `member:${account.uid}:${group.id}` });
        td.setAttribute("role", "gridcell");
        td.setAttribute("aria-checked", String(member));
        td.setAttribute("aria-label", `${name(account)} \xB7 ${group.name}`);
        const box = td.appendChild(document.createElement("input"));
        box.type = "checkbox";
        box.checked = member;
        box.tabIndex = -1;
        box.setAttribute("aria-hidden", "true");
        td.addEventListener("click", (event) => {
          event.preventDefault();
          toggle(account, group);
        });
      });
      row.insertCell().className = "agw-cell agw-spare";
    });
    table.replaceChildren(head, tbody);
    if (!snapshot.accounts.length || !list.length) {
      const empty = tbody.insertRow().insertCell();
      empty.colSpan = groups.length + 2;
      empty.className = "agw-empty";
      empty.textContent = snapshot.accounts.length ? "\u6CA1\u6709\u627E\u5230\u8FD9\u4E2A UP \u4E3B" : "\u8FD8\u6CA1\u6709\u672C\u5730\u5173\u6CE8";
    }
    sheet.scrollLeft = left;
    sheet.scrollTop = top;
    const target = byKey(focusKey) ?? table.querySelector("[data-row]");
    if (target) {
      target.tabIndex = 0;
      if (hadFocus) target.focus();
    }
  }
  function toggle(account, group) {
    focusKey = `member:${account.uid}:${group.id}`;
    attempt(() => (0, import_chunk_XNB6TDTM.setLocalFollowMembership)([account.uid], group.id, !account.groupIds.includes(group.id)), "select");
  }
  function reveal(group) {
    focusGroup = group;
    render();
    const th = header(group);
    if (!th) return;
    const name2 = table.querySelector(".agw-corner").offsetWidth;
    sheet.scrollLeft = Math.max(0, th.offsetLeft - name2);
  }
  async function createGroup() {
    const value = await (0, import_chunk_2DEKNVLQ.atelierDialog)({ title: "\u65B0\u5EFA\u672C\u5730\u5206\u7EC4", message: "\u5206\u7EC4\u540D\u79F0\uFF1A", input: "" });
    if (!value?.trim()) return;
    let id = "";
    attempt(() => {
      id = (0, import_chunk_XNB6TDTM.createLocalFollowGroup)(value);
    }, "save");
    if (id) reveal(id);
  }
  function closeMenu() {
    menu?.remove();
    menu = null;
  }
  function openMenu(th, group, index, count) {
    closeMenu();
    (0, import_chunk_2DEKNVLQ.sound)("menu");
    focusGroup = group.id;
    for (const other of table.querySelectorAll("th[data-group]")) other.toggleAttribute("aria-current", other === th);
    const list = rows();
    menu = panel.appendChild(document.createElement("nav"));
    menu.className = "agw-menu xp-menu";
    menu.setAttribute("role", "menu");
    menu.setAttribute("aria-label", group.name);
    const box = th.getBoundingClientRect(), frame = panel.getBoundingClientRect();
    const z = (0, import_chunk_2DEKNVLQ.zoomOf)(panel);
    Object.assign(menu.style, { left: `${(box.left - frame.left) / z}px`, top: `${(box.bottom - frame.top) / z}px` });
    const item = (text, enabled, action) => {
      const entry = menu.appendChild(document.createElement("button"));
      entry.type = "button";
      entry.className = "xp-menu-item";
      entry.setAttribute("role", "menuitem");
      entry.textContent = text;
      entry.disabled = !enabled;
      entry.addEventListener("click", () => {
        closeMenu();
        void action();
        th.focus();
      });
    };
    item("\u53CD\u9009", list.length > 0, () => attempt(() => (0, import_chunk_XNB6TDTM.invertLocalFollowMembership)(list.map((account) => account.uid), group.id), "select"));
    item("\u91CD\u547D\u540D", true, async () => {
      const value = await (0, import_chunk_2DEKNVLQ.atelierDialog)({ title: "\u91CD\u547D\u540D\u672C\u5730\u5206\u7EC4", message: "\u65B0\u7684\u540D\u79F0\uFF1A", input: group.name });
      if (value?.trim() && value.trim() !== group.name) attempt(() => (0, import_chunk_XNB6TDTM.renameLocalFollowGroup)(group.id, value), "save");
    });
    item("\u66F4\u6362\u56FE\u6807", true, async () => {
      const icon = await pickShellIcon(group.icon ?? import_chunk_T22WBS26.shellFolderIcon);
      if (icon !== null) attempt(() => (0, import_chunk_XNB6TDTM.setLocalFollowGroupIcon)(group.id, icon), "save");
    });
    item("\u5DE6\u79FB", index > 0, () => attempt(() => (0, import_chunk_XNB6TDTM.moveLocalFollowGroup)(group.id, -1), "select"));
    item("\u53F3\u79FB", index < count - 1, () => attempt(() => (0, import_chunk_XNB6TDTM.moveLocalFollowGroup)(group.id, 1), "select"));
    menu.append(Object.assign(document.createElement("div"), { className: "xp-menu-separator" }));
    item("\u5220\u9664\u5206\u7EC4", true, async () => {
      if (await (0, import_chunk_2DEKNVLQ.atelierConfirm)(`\u786E\u5B9A\u8981\u5220\u9664\u300C${group.name}\u300D\u5417\uFF1F\u5206\u7EC4\u91CC\u7684 UP \u4E3B\u4ECD\u7136\u4FDD\u7559\u5728\u672C\u5730\u5173\u6CE8\u91CC\u3002`, "\u5220\u9664\u672C\u5730\u5206\u7EC4")) attempt(() => (0, import_chunk_XNB6TDTM.deleteLocalFollowGroup)(group.id), "delete");
    });
    (0, import_chunk_2DEKNVLQ.observeCrispText)(menu);
    menu.querySelector("button:not(:disabled)")?.focus();
    menu.addEventListener("keydown", (event) => {
      const entries = [...menu.querySelectorAll("button:not(:disabled)")], at = entries.indexOf(document.activeElement);
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        (0, import_chunk_2DEKNVLQ.sound)("click");
        closeMenu();
        th.focus();
      } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        entries[(at + (event.key === "ArrowDown" ? 1 : -1) + entries.length) % entries.length]?.focus();
      }
    });
  }
  table.addEventListener("keydown", (event) => {
    const here = event.target.closest("[data-row]");
    if (!here) return;
    const row = Number(here.dataset.row), column = Number(here.dataset.column);
    const move = { ArrowLeft: [row, column - 1], ArrowRight: [row, column + 1], ArrowUp: [row - 1, column], ArrowDown: [row + 1, column] }[event.key];
    if (move) {
      event.preventDefault();
      focusCell(cell(move[0], move[1]));
      return;
    }
    if (event.key === " " || event.key === "Enter" || event.key === "ContextMenu" || event.key === "F10" && event.shiftKey) {
      event.preventDefault();
      here.click();
    }
  });
  search.addEventListener("input", () => render());
  panel.addEventListener("click", (event) => {
    if (event.target.closest?.("button:not(:disabled)")) (0, import_chunk_2DEKNVLQ.sound)("click");
  });
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu) {
      event.preventDefault();
      (0, import_chunk_2DEKNVLQ.sound)("close");
      dispose();
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (menu && !menu.contains(event.target)) closeMenu();
  }, { signal: events.signal, capture: true });
  window.addEventListener(import_chunk_XNB6TDTM.localFollowChangedEvent, () => render(), { signal: events.signal });
  close.addEventListener("click", () => {
    (0, import_chunk_2DEKNVLQ.sound)("close");
    dispose();
  });
  function dispose() {
    events.abort();
    cleanup();
    panel.remove();
    current = null;
  }
  document.body.append(panel);
  enableWindowDrag(panel, caption, events.signal);
  const cleanup = (0, import_chunk_2DEKNVLQ.observeCrispText)(panel);
  render();
  if (focusGroup) reveal(focusGroup);
  (header(focusGroup) ?? search).focus();
  current = {
    focus: (group, query) => {
      if (query !== void 0) search.value = query;
      panel.parentElement?.append(panel);
      if (group) reveal(group);
      else render();
      (group && header(group) || search).focus();
    }
  };
}
function pickShellIcon(selected) {
  return new Promise((resolve) => {
    (0, import_chunk_2DEKNVLQ.ensureLunaTheme)();
    ensureStyle();
    (0, import_chunk_2DEKNVLQ.sound)("open");
    const dialog = document.createElement("dialog");
    dialog.className = "atelier-dialog agw-picker xp-window";
    dialog.setAttribute("data-bili-blocker-ui", "");
    const caption = dialog.appendChild(document.createElement("header"));
    caption.className = "xp-caption";
    const heading = caption.appendChild(Object.assign(document.createElement("h2"), { id: "agw-picker-title", textContent: "\u66F4\u6539\u56FE\u6807" }));
    dialog.setAttribute("aria-labelledby", heading.id);
    const dismiss = caption.appendChild(document.createElement("button"));
    dismiss.type = "button";
    dismiss.className = "xp-caption-button";
    dismiss.dataset.kind = "close";
    dismiss.setAttribute("aria-label", "\u5173\u95ED");
    const body = dialog.appendChild(Object.assign(document.createElement("div"), { className: "atelier-dialog-body" }));
    const ready = (0, import_chunk_T22WBS26.shellIconsAvailable)();
    body.append(Object.assign(document.createElement("p"), { textContent: ready ? "\u4ECE\u4EE5\u4E0B\u5217\u8868\u4E2D\u9009\u62E9\u4E00\u4E2A\u56FE\u6807\uFF1A" : "\u56FE\u6807\u8D44\u6E90\u5C1A\u672A\u4E0B\u8F7D\u3002\u8BF7\u5728\u811A\u672C\u66F4\u65B0\u540E\u91CD\u8BD5\u3002" }));
    const list = body.appendChild(document.createElement("div"));
    list.className = "agw-icons";
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-label", "\u56FE\u6807");
    let chosen = import_chunk_T22WBS26.shellIconIds.includes(selected) ? selected : import_chunk_T22WBS26.shellFolderIcon;
    const options = ready ? import_chunk_T22WBS26.shellIconIds.map((id) => {
      const option = list.appendChild(document.createElement("div"));
      option.className = "agw-icon";
      option.dataset.icon = String(id);
      option.setAttribute("role", "option");
      option.title = `\u56FE\u6807 ${id}`;
      option.append((0, import_chunk_T22WBS26.shellIcon)(id, 32));
      option.addEventListener("click", () => {
        if (id !== chosen) (0, import_chunk_2DEKNVLQ.sound)("select");
        choose(id);
      });
      option.addEventListener("dblclick", () => finish(id));
      return option;
    }) : [];
    function choose(id) {
      chosen = id;
      for (const option of options) {
        const on = option.dataset.icon === String(id);
        option.setAttribute("aria-selected", String(on));
        option.tabIndex = on ? 0 : -1;
        if (on) {
          option.focus();
          option.scrollIntoView?.({ block: "nearest", inline: "nearest" });
        }
      }
    }
    const actions = dialog.appendChild(Object.assign(document.createElement("div"), { className: "atelier-dialog-actions" }));
    const button = (text, action) => {
      const node = actions.appendChild(document.createElement("button"));
      node.type = "button";
      node.className = "atelier-control";
      node.textContent = text;
      node.addEventListener("click", () => {
        (0, import_chunk_2DEKNVLQ.sound)("click");
        action();
      });
      return node;
    };
    button("\u786E\u5B9A", () => finish(chosen)).disabled = !ready;
    button("\u53D6\u6D88", () => {
      (0, import_chunk_2DEKNVLQ.sound)("close");
      finish(null);
    });
    dismiss.addEventListener("click", () => {
      (0, import_chunk_2DEKNVLQ.sound)("close");
      finish(null);
    });
    list.addEventListener("keydown", (event) => {
      const at = import_chunk_T22WBS26.shellIconIds.indexOf(chosen), step = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -4, ArrowRight: 4, Home: -at, End: import_chunk_T22WBS26.shellIconIds.length - 1 - at }[event.key];
      if (step !== void 0) {
        event.preventDefault();
        choose(import_chunk_T22WBS26.shellIconIds[Math.max(0, Math.min(import_chunk_T22WBS26.shellIconIds.length - 1, at + step))]);
      }
      if (event.key === "Enter") {
        event.preventDefault();
        finish(chosen);
      }
    });
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      finish(null);
    });
    dialog.addEventListener("keydown", (event) => {
      event.stopPropagation();
      if (event.key === "Escape") {
        event.preventDefault();
        (0, import_chunk_2DEKNVLQ.sound)("close");
        finish(null);
      }
    });
    const cleanup = (0, import_chunk_2DEKNVLQ.observeCrispText)(dialog);
    let settled = false;
    function finish(value) {
      if (settled) return;
      settled = true;
      cleanup();
      dialog.remove();
      resolve(value);
    }
    document.body.append(dialog);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    if (ready) choose(chosen);
    else actions.querySelector("button:not(:disabled)")?.focus();
  });
}
function ensureStyle() {
  if (document.getElementById("atelier-groups-style")) return;
  const style = document.createElement("style");
  style.id = "atelier-groups-style";
  const w = `.${windowClass}`;
  (0, import_chunk_2DEKNVLQ.setZoomedCss)(style, `
${w}{position:fixed;inset:0;z-index:100002;width:640px;height:440px;max-width:calc(100vw - 16px);max-height:calc(100vh - 16px);min-width:320px;min-height:220px;margin:auto;display:flex;flex-direction:column;resize:both;overflow:hidden;${import_chunk_2DEKNVLQ.xpFont};color:var(--xp-ink)}
${w} *{box-sizing:border-box}
${w} .xp-caption{gap:4px}
${w} .agw-body{display:flex;flex-direction:column;gap:6px;flex:1;min-height:0;padding:6px;background:var(--xp-face)}
${w} .agw-search{flex:none}
${w} .agw-sheet{flex:1;min-height:0;overflow:auto;background:var(--xp-window);border:1px solid var(--xp-edge)}
${w} table{border-collapse:separate;border-spacing:0;${import_chunk_2DEKNVLQ.xpFont}}
${w} th,${w} td{height:22px;padding:0 4px;border-right:1px solid var(--xp-line);border-bottom:1px solid var(--xp-line);white-space:nowrap;font-weight:normal;text-align:left}
${w} thead th{position:sticky;top:0;z-index:2;height:24px;background:var(--xp-face);border-right-color:var(--xp-shadow3d);border-bottom-color:var(--xp-shadow3d);cursor:default}
${w} .agw-corner{left:0;z-index:3;width:130px;min-width:130px}
${w} .agw-group{width:78px;min-width:78px;max-width:78px;overflow:hidden;text-overflow:ellipsis}
${w} .agw-group>*{vertical-align:middle}${w} .agw-group>span:last-child{margin-left:3px}
${w} .agw-group[aria-current=true]{background:var(--xp-highlight);color:var(--xp-highlight-ink)}
${w} .agw-new{width:96px;min-width:96px;max-width:none}
${w} tbody th{position:sticky;left:0;z-index:1;max-width:130px;overflow:hidden;text-overflow:ellipsis;background:var(--xp-window);border-right-color:var(--xp-shadow3d)}
${w} tbody th img{width:16px;height:16px;margin-right:4px;vertical-align:middle;object-fit:cover;image-rendering:auto}
${w} .agw-cell{text-align:center;cursor:default}${w} .agw-cell input{margin:0;pointer-events:none}
${w} .agw-spare{border-right:0}
${w} .agw-empty{padding:16px 8px;color:var(--xp-muted);text-align:left}
${w} [data-row]:focus{outline:1px dotted var(--xp-ink);outline-offset:-2px}
${w} .agw-menu{position:absolute;z-index:4;min-width:120px}
${w} .xp-status{flex:none}
.agw-picker .atelier-dialog-body{display:flex;flex-direction:column;gap:6px}
.agw-picker .agw-icons{display:grid;grid-auto-flow:column;grid-template-rows:repeat(4,44px);grid-auto-columns:44px;width:${44 * 8 + 2}px;height:${44 * 4 + 18}px;overflow-x:auto;overflow-y:hidden;background:var(--xp-window);border:1px solid var(--xp-edge)}
.agw-picker .agw-icon{display:flex;align-items:center;justify-content:center;outline:none}
.agw-picker .agw-icon[aria-selected=true]>*{background-color:var(--xp-highlight);outline:1px dotted var(--xp-highlight-xor,var(--xp-ink));outline-offset:1px}
`);
  (document.head || document.documentElement).append(style);
}
