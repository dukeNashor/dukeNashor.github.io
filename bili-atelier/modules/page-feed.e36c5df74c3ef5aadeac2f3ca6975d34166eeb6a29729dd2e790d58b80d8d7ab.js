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
  localFeedPageWorld: () => localFeedPageWorld,
  startLocalFeed: () => startLocalFeed
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_P7N64TNL = require("./shared-groups.js");
var import_chunk_HSBNQD56 = require("./core-local-following-concurrent.js");
var import_chunk_Q5NLT7K5 = require("./shared-ui-window-drag.js");
var import_chunk_EKJQWKU4 = require("./shared-layout.js");
var import_chunk_ZDDKQVCQ = require("./shared-dynamic-list.js");
var import_chunk_4IZY4NFG = require("./luna-shared.js");
var import_chunk_NNERAM7E = require("./core-blocker-actions.js");
var import_chunk_V6NA6H3M = require("./shared-ip-location.js");
var import_chunk_GUINEFIU = require("./core-blocker-content-editor.js");
var import_chunk_JEXANQ6S = require("./luna-header.js");
var import_chunk_ZFC6WNI5 = require("./core-core-config.js");
var import_chunk_A4RQWBVQ = require("./shared-shell-icon.js");
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
var localFeedFreshFor = 15 * 60 * 1e3;
var localFeedCacheLimit = 300;
var pageWidth = 3;
var maxRounds = 5;
var sliceLimit = 30;
var tokenPrefix = "atelier:";
var typeKinds = {
  video: /* @__PURE__ */ new Set(["DYNAMIC_TYPE_AV", "DYNAMIC_TYPE_UGC_SEASON"]),
  pgc: /* @__PURE__ */ new Set(["DYNAMIC_TYPE_PGC", "DYNAMIC_TYPE_PGC_UNION"]),
  article: /* @__PURE__ */ new Set(["DYNAMIC_TYPE_ARTICLE"])
};
var time = (raw) => {
  const value = Number(raw?.modules?.module_author?.pub_ts);
  return Number.isSafeInteger(value) && value > 0 ? value : 0;
};
var author = (raw) => String(raw?.modules?.module_author?.mid ?? "");
var localFeedPinned = (raw) => raw?.modules?.module_tag?.text === "\u7F6E\u9876";
var newestFirst = (a, b) => time(b.raw) - time(a.raw) || (b.id < a.id ? -1 : b.id > a.id ? 1 : 0);
var LocalFeedEngine = class {
  constructor(deps) {
    this.deps = deps;
    this.onlineRead = /* @__PURE__ */ new Set();
    this.authors = /* @__PURE__ */ new Map();
    this.status = "";
    const raw = deps.load();
    this.cache = raw?.version === 2 && Array.isArray(raw.entries) && raw.cursors && typeof raw.cursors === "object" ? { version: 2, entries: raw.entries.filter((entry) => typeof entry?.id === "string" && entry.raw && typeof entry.raw === "object"), cursors: raw.cursors } : { version: 2, entries: [], cursors: {} };
  }
  now() {
    return (this.deps.now ?? Date.now)();
  }
  /** The accounts in the open folder (`group`), or every account at the root. */
  members() {
    const { group } = this.deps.prefs();
    return this.deps.directory().accounts.filter((account) => !group || (group === "ungrouped" ? !account.groupIds.length : account.groupIds.includes(group)));
  }
  /** Local sources the current group covers; generation keeps a removed and
   * re-added relation from inheriting old cursors or provenance. */
  localSources() {
    return this.members().map((account) => {
      const generation = [...account.generations].sort().join(",");
      return { key: `local:${account.uid}:${generation}`, uid: account.uid, generation };
    });
  }
  scope(type) {
    const view = this.deps.prefs().view;
    return [...view !== "local" && this.deps.loggedIn ? [{ key: `online:${type}` }] : [], ...view !== "online" ? this.localSources() : []];
  }
  prune() {
    const live = new Map(this.deps.directory().accounts.map((account) => [account.uid, [...account.generations].sort().join(",")]));
    this.cache.entries = this.cache.entries.flatMap((entry) => {
      const local = Object.fromEntries(Object.entries(entry.local ?? {}).filter(([uid, generation]) => live.get(uid) === generation));
      return entry.online || Object.keys(local).length ? [{ ...entry, local }] : [];
    });
    for (const key of Object.keys(this.cache.cursors)) {
      const [kind, uid, generation] = key.split(":");
      if (kind === "local" && live.get(uid) !== generation) delete this.cache.cursors[key];
    }
  }
  stale(source) {
    const at = this.cache.cursors[source.key]?.fetchedAt, now = this.now();
    return at === void 0 || at > now || now - at >= localFeedFreshFor;
  }
  line(type) {
    let line;
    for (const source of this.scope(type)) {
      const cursor = this.cache.cursors[source.key];
      if (cursor?.hasMore && cursor.frontier !== void 0 && (line === void 0 || cursor.frontier > line)) line = cursor.frontier;
    }
    return line;
  }
  visible(type, line) {
    const { view, group } = this.deps.prefs(), kinds = typeKinds[type];
    const uids = new Set(this.localSources().map((source) => source.uid));
    return this.cache.entries.filter((entry) => {
      const local = Object.keys(entry.local).some((uid) => uids.has(uid));
      if (!(view !== "local" && entry.online) && !(view !== "online" && local)) return false;
      if (group && view !== "online" && !uids.has(author(entry.raw))) return false;
      if (kinds && !kinds.has(entry.raw?.type)) return false;
      return line === void 0 || time(entry.raw) >= line;
    }).sort(newestFirst);
  }
  /** Reads sources concurrently and commits their pages together. */
  async read(sources, fromTop, nativeUrl, signal) {
    const pages = [];
    let failed = 0, stopped = false, first = "";
    const failedKeys = [];
    const previous = (source) => fromTop ? "" : this.cache.cursors[source.key]?.offset ?? "";
    await (0, import_chunk_HSBNQD56.runConcurrentReads)({
      keys: sources,
      batch: signal,
      limit: this.deps.limit,
      timeout: this.deps.timeout,
      read: (source, readSignal) => source.uid ? this.deps.api.dynamic(source.uid, readSignal, previous(source)) : this.deps.api.online(nativeUrl, previous(source), readSignal),
      onValue: (source, data) => {
        pages.push([source, data, previous(source)]);
        if (source.uid) (this.deps.observe ?? import_chunk_HSBNQD56.observeLocalFollowDynamics)(data, source.uid);
      },
      onError: (source, error) => {
        failed++;
        failedKeys.push(source.key);
        first ||= error instanceof Error ? error.message : "\u8BFB\u53D6\u5931\u8D25";
        if (error instanceof import_chunk_AKDU5LI7.BiliReadError && error.stopsBatch) {
          stopped = true;
          return true;
        }
        return false;
      }
    });
    const byId = new Map(this.cache.entries.map((entry) => [entry.id, entry]));
    const now = this.now();
    for (const [source, data, offsetBefore] of pages) {
      const items = data.items.filter((raw) => raw && typeof raw.id_str === "string" && raw.id_str && (!source.uid || author(raw) === source.uid));
      const supplied = (raw) => {
        const entry = byId.get(raw.id_str);
        return !!entry && (source.uid ? entry.local[source.uid] === source.generation : entry.online);
      };
      const frontier = items.filter((raw) => !localFeedPinned(raw)).map(time).filter(Boolean).reduce((oldest, value) => oldest === void 0 || value < oldest ? value : oldest, void 0);
      const old = this.cache.cursors[source.key], offset = typeof data.offset === "string" ? data.offset : String(data.offset ?? "");
      const more = (data.has_more === true || data.has_more === 1) && !!offset && offset !== offsetBefore;
      const continuous = !offsetBefore && old?.frontier !== void 0 && items.some((raw) => !localFeedPinned(raw) && supplied(raw));
      this.cache.cursors[source.key] = continuous ? { ...old, fetchedAt: now } : { offset, hasMore: more, frontier: frontier ?? (offsetBefore ? old?.frontier : void 0), fetchedAt: offsetBefore ? old?.fetchedAt : now };
      for (const raw of items) {
        const prior = byId.get(raw.id_str);
        byId.set(raw.id_str, { id: raw.id_str, raw, online: !source.uid || !!prior?.online, local: { ...prior?.local, ...source.uid ? { [source.uid]: source.generation } : {} } });
      }
    }
    this.cache.entries = [...byId.values()];
    return { failed, failedKeys, stopped, first, read: pages.length, total: sources.length };
  }
  /** Furthest-behind sources bound the line; unknown frontiers must be read. */
  continuation(type, skip = /* @__PURE__ */ new Set()) {
    const open = this.scope(type).filter((source) => !skip.has(source.key) && (this.cache.cursors[source.key]?.hasMore ?? true));
    const frontier = (source) => this.cache.cursors[source.key]?.frontier;
    return [...open.filter((source) => frontier(source) === void 0), ...open.filter((source) => frontier(source) !== void 0).sort((a, b) => frontier(b) - frontier(a)).slice(0, pageWidth)];
  }
  /** Answers one list request. `first` starts a new list. */
  async page(nativeUrl, options) {
    if (this.deps.prefs().native) return null;
    const url = new URL(nativeUrl), type = url.searchParams.get("type") || "all";
    const signal = options.signal ?? new AbortController().signal;
    this.prune();
    let session = this.session;
    if (options.first || !session || session.type !== type) session = this.session = { id: Math.random().toString(36).slice(2, 10), type, delivered: /* @__PURE__ */ new Set(), baseline: "", pages: 0 };
    let failed = 0, stopped = false, first = "", read = 0, total = 0;
    const failedKeys = /* @__PURE__ */ new Set();
    const tally = (result) => {
      failed += result.failed;
      stopped ||= result.stopped;
      first ||= result.first;
      read += result.read;
      total += result.total;
      for (const key of result.failedKeys) failedKeys.add(key);
      return result;
    };
    if (options.first) {
      const sources = this.scope(type).filter((source) => options.force || this.stale(source) || !source.uid && !this.onlineRead.has(source.key));
      if (sources.length) {
        const result = tally(await this.read(sources, true, nativeUrl, signal));
        for (const source of sources) if (!source.uid && !result.failedKeys.includes(source.key)) this.onlineRead.add(source.key);
      }
    }
    const pending = () => {
      const last = session.last;
      return this.visible(type, this.line(type)).filter((entry) => !session.delivered.has(entry.id) && (!last || time(entry.raw) < last[0] || time(entry.raw) === last[0] && entry.id < last[1]));
    };
    let slice = pending();
    for (let round = 0; !slice.length && !stopped && !signal.aborted && round < maxRounds; round++) {
      const next = this.continuation(type, failedKeys);
      if (!next.length) break;
      if (!tally(await this.read(next, false, nativeUrl, signal)).read) break;
      slice = pending();
    }
    slice = slice.slice(0, sliceLimit);
    for (const entry of slice) session.delivered.add(entry.id);
    const tail = slice[slice.length - 1];
    if (tail) session.last = [time(tail.raw), tail.id];
    if (!session.baseline) session.baseline = slice[0]?.id ?? "";
    session.pages++;
    this.persist();
    const more = !stopped && !!slice.length && (this.continuation(type, failedKeys).length > 0 || pending().length > 0);
    this.status = stopped ? `\u670D\u52A1\u9650\u5236\uFF0C\u5DF2\u505C\u6B62\uFF1A${first}` : failed ? `\u5DF2\u8BFB\u53D6 ${read}/${total} \u4E2A\u6765\u6E90\uFF0C\u5931\u8D25 ${failed}\uFF08${first}\uFF09` : total ? `\u5DF2\u8BFB\u53D6 ${read} \u4E2A\u6765\u6E90` : "\u4F7F\u7528\u672C\u673A\u7F13\u5B58";
    return { code: 0, message: "0", ttl: 1, data: { has_more: more, items: slice.map((entry) => entry.raw), offset: `${tokenPrefix}${session.id}:${session.pages}`, update_baseline: session.baseline, update_num: 0 } };
  }
  /** One UP's own stream, read from their space feed in their own order
   * (pinned first). It lives for this page only and never moves the merged
   * cursors; re-selecting within 15 minutes replays it without a read. */
  async authorPage(uid, type, options) {
    const signal = options.signal ?? new AbortController().signal, kinds = typeKinds[type];
    let error, read = 0;
    const fetch = async (fromTop) => {
      let data;
      const stream2 = this.authors.get(uid);
      await (0, import_chunk_HSBNQD56.runConcurrentReads)({
        keys: [uid],
        batch: signal,
        limit: 1,
        timeout: this.deps.timeout,
        read: (key, readSignal) => this.deps.api.dynamic(key, readSignal, fromTop || !stream2 ? "" : stream2.offset),
        onValue: (_, value) => {
          data = value;
        },
        onError: (_, failure) => {
          error = failure;
          return true;
        }
      });
      if (!data) return false;
      read++;
      (this.deps.observe ?? import_chunk_HSBNQD56.observeLocalFollowDynamics)(data, uid);
      const items = data.items.filter((raw) => raw && typeof raw.id_str === "string" && raw.id_str && author(raw) === uid);
      const offset = typeof data.offset === "string" ? data.offset : String(data.offset ?? "");
      const before = fromTop || !stream2 ? "" : stream2.offset;
      const more2 = (data.has_more === true || data.has_more === 1) && !!offset && offset !== before;
      if (fromTop || !stream2) this.authors.set(uid, { items, offset, hasMore: more2, fetchedAt: this.now(), next: 0 });
      else {
        const seen = new Set(stream2.items.map((raw) => raw.id_str));
        stream2.items.push(...items.filter((raw) => !seen.has(raw.id_str)));
        stream2.offset = offset;
        stream2.hasMore = more2;
      }
      return true;
    };
    if (options.first) {
      const stream2 = this.authors.get(uid), now = this.now();
      if (!stream2 || options.force || stream2.fetchedAt > now || now - stream2.fetchedAt >= localFeedFreshFor) await fetch(true);
      else stream2.next = 0;
    }
    const take = () => {
      const stream2 = this.authors.get(uid);
      if (!stream2) return [];
      const slice2 = [];
      while (stream2.next < stream2.items.length && slice2.length < sliceLimit) {
        const raw = stream2.items[stream2.next++];
        if (!kinds || kinds.has(raw?.type)) slice2.push(raw);
      }
      return slice2;
    };
    let slice = take();
    for (let round = 0; !slice.length && !error && round < maxRounds && this.authors.get(uid)?.hasMore; round++) {
      if (!await fetch(false)) break;
      slice = take();
    }
    const stream = this.authors.get(uid);
    const stopped = error instanceof import_chunk_AKDU5LI7.BiliReadError && error.stopsBatch;
    const message = error instanceof Error ? error.message : error ? "\u8BFB\u53D6\u5931\u8D25" : "";
    this.status = stopped ? `\u670D\u52A1\u9650\u5236\uFF0C\u5DF2\u505C\u6B62\uFF1A${message}` : message ? `\u8BFB\u53D6\u5931\u8D25\uFF1A${message}` : read ? "\u5DF2\u8BFB\u53D6 1 \u4E2A\u6765\u6E90" : "\u4F7F\u7528\u672C\u9875\u7F13\u5B58";
    const more = !stopped && !!slice.length && !!stream && (stream.next < stream.items.length || stream.hasMore);
    return { code: 0, message: "0", ttl: 1, data: { has_more: more, items: slice, offset: `${tokenPrefix}author:${uid}`, update_baseline: "", update_num: 0 } };
  }
  /** Newest known publish time (seconds) per author, from every record kept. */
  latestByAuthor() {
    const latest = /* @__PURE__ */ new Map();
    const note = (raw) => {
      const uid = author(raw), at = time(raw);
      if (uid && at > (latest.get(uid) ?? 0)) latest.set(uid, at);
    };
    for (const entry of this.cache.entries) note(entry.raw);
    for (const stream of this.authors.values()) stream.items.forEach(note);
    return latest;
  }
  /** Whether a native offset continues the current merged list. */
  continues(offset) {
    return !!offset && !!this.session && offset.startsWith(`${tokenPrefix}${this.session.id}:`);
  }
  /** Saves the newest records only. A source read below the kept range is
   * saved as restarting from its newest page, so no dropped record is
   * skipped later; this page keeps its full in-memory list. */
  persist() {
    let entries = [...this.cache.entries].sort(newestFirst), cursors = this.cache.cursors;
    if (entries.length > localFeedCacheLimit) {
      const bound = time(entries[localFeedCacheLimit - 1].raw);
      entries = entries.filter((entry) => time(entry.raw) >= bound && time(entry.raw) > 0);
      cursors = Object.fromEntries(Object.entries(cursors).map(([key, cursor]) => [
        key,
        cursor.frontier !== void 0 && cursor.frontier < bound ? { offset: "", hasMore: true, fetchedAt: cursor.fetchedAt } : cursor
      ]));
    }
    try {
      this.deps.save({ version: 2, entries, cursors });
    } catch {
      this.status += "\uFF1B\u7F13\u5B58\u4FDD\u5B58\u5931\u8D25";
    }
  }
};
var pageSize = 50;
var followingsUrl = (mid, page) => `https://api.bilibili.com/x/relation/followings?vmid=${mid}&pn=${page}&ps=${pageSize}&order=desc&order_type=`;
function people(raw) {
  if (raw?.code !== 0 || !Array.isArray(raw?.data?.list)) {
    const code = Math.abs(Number(raw?.code));
    throw new import_chunk_AKDU5LI7.BiliReadError(typeof raw?.message === "string" ? raw.message : "\u5173\u6CE8\u5217\u8868\u683C\u5F0F\u65E0\u6548", [412, 429].includes(code) ? code : 0);
  }
  return raw.data.list.flatMap((item) => /^\d+$/.test(String(item?.mid)) && typeof item?.uname === "string" ? [{ uid: String(item.mid), name: item.uname, face: (0, import_chunk_GUINEFIU.safeLocalFace)(item.face) }] : []);
}
async function readFollowings(request, mid, signal, limits = {}) {
  const found = /* @__PURE__ */ new Map();
  let total = 0, error = "", stopped = false;
  const onError = (_, failure) => {
    error ||= failure instanceof Error ? failure.message : "\u8BFB\u53D6\u5931\u8D25";
    stopped = failure instanceof import_chunk_AKDU5LI7.BiliReadError && failure.stopsBatch;
    return stopped;
  };
  await (0, import_chunk_HSBNQD56.runConcurrentReads)({
    ...limits,
    keys: [1],
    batch: signal,
    read: (page, readSignal) => request(followingsUrl(mid, page), readSignal),
    onValue: (_, raw) => {
      total = Number(raw?.data?.total) || 0;
      for (const person of people(raw)) found.set(person.uid, person);
    },
    onError
  });
  const pages = Math.ceil(total / pageSize);
  if (!stopped && !signal.aborted && pages > 1) {
    await (0, import_chunk_HSBNQD56.runConcurrentReads)({
      ...limits,
      keys: Array.from({ length: pages - 1 }, (_, index) => index + 2),
      batch: signal,
      read: (page, readSignal) => request(followingsUrl(mid, page), readSignal),
      onValue: (_, raw) => {
        for (const person of people(raw)) found.set(person.uid, person);
      },
      onError
    });
  }
  const complete = !error && !signal.aborted && found.size >= total;
  return { at: Date.now(), complete, list: [...found.values()], ...error ? { error } : {} };
}
var portalUrl = "https://api.bilibili.com/x/polymer/web-dynamic/v1/portal?up_list_more=1&web_location=333.1365";
var livePeople = (items) => (Array.isArray(items) ? items : []).flatMap((item) => /^\d+$/.test(String(item?.mid)) && /^\d+$/.test(String(item?.room_id)) && typeof (item?.uname ?? item?.name) === "string" ? [{ uid: String(item.mid), name: item.uname ?? item.name, face: (0, import_chunk_GUINEFIU.safeLocalFace)(item.face), room: String(item.room_id), title: typeof item.title === "string" ? item.title : "" }] : []);
async function readLiveUsers(request, signal) {
  const raw = await request(portalUrl, signal);
  if (raw?.code !== 0) {
    const code = Math.abs(Number(raw?.code));
    throw new import_chunk_AKDU5LI7.BiliReadError(typeof raw?.message === "string" && raw.message ? raw.message : "\u76F4\u64AD\u540D\u5355\u683C\u5F0F\u65E0\u6548", [412, 429].includes(code) ? code : 0);
  }
  const live = raw.data?.live_users, list = livePeople(live?.items);
  return { at: Date.now(), count: Math.max(list.length, Number(live?.count) || 0), list };
}
function parseLiveCopy(value) {
  const raw = value;
  if (!raw || !Array.isArray(raw.list)) return null;
  const list = raw.list.flatMap((person) => livePeople([{ mid: person?.uid, uname: person?.name, face: person?.face, room_id: person?.room, title: person?.title }]).map((each) => withSince(each, person?.since)));
  return { at: Number(raw.at) || 0, count: Math.max(list.length, Number(raw.count) || 0), list };
}
function withSince(person, value) {
  const seconds = typeof value === "string" && !/^\d+$/.test(value) ? Math.floor(Date.parse(value.replace(" ", "T") + "+08:00") / 1e3) : Number(value);
  return Number.isFinite(seconds) && seconds > 0 ? { ...person, since: seconds } : person;
}
var roomsBatch = 100;
var roomsUrl = (uids) => `https://api.live.bilibili.com/room/v1/Room/get_status_info_by_uids?${uids.map((uid) => `uids[]=${uid}`).join("&")}`;
async function readRoomLives(request, uids, signal) {
  const batches = [];
  for (let index = 0; index < uids.length; index += roomsBatch) batches.push(uids.slice(index, index + roomsBatch));
  const list = [];
  let failure;
  await (0, import_chunk_HSBNQD56.runConcurrentReads)({
    keys: batches,
    batch: signal,
    limit: 4,
    read: (batch, readSignal) => request(roomsUrl(batch), readSignal),
    onValue: (_, raw) => {
      if (raw?.code !== 0) {
        const code = Math.abs(Number(raw?.code));
        throw new import_chunk_AKDU5LI7.BiliReadError(typeof raw?.message === "string" && raw.message ? raw.message : "\u76F4\u64AD\u95F4\u72B6\u6001\u683C\u5F0F\u65E0\u6548", [412, 429].includes(code) ? code : 0);
      }
      const rooms = raw.data && typeof raw.data === "object" ? Object.values(raw.data) : [];
      for (const room of rooms) if (Number(room?.live_status) === 1)
        list.push(...livePeople([{ ...room, mid: room.uid }]).map((person) => withSince(person, room.live_time)));
    },
    onError: (_, error) => {
      failure ??= error;
      return error instanceof import_chunk_AKDU5LI7.BiliReadError && error.stopsBatch;
    }
  });
  if (failure) throw failure;
  if (signal.aborted) throw new DOMException("\u8BFB\u53D6\u5DF2\u505C\u6B62", "AbortError");
  return { at: Date.now(), count: list.length, list: list.sort(newestStart) };
}
var newestStart = (a, b) => (b.since ?? 0) - (a.since ?? 0);
function liveGroup(options) {
  const { view, portal, rooms, localUids, followingUids } = options;
  const used = (view === "online" ? [portal] : view === "local" ? [rooms] : [portal, rooms]).filter((source) => !!source);
  if (!used.length) return null;
  const portalList = portal?.copy?.list ?? [], onPortal = new Set(portalList.map((person) => person.uid));
  const extra = (rooms?.copy?.list ?? []).filter((person) => localUids.has(person.uid) && !onPortal.has(person.uid)).sort(newestStart);
  const tile = (person) => ({ ...person, local: !onPortal.has(person.uid) && !followingUids.has(person.uid) });
  const list = (view === "online" ? portalList : view === "local" ? [...portalList.filter((person) => localUids.has(person.uid)), ...extra] : [...portalList, ...extra]).map(tile);
  const portalCount = Math.max(portalList.length, portal?.copy?.count ?? 0);
  const count = view === "local" ? list.length : Math.max(list.length, portalCount + (view === "mixed" ? extra.filter((person) => !followingUids.has(person.uid)).length : 0));
  const failed = used.filter((source) => source.error);
  const never = failed.length === used.length && used.every((source) => !source.copy);
  return { list, count, error: failed.map((source) => source.error).join("\uFF1B"), stale: failed.length > 0 && !never };
}
function parseFollowingsCopy(value) {
  const raw = value;
  if (!raw || !Array.isArray(raw.list)) return null;
  return {
    at: Number(raw.at) || 0,
    complete: raw.complete === true,
    list: raw.list.filter((person) => /^\d+$/.test(String(person?.uid)) && typeof person?.name === "string").map((person) => ({ uid: String(person.uid), name: person.name, face: (0, import_chunk_GUINEFIU.safeLocalFace)(person.face) }))
  };
}
var names = new Intl.Collator("zh-CN-u-co-pinyin", { sensitivity: "base", numeric: true });
function rosterTiles(options) {
  const tiles = /* @__PURE__ */ new Map();
  for (const person of options.online) tiles.set(person.uid, { ...person, online: true, local: false, fresh: false });
  for (const person of options.local) {
    const known = tiles.get(person.uid);
    if (known) {
      known.local = true;
      known.name ||= person.name;
      known.face ||= person.face;
    } else tiles.set(person.uid, { ...person, online: false, local: true, fresh: false });
  }
  const list = [...tiles.values()];
  for (const tile of list) {
    tile.latest = options.latest(tile.uid);
    tile.fresh = tile.latest !== void 0 && tile.latest * 1e3 > options.seen(tile.uid);
  }
  return list.sort((a, b) => a.latest === void 0 ? b.latest === void 0 ? names.compare(a.name || a.uid, b.name || b.uid) : 1 : b.latest === void 0 ? -1 : b.latest - a.latest || names.compare(a.name, b.name));
}
function tileLines(name, width = 60) {
  const advance = (char) => /[⺀-￿]/.test(char) ? 12 : 7;
  const chars = [...name.trim()], lines = [];
  let line = [], used = 0, index = 0;
  for (; index < chars.length; index++) {
    const char = chars[index];
    if (used + advance(char) > width) {
      const space = line.lastIndexOf(" ");
      const carry = advance(char) === 7 && space > 0 ? line.splice(space).slice(1) : [];
      lines.push(line.join("").trimEnd());
      if (lines.length === 2) {
        index -= carry.length;
        break;
      }
      line = carry;
      used = carry.reduce((sum, value) => sum + advance(value), 0);
    }
    line.push(char);
    used += advance(char);
  }
  if (lines.length < 2 && line.length) lines.push(line.join(""));
  if (index < chars.length) lines[1] = [...lines[1]].slice(0, -1).join("") + "\u2026";
  return lines;
}
var panelClass = "atelier-follow-panel";
var stickyTop = () => (0, import_chunk_AKDU5LI7.headerHeight)() + 8;
var columns = 3;
function createFollowPanel(identity, source) {
  const seenKey = `BiliAtelier_FeedSeen_${identity}`, foldKey = `BiliAtelier_FeedPanelFolded_${identity}`;
  const liveKey = `BiliAtelier_FeedLiveOpen_${identity}`, dynamicKey = `BiliAtelier_FeedDynamicOpen_${identity}`;
  const readPanelFolded = () => GM_getValue((0, import_chunk_CMSEFQFQ.skinStorageKey)(foldKey), false) === true;
  const readLiveOpen = () => GM_getValue((0, import_chunk_CMSEFQFQ.skinStorageKey)(liveKey), false) === true;
  const readDynamicOpen = () => GM_getValue((0, import_chunk_CMSEFQFQ.skinStorageKey)(dynamicKey), true) !== false;
  let seen = (() => {
    const raw = GM_getValue(seenKey, {});
    return raw && typeof raw === "object" ? raw : {};
  })();
  let liveOpen = readLiveOpen(), dynamicOpen = readDynamicOpen();
  const panel = document.createElement("section");
  panel.className = `${panelClass} xp-window`;
  panel.setAttribute("data-atelier-local-ui", "");
  panel.setAttribute("data-bili-blocker-ui", "true");
  const caption = panel.appendChild(document.createElement("header"));
  caption.className = "afp-caption xp-caption";
  const icon = caption.appendChild(document.createElement("span"));
  icon.className = "afp-caption-icon";
  const title = caption.appendChild(document.createElement("h2"));
  const note = caption.appendChild(document.createElement("span"));
  note.className = "afp-note";
  const toggle = caption.appendChild(document.createElement("button"));
  toggle.type = "button";
  toggle.className = "afp-toggle xp-caption-button";
  const body = panel.appendChild(document.createElement("div"));
  body.className = "afp-body";
  const view = body.appendChild(document.createElement("div"));
  view.className = "afp-view";
  view.setAttribute("role", "listbox");
  view.setAttribute("aria-label", "\u5173\u6CE8\u7684 UP \u4E3B");
  let folded = readPanelFolded();
  const fold = () => {
    body.hidden = folded;
    toggle.dataset.kind = folded ? "restore" : "minimize";
    toggle.title = folded ? "\u8FD8\u539F" : "\u6700\u5C0F\u5316";
    toggle.setAttribute("aria-label", folded ? "\u5C55\u5F00\u5173\u6CE8\u680F" : "\u6298\u53E0\u5173\u6CE8\u680F");
    toggle.setAttribute("aria-expanded", String(!folded));
  };
  toggle.addEventListener("click", () => {
    folded = !folded;
    (0, import_chunk_CMSEFQFQ.sound)(folded ? "minimize" : "restore");
    GM_setValue((0, import_chunk_CMSEFQFQ.skinStorageKey)(foldKey), folded);
    fold();
  });
  fold();
  let focused = "";
  const tiles = () => [...view.querySelectorAll(".afp-tile")];
  const choose = (uid, all) => {
    if (!all) {
      seen[uid] = Date.now();
      GM_setValue(seenKey, seen);
    }
    source.select(all || source.selected() === uid ? "" : uid);
  };
  const space = (uid) => window.open(`https://space.bilibili.com/${uid}/dynamic`, "_blank", "noopener");
  const opens = (kind) => kind === "folder" || kind === "up";
  function activate(tile2) {
    const kind = tile2.dataset.kind, id = tile2.dataset.uid;
    (0, import_chunk_CMSEFQFQ.sound)("folder");
    if (kind === "live") window.open(tile2.href, "_blank", "noopener");
    else if (kind === "folder") source.openFolder(id);
    else if (kind === "up") source.openFolder("");
    else choose(id, kind === "all" || kind === "folder-all");
  }
  function tile(kind, person, picture2) {
    const anchor = document.createElement("a");
    anchor.className = `afp-tile afp-tile-${kind}`;
    anchor.dataset.uid = person.uid;
    anchor.dataset.kind = kind;
    const selected = kind === "person" ? source.selected() === person.uid : (kind === "all" || kind === "folder-all") && !source.selected();
    anchor.setAttribute("role", "option");
    anchor.setAttribute("aria-pressed", String(selected));
    anchor.setAttribute("aria-selected", String(selected));
    anchor.tabIndex = -1;
    if (kind === "person") {
      anchor.href = `https://space.bilibili.com/${person.uid}/dynamic`;
      anchor.target = "_blank";
      anchor.rel = "noopener";
    } else if (kind === "live") {
      anchor.href = `https://live.bilibili.com/${person.room}`;
      anchor.target = "_blank";
      anchor.rel = "noopener";
    } else anchor.href = "#";
    const when = person.latest ? new Date(person.latest * 1e3).toLocaleString() : "\u672A\u77E5";
    anchor.title = kind === "person" ? `${person.name || person.uid}
UID\uFF1A${person.uid}
\u6700\u8FD1\u53D1\u5E03\uFF1A${when}${person.online && person.local ? "\n\u8D26\u53F7\u5173\u6CE8 \xB7 \u672C\u5730\u5173\u6CE8" : person.local ? "\n\u672C\u5730\u5173\u6CE8" : ""}` : kind === "live" ? `${person.name}
${person.title || "\u6B63\u5728\u76F4\u64AD"}${person.local ? "\n\u672C\u5730\u5173\u6CE8" : ""}` : person.name;
    const face2 = anchor.appendChild(document.createElement("span"));
    face2.className = "afp-face";
    face2.append(picture2);
    if (person.fresh) face2.append(Object.assign(document.createElement("i"), { className: "afp-dot", title: "\u6709\u65B0\u52A8\u6001" }));
    if (kind === "live") face2.append(Object.assign(document.createElement("i"), { className: "afp-badge afp-live", textContent: "\u76F4\u64AD" }));
    if (kind === "person" ? person.local && !person.online : kind === "live" && person.local) face2.append(Object.assign(document.createElement("i"), { className: "afp-badge afp-local", textContent: "\u672C" }));
    const name = anchor.appendChild(document.createElement("span"));
    name.className = "afp-name";
    for (const line of tileLines(person.name || person.uid)) name.append(Object.assign(document.createElement("span"), { className: "afp-line", textContent: line }));
    anchor.addEventListener("focus", () => {
      focused = `${kind}:${person.uid}`;
      for (const other of tiles()) other.tabIndex = other === anchor ? 0 : -1;
    });
    anchor.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (kind === "live") {
        (0, import_chunk_CMSEFQFQ.sound)("folder");
        return;
      }
      event.preventDefault();
      if (opens(kind)) anchor.focus();
      else activate(anchor);
    });
    if (opens(kind)) anchor.addEventListener("dblclick", (event) => {
      event.preventDefault();
      activate(anchor);
    });
    anchor.addEventListener("contextmenu", (event) => {
      if (kind === "all" || kind === "up") return;
      event.preventDefault();
      if (kind === "folder" || kind === "folder-all") source.manage(person.uid === "ungrouped" ? void 0 : person.uid);
      else {
        (0, import_chunk_CMSEFQFQ.sound)("folder");
        space(person.uid);
      }
    });
    return anchor;
  }
  const face = (url) => {
    const img = document.createElement("img");
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    img.src = (0, import_chunk_V6NA6H3M.bilibiliThumb)(url, "64w_64h_1c") || import_chunk_CMSEFQFQ.atelierIcons.app;
    return img;
  };
  const picture = (src) => (0, import_chunk_CMSEFQFQ.bindSkinIcon)(Object.assign(document.createElement("img"), { alt: "", className: "afp-pixel" }), src);
  function group(text, open, onClick, tip = "") {
    const header = document.createElement("button");
    header.type = "button";
    header.className = "afp-group";
    header.setAttribute("aria-expanded", String(open));
    if (tip) header.title = tip;
    header.append(Object.assign(document.createElement("span"), { className: "afp-group-title", textContent: text }), Object.assign(document.createElement("i"), { className: "afp-chevron" }));
    header.addEventListener("click", onClick);
    return header;
  }
  const grid = (...children) => {
    const node = document.createElement("div");
    node.className = "afp-grid";
    node.append(...children);
    return node;
  };
  view.addEventListener("keydown", (event) => {
    if (event.key === "Backspace" && source.folder()) {
      event.preventDefault();
      (0, import_chunk_CMSEFQFQ.sound)("folder");
      source.openFolder("");
      return;
    }
    const list = tiles(), at = list.findIndex((node) => node === document.activeElement);
    if (at < 0) return;
    const target = { ArrowLeft: at - 1, ArrowRight: at + 1, ArrowUp: vertical(list, at, -1), ArrowDown: vertical(list, at, 1), Home: 0, End: list.length - 1 }[event.key];
    if (target !== void 0) {
      event.preventDefault();
      list[Math.max(0, Math.min(list.length - 1, target))].focus();
      return;
    }
    if (event.key === "Enter" || event.key === " " && !opens(list[at].dataset.kind)) {
      event.preventDefault();
      activate(list[at]);
      return;
    }
    if (event.key === " ") {
      event.preventDefault();
      return;
    }
    if (event.key === "ContextMenu" || event.key === "F10" && event.shiftKey) {
      event.preventDefault();
      list[at].dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
    }
  });
  function vertical(list, at, direction) {
    const rects = list.map((node) => node.getBoundingClientRect());
    if (rects.every((rect) => !rect.width)) return at + direction * columns;
    const here = rects[at], rows = [...new Set(rects.map((rect) => Math.round(rect.top)))].sort((a, b) => a - b);
    const row = rows[rows.indexOf(Math.round(here.top)) + direction];
    if (row === void 0) return at;
    let best = at, distance = Infinity;
    rects.forEach((rect, index) => {
      const gap = Math.abs(rect.left - here.left);
      if (Math.round(rect.top) === row && gap < distance) {
        best = index;
        distance = gap;
      }
    });
    return best;
  }
  function render() {
    const folder = source.folder();
    const people2 = rosterTiles({
      online: source.online(),
      local: source.local(),
      latest: source.latest,
      seen: (uid) => Math.max(seen[uid] ?? 0, source.visitedAt(uid))
    });
    let added = false;
    for (const person of people2) if (seen[person.uid] === void 0) {
      seen[person.uid] = Date.now();
      person.fresh = false;
      added = true;
    }
    if (added) GM_setValue(seenKey, seen);
    title.textContent = `${folder?.name ?? "\u5173\u6CE8"} \xB7 ${people2.length} \u4F4D`;
    icon.replaceChildren(folder ? (0, import_chunk_A4RQWBVQ.shellIcon)(folder.icon, 16) : picture(import_chunk_CMSEFQFQ.atelierIcons.following || import_chunk_CMSEFQFQ.atelierIcons.folder));
    note.textContent = source.incomplete() ? "\u540D\u5355\u4E0D\u5B8C\u6574" : "";
    const hadFocus = view.contains(document.activeElement);
    const sections = [];
    const live = source.live();
    if (live) {
      const never = !!live.error && !live.stale && !live.list.length;
      sections.push(group(
        never ? "\u6B63\u5728\u76F4\u64AD\uFF08\u8BFB\u53D6\u5931\u8D25\uFF09" : `\u6B63\u5728\u76F4\u64AD (${live.count})${live.stale ? "\uFF08\u672A\u66F4\u65B0\uFF09" : ""}`,
        liveOpen && !never,
        () => {
          if (never) {
            (0, import_chunk_CMSEFQFQ.sound)("click");
            source.retryLive();
            return;
          }
          liveOpen = !liveOpen;
          (0, import_chunk_CMSEFQFQ.sound)(liveOpen ? "restore" : "minimize");
          GM_setValue((0, import_chunk_CMSEFQFQ.skinStorageKey)(liveKey), liveOpen);
          render();
        },
        live.error
      ));
      if (liveOpen && !never && live.list.length) sections.push(grid(...live.list.map((person) => tile("live", person, face(person.face)))));
    }
    sections.push(group(`${folder?.name ?? "\u52A8\u6001"} (${people2.length})`, dynamicOpen, () => {
      dynamicOpen = !dynamicOpen;
      (0, import_chunk_CMSEFQFQ.sound)(dynamicOpen ? "restore" : "minimize");
      GM_setValue((0, import_chunk_CMSEFQFQ.skinStorageKey)(dynamicKey), dynamicOpen);
      render();
    }));
    if (dynamicOpen) {
      sections.push(grid(...folder ? [tile("up", { uid: "", name: "\u5411\u4E0A", face: "" }, picture(import_chunk_CMSEFQFQ.atelierIcons.up)), tile("folder-all", { uid: folder.id, name: "\u5168\u90E8", face: "" }, (0, import_chunk_A4RQWBVQ.shellIcon)(folder.icon, 32))] : [tile("all", { uid: "", name: "\u5168\u90E8\u52A8\u6001", face: "" }, picture(import_chunk_CMSEFQFQ.atelierIcons.folder)), ...source.folders().map((each) => tile("folder", { uid: each.id, name: each.name, face: "" }, (0, import_chunk_A4RQWBVQ.shellIcon)(each.icon, 32)))]));
      if (people2.length) sections.push(grid(...people2.map((person) => tile("person", person, face(person.face)))));
      else if (folder) sections.push(Object.assign(document.createElement("p"), { className: "afp-empty", textContent: "\u8FD9\u4E2A\u5206\u7EC4\u8FD8\u6CA1\u6709 UP \u4E3B\uFF0C\u53F3\u952E\u6587\u4EF6\u5939\u53EF\u4EE5\u7BA1\u7406\u5206\u7EC4" }));
    }
    view.replaceChildren(...sections);
    const list = tiles(), current = list.find((node) => `${node.dataset.kind}:${node.dataset.uid}` === focused) ?? list.find((node) => node.getAttribute("aria-selected") === "true") ?? list[0];
    if (current) {
      current.tabIndex = 0;
      if (hadFocus) current.focus();
    }
  }
  (0, import_chunk_CMSEFQFQ.observeCrispText)(panel);
  const place = () => {
    panel.style.top = `calc(${import_chunk_AKDU5LI7.headerBottomCss} + 8px)`;
    body.style.maxHeight = `calc(${(0, import_chunk_CMSEFQFQ.vh)(100)} - ${import_chunk_AKDU5LI7.headerBottomCss} - 60px)`;
  };
  function mount() {
    if (panel.isConnected) return;
    const left = document.querySelector("aside.left");
    if (!left) return;
    const live = left.querySelector(".bili-dyn-live-users");
    if (live) live.insertAdjacentElement("afterend", panel);
    else left.append(panel);
    place();
  }
  const syncSkin = () => {
    const nextFolded = readPanelFolded(), nextLive = readLiveOpen(), nextDyn = readDynamicOpen();
    if (nextFolded !== folded) {
      folded = nextFolded;
      fold();
    }
    if (nextLive !== liveOpen || nextDyn !== dynamicOpen) {
      liveOpen = nextLive;
      dynamicOpen = nextDyn;
      render();
    }
  };
  window.addEventListener("resize", place);
  window.addEventListener(import_chunk_CMSEFQFQ.skinDriverChanged, syncSkin);
  window.addEventListener(import_chunk_CMSEFQFQ.appearanceChanged, syncSkin);
  return {
    panel,
    render,
    mount,
    unmount: () => {
      window.removeEventListener("resize", place);
      window.removeEventListener(import_chunk_CMSEFQFQ.skinDriverChanged, syncSkin);
      window.removeEventListener(import_chunk_CMSEFQFQ.appearanceChanged, syncSkin);
      panel.remove();
    }
  };
}
var p = `.${panelClass}`;
var followPanelCss = `
html[data-atelier-list=drawn] .bili-dyn-live-users{display:none!important}
${p}{position:sticky;z-index:1;margin-top:8px;${import_chunk_CMSEFQFQ.xpFont};text-align:left}
${p} *{box-sizing:border-box}${p} [hidden]{display:none!important}
${p} .afp-caption-icon{display:flex;flex:none}${p} .afp-caption-icon img{width:16px;height:16px;image-rendering:pixelated}
${p} .afp-note{flex:none;color:#ffe7a8;white-space:nowrap}
${p} .afp-body{overflow-y:auto;padding:0 1px 6px;background:var(--xp-window);border:1px solid var(--xp-edge)}
${p} .afp-group{display:flex;align-items:center;gap:3px;width:100%;margin:0;padding:5px 4px 3px;border:0;background:linear-gradient(90deg,var(--xp-group-text),transparent) bottom/100% 1px no-repeat;color:var(--xp-group-text);${import_chunk_CMSEFQFQ.xpFont};text-align:left;cursor:default}
${p} .afp-group-title{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${p} .afp-chevron{flex:none;width:5px;height:5px;margin:0 2px;border:solid currentColor;border-width:1px 1px 0 0;transform:translateY(1px) rotate(-45deg)}
${p} .afp-group[aria-expanded=false] .afp-chevron{transform:translateY(-1px) rotate(135deg)}
${p} .afp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(84px,33.333%),1fr));gap:8px 0;padding-top:5px}
${p} .afp-tile{display:flex;flex-direction:column;align-items:center;gap:2px;padding:2px 1px;color:var(--xp-ink)!important;text-decoration:none!important;outline:none!important;cursor:default}
${p} .afp-face{position:relative;flex:none;width:32px;height:32px}
${p} .afp-face>img{display:block;width:32px;height:32px;object-fit:cover;image-rendering:auto}
${p} .afp-face>img.afp-pixel{object-fit:none;image-rendering:pixelated}
${p} .afp-tile-up .afp-face>img{width:24px;height:24px;margin:4px}
${p} .afp-tile[aria-selected=true] .afp-face::after{content:"";position:absolute;inset:0;background:var(--xp-highlight);opacity:.5;pointer-events:none}
${p} .afp-dot{position:absolute;top:-2px;right:-3px;width:7px;height:7px;background:#3fb34f;border:1px solid var(--xp-window)}
${p} .afp-badge{position:absolute;${import_chunk_CMSEFQFQ.xpFont};font-weight:bold;font-style:normal;color:var(--xp-caption-ink);background:var(--xp-caption);border:1px solid var(--xp-window);padding:0 1px;white-space:nowrap}
${p} .afp-local{left:-3px;bottom:-2px}${p} .afp-live{right:-6px;bottom:-3px}
/* \u76F4\u64AD is wide: on a live tile \u672C takes the top corner instead. */
${p} .afp-tile-live .afp-local{top:-2px;bottom:auto}
${p} .afp-name{display:flex;flex-direction:column;align-items:center;max-width:100%;padding:0 1px;text-align:center;outline:1px dotted transparent;outline-offset:0}
${p} .afp-line{white-space:nowrap}
${p} .afp-empty{margin:4px 6px 0;color:var(--xp-muted)}
${p} .afp-tile:focus .afp-name{outline-color:var(--xp-ink)}
${p} .afp-tile[aria-selected=true] .afp-name{background:var(--xp-highlight);color:var(--xp-highlight-ink);outline-color:var(--xp-highlight-xor)}
`;
function createQuickWindow(options) {
  const foldKey = `BiliAtelier_QuickFolded_${options.identity}`;
  const win = document.createElement("section");
  win.className = "alf-quick xp-window";
  win.setAttribute("aria-label", "\u5FEB\u6377\u64CD\u4F5C");
  const caption = win.appendChild(document.createElement("header"));
  caption.className = "xp-caption";
  const icon = (0, import_chunk_CMSEFQFQ.bindSkinIcon)(caption.appendChild(document.createElement("img")), import_chunk_CMSEFQFQ.atelierIcons.up16);
  icon.alt = "";
  caption.appendChild(document.createElement("h2")).textContent = "\u5FEB\u6377\u64CD\u4F5C";
  const toggle = caption.appendChild(document.createElement("button"));
  toggle.type = "button";
  toggle.className = "xp-caption-button";
  const body = win.appendChild(document.createElement("div"));
  body.className = "alf-quick-body";
  const button2 = (className, label) => {
    const element = body.appendChild(document.createElement("button"));
    element.type = "button";
    element.className = `atelier-control ${className}`;
    element.appendChild(document.createElement("span")).textContent = label;
    return element;
  };
  const pageTop = button2("alf-quick-top alf-quick-page", "\u56DE\u5230\u9876\u90E8");
  pageTop.prepend((0, import_chunk_CMSEFQFQ.bindSkinIcon)(Object.assign(document.createElement("img"), { alt: "" }), import_chunk_CMSEFQFQ.atelierIcons.up));
  pageTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "instant" }));
  const toTop = button2("alf-quick-top", "\u56DE\u5230\u5361\u7247\u9876\u7AEF");
  toTop.prepend((0, import_chunk_CMSEFQFQ.bindSkinIcon)(Object.assign(document.createElement("img"), { alt: "" }), import_chunk_CMSEFQFQ.atelierIcons.up));
  const night = button2("alf-quick-night", "\u591C\u95F4\u6A21\u5F0F");
  const readFolded2 = () => GM_getValue((0, import_chunk_CMSEFQFQ.skinStorageKey)(foldKey), false) === true;
  let folded = readFolded2();
  const fold = () => {
    body.hidden = folded;
    toggle.dataset.kind = folded ? "restore" : "minimize";
    toggle.title = folded ? "\u8FD8\u539F" : "\u6700\u5C0F\u5316";
    toggle.setAttribute("aria-label", folded ? "\u5C55\u5F00\u5FEB\u6377\u64CD\u4F5C" : "\u6298\u53E0\u5FEB\u6377\u64CD\u4F5C");
    toggle.setAttribute("aria-expanded", String(!folded));
  };
  toggle.addEventListener("click", () => {
    folded = !folded;
    (0, import_chunk_CMSEFQFQ.sound)(folded ? "minimize" : "restore");
    GM_setValue((0, import_chunk_CMSEFQFQ.skinStorageKey)(foldKey), folded);
    fold();
  });
  fold();
  const syncFold = () => {
    const next = readFolded2();
    if (next === folded) return;
    folded = next;
    fold();
  };
  window.addEventListener(import_chunk_CMSEFQFQ.skinDriverChanged, syncFold);
  window.addEventListener(import_chunk_CMSEFQFQ.appearanceChanged, syncFold);
  const current = () => {
    for (const card of options.list.children) {
      if (!(card instanceof HTMLElement) || !card.classList.contains("adc-card")) continue;
      const rect = card.getBoundingClientRect();
      const top = stickyTop() * (0, import_chunk_CMSEFQFQ.zoomOf)(document.body);
      if (rect.top < top - 0.5 && rect.bottom > top) return card;
    }
    return null;
  };
  toTop.addEventListener("click", () => {
    const card = current();
    if (card) window.scrollTo({ top: card.getBoundingClientRect().top + window.scrollY - stickyTop() * (0, import_chunk_CMSEFQFQ.zoomOf)(document.body), behavior: "instant" });
  });
  const paintNight = () => night.setAttribute("aria-pressed", String((0, import_chunk_AKDU5LI7.isNightMode)()));
  night.addEventListener("click", () => {
    void (0, import_chunk_AKDU5LI7.toggleBiliNight)();
  });
  if (!options.loggedIn) night.title = import_chunk_AKDU5LI7.guestNightHint;
  paintNight();
  let frame = 0;
  const update = () => {
    frame = 0;
    toTop.disabled = !current();
    pageTop.disabled = window.scrollY < 1;
  };
  const schedule = () => {
    frame ||= requestAnimationFrame(update);
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener(import_chunk_CMSEFQFQ.appearanceChanged, paintNight);
  document.addEventListener("biliThemeChange", paintNight);
  const resize = typeof ResizeObserver === "function" ? new ResizeObserver(schedule) : null;
  resize?.observe(options.feedWindow);
  const cards = new MutationObserver(schedule);
  cards.observe(options.list, { childList: true });
  schedule();
  return {
    element: win,
    dispose: () => {
      cancelAnimationFrame(frame);
      cards.disconnect();
      resize?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener(import_chunk_CMSEFQFQ.appearanceChanged, paintNight);
      document.removeEventListener("biliThemeChange", paintNight);
      window.removeEventListener(import_chunk_CMSEFQFQ.skinDriverChanged, syncFold);
      window.removeEventListener(import_chunk_CMSEFQFQ.appearanceChanged, syncFold);
      win.remove();
    }
  };
}
var quickWindowCss = `
.alf-quick{margin:0 0 8px;${import_chunk_CMSEFQFQ.xpFont};text-align:left}
.alf-quick *{box-sizing:border-box}.alf-quick [hidden]{display:none!important}
.alf-quick-body{display:flex;flex-direction:column;gap:4px;padding:6px}
.alf-quick-body .atelier-control{width:100%;min-width:0;justify-content:flex-start}
.alf-quick-top img{width:24px;height:24px;image-rendering:pixelated}
`;
var searchIcon = 23;
var on = "html[data-atelier-feed=drawn]";
function mountFeedColumns(quick) {
  const caption = (icon, title) => {
    const header = document.createElement("header");
    header.className = "xp-caption alf-column-caption";
    header.setAttribute("data-bili-blocker-ui", "true");
    header.append(icon, Object.assign(document.createElement("h2"), { textContent: title }));
    return header;
  };
  const info = document.querySelector("aside.left .bili-dyn-my-info");
  const card = info?.parentElement;
  if (info && card && !card.classList.contains("alf-me")) {
    card.classList.add("alf-me", "xp-window");
    card.prepend(caption((0, import_chunk_CMSEFQFQ.bindSkinIcon)(Object.assign(document.createElement("img"), { alt: "" }), import_chunk_CMSEFQFQ.atelierIcons.following), "\u6211\u7684\u4FE1\u606F"));
    (0, import_chunk_CMSEFQFQ.observeCrispText)(card);
  }
  const trends = document.querySelector("aside.right .bili-dyn-search-trendings");
  if (trends && !trends.classList.contains("alf-trends")) {
    trends.classList.add("alf-trends", "xp-window");
    trends.prepend(caption((0, import_chunk_A4RQWBVQ.shellIcon)(searchIcon, 16), "bilibili\u70ED\u641C"));
    (0, import_chunk_CMSEFQFQ.observeCrispText)(trends);
  }
  const sticky = trends?.parentElement;
  if (sticky && quick.parentElement !== sticky) sticky.append(quick);
  (0, import_chunk_JEXANQ6S.dockCompactBar)(sticky);
}
var feedColumnsCss = `
${on} aside.right>section:has(>.bili-dyn-banner),html[data-atelier-list=drawn] .bili-dyn-sidebar{display:none!important}
.alf-column-caption h2{margin:0;font:bold var(--xp-caption-size)/var(--xp-line) var(--xp-caption-font);color:inherit;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${on} :is(.alf-me,.alf-trends){margin:0 0 8px;padding:0;border-radius:0;box-shadow:none;${import_chunk_CMSEFQFQ.xpFont};text-align:left}
${on} .alf-me>.bili-dyn-my-info{margin:0;padding:8px 10px;border:1px solid var(--xp-edge);border-radius:0;background:var(--xp-window);box-shadow:none}
${on} .alf-me .bili-dyn-my-info__header{margin:0;padding:0}
${on} .alf-me .bili-dyn-my-info__header .avatar{border-radius:0;border:1px solid var(--xp-line)}
${on} .alf-me .info__name{font:bold var(--xp-font-size)/var(--xp-line) var(--xp-font)!important}
${on} .alf-me .info__label-text{border-radius:0!important;padding:0 3px!important;font:var(--xp-font-size)/var(--xp-line) var(--xp-font)!important}
${on} .alf-me .bili-dyn-my-info__content{margin:6px 0 0;padding:6px 0 0;border-top:1px solid var(--xp-line)}
${on} .alf-me .bili-dyn-my-info__stat__item{color:var(--xp-task-link)!important;text-decoration:none!important;cursor:pointer}
${on} .alf-me .bili-dyn-my-info__stat__item:hover{text-decoration:underline!important}
${on} .alf-me :is(.item-num,.item-desc){font:var(--xp-font-size)/var(--xp-line) var(--xp-font)!important;color:inherit!important}
${on} .alf-me .item-num{font-weight:bold!important}
${on} .alf-trends>.title{display:none!important}
${on} .alf-trends>.trending-list{margin:0;padding:2px;border:1px solid var(--xp-edge);background:var(--xp-window)}
${on} .alf-trends a.trending{display:flex;align-items:center;gap:6px;height:auto!important;min-height:0!important;margin:0;padding:2px 6px;border-radius:0;color:var(--xp-ink)!important;text-decoration:none!important;background:none}
${on} .alf-trends a.trending:hover{background:var(--xp-highlight);color:var(--xp-highlight-ink)!important}
${on} .alf-trends a.trending :is(.prefix,.text){font:var(--xp-font-size)/var(--xp-line) var(--xp-font)!important;color:inherit!important;background:none!important}
${on} .alf-trends a.trending .prefix{flex:none;width:2em;height:auto!important;text-align:right;color:var(--xp-muted)!important}
${on} .alf-trends a.trending:hover .prefix{color:inherit!important}
${on} .alf-trends a.trending .text{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
${on} .alf-trends a.trending .mark{flex:none}
${on} aside.right>section.sticky{top:calc(${import_chunk_AKDU5LI7.headerBottomCss} + 8px)!important}
${on} aside.right>section.sticky:has(>.lh-compact:not([hidden])){top:${import_chunk_AKDU5LI7.headerBottomCss}!important}
`;
var feedLeftMin = 200;
var feedMainMin = 480;
function parse(value) {
  const saved = {};
  if (Number.isFinite(value?.blank)) saved.blank = Math.max(0, value.blank);
  if (Number.isFinite(value?.left)) saved.left = Math.max(feedLeftMin, value.left);
  return saved;
}
function feedColumns(native, saved, stage, zoom = 1) {
  const fixed = native.right + 2 * native.gap, want = Math.max(saved.left ?? native.left, feedLeftMin);
  let content = native.left + native.main + fixed;
  if (saved.blank !== void 0) content = stage - 2 * Math.max(0, Math.min(saved.blank / zoom, (stage - want - feedMainMin - fixed) / 2));
  const most = content - fixed - feedMainMin;
  if (most < feedLeftMin) return null;
  const left = Math.round(Math.min(want, most));
  if (saved.blank === void 0 && left === Math.round(native.left)) return null;
  return { left, main: +(content - fixed - left).toFixed(2) };
}
var on2 = "html[data-atelier-feed=drawn]";
var resizeAttribute = "data-alf-resize";
var feedLayoutCss = `
:is(html[${resizeAttribute}],html[${resizeAttribute}] *){cursor:ew-resize!important}
html[${resizeAttribute}=drag] *{user-select:none!important}
.alf-resize-sheet{position:fixed;inset:0;z-index:2147483647}
`;
var covers = "dialog,[role=dialog],[role=menu],header.lh,.vl-menu-host,.xp-tooltip";
function startFeedLayout() {
  const root = document.documentElement;
  const records = (0, import_chunk_JEXANQ6S.screenRecords)("BiliAtelier_FeedLayoutByScreen", "BiliAtelier_FeedLayout", parse);
  let saved = records.load(), native = null;
  const style = document.createElement("style");
  style.id = "atelier-feed-layout";
  style.textContent = `${on2} .bili-dyn-home--member>aside.left[style*="--alf-left:"]{width:var(--alf-left)!important;flex:none!important;min-width:0!important}
${on2} .bili-dyn-home--member>main[style*="--alf-main:"]{width:var(--alf-main)!important;flex:none!important;min-width:0!important;max-width:none!important}`;
  (document.head || root).append(style);
  const zoom = () => (0, import_chunk_CMSEFQFQ.zoomOf)(document.body);
  const home = () => document.querySelector(".bili-dyn-home--member");
  const part = (selector) => document.querySelector(`.bili-dyn-home--member>${selector}`);
  const drawn = () => root.getAttribute("data-atelier-feed") === "drawn";
  function measure() {
    if (style.sheet) style.sheet.disabled = true;
    try {
      const [left, main, right] = ["aside.left", "main", "aside.right"].map((selector) => part(selector)?.getBoundingClientRect());
      const z = zoom();
      native = left?.width && main?.width && right?.width ? { left: left.width / z, main: main.width / z, right: right.width / z, gap: Math.max(0, main.left - left.right) / z } : null;
    } finally {
      if (style.sheet) style.sheet.disabled = false;
    }
  }
  function stage() {
    const row = home();
    if (!row) return 0;
    const css = getComputedStyle(row);
    return row.clientWidth - (parseFloat(css.paddingLeft) || 0) - (parseFloat(css.paddingRight) || 0);
  }
  const sizes = () => native ? feedColumns(native, saved, stage(), zoom()) : null;
  function mark(element, name, value) {
    if (!element) return;
    const next = value === void 0 ? "" : `${value}px`;
    if (element.style.getPropertyValue(name) === next) return;
    if (next) element.style.setProperty(name, next);
    else element.style.removeProperty(name);
  }
  function paint() {
    const now = sizes();
    mark(part("aside.left"), "--alf-left", now?.left);
    mark(part("main"), "--alf-main", now?.main);
  }
  const save = () => {
    records.save(saved);
    (0, import_chunk_JEXANQ6S.notifyPageLayoutChanged)();
  };
  const relayout = () => {
    measure();
    paint();
  };
  (0, import_chunk_JEXANQ6S.startSideBounds)({
    measure() {
      const row = home(), left = part("aside.left"), right = part("aside.right");
      if (!drawn() || !row || !left || !right) return null;
      measure();
      if (!native) return null;
      const box2 = row.getBoundingClientRect(), css = getComputedStyle(row), z = zoom();
      const current = sizes()?.left ?? native.left;
      return {
        stage: { left: box2.left + (parseFloat(css.paddingLeft) || 0) * z, right: box2.right - (parseFloat(css.paddingRight) || 0) * z },
        content: { left: left.getBoundingClientRect().left, right: right.getBoundingClientRect().right },
        least: (current + feedMainMin + native.right + 2 * native.gap) * z
      };
    },
    commit: (blank) => {
      saved = { ...saved, blank };
      paint();
      save();
    },
    reset: () => {
      const { blank: _blank, ...rest } = saved;
      saved = rest;
      paint();
      save();
    }
  });
  const grips = () => [
    [document.querySelector("aside.left .alf-me"), "right"],
    [document.querySelector("aside.left .atelier-follow-panel"), "right"],
    [document.getElementById("atelier-feed-root"), "left"]
  ];
  function hit(x, y) {
    if (!drawn()) return false;
    for (const [box2, side] of grips()) {
      if (!box2?.isConnected) continue;
      const rect = box2.getBoundingClientRect();
      if (!rect.width || !rect.height || !(0, import_chunk_EKJQWKU4.hitEdge)(rect, x, y, [side], zoom())) continue;
      const top = document.elementFromPoint?.(x, y);
      if (top && !box2.contains(top) && top.closest(covers)) continue;
      return true;
    }
    return false;
  }
  const setState = (state) => {
    if (!state) root.removeAttribute(resizeAttribute);
    else if (root.getAttribute(resizeAttribute) !== state) root.setAttribute(resizeAttribute, state);
  };
  let dragging = false, cancelDrag = null, hover = null, frame = 0;
  window.addEventListener("pointermove", (event) => {
    if (dragging) return;
    hover = event;
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      const over = !!hover && hover.pointerType !== "touch" && !hover.buttons && hit(hover.clientX, hover.clientY);
      if (over) setState("hover");
      else if (root.getAttribute(resizeAttribute) === "hover") setState("");
    });
  }, { passive: true });
  window.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || dragging || !hit(event.clientX, event.clientY)) return;
    measure();
    if (!native) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const now = sizes(), start = now?.left ?? native.left, content = now ? now.left + now.main : native.left + native.main;
    const most = content - feedMainMin, x = event.clientX;
    const sheet = document.body.appendChild(document.createElement("div"));
    sheet.className = "alf-resize-sheet";
    sheet.setAttribute("data-bili-blocker-ui", "true");
    dragging = true;
    setState("drag");
    let last = x, moveFrame = 0;
    const apply = () => {
      moveFrame = 0;
      saved = { ...saved, left: Math.round(Math.min(Math.max(start + (last - x) / zoom(), feedLeftMin), Math.max(feedLeftMin, most))) };
      paint();
    };
    const move = (next) => {
      last = next.clientX;
      moveFrame ||= requestAnimationFrame(apply);
    };
    const stop = (keep) => {
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("pointerup", finish, true);
      window.removeEventListener("pointercancel", finish, true);
      window.removeEventListener("blur", finish);
      cancelAnimationFrame(moveFrame);
      sheet.remove();
      dragging = false;
      cancelDrag = null;
      setState("");
      if (keep && last !== x) {
        apply();
        if (saved.blank === void 0 && native && saved.left === Math.round(native.left)) {
          const { left: _left, ...rest } = saved;
          saved = rest;
          paint();
        }
        save();
      }
    };
    const finish = () => stop(true);
    cancelDrag = () => stop(false);
    window.addEventListener("pointermove", move, true);
    window.addEventListener("pointerup", finish, true);
    window.addEventListener("pointercancel", finish, true);
    window.addEventListener("blur", finish);
  }, true);
  window.addEventListener("dblclick", (event) => {
    if (!hit(event.clientX, event.clientY)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const { left: _left, ...rest } = saved;
    saved = rest;
    paint();
    save();
  }, true);
  let resizeFrame = 0;
  const later = () => {
    resizeFrame ||= requestAnimationFrame(() => {
      resizeFrame = 0;
      relayout();
    });
  };
  window.addEventListener("resize", later);
  window.addEventListener(import_chunk_CMSEFQFQ.zoomChanged, later);
  (0, import_chunk_JEXANQ6S.registerPageLayout)({
    isDefault: () => saved.blank === void 0 && saved.left === void 0,
    reset() {
      saved = {};
      paint();
      save();
    }
  });
  (0, import_chunk_JEXANQ6S.onScreenChange)(() => {
    cancelDrag?.();
    saved = records.load();
    relayout();
    (0, import_chunk_JEXANQ6S.notifyPageLayoutChanged)();
  });
  relayout();
  return { relayout };
}
var publishFoldKey = "BiliAtelier_FeedPublishFolded";
var notepad = 152;
var on3 = "html[data-atelier-feed=drawn]";
function mountFeedPublisher() {
  if (document.documentElement.getAttribute("data-atelier-feed") !== "drawn") return;
  const box2 = document.querySelector(".bili-dyn-home--member main>section>.bili-dyn-publishing");
  const section = box2?.parentElement;
  if (!section) return;
  let caption = section.querySelector(":scope>.alf-publish-caption");
  if (!section.classList.contains("alf-publish") || !caption) {
    section.classList.add("alf-publish", "xp-window");
    caption = document.createElement("header");
    caption.className = "xp-caption alf-column-caption alf-publish-caption";
    caption.setAttribute("data-bili-blocker-ui", "true");
    caption.append((0, import_chunk_A4RQWBVQ.shellIcon)(notepad, 16), Object.assign(document.createElement("h2"), { textContent: "\u53D1\u5E03\u52A8\u6001" }));
    section.prepend(caption);
    (0, import_chunk_CMSEFQFQ.observeCrispText)(section);
  }
  const fold = foldButton();
  const listCaption = document.querySelector("#atelier-feed-root>.alf-caption");
  const folded = readFolded();
  section.toggleAttribute("data-folded", folded);
  const home = folded ? listCaption : caption;
  if (home && fold.parentElement !== home) home.insertBefore(fold, folded ? home.querySelector(":scope>.xp-caption-button") : null);
  fold.toggleAttribute("data-folded", folded);
  fold.title = folded ? "\u5C55\u5F00\u53D1\u5E03\u6846" : "\u6298\u53E0\u53D1\u5E03\u6846";
  fold.setAttribute("aria-label", fold.title);
  fold.setAttribute("aria-expanded", String(!folded));
}
var readFolded = () => typeof GM_getValue === "function" && GM_getValue((0, import_chunk_CMSEFQFQ.skinStorageKey)(publishFoldKey), false) === true;
var button = null;
var skinSynced = false;
function ensurePublishSkinSync() {
  if (skinSynced || typeof window === "undefined") return;
  skinSynced = true;
  const sync = () => {
    if (document.documentElement.getAttribute("data-atelier-feed") !== "drawn") return;
    const section = document.querySelector(".bili-dyn-home--member main>section.alf-publish");
    if (!section) return;
    const prev = section.hasAttribute("data-folded");
    if (prev === readFolded()) return;
    mountFeedPublisher();
    window.dispatchEvent(new Event("resize"));
  };
  window.addEventListener(import_chunk_CMSEFQFQ.skinDriverChanged, sync);
  window.addEventListener(import_chunk_CMSEFQFQ.appearanceChanged, sync);
}
function foldButton() {
  ensurePublishSkinSync();
  if (button) return button;
  button = document.createElement("button");
  button.type = "button";
  button.className = "alf-publish-fold";
  button.addEventListener("click", () => {
    const folded = !readFolded();
    (0, import_chunk_CMSEFQFQ.sound)(folded ? "minimize" : "restore");
    if (typeof GM_setValue === "function") GM_setValue((0, import_chunk_CMSEFQFQ.skinStorageKey)(publishFoldKey), folded);
    mountFeedPublisher();
    window.dispatchEvent(new Event("resize"));
  });
  return button;
}
var box = `${on3} .alf-publish>.bili-dyn-publishing`;
var tool = (state) => `border-image-source:var(--xp-tool-${state});border-image-slice:var(--xp-tool-slice) fill;border-image-width:var(--xp-tool-edge);border-image-repeat:stretch`;
var popups = `${on3} :is(.bili-popover,.bili-emoji-popover,.bili-at-popup,.bili-cascader__list,.bili-topic-search__popover)`;
var feedPublishCss = `
${on3} main>section.alf-publish{margin:0 0 8px;padding:0;border-radius:0;box-shadow:none;${import_chunk_CMSEFQFQ.xpFont};text-align:left}
${on3} main>section.alf-publish[data-folded]{display:none!important}
${box}{margin:0;padding:8px;border-radius:0;box-shadow:none;background:var(--xp-face);color:var(--xp-ink);${import_chunk_CMSEFQFQ.xpFont}}
${box} :is(div,span,p,input,textarea,a){font-family:var(--xp-font)!important;font-size:var(--xp-font-size)!important;line-height:var(--xp-line)!important;border-radius:0!important}
${box} .bili-dyn-publishing__title{margin:0 0 4px;padding:0;border:0;background:none}
${(0, import_chunk_CMSEFQFQ.xpFieldCss)(`${box} .bili-dyn-publishing__title__input`)}
${box} .bili-dyn-publishing__title__input{width:100%;height:auto}
${box} .bili-dyn-publishing__title__helper{color:var(--xp-muted)}
${box} .bili-dyn-publishing__input{min-height:60px;padding:2px 3px;background:var(--xp-window);border:1px solid var(--xp-edge);filter:var(--xp-crisp)}
${box} .bili-dyn-publishing__input *{background-color:transparent;color:var(--xp-ink)}
${box} .bili-dyn-publishing__input [class*=placeholder],${box} .bili-dyn-publishing__input [placeholder]::before{color:var(--xp-graytext)!important}
${box} :is(.bili-dyn-publishing__option,.bili-dyn-publishing__option-desc,.bili-dyn-publishing__hint){color:var(--xp-muted)}
${box} .bili-dyn-publishing__hint.heedful{color:var(--xp-danger)}
${box} .bili-pics-uploader__item,${box} .bili-pics-uploader__add{border:1px solid var(--xp-edge)!important;background-color:var(--xp-window)!important}
${box} .bili-dyn-publishing__control{display:flex;align-items:center;gap:4px;margin-top:6px;padding:0;border:0}
${box} :is(.bili-dyn-publishing__tools__item,.bili-dyn-publishing__settings__btn){display:inline-flex;align-items:center;justify-content:center;min-width:24px;min-height:22px;padding:2px 3px;margin:0;color:var(--xp-ink);background:transparent;border:0 solid transparent;border-radius:0;cursor:default}
${box} :is(.bili-dyn-publishing__tools__item,.bili-dyn-publishing__settings__btn):hover{${tool(1)}}
${box} :is(.bili-dyn-publishing__tools__item,.bili-dyn-publishing__settings__btn):active,${box} .bili-dyn-publishing__tools__item.active{${tool(4)}}
${box} .bili-dyn-publishing__tools__item.disabled{opacity:.45;border-image:none}
${box} :is(.bili-dyn-publishing__tools__item,.bili-dyn-publishing__settings__btn) svg{width:18px;height:18px;color:var(--xp-ink)}
${(0, import_chunk_CMSEFQFQ.xpButtonCss)(`${box} .bili-dyn-publishing__action`, true)}
${box} .bili-dyn-publishing__action{width:auto!important;height:auto!important;background:transparent!important}
${box} .bili-dyn-publishing__action.launcher{border-image-source:var(--xp-button-4)!important;min-width:75px}
${box} .bili-dyn-publishing__action.launcher:hover{border-image-source:var(--xp-button-1)!important}
${box} .bili-dyn-publishing__action.disabled{border-image-source:var(--xp-button-3)!important;color:var(--xp-graytext)!important;pointer-events:none}
${box} .bili-dyn-publishing__topic *{border-radius:0!important}
${popups}{border:1px solid var(--xp-shadow3d)!important;border-radius:0!important;box-shadow:2px 2px 2px #0006!important;background:var(--xp-window)!important;color:var(--xp-ink)!important}
${popups} :is(div,span,p,input,a){font-family:var(--xp-font)!important;font-size:var(--xp-font-size)!important;border-radius:0!important}
${on3} :is(.bili-popover,.bili-emoji-popover) .bili-popover__arrow{display:none!important}
${on3} :is(.bili-cascader-options__item,.bili-at-popup__user,.bili-dyn-publishing__more__item):hover,${on3} .bili-at-popup__user--selected{background:var(--xp-highlight)!important;color:var(--xp-highlight-ink)!important}
${on3} :is(.bili-cascader-options__item,.bili-at-popup__user,.bili-dyn-publishing__more__item):hover *,${on3} .bili-at-popup__user--selected *{color:inherit!important}
${on3} .bili-emoji__list__item:hover{background:color-mix(in srgb,var(--xp-highlight) 15%,transparent)!important;outline:1px solid var(--xp-highlight)}
/* The fold button: Luna's scroll arrow, up on the window, down once folded. */
.alf-publish-fold{flex:none;align-self:center;width:var(--xp-arrow-w,17px);height:var(--xp-arrow-h,17px);margin:0 4px 0 auto;padding:0;border:0;background:var(--xp-arrow-0) center/100% 100% no-repeat;image-rendering:pixelated;cursor:default}
.alf-publish-fold:hover{background-image:var(--xp-arrow-1)}.alf-publish-fold:active{background-image:var(--xp-arrow-2)}
.alf-publish-fold[data-folded]{background-image:var(--xp-arrow-4)}.alf-publish-fold[data-folded]:hover{background-image:var(--xp-arrow-5)}.alf-publish-fold[data-folded]:active{background-image:var(--xp-arrow-6)}
.alf-publish-fold+.xp-caption-button{margin-left:0}
/* Aero: restore genuine Win7 glass window frame and use native DWM caption buttons for folding. */
${on3}[data-atelier-skin=aero] main>section.alf-publish{padding:0 6px 6px;border-radius:7px 7px 6px 6px;box-shadow:inset 0 0 0 1px var(--xp-aero-glass-inner),0 6px 20px rgba(0,0,0,0.32),0 1px 4px rgba(0,0,0,0.22)}
${on3}[data-atelier-skin=aero] .alf-publish>.bili-dyn-publishing{border-radius:0 0 2px 2px}
html[data-atelier-skin=aero][data-atelier-dpi-mode=fractional] .alf-publish .bili-dyn-publishing__action{image-rendering:auto}
html[data-atelier-skin=aero] .alf-publish-fold{align-self:flex-start;width:var(--xp-dwm-min-solo-w,29px);height:var(--xp-dwm-min-solo-h,20px);margin:0 0 0 auto;background:var(--xp-dwm-min-solo-0,${import_chunk_CMSEFQFQ.aeroGlyphMin}) center/100% 100% no-repeat;transition:filter .16s ease}
html[data-atelier-skin=aero] .alf-publish-fold:hover{z-index:2;background-image:var(--xp-dwm-min-solo-1,${import_chunk_CMSEFQFQ.aeroGlyphMin})}
html[data-atelier-skin=aero] .alf-publish-fold:active{background-image:var(--xp-dwm-min-solo-2,${import_chunk_CMSEFQFQ.aeroGlyphMin})}
html[data-atelier-skin=aero] .alf-publish-fold[data-folded]{width:var(--xp-dwm-restore-solo-w,29px);height:var(--xp-dwm-restore-solo-h,20px);background-image:var(--xp-dwm-restore-solo-0,${import_chunk_CMSEFQFQ.aeroGlyphRestore})}
html[data-atelier-skin=aero] .alf-publish-fold[data-folded]:hover{background-image:var(--xp-dwm-restore-solo-1,${import_chunk_CMSEFQFQ.aeroGlyphRestore})}
html[data-atelier-skin=aero] .alf-publish-fold[data-folded]:active{background-image:var(--xp-dwm-restore-solo-2,${import_chunk_CMSEFQFQ.aeroGlyphRestore})}
html[data-atelier-skin=aero] .alf-publish-fold[data-folded]:has(+.xp-caption-button:not([hidden])){width:var(--xp-dwm-restore-w,29px);height:var(--xp-dwm-restore-h,20px);border-bottom-left-radius:5px;overflow:hidden;background-image:var(--xp-dwm-restore-0,${import_chunk_CMSEFQFQ.aeroGlyphRestore})}
html[data-atelier-skin=aero] .alf-publish-fold[data-folded]:has(+.xp-caption-button:not([hidden])):hover{background-image:var(--xp-dwm-restore-1,${import_chunk_CMSEFQFQ.aeroGlyphRestore})}
html[data-atelier-skin=aero] .alf-publish-fold[data-folded]:has(+.xp-caption-button:not([hidden])):active{background-image:var(--xp-dwm-restore-2,${import_chunk_CMSEFQFQ.aeroGlyphRestore})}
html[data-atelier-skin=aero] .alf-publish-fold+.xp-caption-button[data-kind=close]{margin-left:-5px;background-image:var(--xp-dwm-close-0,${import_chunk_CMSEFQFQ.aeroGlyphClose})}
html[data-atelier-skin=aero] .alf-publish-fold+.xp-caption-button[data-kind=close]:hover{background-image:var(--xp-dwm-close-1,${import_chunk_CMSEFQFQ.aeroGlyphClose})}
html[data-atelier-skin=aero] .alf-publish-fold+.xp-caption-button[data-kind=close]:active{background-image:var(--xp-dwm-close-2,${import_chunk_CMSEFQFQ.aeroGlyphClose})}
`;
var barClass = "atelier-local-feed-bar";
var views = [["online", "\u4EC5\u5728\u7EBF"], ["local", "\u4EC5\u672C\u5730"], ["mixed", "\u5728\u7EBF+\u672C\u5730"]];
var tabs = [["all", "\u5168\u90E8"], ["video", "\u6295\u7A3F"], ["pgc", "\u8FFD\u756A"], ["article", "\u4E13\u680F"]];
function localFeedPageWorld() {
  const original = window.fetch, base = "/x/polymer/web-dynamic/v1/feed/";
  const parse2 = (value) => {
    try {
      return new URL(String(value), location.href);
    } catch {
      return null;
    }
  };
  const empty = (url) => {
    if (!url || url.hostname !== "api.bilibili.com" || document.documentElement.getAttribute("data-atelier-feed") !== "drawn") return null;
    if (url.pathname === base + "all/update") return { code: 0, message: "0", ttl: 1, data: { update_num: 0 } };
    return url.pathname === base + "all" ? { code: 0, message: "0", ttl: 1, data: { has_more: false, items: [], offset: "", update_baseline: "", update_num: 0 } } : null;
  };
  const published = (url) => {
    if (url?.pathname === "/x/polymer/web-dynamic/v1/detail" && document.documentElement.getAttribute("data-atelier-feed") === "drawn") {
      window.postMessage({ atelierFeedPublished: url.searchParams.get("id") ?? "" }, location.origin);
    }
  };
  window.fetch = function(...args) {
    const url = parse2(args[0] instanceof Request ? args[0].url : args[0]), body = empty(url);
    published(url);
    return body ? Promise.resolve(new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } })) : original.apply(this, args);
  };
  const urls = /* @__PURE__ */ new WeakMap(), open = XMLHttpRequest.prototype.open, send = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function(...args) {
    urls.set(this, String(args[1]));
    return open.apply(this, args);
  };
  XMLHttpRequest.prototype.send = function(...args) {
    const url = parse2(urls.get(this)), body = empty(url), xhr = this;
    published(url);
    if (!body) return send.apply(this, args);
    setTimeout(() => {
      const text = JSON.stringify(body);
      const define = (name, value) => Object.defineProperty(xhr, name, { configurable: true, value });
      define("readyState", 4);
      define("status", 200);
      define("statusText", "OK");
      define("responseURL", url.href);
      define("responseText", text);
      define("response", xhr.responseType === "json" ? body : text);
      define("getResponseHeader", (name) => /^content-type$/i.test(name) ? "application/json" : null);
      define("getAllResponseHeaders", () => "content-type: application/json\r\n");
      for (const name of ["readystatechange", "load", "loadend"]) xhr.dispatchEvent(new Event(name));
    }, 0);
  };
}
function unpinned(raw) {
  if (!localFeedPinned(raw)) return raw;
  const { module_tag: _, ...modules } = raw.modules;
  return { ...raw, modules };
}
var feedUrl = (type) => `https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?timezone_offset=${(/* @__PURE__ */ new Date()).getTimezoneOffset()}&type=${type}&platform=web&page=1&features=${import_chunk_GUINEFIU.localFollowFeatures}&web_location=333.1365&offset=`;
var pageCss = `
html[data-atelier-list=drawn] .bili-dyn-list,html[data-atelier-list=drawn] .bili-dyn-list-tabs,html[data-atelier-list=drawn] section:has(>.bili-dyn-up-list){display:none!important}
#atelier-feed-root{margin:0 0 10px;${import_chunk_CMSEFQFQ.xpFont};text-align:left}
#atelier-feed-root *{box-sizing:border-box}#atelier-feed-root [hidden]{display:none!important}
#atelier-feed-root:not(.xp-window)>:not(.${barClass}){display:none!important}
.${barClass}{display:flex;flex-direction:column;background:var(--xp-face)}
.${barClass} .alf-gap{flex:1}
.${barClass} .alf-groups{display:inline-flex;align-items:center;gap:3px}
.${barClass} .xp-tabs{margin-top:4px}
#atelier-feed-root .alf-pane{display:flex;flex-direction:column;gap:8px;padding:8px;min-height:120px;background:var(--xp-face)}
#atelier-feed-root .alf-status{flex:1}
#atelier-feed-root .alf-progress{display:flex;align-items:center;flex:none;padding:0 2px}
.atelier-feed-footer{display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 0 24px;color:var(--xp-muted)}
.atelier-feed-footer .atelier-control{min-width:96px}
#atelier-feed .adc-empty{padding:24px;text-align:center;color:var(--xp-muted)}
`;
var started = false;
function startLocalFeed() {
  if (started || location.hostname !== "t.bilibili.com") return;
  started = true;
  const mid = document.cookie.match(/(?:^|;\s*)DedeUserID=(\d+)/)?.[1];
  const loggedIn = !!mid, identity = (0, import_chunk_P7N64TNL.localFeedIdentity)();
  const prefsKey = (0, import_chunk_P7N64TNL.localFeedPrefsKey)(identity), cacheKey = `BiliAtelier_LocalFeed_${identity}`, followingsKey = `BiliAtelier_Followings_${identity}`;
  let prefs = (0, import_chunk_P7N64TNL.parseLocalFeedPrefs)(GM_getValue(prefsKey, null));
  if (GM_getValue("BiliAtelier_LocalFeedIdentity", identity) !== identity && prefs.group) {
    prefs = { ...prefs, group: "" };
    GM_setValue(prefsKey, prefs);
  }
  GM_setValue("BiliAtelier_LocalFeedIdentity", identity);
  if (!loggedIn && prefs.view === "mixed") prefs = { ...prefs, view: "local" };
  const drawn = () => !prefs.native && (loggedIn || prefs.view === "local");
  const mark = () => {
    document.documentElement.setAttribute("data-atelier-feed", loggedIn && !prefs.native ? "drawn" : "native");
    document.documentElement.setAttribute("data-atelier-list", drawn() ? "drawn" : "native");
  };
  mark();
  if (loggedIn && !prefs.native) (0, import_chunk_JEXANQ6S.mountLunaHeader)("feed");
  let relay;
  try {
    relay = (0, import_chunk_JEXANQ6S.startPageRelay)("local-feed", import_chunk_AKDU5LI7.endpoints.feed);
    (0, import_chunk_AKDU5LI7.injectPageScript)(`(${localFeedPageWorld.toString()})();`);
  } catch {
    return;
  }
  const request = relay.read;
  const api = new import_chunk_GUINEFIU.LocalFollowApi(request);
  const engine = new LocalFeedEngine({
    api,
    directory: import_chunk_GUINEFIU.localFollowSnapshot,
    prefs: () => prefs,
    loggedIn,
    load: () => GM_getValue(cacheKey, null),
    save: (value) => GM_setValue(cacheKey, value)
  });
  const savePrefs = () => GM_setValue(prefsKey, prefs);
  let type = "all", author2 = "", generation = 0, loading = false, more = false, status = "", abort = new AbortController();
  let queue = Promise.resolve();
  const root = document.createElement("div");
  root.id = "atelier-feed-root";
  root.setAttribute("data-atelier-local-ui", "");
  root.setAttribute("data-bili-blocker-ui", "true");
  const caption = root.appendChild(document.createElement("header"));
  caption.className = "xp-caption alf-caption";
  const captionIcon = (0, import_chunk_CMSEFQFQ.bindSkinIcon)(caption.appendChild(document.createElement("img")), import_chunk_CMSEFQFQ.atelierIcons.data);
  captionIcon.alt = "";
  const captionTitle = caption.appendChild(document.createElement("h2"));
  const closeAuthor = caption.appendChild(document.createElement("button"));
  closeAuthor.type = "button";
  closeAuthor.className = "xp-caption-button";
  closeAuthor.dataset.kind = "close";
  closeAuthor.title = "\u91CD\u65B0\u663E\u793A\u6240\u6709 UP";
  closeAuthor.setAttribute("aria-label", "\u91CD\u65B0\u663E\u793A\u6240\u6709 UP");
  closeAuthor.addEventListener("click", () => {
    (0, import_chunk_CMSEFQFQ.sound)("click");
    author2 = "";
    void reload();
  });
  const bar = root.appendChild(document.createElement("div"));
  bar.className = barClass;
  const pane = root.appendChild(document.createElement("div"));
  pane.className = "alf-pane xp-tabpanel";
  const list = pane.appendChild(document.createElement("div"));
  list.id = "atelier-feed";
  const statusBar = root.appendChild(document.createElement("div"));
  statusBar.className = "xp-status";
  const statusText = statusBar.appendChild(document.createElement("span"));
  statusText.className = "alf-status xp-status-pane";
  statusText.setAttribute("role", "status");
  const progressPane = statusBar.appendChild(document.createElement("span"));
  progressPane.className = "alf-progress xp-status-pane";
  const progress = progressPane.appendChild(document.createElement("span"));
  progress.className = "xp-progress";
  progress.dataset.marquee = "";
  progress.setAttribute("role", "progressbar");
  progress.setAttribute("aria-label", "\u6B63\u5728\u8BFB\u53D6");
  progress.append(document.createElement("i"));
  const footer = pane.appendChild(document.createElement("div"));
  footer.className = "atelier-feed-footer";
  const footerText = footer.appendChild(document.createElement("span"));
  const loadMore = footer.appendChild(document.createElement("button"));
  loadMore.type = "button";
  loadMore.textContent = "\u52A0\u8F7D\u66F4\u591A";
  loadMore.addEventListener("click", () => void load(false));
  const quick = createQuickWindow({ identity, list, feedWindow: root, loggedIn });
  quick.element.addEventListener("click", (event) => {
    if (event.target.closest?.("button:not(:disabled)")) (0, import_chunk_CMSEFQFQ.sound)("click");
  });
  const style = document.createElement("style");
  (0, import_chunk_CMSEFQFQ.setZoomedCss)(style, pageCss + import_chunk_4IZY4NFG.dynamicCardCss + import_chunk_4IZY4NFG.commentAreaCss + followPanelCss + quickWindowCss + feedColumnsCss + feedLayoutCss + feedPublishCss + import_chunk_4IZY4NFG.lunaDialogCss + import_chunk_4IZY4NFG.imageWindowCss);
  (document.head || document.documentElement).append(style);
  let followings = parseFollowingsCopy(GM_getValue(followingsKey, null));
  const inGroup = () => (0, import_chunk_GUINEFIU.localFollowSnapshot)().accounts.filter((account) => !prefs.group || (prefs.group === "ungrouped" ? !account.groupIds.length : account.groupIds.includes(prefs.group)));
  const folder = () => {
    if (!prefs.group || prefs.view === "online") return null;
    if (prefs.group === "ungrouped") return { id: "ungrouped", name: "\u672A\u5206\u7EC4" };
    const group = (0, import_chunk_GUINEFIU.localFollowSnapshot)().groups.find((each) => each.id === prefs.group);
    return group ? { id: group.id, name: group.name, icon: group.icon } : null;
  };
  const members = () => folder() ? new Set(inGroup().map((account) => account.uid)) : null;
  const shown = (people2) => {
    const set = members();
    return set ? people2.filter((person) => set.has(person.uid)) : people2;
  };
  const liveKey = `BiliAtelier_LiveUsers_${identity}`, roomsKey = "BiliAtelier_LocalLiveUsers";
  let live = parseLiveCopy(GM_getValue(liveKey, null)), liveError = "", liveReading = false;
  let rooms = parseLiveCopy(GM_getValue(roomsKey, null)), roomsError = "", roomsReading = false;
  const readFailure = (error) => error instanceof Error ? error.message : "\u8BFB\u53D6\u5931\u8D25";
  const localUids = () => new Set((0, import_chunk_GUINEFIU.localFollowSnapshot)().accounts.map((account) => account.uid));
  function refreshLive() {
    if (loggedIn && !liveReading) {
      liveReading = true;
      void readLiveUsers(request, new AbortController().signal).then((copy) => {
        live = copy;
        liveError = "";
        GM_setValue(liveKey, copy);
      }, (error) => {
        liveError = readFailure(error);
      }).finally(() => {
        liveReading = false;
        renderPanel();
      });
    }
    const uids = [...localUids()];
    if (uids.length && !roomsReading) {
      roomsReading = true;
      void readRoomLives(request, uids, new AbortController().signal).then((copy) => {
        rooms = copy;
        roomsError = "";
        GM_setValue(roomsKey, copy);
      }, (error) => {
        roomsError = readFailure(error);
      }).finally(() => {
        roomsReading = false;
        renderPanel();
      });
    }
  }
  function openFolder(id) {
    if (id === prefs.group && !author2) return;
    prefs = { ...prefs, group: id };
    savePrefs();
    author2 = "";
    void reload();
  }
  let latestMemo;
  const panel = createFollowPanel(identity, {
    online: () => prefs.view !== "local" && loggedIn ? shown(followings?.list ?? []) : [],
    local: () => prefs.view !== "online" ? inGroup().map((account) => {
      const cache = (0, import_chunk_GUINEFIU.readLocalFollowCache)(account.uid);
      return { uid: account.uid, name: cache.name || account.name, face: cache.face || account.face };
    }) : [],
    incomplete: () => prefs.view !== "local" && loggedIn && !followings?.complete,
    latest: (uid) => {
      const merged = (latestMemo ??= engine.latestByAuthor()).get(uid), index = Object.values((0, import_chunk_GUINEFIU.readLocalFollowCache)(uid).updates ?? {});
      const local = index.length ? Math.floor(Math.max(...index) / 1e3) : void 0;
      return merged === void 0 ? local : local === void 0 ? merged : Math.max(merged, local);
    },
    visitedAt: (uid) => (0, import_chunk_GUINEFIU.readLocalFollowCache)(uid).viewedAt ?? 0,
    selected: () => author2,
    select: (uid) => {
      author2 = uid;
      void reload();
    },
    live: () => {
      const local = localUids();
      const group = liveGroup({
        view: prefs.view,
        localUids: local,
        portal: loggedIn ? { copy: live, error: liveError } : null,
        rooms: local.size ? { copy: rooms, error: roomsError } : null,
        followingUids: new Set(followings?.list.map((person) => person.uid))
      });
      if (!group) return null;
      const list2 = shown(group.list);
      return { ...group, list: list2, count: folder() ? list2.length : group.count };
    },
    retryLive: refreshLive,
    folders: () => prefs.view === "online" ? [] : [
      ...(0, import_chunk_GUINEFIU.localFollowSnapshot)().groups.map((group) => ({ id: group.id, name: group.name, icon: group.icon })),
      // 未分组 only while some local follow has no group.
      ...(0, import_chunk_GUINEFIU.localFollowSnapshot)().accounts.some((account) => !account.groupIds.length) ? [{ id: "ungrouped", name: "\u672A\u5206\u7EC4" }] : []
    ],
    folder,
    openFolder,
    manage: (group) => (0, import_chunk_P7N64TNL.openLocalFollowGroups)({ group })
  });
  const renderPanel = () => {
    latestMemo = void 0;
    panel.render();
  };
  const interactions = new import_chunk_4IZY4NFG.FeedInteractions(request, relay.write, (signal) => api.signingKey(signal), mid ?? "");
  const cardList = (0, import_chunk_ZDDKQVCQ.mountDynamicCards)(list, interactions, mid ?? "");
  function append(answer) {
    const rules = (0, import_chunk_ZDDKQVCQ.feedRules)();
    let hidden = 0;
    for (const raw of answer.data.items) {
      const card = cardList.render(author2 ? raw : unpinned(raw), rules);
      if (card) list.append(card);
      else hidden++;
    }
    if (hidden) status += `\uFF1B\u5DF2\u5C4F\u853D ${hidden} \u6761`;
  }
  function load(first, force = false) {
    if (loading || !first && !more) return Promise.resolve();
    const ticket = generation, signal = abort.signal;
    loading = true;
    renderBar();
    const step = queue.then(async () => {
      let answer = null;
      try {
        answer = author2 ? await engine.authorPage(author2, type, { first, force, signal }) : await engine.page(feedUrl(type), { first, force, signal });
        if (ticket !== generation) return;
        status = engine.status;
      } catch (error) {
        if (ticket !== generation) return;
        status = `\u8BFB\u53D6\u5931\u8D25\uFF1A${error instanceof Error ? error.message : error}`;
      }
      more = !!answer?.data.has_more;
      if (answer) append(answer);
      if (!list.childElementCount) list.append(Object.assign(document.createElement("div"), { className: "adc-empty", textContent: more ? "\u6B63\u5728\u8BFB\u53D6\u2026" : "\u6CA1\u6709\u53EF\u663E\u793A\u7684\u52A8\u6001" }));
      else list.querySelector(".adc-empty")?.remove();
    }).finally(() => {
      if (ticket !== generation) return;
      loading = false;
      renderBar();
      renderPanel();
      if (more && footer.getBoundingClientRect().top < window.innerHeight + 600) void load(false);
    });
    queue = step.catch(() => {
    });
    return step;
  }
  function reload(force = false) {
    cardList.closeComments();
    generation++;
    abort.abort();
    abort = new AbortController();
    loading = false;
    more = false;
    list.replaceChildren();
    renderBar();
    renderPanel();
    return load(true, force);
  }
  function tool2(label, action, title = "") {
    const element = document.createElement("button");
    element.type = "button";
    element.className = "xp-tool";
    element.textContent = label;
    if (title) element.title = title;
    element.addEventListener("click", action);
    return element;
  }
  const separator = () => Object.assign(document.createElement("span"), { className: "xp-tool-separator" });
  function renderBar() {
    root.classList.toggle("xp-window", !prefs.native);
    if (prefs.native) {
      bar.replaceChildren((0, import_chunk_ZDDKQVCQ.feedButton)("\u4F7F\u7528 Atelier \u52A8\u6001\u5217\u8868", () => {
        prefs = { ...prefs, native: false };
        savePrefs();
        apply();
      }, "\u672C\u5730\u5173\u6CE8\u3001\u5173\u6CE8\u680F\u548C\u4E09\u79CD\u663E\u793A\u65B9\u5F0F"));
      return;
    }
    const toolbar = document.createElement("div");
    toolbar.className = "xp-toolbar alf-row";
    toolbar.setAttribute("role", "toolbar");
    for (const [view, label] of views) {
      const control = tool2(label, () => {
        if (view === prefs.view) return;
        (0, import_chunk_CMSEFQFQ.sound)("folder");
        prefs = { ...prefs, view, group: view === "online" ? "" : prefs.group };
        savePrefs();
        author2 = "";
        apply();
      });
      control.setAttribute("aria-pressed", String(view === prefs.view));
      if (view === "mixed" && !loggedIn) {
        control.disabled = true;
        control.title = "\u5728\u7EBF\u52A8\u6001\u9700\u8981\u767B\u5F55";
      }
      toolbar.append(control);
    }
    const groups = tool2("\u7BA1\u7406\u672C\u5730\u5206\u7EC4", () => (0, import_chunk_P7N64TNL.openLocalFollowGroups)(), "\u672C\u5730\u5173\u6CE8 \xD7 \u5206\u7EC4\u7684\u52FE\u9009\u8868");
    groups.classList.add("alf-groups");
    groups.prepend((0, import_chunk_A4RQWBVQ.shellIcon)(void 0, 16));
    toolbar.append(
      separator(),
      groups,
      separator(),
      tool2("\u5237\u65B0", () => {
        (0, import_chunk_CMSEFQFQ.sound)("click");
        refreshLive();
        void reload(true);
      }, "\u91CD\u65B0\u8BFB\u53D6\uFF0C\u4E0D\u4F7F\u7528 15 \u5206\u949F\u7F13\u5B58"),
      Object.assign(document.createElement("span"), { className: "alf-gap" }),
      tool2("\u539F\u751F", () => {
        prefs = { ...prefs, native: true };
        savePrefs();
        location.reload();
      }, "\u9000\u56DE B \u7AD9\u539F\u6765\u7684\u52A8\u6001\u9875\uFF08\u4F1A\u5237\u65B0\u4E00\u6B21\u9875\u9762\uFF09")
    );
    const strip = document.createElement("div");
    strip.className = "alf-tabs xp-tabs";
    strip.setAttribute("role", "tablist");
    for (const [value, label] of tabs) {
      const tab = strip.appendChild(document.createElement("button"));
      tab.type = "button";
      tab.className = "alf-tab xp-tab";
      tab.textContent = label;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(value === type));
      tab.addEventListener("click", () => {
        if (value !== type) {
          (0, import_chunk_CMSEFQFQ.sound)("folder");
          type = value;
          void reload();
        }
      });
    }
    bar.replaceChildren(toolbar, strip);
    const viewName = views.find(([view]) => view === prefs.view)?.[1] ?? "";
    captionTitle.textContent = author2 ? `\u52A8\u6001 - ${panelName(author2)}` : `\u52A8\u6001 - ${viewName}`;
    closeAuthor.hidden = !author2;
    statusText.textContent = loading ? "\u6B63\u5728\u8BFB\u53D6\u2026" : status;
    progressPane.hidden = !loading;
    footerText.textContent = loading ? "\u6B63\u5728\u8BFB\u53D6\u2026" : more ? "" : list.querySelector(".adc-card") ? "\u6CA1\u6709\u66F4\u591A\u4E86" : "";
    loadMore.hidden = !more || loading;
  }
  const panelName = (uid) => followings?.list.find((person) => person.uid === uid)?.name || (0, import_chunk_GUINEFIU.readLocalFollowCache)(uid).name || (0, import_chunk_GUINEFIU.localFollowSnapshot)().accounts.find((account) => account.uid === uid)?.name || uid;
  let followingsRead = false;
  function refreshFollowings() {
    if (!loggedIn || followingsRead) return;
    followingsRead = true;
    void readFollowings(request, mid, new AbortController().signal).then((copy) => {
      if (copy.list.length || copy.complete) {
        followings = copy;
        GM_setValue(followingsKey, { at: copy.at, complete: copy.complete, list: copy.list });
      } else if (followings) followings = { ...followings, complete: false };
      renderPanel();
    });
  }
  let liveRead = false;
  const refreshLiveOnce = () => {
    if (!liveRead) {
      liveRead = true;
      refreshLive();
    }
  };
  function apply() {
    mark();
    if (loggedIn && !prefs.native) (0, import_chunk_JEXANQ6S.mountLunaHeader)("feed");
    quick.element.hidden = !drawn();
    if (!drawn()) {
      panel.unmount();
      list.replaceChildren();
      footer.hidden = true;
      generation++;
      abort.abort();
      renderBar();
      return;
    }
    footer.hidden = false;
    panel.mount();
    refreshFollowings();
    refreshLiveOnce();
    void reload();
  }
  let quickText = null, layout = null;
  function mount() {
    if (!root.isConnected) {
      const tabsBar = document.querySelector(".bili-dyn-list-tabs"), native = document.querySelector(".bili-dyn-list");
      const anchor = tabsBar ?? native;
      if (!anchor) return;
      anchor.parentElement.insertBefore(root, anchor);
      (0, import_chunk_ZFC6WNI5.ensurePageControls)();
      (0, import_chunk_CMSEFQFQ.observeCrispText)(root);
      root.addEventListener("click", (event) => {
        if (event.target.closest?.("button:not(:disabled)")) (0, import_chunk_CMSEFQFQ.sound)("click");
      });
      root.addEventListener("change", (event) => {
        if (event.target.matches?.("input,select")) (0, import_chunk_CMSEFQFQ.sound)("select");
      });
      (0, import_chunk_ZFC6WNI5.styleAtelierAction)(loadMore);
      apply();
    }
    if (drawn()) panel.mount();
    mountFeedColumns(quick.element);
    mountFeedPublisher();
    if (!quickText && quick.element.isConnected) quickText = (0, import_chunk_CMSEFQFQ.observeCrispText)(quick.element);
    if (!layout && loggedIn && document.querySelector(".bili-dyn-home--member")) layout = startFeedLayout();
  }
  new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("message", (event) => {
    if (event.origin !== location.origin || typeof event.data?.atelierFeedPublished !== "string" || !drawn()) return;
    refreshLive();
    void reload(true);
  });
  window.addEventListener(import_chunk_GUINEFIU.localFollowChangedEvent, () => {
    if (prefs.group && prefs.group !== "ungrouped" && !(0, import_chunk_GUINEFIU.localFollowSnapshot)().groups.some((group) => group.id === prefs.group)) {
      prefs = { ...prefs, group: "" };
      savePrefs();
      author2 = "";
      void reload();
      return;
    }
    renderBar();
    renderPanel();
  });
  mount();
  (0, import_chunk_AKDU5LI7.registerPageMode)({
    native: () => prefs.native,
    setNative: (native) => {
      prefs = { ...prefs, native };
      savePrefs();
      if (native) location.reload();
      else apply();
    }
  });
  if (typeof IntersectionObserver === "function") new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) void load(false);
  }, { rootMargin: "0px 0px 600px 0px" }).observe(footer);
}
