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
  registerSpacePageMode: () => import_chunk_3UHBYUZL.registerSpacePageMode,
  startSpaceLuna: () => startSpaceLuna
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_ZDDKQVCQ = require("./shared-dynamic-list.js");
var import_chunk_3UHBYUZL = require("./core-space-luna-prefs.js");
var import_chunk_4IZY4NFG = require("./luna-shared.js");
var import_chunk_NNERAM7E = require("./core-blocker-actions.js");
var import_chunk_V6NA6H3M = require("./shared-ip-location.js");
var import_chunk_GUINEFIU = require("./core-blocker-content-editor.js");
var import_chunk_JEXANQ6S = require("./luna-header.js");
var import_chunk_ZFC6WNI5 = require("./core-core-config.js");
var import_chunk_A4RQWBVQ = require("./shared-shell-icon.js");
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
var httpsUrl = (value) => {
  if (typeof value !== "string" || !value.trim()) return "";
  const url = value.trim();
  if (url.startsWith("//")) return "https:" + url;
  if (url.startsWith("http://")) return "https://" + url.slice(7);
  return url;
};
function okData(raw, fallback = "\u52A0\u8F7D\u5931\u8D25") {
  if (!raw || Number(raw.code) !== 0) {
    const code = Number(raw?.code) || 0;
    const msg = typeof raw?.message === "string" && raw.message && raw.message !== "0" ? raw.message : fallback;
    throw new import_chunk_AKDU5LI7.BiliReadError(msg, code);
  }
  return raw.data;
}
function formatLen(value) {
  if (typeof value === "string" && value.includes(":")) return value;
  const total = Math.max(0, Math.floor(Number(value) || 0));
  if (!total) return "";
  const h = Math.floor(total / 3600), m = Math.floor(total % 3600 / 60), s2 = total % 60;
  const two = (n) => String(n).padStart(2, "0");
  return h ? `${h}:${two(m)}:${two(s2)}` : `${two(m)}:${two(s2)}`;
}
function mapArchive(raw, isTop = false) {
  const bvid = typeof raw?.bvid === "string" ? raw.bvid : "";
  const aid = Number(raw?.aid) || 0;
  if (!bvid && !aid) return null;
  const playRaw = raw?.play ?? raw?.stat?.view;
  const play = Number.isFinite(Number(playRaw)) ? Number(playRaw) : 0;
  return {
    bvid,
    aid,
    title: String(raw?.title ?? "").trim() || "(\u65E0\u6807\u9898)",
    pic: httpsUrl(raw?.pic ?? raw?.cover),
    duration: formatLen(raw?.length ?? raw?.duration),
    play,
    danmaku: Number(raw?.video_review ?? raw?.stat?.danmaku) || void 0,
    pubdate: Number(raw?.created ?? raw?.pubdate) || 0,
    description: typeof raw?.description === "string" ? raw.description.trim() : typeof raw?.desc === "string" ? raw.desc.trim() : "",
    isUnion: Number(raw?.is_union_video) === 1,
    isTop
  };
}
function pickBanner(info, spacePhoto) {
  return httpsUrl(
    info?.top_photo_v2?.l_200h_img || info?.top_photo_v2?.l_img || info?.top_photo || spacePhoto?.l_img || spacePhoto?.s_img
  );
}
var SpaceApi = class {
  constructor(read, write, me) {
    this.read = read;
    this.write = write;
    this.me = me;
    this.helper = new import_chunk_GUINEFIU.LocalFollowApi(read);
    this.interactions = new import_chunk_4IZY4NFG.FeedInteractions(
      read,
      (op, payload) => write(op, payload),
      (signal) => this.helper.signingKey(signal),
      me
    );
  }
  async wbiGet(path, params, signal) {
    const key = await this.helper.signingKey(signal);
    const query = (0, import_chunk_GUINEFIU.localFollowWbiQuery)(params, key);
    let raw;
    try {
      raw = await this.read(`https://api.bilibili.com${path}?${query}`, signal);
    } catch (error) {
      if (error instanceof import_chunk_AKDU5LI7.BiliReadError && error.status === 412) {
        this.helper.invalidateSigningKey();
      }
      throw error;
    }
    const code = Number(raw?.code);
    if (code === -352 || code === -403 || code === -412 || code === 412) {
      this.helper.invalidateSigningKey();
    }
    return raw;
  }
  async profile(uid, signal) {
    const [infoRes, statRes, upstatRes, ipRes] = await Promise.allSettled([
      this.wbiGet("/x/space/wbi/acc/info", { mid: uid, platform: "web", web_location: "1550101" }, signal),
      this.read(`https://api.bilibili.com/x/relation/stat?vmid=${encodeURIComponent(uid)}`, signal),
      this.me ? this.read(`https://api.bilibili.com/x/space/upstat?mid=${encodeURIComponent(uid)}`, signal) : Promise.resolve(null),
      (0, import_chunk_V6NA6H3M.readUserIpLocation)(uid, signal)
    ]);
    let info = null;
    let spacePhoto = null;
    if (infoRes.status === "fulfilled" && Number(infoRes.value?.code) === 0 && infoRes.value?.data) {
      info = infoRes.value.data;
    } else {
      const cardRaw = await this.read(`https://api.bilibili.com/x/web-interface/card?mid=${encodeURIComponent(uid)}&photo=true`, signal);
      const cardData = okData(cardRaw, "\u65E0\u6CD5\u83B7\u53D6 UP \u4E3B\u8D44\u6599");
      const card = cardData?.card ?? {};
      spacePhoto = cardData?.space ?? null;
      info = {
        mid: card.mid ?? uid,
        name: card.name ?? `UID ${uid}`,
        face: card.face ?? "",
        sign: card.sign ?? "",
        sex: card.sex ?? "",
        level: card.level_info?.current_level ?? 0,
        official: card.Official ?? card.official_verify ?? {},
        vip: card.vip ?? {},
        top_photo: spacePhoto?.l_img ?? spacePhoto?.s_img ?? ""
      };
    }
    const stat = statRes.status === "fulfilled" && Number(statRes.value?.code) === 0 ? statRes.value.data : null;
    const upstat = upstatRes.status === "fulfilled" && Number(upstatRes.value?.code) === 0 ? upstatRes.value.data : null;
    const ipLocation = ipRes.status === "fulfilled" && ipRes.value ? ipRes.value : void 0;
    const topPhoto = pickBanner(info, spacePhoto);
    const live = info.live_room;
    return {
      uid: String(info.mid ?? uid),
      name: String(info.name ?? `UID ${uid}`).trim(),
      face: httpsUrl(info.face),
      sign: String(info.sign ?? "").trim(),
      sex: String(info.sex ?? ""),
      level: Number(info.level) || 0,
      birthday: String(info.birthday ?? "").trim(),
      ipLocation,
      topPhoto,
      hasCustomBanner: !!topPhoto,
      official: {
        role: Number(info.official?.role) || 0,
        title: String(info.official?.title ?? "").trim(),
        desc: String(info.official?.desc ?? "").trim()
      },
      vipLabel: Number(info.vip?.status) === 1 ? String(info.vip?.label?.text ?? "").trim() : "",
      liveRoom: live && Number(live.roomStatus) === 1 ? {
        roomId: Number(live.roomid) || 0,
        live: Number(live.liveStatus) === 1,
        title: String(live.title ?? "").trim(),
        url: httpsUrl(live.url) || (live.roomid ? `https://live.bilibili.com/${live.roomid}` : ""),
        cover: httpsUrl(live.cover)
      } : void 0,
      stats: {
        following: stat && Number.isFinite(Number(stat.following)) ? Number(stat.following) : void 0,
        follower: stat && Number.isFinite(Number(stat.follower)) ? Number(stat.follower) : void 0,
        likes: upstat && Number.isFinite(Number(upstat.likes)) ? Number(upstat.likes) : void 0,
        views: upstat?.archive && Number.isFinite(Number(upstat.archive.view)) ? Number(upstat.archive.view) : void 0
      }
    };
  }
  async notice(uid, signal) {
    try {
      const raw = await this.read(`https://api.bilibili.com/x/space/notice?mid=${encodeURIComponent(uid)}`, signal);
      return Number(raw?.code) === 0 && typeof raw.data === "string" ? raw.data.trim() : "";
    } catch {
      return "";
    }
  }
  async masterpieces(uid, signal) {
    const [topRes, mpRes] = await Promise.allSettled([
      this.read(`https://api.bilibili.com/x/space/top/arc?vmid=${encodeURIComponent(uid)}`, signal),
      this.read(`https://api.bilibili.com/x/space/masterpiece?vmid=${encodeURIComponent(uid)}`, signal)
    ]);
    const list = [];
    const seen = /* @__PURE__ */ new Set();
    const add = (video) => {
      if (!video) return;
      const key = video.bvid || String(video.aid);
      if (seen.has(key)) return;
      seen.add(key);
      list.push(video);
    };
    if (topRes.status === "fulfilled" && Number(topRes.value?.code) === 0 && topRes.value?.data) {
      add(mapArchive(topRes.value.data, true));
    }
    if (mpRes.status === "fulfilled" && Number(mpRes.value?.code) === 0 && Array.isArray(mpRes.value?.data)) {
      for (const item of mpRes.value.data) add(mapArchive(item, false));
    }
    return list;
  }
  async collections(uid, signal) {
    try {
      const raw = await this.read(`https://api.bilibili.com/x/polymer/web-space/seasons_series_list?mid=${encodeURIComponent(uid)}&page_num=1&page_size=10`, signal);
      if (Number(raw?.code) !== 0 || !raw?.data?.items_lists) return [];
      const lists = raw.data.items_lists;
      const out = [];
      for (const season of lists.seasons_list ?? []) {
        const meta = season?.meta;
        if (!meta?.season_id) continue;
        out.push({
          id: Number(meta.season_id),
          kind: "season",
          name: String(meta.name ?? "\u5408\u96C6"),
          cover: httpsUrl(meta.cover),
          total: Number(meta.total) || 0,
          url: `https://space.bilibili.com/${uid}/lists/${meta.season_id}?type=season`,
          archives: (season.archives ?? []).map((a) => mapArchive(a)).filter((v) => !!v)
        });
      }
      for (const series of lists.series_list ?? []) {
        const meta = series?.meta;
        if (!meta?.series_id) continue;
        out.push({
          id: Number(meta.series_id),
          kind: "series",
          name: String(meta.name ?? "\u89C6\u9891\u5217\u8868"),
          cover: httpsUrl(meta.cover),
          total: Number(meta.total) || 0,
          url: `https://space.bilibili.com/${uid}/lists/${meta.series_id}?type=series`,
          archives: (series.archives ?? []).map((a) => mapArchive(a)).filter((v) => !!v)
        });
      }
      return out;
    } catch {
      return [];
    }
  }
  async archives(options, signal) {
    const params = {
      mid: options.uid,
      pn: String(Math.max(1, options.page ?? 1)),
      ps: String(options.pageSize ?? 24),
      order: options.order ?? "pubdate",
      tid: String(options.tid ?? 0),
      web_location: "1550101"
    };
    if (options.keyword?.trim()) params.keyword = options.keyword.trim();
    const raw = await this.wbiGet("/x/space/wbi/arc/search", params, signal);
    const data = okData(raw, "\u52A0\u8F7D\u89C6\u9891\u6295\u7A3F\u5931\u8D25");
    const vlist = Array.isArray(data?.list?.vlist) ? data.list.vlist : [];
    const tlist = data?.list?.tlist && typeof data.list.tlist === "object" ? Object.values(data.list.tlist) : [];
    const partitions = tlist.map((item) => ({ tid: Number(item?.tid) || 0, name: String(item?.name ?? ""), count: Number(item?.count) || 0 })).filter((item) => item.tid > 0 && item.name).sort((a, b) => b.count - a.count);
    return {
      videos: vlist.map((v) => mapArchive(v)).filter((v) => !!v),
      partitions,
      page: Number(data?.page?.pn) || options.page || 1,
      pageSize: Number(data?.page?.ps) || options.pageSize || 24,
      total: Number(data?.page?.count) || 0
    };
  }
  async dynamics(uid, offset, signal) {
    const params = {
      host_mid: uid,
      offset,
      timezone_offset: String((/* @__PURE__ */ new Date()).getTimezoneOffset()),
      platform: "web",
      features: import_chunk_GUINEFIU.localFollowFeatures,
      web_location: "333.1387",
      "x-bili-device-req-json": '{"platform":"web","device":"pc","spmid":"333.1387"}'
    };
    const raw = await this.wbiGet("/x/polymer/web-dynamic/v1/feed/space", params, signal);
    const data = okData(raw, "\u52A0\u8F7D\u52A8\u6001\u5931\u8D25");
    return {
      items: Array.isArray(data?.items) ? data.items : [],
      hasMore: !!data?.has_more,
      offset: typeof data?.offset === "string" ? data.offset : ""
    };
  }
  async searchDynamics(uid, keyword, page, offset, signal) {
    const query = new URLSearchParams({
      host_mid: uid,
      page: String(Math.max(1, page)),
      offset,
      keyword: keyword.trim(),
      features: import_chunk_GUINEFIU.localFollowFeatures,
      web_location: "333.1387"
    });
    const raw = await this.read(`https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/space/search?${query}`, signal);
    const data = okData(raw, "\u641C\u7D22\u52A8\u6001\u5931\u8D25");
    return {
      items: Array.isArray(data?.items) ? data.items : [],
      hasMore: !!data?.has_more,
      offset: typeof data?.offset === "string" ? data.offset : "",
      total: Number.isFinite(Number(data?.total)) ? Number(data.total) : void 0
    };
  }
  async relations(options, signal) {
    const page = Math.max(1, options.page ?? 1);
    const pageSize = options.pageSize ?? 24;
    const path = options.kind === "fans" ? "/x/relation/fans" : "/x/relation/followings";
    const query = new URLSearchParams({
      vmid: options.uid,
      pn: String(page),
      ps: String(pageSize),
      order: "desc"
    });
    if (options.kind === "follow" && options.orderType) query.set("order_type", options.orderType);
    const raw = await this.read(`https://api.bilibili.com${path}?${query}`, signal);
    const code = Number(raw?.code);
    if (code === 22115 || code === 22118) {
      return {
        items: [],
        total: 0,
        page,
        pageSize,
        restricted: true,
        message: typeof raw?.message === "string" && raw.message ? raw.message : "\u7531\u4E8E\u8BE5\u7528\u6237\u9690\u79C1\u8BBE\u7F6E\uFF0C\u65E0\u6CD5\u67E5\u770B\u6B64\u5217\u8868"
      };
    }
    const data = okData(raw, options.kind === "fans" ? "\u52A0\u8F7D\u7C89\u4E1D\u5217\u8868\u5931\u8D25" : "\u52A0\u8F7D\u5173\u6CE8\u5217\u8868\u5931\u8D25");
    const list = Array.isArray(data?.list) ? data.list : [];
    const items = list.filter((item) => item && item.mid).map((item) => ({
      mid: String(item.mid),
      name: String(item.uname ?? `UID ${item.mid}`).trim(),
      face: httpsUrl(item.face),
      sign: String(item.sign ?? "").trim(),
      attribute: Number(item.attribute) || 0,
      officialTitle: String(item.official_verify?.desc ?? "").trim(),
      vipLabel: Number(item.vip?.vipStatus) === 1 ? String(item.vip?.label?.text ?? "").trim() : ""
    }));
    return {
      items,
      total: Number(data?.total) || items.length,
      page,
      pageSize
    };
  }
  async addWatchLater(bvid, aid) {
    const body = bvid ? { bvid } : { aid };
    const raw = await this.write("watchlater", { body });
    if (!raw || Number(raw.code) !== 0) {
      throw new import_chunk_AKDU5LI7.BiliActionError(typeof raw?.message === "string" && raw.message ? raw.message : "\u52A0\u5165\u7A0D\u540E\u518D\u770B\u5931\u8D25", Number(raw?.code) || 0);
    }
    return raw.data;
  }
};
function spaceWindow(options) {
  const win = (0, import_chunk_JEXANQ6S.xpWindow)(options);
  win.root.classList.add("as-win");
  if (options.foldName) {
    let folded = (0, import_chunk_3UHBYUZL.readSpaceFolded)(options.foldName);
    const toggle = () => {
      folded = !folded;
      (0, import_chunk_CMSEFQFQ.sound)(folded ? "minimize" : "restore");
      (0, import_chunk_3UHBYUZL.writeSpaceFolded)(options.foldName, folded);
      paint();
    };
    const button = (0, import_chunk_JEXANQ6S.captionButton)(win.caption, "minimize", "\u6298\u53E0", toggle);
    win.caption.addEventListener("click", (event) => {
      if (!event.target.closest(".xp-caption-button,button,a,input,select")) toggle();
    });
    const paint = () => {
      win.body.hidden = folded;
      win.root.toggleAttribute("data-folded", folded);
      button.dataset.kind = folded ? "restore" : "minimize";
      button.title = folded ? "\u5C55\u5F00" : "\u6298\u53E0";
      button.setAttribute("aria-label", button.title);
      button.setAttribute("aria-expanded", String(!folded));
    };
    paint();
    let mounted2 = win.root.isConnected;
    const syncFold = () => {
      if (win.root.isConnected) mounted2 = true;
      else if (mounted2) {
        window.removeEventListener(import_chunk_CMSEFQFQ.skinDriverChanged, syncFold);
        window.removeEventListener(import_chunk_CMSEFQFQ.appearanceChanged, syncFold);
        return;
      }
      const next = (0, import_chunk_3UHBYUZL.readSpaceFolded)(options.foldName);
      if (next === folded) return;
      folded = next;
      paint();
    };
    window.addEventListener(import_chunk_CMSEFQFQ.skinDriverChanged, syncFold);
    window.addEventListener(import_chunk_CMSEFQFQ.appearanceChanged, syncFold);
  }
  return win;
}
var iconImg = (src) => {
  const img = (0, import_chunk_JEXANQ6S.el)("img");
  img.alt = "";
  img.width = 16;
  img.height = 16;
  return (0, import_chunk_CMSEFQFQ.bindSkinIcon)(img, src);
};
function matchesFilter(raw, filter) {
  if (filter === "all") return true;
  const type = String(raw?.type ?? "");
  if (filter === "video") return type === "DYNAMIC_TYPE_AV" || type === "DYNAMIC_TYPE_PGC" || type === "DYNAMIC_TYPE_UGC_SEASON";
  if (filter === "draw") return type === "DYNAMIC_TYPE_DRAW" || type === "DYNAMIC_TYPE_WORD" || type === "DYNAMIC_TYPE_FORWARD";
  if (filter === "article") return type === "DYNAMIC_TYPE_ARTICLE";
  return true;
}
function showVideoTitle(card) {
  const media = card.querySelector(".adc-video > .adc-media-link");
  if (!media) return;
  const title = media.querySelector(".adc-media-title");
  const name = card.querySelector(".adc-caption .adc-name");
  if (!title || !name) return;
  const headline = media.cloneNode(false);
  headline.className = "xp-caption-title as-video-title";
  headline.textContent = headline.title = title.textContent ?? "";
  media.setAttribute("aria-label", headline.title);
  name.replaceWith(headline);
  const author = document.createElement("div");
  author.className = "as-byline";
  name.classList.remove("xp-caption-title");
  author.append(name);
  const action = headline.parentElement?.querySelector(".adc-action");
  if (action) author.append(action);
  if (media.closest(".adc-card") === card) {
    title.setAttribute("hidden", "");
    const info = title.parentElement;
    media.after(info);
    info.prepend(author);
    media.parentElement.classList.add("as-titled-video");
  } else {
    card.querySelector(":scope > .adc-body")?.prepend(author);
  }
}
function mountSpaceDynamicView(options) {
  const { uid, api, host } = options;
  const controller = new AbortController();
  const { signal } = controller;
  const win = spaceWindow({
    className: "as-dyn-win",
    icon: iconImg(import_chunk_CMSEFQFQ.ie_notes_16_default),
    title: "\u52A8\u6001",
    foldName: "space-dynamic"
  });
  const toolbar = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-toolbar as-dyn-toolbar"));
  toolbar.setAttribute("role", "toolbar");
  let filter = "all";
  const filterDefs = [
    ["all", "\u5168\u90E8"],
    ["video", "\u89C6\u9891"],
    ["draw", "\u56FE\u6587/\u65E5\u5E38"],
    ["article", "\u4E13\u680F"]
  ];
  const filterBtns = /* @__PURE__ */ new Map();
  for (const [id, label] of filterDefs) {
    const btn = (0, import_chunk_JEXANQ6S.el)("button", "xp-tool", label);
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(id === filter));
    btn.addEventListener("click", () => {
      if (filter === id) return;
      (0, import_chunk_CMSEFQFQ.sound)("click");
      filter = id;
      for (const [k, b] of filterBtns) b.setAttribute("aria-pressed", String(k === filter));
      renderLoaded();
    });
    filterBtns.set(id, btn);
    toolbar.append(btn);
  }
  const list = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-dynamic-list"));
  const foot = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-feed-foot"));
  host.replaceChildren(win.root);
  const cards = (0, import_chunk_ZDDKQVCQ.mountDynamicCards)(list, api.interactions, api.me, true);
  const releaseText = (0, import_chunk_CMSEFQFQ.observeCrispText)(list, ".as-dyn-card");
  const loaded = [];
  const seen = /* @__PURE__ */ new Set();
  let offset = "";
  let hasMore = true;
  let busy = false;
  const renderLoaded = () => {
    const rules = (0, import_chunk_ZDDKQVCQ.feedRules)();
    const frag = document.createDocumentFragment();
    let shown = 0;
    for (const raw of loaded) {
      if (!matchesFilter(raw, filter)) continue;
      const card = cards.render(raw, rules);
      if (!card) continue;
      card.classList.add("as-dyn-card");
      frag.append(card);
      shown++;
    }
    list.replaceChildren(frag);
    cards.prune();
    if (!shown && !busy) {
      list.append((0, import_chunk_JEXANQ6S.el)("div", "as-empty", loaded.length ? "\u5F53\u524D\u7B5B\u9009\u4E0B\u6682\u65E0\u52A8\u6001" : "\u8BE5 UP \u6682\u65E0\u516C\u5F00\u52A8\u6001"));
    }
  };
  const paintFoot = (error) => {
    foot.replaceChildren();
    if (error) {
      foot.append((0, import_chunk_JEXANQ6S.el)("span", "as-feed-note", error), (0, import_chunk_JEXANQ6S.xpButton)("\u91CD\u8BD5", () => void loadMore()));
      return;
    }
    if (busy) {
      foot.append((0, import_chunk_JEXANQ6S.el)("span", "as-feed-note", "\u6B63\u5728\u52A0\u8F7D\u52A8\u6001\u2026"));
      return;
    }
    if (hasMore) {
      foot.append((0, import_chunk_JEXANQ6S.xpButton)("\u52A0\u8F7D\u66F4\u591A\u52A8\u6001", () => void loadMore()));
    } else if (loaded.length > 0) {
      foot.append((0, import_chunk_JEXANQ6S.el)("span", "as-feed-note", "\u5DF2\u7ECF\u5230\u5E95\u4E86"));
    }
  };
  const loadMore = async () => {
    if (busy || !hasMore || signal.aborted) return;
    busy = true;
    paintFoot();
    try {
      const page = await api.dynamics(uid, offset, signal);
      if (signal.aborted) return;
      for (const item of page.items) {
        const id = String(item?.id_str ?? "");
        if (!id || seen.has(id)) continue;
        seen.add(id);
        loaded.push(item);
      }
      offset = page.offset;
      hasMore = page.hasMore && !!page.offset;
      busy = false;
      renderLoaded();
      paintFoot();
    } catch (error) {
      if (signal.aborted) return;
      busy = false;
      paintFoot(error instanceof Error ? error.message : "\u52A0\u8F7D\u52A8\u6001\u5931\u8D25");
    }
  };
  let observer;
  if (typeof IntersectionObserver === "function") {
    observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting) && hasMore && !busy) void loadMore();
    }, { rootMargin: "240px 0px" });
    observer.observe(foot);
  }
  void loadMore();
  return () => {
    controller.abort();
    observer?.disconnect();
    releaseText();
    cards.dispose();
  };
}
function mountDynamicSearchList(options) {
  const { uid, keyword, api, host, onTotal } = options;
  const controller = new AbortController();
  const { signal } = controller;
  const list = (0, import_chunk_JEXANQ6S.el)("div", "as-dynamic-list as-dyn-grid");
  const foot = (0, import_chunk_JEXANQ6S.el)("div", "as-feed-foot");
  host.replaceChildren(list, foot);
  const cards = (0, import_chunk_ZDDKQVCQ.mountDynamicCards)(list, api.interactions, api.me, true);
  const releaseText = (0, import_chunk_CMSEFQFQ.observeCrispText)(list, ".as-dyn-card");
  const seen = /* @__PURE__ */ new Set();
  let page = 1;
  let offset = "";
  let hasMore = true;
  let busy = false;
  let count = 0;
  const paintFoot = (error) => {
    foot.replaceChildren();
    if (error) {
      foot.append((0, import_chunk_JEXANQ6S.el)("span", "as-feed-note", error), (0, import_chunk_JEXANQ6S.xpButton)("\u91CD\u8BD5", () => void loadMore()));
      return;
    }
    if (busy) {
      foot.append((0, import_chunk_JEXANQ6S.el)("span", "as-feed-note", "\u6B63\u5728\u641C\u7D22\u52A8\u6001\u2026"));
      return;
    }
    if (hasMore) {
      foot.append((0, import_chunk_JEXANQ6S.xpButton)("\u52A0\u8F7D\u66F4\u591A\u52A8\u6001", () => void loadMore()));
    } else if (count > 0) {
      foot.append((0, import_chunk_JEXANQ6S.el)("span", "as-feed-note", `\u5DF2\u52A0\u8F7D\u5168\u90E8 ${count} \u6761\u5339\u914D\u52A8\u6001`));
    }
  };
  const loadMore = async () => {
    if (busy || !hasMore || signal.aborted) return;
    busy = true;
    paintFoot();
    try {
      const res = await api.searchDynamics(uid, keyword, page, offset, signal);
      if (signal.aborted) return;
      if (page === 1) onTotal?.(res.total);
      const rules = (0, import_chunk_ZDDKQVCQ.feedRules)();
      const frag = document.createDocumentFragment();
      for (const raw of res.items) {
        const id = String(raw?.id_str ?? "");
        if (!id || seen.has(id)) continue;
        seen.add(id);
        const card = cards.render(raw, rules);
        if (!card) continue;
        showVideoTitle(card);
        card.classList.add("as-dyn-card");
        frag.append(card);
        count++;
      }
      list.append(frag);
      cards.prune();
      page++;
      offset = res.offset;
      hasMore = res.hasMore && res.items.length > 0;
      busy = false;
      if (count === 0) {
        list.replaceChildren((0, import_chunk_JEXANQ6S.el)("div", "as-empty", `\u6CA1\u6709\u627E\u5230\u5305\u542B\u300C${keyword}\u300D\u7684\u52A8\u6001`));
      }
      paintFoot();
    } catch (error) {
      if (signal.aborted) return;
      busy = false;
      paintFoot(error instanceof Error ? error.message : "\u641C\u7D22\u52A8\u6001\u5931\u8D25");
    }
  };
  void loadMore();
  return () => {
    controller.abort();
    releaseText();
    cards.dispose();
  };
}
function videoUrl(video) {
  return video.bvid ? `https://www.bilibili.com/video/${video.bvid}/` : `https://www.bilibili.com/video/av${video.aid}/`;
}
function copyText(text, label) {
  if (navigator.clipboard?.writeText) {
    void navigator.clipboard.writeText(text).then(
      () => (0, import_chunk_CMSEFQFQ.showInfoLog)(`\u5DF2\u590D\u5236${label}`, "success"),
      () => (0, import_chunk_CMSEFQFQ.showInfoLog)("\u590D\u5236\u5931\u8D25", "error")
    );
  }
}
function shortDate(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "";
  const date = new Date(seconds * 1e3);
  const now = /* @__PURE__ */ new Date();
  const two = (n) => String(n).padStart(2, "0");
  if (date.getFullYear() === now.getFullYear()) {
    return `${two(date.getMonth() + 1)}-${two(date.getDate())}`;
  }
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}
function renderSpaceVideoCard(video, options) {
  const url = videoUrl(video);
  const viewedId = (0, import_chunk_AKDU5LI7.viewedIdFromBvid)(video.bvid);
  const card = (0, import_chunk_JEXANQ6S.el)("article", "as-card");
  if (video.bvid) card.dataset.bvid = video.bvid;
  const media = card.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-card-media"));
  const coverLink = (0, import_chunk_JEXANQ6S.link)("as-card-cover-link", "", url, true);
  coverLink.setAttribute("aria-label", video.title);
  const frame = coverLink.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-card-thumb"));
  if (video.pic) {
    const img = frame.appendChild((0, import_chunk_JEXANQ6S.el)("img"));
    img.src = (0, import_chunk_JEXANQ6S.thumb)(video.pic, "480w_270h_1c");
    img.loading = "lazy";
    img.alt = video.title;
  }
  if (video.isTop) frame.append((0, import_chunk_JEXANQ6S.el)("span", "as-card-badge as-card-top", "\u7F6E\u9876"));
  else if (video.isUnion) frame.append((0, import_chunk_JEXANQ6S.el)("span", "as-card-badge", "\u8054\u5408"));
  if (video.duration) frame.append((0, import_chunk_JEXANQ6S.el)("span", "as-card-dur", video.duration));
  media.append(coverLink);
  if (viewedId) {
    const mark = (0, import_chunk_JEXANQ6S.viewedButton)(viewedId);
    mark.classList.add("as-card-viewed");
    media.append(mark);
  }
  const info = card.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-card-info"));
  const titleLink = (0, import_chunk_JEXANQ6S.link)("as-card-title", video.title, url, true);
  titleLink.title = video.title;
  info.append(titleLink);
  if (video.description) {
    const desc = (0, import_chunk_JEXANQ6S.el)("p", "as-card-desc", video.description);
    desc.title = video.description;
    info.append(desc);
  }
  const meta = info.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-card-meta"));
  meta.append((0, import_chunk_JEXANQ6S.el)("span", "as-card-stat", `${(0, import_chunk_JEXANQ6S.shortCount)(video.play)} \u64AD\u653E`));
  if (video.danmaku !== void 0 && video.danmaku > 0) {
    meta.append((0, import_chunk_JEXANQ6S.el)("span", "as-card-stat as-card-dm", `${(0, import_chunk_JEXANQ6S.shortCount)(video.danmaku)} \u5F39\u5E55`));
  }
  if (video.pubdate > 0) {
    const time = (0, import_chunk_JEXANQ6S.el)("span", "as-card-date", shortDate(video.pubdate));
    time.title = (0, import_chunk_JEXANQ6S.formatDate)(video.pubdate);
    meta.append(time);
  }
  const trackOpen = () => options.onOpen?.(video);
  coverLink.addEventListener("click", trackOpen);
  titleLink.addEventListener("click", trackOpen);
  card.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    const items = [
      { label: "\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00", action: () => {
        trackOpen();
        window.open(url, "_blank", "noopener,noreferrer");
      } }
    ];
    if (viewedId) {
      items.push({
        label: (0, import_chunk_ZFC6WNI5.isViewedVideo)(viewedId) ? "\u53D6\u6D88\u5DF2\u770B\u6807\u8BB0" : "\u6807\u8BB0\u4E3A\u5DF2\u770B",
        action: () => (0, import_chunk_ZFC6WNI5.toggleViewedVideo)(viewedId)
      });
    }
    if (options.api.me) {
      items.push({
        label: "\u52A0\u5165\u7A0D\u540E\u518D\u770B",
        action: async () => {
          try {
            await options.api.addWatchLater(video.bvid, video.aid);
            (0, import_chunk_CMSEFQFQ.showInfoLog)("\u5DF2\u52A0\u5165\u7A0D\u540E\u518D\u770B", "success");
          } catch (error) {
            (0, import_chunk_CMSEFQFQ.showInfoLog)(error instanceof Error ? error.message : "\u52A0\u5165\u7A0D\u540E\u518D\u770B\u5931\u8D25", "error");
          }
        }
      });
    }
    items.push("separator");
    items.push({ label: "\u590D\u5236\u89C6\u9891\u94FE\u63A5", action: () => copyText(url, "\u89C6\u9891\u94FE\u63A5") });
    if (video.bvid) items.push({ label: `\u590D\u5236 ${video.bvid}`, action: () => copyText(video.bvid, "BV \u53F7") });
    (0, import_chunk_ZFC6WNI5.openMenu)(items, { x: event.clientX, y: event.clientY });
  });
  return card;
}
function renderPagination(options) {
  const totalPages = Math.ceil(options.total / Math.max(1, options.pageSize));
  if (totalPages <= 1) return null;
  const nav = (0, import_chunk_JEXANQ6S.el)("nav", "as-pager");
  nav.setAttribute("aria-label", "\u5206\u9875\u5BFC\u822A");
  const prev = (0, import_chunk_JEXANQ6S.xpButton)("\u4E0A\u4E00\u9875", () => options.onChange(options.page - 1));
  prev.disabled = options.page <= 1;
  nav.append(prev);
  const pages = [];
  const cur = options.page;
  pages.push(1);
  if (cur > 4) pages.push("...");
  for (let p = Math.max(2, cur - 2); p <= Math.min(totalPages - 1, cur + 2); p++) pages.push(p);
  if (cur < totalPages - 3) pages.push("...");
  if (totalPages > 1) pages.push(totalPages);
  for (const item of pages) {
    if (item === "...") {
      nav.append((0, import_chunk_JEXANQ6S.el)("span", "as-pager-gap", "\u2026"));
    } else {
      const btn = (0, import_chunk_JEXANQ6S.xpButton)(String(item), () => {
        if (item !== cur) options.onChange(item);
      }, item === cur ? "as-pager-active" : "");
      if (item === cur) btn.setAttribute("aria-current", "page");
      nav.append(btn);
    }
  }
  const next = (0, import_chunk_JEXANQ6S.xpButton)("\u4E0B\u4E00\u9875", () => options.onChange(options.page + 1));
  next.disabled = options.page >= totalPages;
  nav.append(next);
  const jump = (0, import_chunk_JEXANQ6S.el)("form", "as-pager-jump");
  jump.append((0, import_chunk_JEXANQ6S.el)("span", "as-pager-info", `\u5171 ${totalPages} \u9875\uFF0C\u8DF3\u81F3`));
  const input = (0, import_chunk_JEXANQ6S.el)("input", "xp-field as-pager-input");
  input.type = "number";
  input.min = "1";
  input.max = String(totalPages);
  input.value = String(cur);
  input.setAttribute("aria-label", "\u9875\u7801");
  jump.append(input, (0, import_chunk_JEXANQ6S.el)("span", "as-pager-info", "\u9875"));
  const go = (0, import_chunk_JEXANQ6S.el)("button", "xp-button", "\u786E\u5B9A");
  go.type = "submit";
  jump.append(go);
  jump.addEventListener("submit", (event) => {
    event.preventDefault();
    const target = Math.floor(Number(input.value));
    if (Number.isFinite(target) && target >= 1 && target <= totalPages && target !== cur) {
      (0, import_chunk_CMSEFQFQ.sound)("click");
      options.onChange(target);
    }
  });
  nav.append(jump);
  return nav;
}
function createMaxColsSelect(className = "") {
  const select = (0, import_chunk_JEXANQ6S.el)("select", `xp-field as-cols-select ${className}`.trim());
  select.setAttribute("aria-label", "\u6BCF\u884C\u6700\u591A\u663E\u793A\u5361\u7247\u6570");
  select.title = "\u6BCF\u884C\u6700\u591A\u663E\u793A\u5361\u7247\u6570";
  for (const n of import_chunk_3UHBYUZL.spaceMaxColChoices) {
    const opt = (0, import_chunk_JEXANQ6S.el)("option", "", `\u6BCF\u884C\u6700\u591A ${n} \u5F20`);
    opt.value = String(n);
    select.append(opt);
  }
  const sync = () => {
    select.value = String((0, import_chunk_3UHBYUZL.readSpaceMaxCols)());
  };
  sync();
  select.addEventListener("change", () => {
    (0, import_chunk_CMSEFQFQ.sound)("click");
    (0, import_chunk_3UHBYUZL.writeSpaceMaxCols)(Number(select.value));
  });
  select.addEventListener("click", (event) => event.stopPropagation());
  window.addEventListener(import_chunk_3UHBYUZL.spaceMaxColsChanged, sync);
  return select;
}
var iconImg2 = (src) => {
  const img = (0, import_chunk_JEXANQ6S.el)("img");
  img.alt = "";
  img.width = 16;
  img.height = 16;
  return (0, import_chunk_CMSEFQFQ.bindSkinIcon)(img, src);
};
function mountHomeView(options) {
  const { uid, api, host } = options;
  const controller = new AbortController();
  const { signal } = controller;
  const loading = (0, import_chunk_JEXANQ6S.el)("div", "as-loading", "\u6B63\u5728\u52A0\u8F7D\u4E3B\u9875\u5185\u5BB9\u2026");
  host.replaceChildren(loading);
  void Promise.allSettled([
    api.masterpieces(uid, signal),
    api.archives({ uid, page: 1, pageSize: 12, order: "pubdate" }, signal),
    api.collections(uid, signal)
  ]).then(([mpRes, arcRes, colRes]) => {
    if (signal.aborted) return;
    const frag = document.createDocumentFragment();
    let sections = 0;
    if (mpRes.status === "fulfilled" && mpRes.value.length > 0) {
      sections++;
      const list = mpRes.value;
      const win = spaceWindow({
        className: "as-mp-win",
        icon: iconImg2(import_chunk_CMSEFQFQ.ie_media_16_default),
        title: list.some((v) => v.isTop) && list.length === 1 ? "\u7F6E\u9876\u89C6\u9891" : "\u4EE3\u8868\u4F5C",
        foldName: "space-masterpiece"
      });
      const grid = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", list.length === 1 ? "as-mp-single" : "as-grid as-mp-grid"));
      for (const video of list) grid.append(renderSpaceVideoCard(video, { api }));
      frag.append(win.root);
    }
    const arcWin = spaceWindow({
      className: "as-latest-win",
      icon: iconImg2(import_chunk_CMSEFQFQ.ie_media_16_default),
      title: "\u6700\u65B0\u6295\u7A3F",
      foldName: "space-latest"
    });
    const moreBtn = (0, import_chunk_JEXANQ6S.xpButton)("\u67E5\u770B\u66F4\u591A", options.onMoreUploads, "as-cap-action");
    const foldBtn = arcWin.caption.querySelector(".xp-caption-button");
    if (foldBtn) foldBtn.before(moreBtn);
    else arcWin.caption.append(moreBtn);
    if (arcRes.status === "fulfilled") {
      if (arcRes.value.total > 0) {
        arcWin.title.textContent = `\u6700\u65B0\u6295\u7A3F (${arcRes.value.total})`;
      }
      if (arcRes.value.videos.length > 0) {
        sections++;
        const grid = arcWin.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-grid"));
        for (const video of arcRes.value.videos) grid.append(renderSpaceVideoCard(video, { api }));
      } else {
        arcWin.body.append((0, import_chunk_JEXANQ6S.el)("div", "as-empty", "\u8BE5 UP \u6682\u65E0\u516C\u5F00\u89C6\u9891\u6295\u7A3F"));
      }
    } else {
      const errBox = arcWin.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-empty"));
      errBox.append((0, import_chunk_JEXANQ6S.el)("p", "", arcRes.reason instanceof Error ? arcRes.reason.message : "\u52A0\u8F7D\u89C6\u9891\u6295\u7A3F\u5931\u8D25"));
      errBox.append((0, import_chunk_JEXANQ6S.xpButton)("\u91CD\u8BD5", () => {
        controller.abort();
        mountHomeView(options);
      }));
    }
    frag.append(arcWin.root);
    if (colRes.status === "fulfilled" && colRes.value.length > 0) {
      sections++;
      const colWin = spaceWindow({
        className: "as-col-win",
        icon: iconImg2(import_chunk_CMSEFQFQ.folder_default),
        title: `\u5408\u96C6\u4E0E\u89C6\u9891\u5217\u8868 (${colRes.value.length})`,
        foldName: "space-collections"
      });
      const allLink = (0, import_chunk_JEXANQ6S.link)("xp-button as-cap-action", "\u5168\u90E8\u5408\u96C6", `https://space.bilibili.com/${uid}/lists`, false);
      const colFold = colWin.caption.querySelector(".xp-caption-button");
      if (colFold) colFold.before(allLink);
      else colWin.caption.append(allLink);
      const listEl = colWin.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-collections"));
      for (const col of colRes.value) {
        const block = listEl.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-col-block"));
        const head = block.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-col-head"));
        head.append(
          (0, import_chunk_JEXANQ6S.link)("as-col-name", col.name, col.url, false),
          (0, import_chunk_JEXANQ6S.el)("span", "as-col-count", `\u5171 ${col.total} \u4E2A\u89C6\u9891`)
        );
        if (col.archives.length > 0) {
          const grid = block.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-grid as-col-grid"));
          for (const video of col.archives.slice(0, 6)) grid.append(renderSpaceVideoCard(video, { api }));
        }
      }
      frag.append(colWin.root);
    }
    if (sections === 0 && !frag.childElementCount) {
      host.replaceChildren((0, import_chunk_JEXANQ6S.el)("div", "as-empty", "\u4E3B\u9875\u6682\u65E0\u5185\u5BB9"));
    } else {
      host.replaceChildren(frag);
    }
  });
  return () => controller.abort();
}
var mainMin = 480;
var asideMin = 220;
var columnGap = 12;
var narrowSpace = 780;
function parse(value) {
  const saved = {};
  if (Number.isFinite(value?.blank)) saved.blank = Math.max(0, value.blank);
  if (Number.isFinite(value?.right)) saved.right = Math.max(asideMin, value.right);
  return saved;
}
function startSpaceLayout() {
  const records = (0, import_chunk_JEXANQ6S.screenRecords)("BiliAtelier_SpaceLayoutByScreen", null, parse);
  let saved = records.load();
  let stage = null;
  let columns = null;
  let aside = null;
  const grip = document.createElement("div");
  grip.className = "as-divider";
  grip.setAttribute("aria-hidden", "true");
  let drag;
  const paint = () => {
    if (!stage) return;
    if (saved.blank === void 0) stage.style.removeProperty("--as-blank");
    else stage.style.setProperty("--as-blank", saved.blank / (0, import_chunk_CMSEFQFQ.zoomOf)(stage) + "px");
    if (saved.right === void 0) columns?.style.removeProperty("--as-right");
    else columns?.style.setProperty("--as-right", saved.right + "px");
  };
  const save = (next) => {
    saved = next;
    records.save(next);
    paint();
    (0, import_chunk_JEXANQ6S.notifyPageLayoutChanged)();
  };
  const layout = {
    isDefault: () => saved.blank === void 0 && saved.right === void 0,
    reset: () => save({})
  };
  function cancel() {
    if (!drag) return;
    if (grip.hasPointerCapture(drag.id)) grip.releasePointerCapture(drag.id);
    drag = void 0;
    paint();
  }
  const width = (x, move) => Math.round(Math.max(asideMin, Math.min(move.max, move.right + (move.x - x) / move.zoom)));
  grip.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || !aside?.parentElement || drag) return;
    const zoom = (0, import_chunk_CMSEFQFQ.zoomOf)(aside);
    drag = {
      id: event.pointerId,
      x: event.clientX,
      right: aside.getBoundingClientRect().width / zoom,
      max: aside.parentElement.clientWidth - mainMin - columnGap,
      zoom
    };
    grip.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  grip.addEventListener("pointermove", (event) => {
    if (drag?.id === event.pointerId) columns?.style.setProperty("--as-right", width(event.clientX, drag) + "px");
  });
  grip.addEventListener("pointerup", (event) => {
    if (drag?.id !== event.pointerId) return;
    const move = drag;
    cancel();
    if (event.clientX !== move.x) save({ ...saved, right: width(event.clientX, move) });
  });
  grip.addEventListener("lostpointercapture", cancel);
  window.addEventListener("blur", cancel);
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") cancel();
  });
  grip.addEventListener("dblclick", (event) => {
    event.preventDefault();
    const { right, ...rest } = saved;
    save(rest);
  });
  (0, import_chunk_JEXANQ6S.startSideBounds)({
    measure() {
      if (!stage?.isConnected || !columns?.isConnected) return null;
      const rect = columns.getBoundingClientRect();
      const zoom = (0, import_chunk_CMSEFQFQ.zoomOf)(columns);
      const least = mainMin + (aside && columns.clientWidth > narrowSpace ? asideMin + columnGap : 0);
      if (columns.clientWidth <= least) return null;
      const blank = parseFloat(getComputedStyle(columns).paddingLeft) * zoom;
      const navBottom = document.querySelector("#atelier-space .as-nav-host")?.getBoundingClientRect().bottom ?? rect.top;
      return {
        stage: rect,
        content: { left: rect.left + blank, right: rect.right - blank },
        least: least * zoom,
        top: Math.max(rect.top, navBottom)
      };
    },
    commit: (blank) => save({ ...saved, blank }),
    reset() {
      const { blank, ...rest } = saved;
      save(rest);
    }
  });
  window.addEventListener(import_chunk_CMSEFQFQ.zoomChanged, paint);
  (0, import_chunk_JEXANQ6S.onScreenChange)(() => {
    cancel();
    saved = records.load();
    paint();
    (0, import_chunk_JEXANQ6S.notifyPageLayoutChanged)();
  });
  return (nextStage, nextColumns, nextAside) => {
    if (stage !== nextStage || columns !== nextColumns || aside !== nextAside) {
      cancel();
      grip.remove();
      stage?.style.removeProperty("--as-blank");
      columns?.style.removeProperty("--as-right");
      stage = nextStage;
      columns = nextColumns;
      aside = nextAside;
      paint();
      (0, import_chunk_JEXANQ6S.registerPageLayout)(stage ? layout : null);
    }
    if (aside && grip.parentElement !== aside) aside.append(grip);
  };
}
function statisticValue(value) {
  const strong = document.createElement("strong");
  const digits = /^[\d.,]+/.exec(value)?.[0];
  if (!digits) {
    strong.textContent = value;
    return strong;
  }
  const bars = [[1, 0, 4, 2], [5, 1, 2, 5], [5, 7, 2, 5], [1, 11, 4, 2], [0, 7, 2, 5], [0, 1, 2, 5], [1, 5, 4, 2]];
  const masks = [63, 6, 91, 79, 102, 109, 125, 7, 127, 111];
  const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"), path = document.createElementNS(ns, "path");
  let x = 0, shapes = "";
  for (const digit of digits) {
    if (digit === "." || digit === ",") {
      shapes += `M${x} 11h2v2h-2z`;
      x += 3;
      continue;
    }
    bars.forEach(([left, top, width, height], index) => {
      if (masks[Number(digit)] & 1 << index) shapes += `M${x + left} ${top}h${width}v${height}h-${width}z`;
    });
    x += 8;
  }
  svg.setAttribute("viewBox", `0 0 ${x} 13`);
  svg.setAttribute("width", String(x));
  svg.setAttribute("height", "13");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("shape-rendering", "crispEdges");
  path.setAttribute("d", shapes);
  path.setAttribute("fill", "currentColor");
  svg.append(path);
  strong.append(svg, value.slice(digits.length));
  return strong;
}
var iconImg3 = (src) => {
  const img = (0, import_chunk_JEXANQ6S.el)("img");
  img.alt = "";
  img.width = 16;
  img.height = 16;
  return (0, import_chunk_CMSEFQFQ.bindSkinIcon)(img, src);
};
var actionFailure = (error) => error instanceof import_chunk_AKDU5LI7.BiliActionError && error.needsVerification ? "\u9700\u8981\u9A8C\u8BC1\uFF0C\u8BF7\u5728\u539F\u751F\u9875\u9762\u64CD\u4F5C" : error instanceof Error ? error.message : "\u64CD\u4F5C\u5931\u8D25";
function copyText2(text, label) {
  if (navigator.clipboard?.writeText) {
    void navigator.clipboard.writeText(text).then(
      () => (0, import_chunk_CMSEFQFQ.showInfoLog)(`\u5DF2\u590D\u5236${label}`, "success"),
      () => (0, import_chunk_CMSEFQFQ.showInfoLog)("\u590D\u5236\u5931\u8D25", "error")
    );
  }
}
function buildProfileWindow(options) {
  const { profile, api } = options;
  const isSelf = !!api.me && api.me === profile.uid;
  const hero = (0, import_chunk_JEXANQ6S.el)("header", "as-header as-hero");
  if (profile.hasCustomBanner && profile.topPhoto) {
    hero.classList.add("as-hero-banner");
    hero.style.backgroundImage = `url("${profile.topPhoto.replace(/"/g, "%22")}")`;
  } else {
    hero.classList.add("as-hero-plain");
  }
  const inner = hero.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-hero-inner"));
  const identity = inner.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-identity"));
  const avatarWrap = identity.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-avatar-box"));
  if (profile.face) {
    const img = (0, import_chunk_JEXANQ6S.el)("img", "as-avatar");
    img.src = profile.face;
    img.alt = profile.name;
    avatarWrap.append(img);
  }
  const info = identity.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-id-text"));
  const topLine = info.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-id-top"));
  topLine.append((0, import_chunk_JEXANQ6S.el)("h1", "as-nickname", profile.name));
  if (profile.level > 0) topLine.append((0, import_chunk_JEXANQ6S.el)("span", "as-badge as-lv", `LV${profile.level}`));
  if (profile.vipLabel) topLine.append((0, import_chunk_JEXANQ6S.el)("span", "as-badge as-vip", profile.vipLabel));
  if (profile.official.title) {
    const off = (0, import_chunk_JEXANQ6S.el)("span", "as-badge as-official", profile.official.title);
    off.title = profile.official.desc || profile.official.title;
    topLine.append(off);
  }
  if (profile.ipLocation) {
    topLine.append((0, import_chunk_JEXANQ6S.el)("span", "as-badge as-ip atelier-ip-location", profile.ipLocation));
  }
  if (profile.sign) {
    const sign = (0, import_chunk_JEXANQ6S.el)("p", "as-sign", profile.sign);
    sign.title = profile.sign;
    info.append(sign);
  }
  const ops = inner.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-ops"));
  const stats = ops.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-stats"));
  const addStat = (label, value, href, relation) => {
    if (value === void 0) return;
    const item = href ? (0, import_chunk_JEXANQ6S.link)("as-stat-item", "", href, false) : (0, import_chunk_JEXANQ6S.el)("div", "as-stat-item");
    item.append(statisticValue((0, import_chunk_JEXANQ6S.shortCount)(value)), (0, import_chunk_JEXANQ6S.el)("span", "as-stat-label", label));
    if (relation) {
      item.addEventListener("click", (event) => {
        if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        (0, import_chunk_CMSEFQFQ.sound)("click");
        options.onRelation(relation);
      });
    }
    stats.append(item);
  };
  addStat("\u5173\u6CE8", profile.stats.following, `https://space.bilibili.com/${profile.uid}/relation/follow`, "follow");
  addStat("\u7C89\u4E1D", profile.stats.follower, `https://space.bilibili.com/${profile.uid}/relation/fans`, "fans");
  addStat("\u83B7\u8D5E", profile.stats.likes);
  addStat("\u64AD\u653E", profile.stats.views);
  const actions = ops.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-actions"));
  if (!isSelf) {
    const person = { mid: profile.uid, name: profile.name, face: profile.face };
    const relation = (0, import_chunk_4IZY4NFG.relationButton)(person, { api: api.interactions, me: api.me, failure: actionFailure }, "as-relation-btn");
    const msg = (0, import_chunk_JEXANQ6S.xpButton)("\u53D1\u79C1\u4FE1", () => {
      window.open(`https://message.bilibili.com/#/whisper/mid${profile.uid}`, "_blank", "noopener,noreferrer");
    });
    actions.append(relation, msg);
    if (api.me) {
      void api.interactions.followState(profile.uid).then((attr) => (0, import_chunk_4IZY4NFG.setFollowState)(profile.uid, attr)).catch(() => {
      });
    }
  } else {
    actions.append((0, import_chunk_JEXANQ6S.xpButton)("\u539F\u751F\u7BA1\u7406\u7A7A\u95F4", options.onSwitchNative));
  }
  const moreBtn = (0, import_chunk_JEXANQ6S.xpButton)("\u66F4\u591A \u25BE", () => {
    const items = [
      { label: `\u590D\u5236 UID (${profile.uid})`, action: () => copyText2(profile.uid, "UID") },
      { label: "\u590D\u5236\u7A7A\u95F4\u94FE\u63A5", action: () => copyText2(`https://space.bilibili.com/${profile.uid}`, "\u7A7A\u95F4\u94FE\u63A5") },
      "separator",
      { label: "\u67E5\u770B\u5408\u96C6\u4E0E\u5217\u8868\uFF08\u539F\u751F\uFF09", action: () => {
        location.href = `https://space.bilibili.com/${profile.uid}/lists`;
      } },
      { label: "\u67E5\u770B\u6536\u85CF\u5939\uFF08\u539F\u751F\uFF09", action: () => {
        location.href = `https://space.bilibili.com/${profile.uid}/favlist`;
      } },
      { label: "\u67E5\u770B\u8FFD\u756A/\u8FFD\u5267\uFF08\u539F\u751F\uFF09", action: () => {
        location.href = `https://space.bilibili.com/${profile.uid}/bangumi`;
      } },
      "separator",
      { label: "\u5207\u6362\u81F3 B \u7AD9\u539F\u751F\u9875\u9762", action: options.onSwitchNative }
    ];
    (0, import_chunk_ZFC6WNI5.openMenu)(items, moreBtn);
  });
  actions.append(moreBtn);
  return hero;
}
function buildNavBar(options) {
  const wrap = (0, import_chunk_JEXANQ6S.el)("nav", "as-nav-wrap");
  wrap.setAttribute("aria-label", "\u7A7A\u95F4\u5BFC\u822A");
  const tabs = wrap.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-tabs as-nav-tabs"));
  tabs.setAttribute("role", "tablist");
  const defs = [
    { id: "home", label: "\u4E3B\u9875" },
    { id: "dynamic", label: "\u52A8\u6001" },
    { id: "uploads", label: "\u6295\u7A3F" },
    { id: "relation", label: "\u5173\u6CE8 / \u7C89\u4E1D" },
    { id: "search", label: "\u641C\u7D22" }
  ];
  const tabButtons = /* @__PURE__ */ new Map();
  for (const def of defs) {
    const btn = (0, import_chunk_JEXANQ6S.el)("button", "xp-tab as-nav-tab", def.label);
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.addEventListener("click", () => {
      (0, import_chunk_CMSEFQFQ.sound)("click");
      options.onTab(def.id);
    });
    tabButtons.set(def.id, btn);
    tabs.append(btn);
  }
  const extras = wrap.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-nav-extras"));
  const nativeLinks = [
    ["\u5408\u96C6", `https://space.bilibili.com/${options.uid}/lists`],
    ["\u6536\u85CF", `https://space.bilibili.com/${options.uid}/favlist`],
    ["\u8FFD\u756A", `https://space.bilibili.com/${options.uid}/bangumi`]
  ];
  for (const [label, href] of nativeLinks) {
    extras.append((0, import_chunk_JEXANQ6S.link)("as-nav-native-link", label, href, false));
  }
  const form = wrap.appendChild((0, import_chunk_JEXANQ6S.el)("form", "as-nav-search"));
  form.setAttribute("role", "search");
  const input = form.appendChild((0, import_chunk_JEXANQ6S.el)("input", "xp-field as-nav-search-input"));
  input.type = "search";
  input.placeholder = "\u641C\u7D22 TA \u7684\u89C6\u9891/\u52A8\u6001";
  input.setAttribute("aria-label", input.placeholder);
  input.value = options.keyword;
  const submit = form.appendChild((0, import_chunk_JEXANQ6S.el)("button", "xp-button", "\u641C\u7D22"));
  submit.type = "submit";
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    (0, import_chunk_CMSEFQFQ.sound)("click");
    options.onSearch(input.value.trim());
  });
  const sync = (tab, keyword = "") => {
    for (const [id, btn] of tabButtons) {
      btn.setAttribute("aria-selected", String(id === tab));
      if (id === "search") btn.hidden = tab !== "search" && !keyword;
      if (id === "relation") btn.hidden = tab !== "relation";
    }
    if (document.activeElement !== input) input.value = keyword;
  };
  sync(options.activeTab, options.keyword);
  return { root: wrap, sync, input };
}
function buildToolsWindow(loggedIn) {
  const win = spaceWindow({
    className: "as-tools-win",
    icon: iconImg3(import_chunk_CMSEFQFQ.atelierIcons.up16),
    title: "\u7A7A\u95F4\u5DE5\u5177",
    foldName: "space-tools"
  });
  const body = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-aside-pad as-tools-body"));
  const colsRow = body.appendChild((0, import_chunk_JEXANQ6S.el)("label", "as-tools-row"));
  colsRow.append((0, import_chunk_JEXANQ6S.el)("span", "as-tools-label", "\u6BCF\u884C\u5361\u7247"), createMaxColsSelect("as-tools-select"));
  const pageTop = (0, import_chunk_JEXANQ6S.xpButton)("\u56DE\u5230\u9876\u90E8", () => window.scrollTo({ top: 0, behavior: "instant" }), "as-tools-btn");
  pageTop.prepend(iconImg3(import_chunk_CMSEFQFQ.atelierIcons.up));
  body.append(pageTop);
  const night = (0, import_chunk_JEXANQ6S.xpButton)("\u591C\u95F4\u6A21\u5F0F", () => {
    void (0, import_chunk_AKDU5LI7.toggleBiliNight)();
  }, "as-tools-btn");
  const paintNight = () => night.setAttribute("aria-pressed", String((0, import_chunk_AKDU5LI7.isNightMode)()));
  if (!loggedIn) night.title = import_chunk_AKDU5LI7.guestNightHint;
  paintNight();
  body.append(night);
  const updateScroll = () => {
    pageTop.disabled = window.scrollY < 1;
  };
  updateScroll();
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener(import_chunk_CMSEFQFQ.appearanceChanged, paintNight);
  document.addEventListener("biliThemeChange", paintNight);
  return {
    root: win.root,
    dispose: () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener(import_chunk_CMSEFQFQ.appearanceChanged, paintNight);
      document.removeEventListener("biliThemeChange", paintNight);
    }
  };
}
function buildAsideColumn(profile, notice, loggedIn) {
  const aside = (0, import_chunk_JEXANQ6S.el)("aside", "as-aside");
  let count = 0;
  if (profile.liveRoom) {
    count++;
    const live = profile.liveRoom;
    const win = spaceWindow({
      className: "as-live-win",
      icon: iconImg3(import_chunk_CMSEFQFQ.ie_media_16_default),
      title: live.live ? "\u76F4\u64AD\u4E2D" : "\u76F4\u64AD\u95F4",
      foldName: "space-live"
    });
    const box = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-aside-pad as-live-box"));
    if (live.live && live.cover) {
      const a = (0, import_chunk_JEXANQ6S.link)("as-live-cover-link", "", live.url, true);
      const img = (0, import_chunk_JEXANQ6S.el)("img", "as-live-cover");
      img.src = live.cover;
      img.alt = live.title || "\u76F4\u64AD\u95F4";
      a.append(img);
      box.append(a);
    }
    const status = (0, import_chunk_JEXANQ6S.el)("div", "as-live-status");
    status.append((0, import_chunk_JEXANQ6S.el)("span", live.live ? "as-live-dot as-live-on" : "as-live-dot", live.live ? "\u6B63\u5728\u76F4\u64AD" : "\u672A\u5F00\u64AD"));
    box.append(status);
    if (live.title) box.append((0, import_chunk_JEXANQ6S.el)("p", "as-live-title", live.title));
    if (live.url) box.append((0, import_chunk_JEXANQ6S.link)("xp-button as-live-btn", "\u524D\u5F80\u76F4\u64AD\u95F4", live.url, true));
    aside.append(win.root);
  }
  if (notice) {
    count++;
    const win = spaceWindow({
      className: "as-notice-win",
      icon: iconImg3(import_chunk_CMSEFQFQ.ie_notes_16_default),
      title: "\u516C\u544A",
      foldName: "space-notice"
    });
    const box = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-aside-pad"));
    box.append((0, import_chunk_JEXANQ6S.el)("p", "as-notice-text", notice));
    aside.append(win.root);
  }
  count++;
  const infoWin = spaceWindow({
    className: "as-info-win",
    icon: iconImg3(import_chunk_CMSEFQFQ.folder_default),
    title: "\u4E2A\u4EBA\u8D44\u6599",
    foldName: "space-info"
  });
  const dl = infoWin.body.appendChild((0, import_chunk_JEXANQ6S.el)("dl", "as-aside-pad as-info-list"));
  const addRow = (k, v) => {
    if (!v) return;
    dl.append((0, import_chunk_JEXANQ6S.el)("dt", "", k), (0, import_chunk_JEXANQ6S.el)("dd", "", v));
  };
  addRow("UID", profile.uid);
  if (profile.ipLocation) {
    dl.append((0, import_chunk_JEXANQ6S.el)("dt", "atelier-ip-location", "IP \u5C5E\u5730"), (0, import_chunk_JEXANQ6S.el)("dd", "atelier-ip-location", profile.ipLocation));
  }
  if (profile.official.title) addRow("\u8BA4\u8BC1", profile.official.title);
  if (profile.sex && profile.sex !== "\u4FDD\u5BC6") addRow("\u6027\u522B", profile.sex);
  if (profile.birthday) addRow("\u751F\u65E5", profile.birthday);
  if (profile.sign) addRow("\u7B80\u4ECB", profile.sign);
  aside.append(infoWin.root);
  count++;
  const tools = buildToolsWindow(loggedIn);
  aside.append(tools.root);
  return { root: aside, hasContent: count > 0, dispose: tools.dispose };
}
var iconImg4 = (src) => {
  const img = (0, import_chunk_JEXANQ6S.el)("img");
  img.alt = "";
  img.width = 16;
  img.height = 16;
  return (0, import_chunk_CMSEFQFQ.bindSkinIcon)(img, src);
};
var actionFailure2 = (error) => error instanceof import_chunk_AKDU5LI7.BiliActionError && error.needsVerification ? "\u9700\u8981\u9A8C\u8BC1\uFF0C\u8BF7\u5728\u539F\u751F\u9875\u9762\u64CD\u4F5C" : error instanceof Error ? error.message : "\u64CD\u4F5C\u5931\u8D25";
function renderPersonRow(person, api) {
  const row = (0, import_chunk_JEXANQ6S.el)("article", "as-rel-row");
  const spaceUrl = `https://space.bilibili.com/${person.mid}`;
  const avatarLink = (0, import_chunk_JEXANQ6S.link)("as-rel-avatar-link", "", spaceUrl, true);
  avatarLink.setAttribute("aria-label", person.name);
  if (person.face) {
    const img = avatarLink.appendChild((0, import_chunk_JEXANQ6S.el)("img", "as-rel-avatar"));
    img.src = (0, import_chunk_JEXANQ6S.thumb)(person.face, "96w_96h_1c");
    img.loading = "lazy";
    img.alt = person.name;
  }
  row.append(avatarLink);
  const info = row.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-rel-info"));
  const top = info.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-rel-top"));
  top.append((0, import_chunk_JEXANQ6S.link)("as-rel-name", person.name, spaceUrl, true));
  if (person.vipLabel) top.append((0, import_chunk_JEXANQ6S.el)("span", "as-badge as-vip", person.vipLabel));
  if (person.officialTitle) {
    const off = (0, import_chunk_JEXANQ6S.el)("span", "as-badge as-official", person.officialTitle);
    off.title = person.officialTitle;
    top.append(off);
  }
  if (person.sign) {
    const sign = (0, import_chunk_JEXANQ6S.el)("p", "as-rel-sign", person.sign);
    sign.title = person.sign;
    info.append(sign);
  }
  if (person.mid !== api.me) {
    (0, import_chunk_4IZY4NFG.setFollowState)(person.mid, person.attribute);
    const actions = row.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-rel-actions"));
    const target = { mid: person.mid, name: person.name, face: person.face };
    actions.append((0, import_chunk_4IZY4NFG.relationButton)(target, { api: api.interactions, me: api.me, failure: actionFailure2 }, "as-relation-btn"));
  }
  return row;
}
function mountRelationView(options) {
  const { uid, api, host, onKindChange } = options;
  const isSelf = !!api.me && api.me === uid;
  let kind = options.kind;
  let page = 1;
  let orderType = "";
  let activeController;
  const titleFor = (k, total) => {
    const base = `${isSelf ? "\u6211\u7684" : "TA \u7684"}${k === "fans" ? "\u7C89\u4E1D" : "\u5173\u6CE8"}`;
    return total && total > 0 ? `${base} (${total})` : base;
  };
  const win = spaceWindow({
    className: "as-rel-win",
    icon: iconImg4(import_chunk_CMSEFQFQ.folder_default),
    title: titleFor(kind)
  });
  const subTabs = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-tabs as-sub-tabs"));
  subTabs.setAttribute("role", "tablist");
  const followTab = (0, import_chunk_JEXANQ6S.el)("button", "xp-tab", isSelf ? "\u6211\u7684\u5173\u6CE8" : "TA \u7684\u5173\u6CE8");
  followTab.type = "button";
  followTab.setAttribute("role", "tab");
  const fansTab = (0, import_chunk_JEXANQ6S.el)("button", "xp-tab", isSelf ? "\u6211\u7684\u7C89\u4E1D" : "TA \u7684\u7C89\u4E1D");
  fansTab.type = "button";
  fansTab.setAttribute("role", "tab");
  subTabs.append(followTab, fansTab);
  const toolbar = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-toolbar as-rel-toolbar"));
  const orderSelect = toolbar.appendChild((0, import_chunk_JEXANQ6S.el)("select", "xp-field as-sort"));
  orderSelect.setAttribute("aria-label", "\u5173\u6CE8\u6392\u5E8F");
  orderSelect.append(new Option("\u6700\u8FD1\u5173\u6CE8", ""), new Option("\u6700\u5E38\u8BBF\u95EE", "attention"));
  orderSelect.value = orderType;
  orderSelect.addEventListener("change", () => {
    (0, import_chunk_CMSEFQFQ.sound)("click");
    orderType = orderSelect.value === "attention" ? "attention" : "";
    page = 1;
    void load();
  });
  const body = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-rel-body"));
  const pagerHost = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-pager-host"));
  host.replaceChildren(win.root);
  const paintTabs = () => {
    followTab.setAttribute("aria-selected", String(kind === "follow"));
    fansTab.setAttribute("aria-selected", String(kind === "fans"));
    toolbar.hidden = kind !== "follow";
  };
  const switchKind = (next) => {
    if (kind === next) return;
    (0, import_chunk_CMSEFQFQ.sound)("click");
    kind = next;
    page = 1;
    paintTabs();
    onKindChange(kind);
    void load();
  };
  followTab.addEventListener("click", () => switchKind("follow"));
  fansTab.addEventListener("click", () => switchKind("fans"));
  const load = async () => {
    activeController?.abort();
    const controller = new AbortController();
    activeController = controller;
    win.title.textContent = titleFor(kind);
    body.replaceChildren((0, import_chunk_JEXANQ6S.el)("div", "as-loading", kind === "fans" ? "\u6B63\u5728\u52A0\u8F7D\u7C89\u4E1D\u5217\u8868\u2026" : "\u6B63\u5728\u52A0\u8F7D\u5173\u6CE8\u5217\u8868\u2026"));
    pagerHost.replaceChildren();
    try {
      const res = await api.relations({ uid, kind, page, pageSize: 24, orderType }, controller.signal);
      if (controller.signal.aborted) return;
      if (res.restricted) {
        body.replaceChildren((0, import_chunk_JEXANQ6S.el)("div", "as-empty as-rel-restricted", res.message || "\u7531\u4E8E\u8BE5\u7528\u6237\u9690\u79C1\u8BBE\u7F6E\uFF0C\u65E0\u6CD5\u67E5\u770B\u6B64\u5217\u8868"));
        return;
      }
      win.title.textContent = titleFor(kind, res.total);
      if (res.items.length === 0) {
        body.replaceChildren((0, import_chunk_JEXANQ6S.el)("div", "as-empty", kind === "fans" ? "\u6682\u65E0\u7C89\u4E1D" : "\u6682\u65E0\u5173\u6CE8"));
        return;
      }
      const list = (0, import_chunk_JEXANQ6S.el)("div", "as-rel-list");
      for (const person of res.items) list.append(renderPersonRow(person, api));
      body.replaceChildren(list);
      const effectiveTotal = isSelf ? res.total : Math.min(res.total, res.pageSize * 5);
      const pager = renderPagination({
        page: res.page,
        pageSize: res.pageSize,
        total: effectiveTotal,
        onChange: (next) => {
          page = next;
          void load();
          win.root.scrollIntoView({ behavior: "auto", block: "start" });
        }
      });
      if (pager) pagerHost.replaceChildren(pager);
    } catch (error) {
      if (controller.signal.aborted) return;
      const errBox = (0, import_chunk_JEXANQ6S.el)("div", "as-empty");
      errBox.append((0, import_chunk_JEXANQ6S.el)("p", "", error instanceof Error ? error.message : "\u52A0\u8F7D\u5931\u8D25"));
      errBox.append((0, import_chunk_JEXANQ6S.xpButton)("\u91CD\u8BD5", () => void load()));
      body.replaceChildren(errBox);
    }
  };
  paintTabs();
  void load();
  return () => activeController?.abort();
}
var on = `html[${import_chunk_3UHBYUZL.spaceAttribute}=drawn]`;
var s = "#atelier-space";
var feed = `${s} .as-dynamic-list`;
var spaceCss = `
${on} body{min-width:0;margin:0;background:var(--xp-window);color:var(--xp-ink)}
${on} :is(#biliMainHeader,#bili-header-container){height:0!important;min-height:0!important;overflow:hidden!important}

${s}{${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink);text-align:left;letter-spacing:normal;min-width:0;width:100%;box-sizing:border-box;margin-top:${import_chunk_AKDU5LI7.headerBottomCss};--as-gap:clamp(10px,2%,28px);--as-min:${mainMin}px;--as-padding:clamp(0px,var(--as-blank,max(var(--as-gap),calc((100% - 1440px)/2))),max(0px,calc((100% - var(--as-min))/2)));padding:0 0 24px}
${s}:has(.as-columns:not([data-as-empty-aside])){--as-min:${mainMin + columnGap + asideMin}px}
${s} *{box-sizing:border-box}
${s} [hidden]{display:none!important}
${s} .vl-body{display:flex;flex-direction:column;min-width:0;background:var(--xp-face)}
${s} .vl-caption-icon{flex:none;display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px}
${s} .vl-caption-face{width:16px;height:16px;object-fit:cover;border:1px solid #0004}
${s} .vl-drop{flex:none;width:0;height:0;margin-left:3px;border:3px solid transparent;border-top-color:currentColor;border-bottom:0}
${s} .as-win{margin:0 0 10px}
${s} .as-cap-action{margin:0 3px 0 0;min-height:19px!important;padding:1px 7px!important}
${s} .as-cols-select{height:23px;width:auto;min-width:0}
${s} .as-cap-select{height:19px;margin:0 3px 0 0;padding-top:0;padding-bottom:0}

/* Full-width borderless UP profile banner */
${s} .as-header{position:relative;overflow:hidden;border-bottom:1px solid var(--xp-shadow3d)}
${s} .as-hero-banner{min-height:146px;display:flex;align-items:flex-end;background-size:cover;background-position:center;background-color:#1c2a3f}
${s} .as-hero-banner::before{content:"";position:absolute;inset:0;background:linear-gradient(transparent 18%,rgba(10,18,32,0.78) 100%);pointer-events:none}
${s} .as-hero-plain{min-height:84px;display:flex;align-items:center;background:var(--xp-face)}
${s} .as-hero-inner{position:relative;z-index:1;display:flex;justify-content:space-between;align-items:flex-end;gap:14px;width:100%;padding:12px var(--as-padding)}
${s} .as-hero-plain .as-hero-inner{align-items:center}
${s} .as-identity{display:flex;align-items:center;gap:12px;min-width:0;flex:1}
${s} .as-avatar-box{flex:none;width:56px;height:56px;border:1px solid var(--xp-shadow3d);background:var(--xp-window);padding:1px}
${s} .as-avatar{display:block;width:100%;height:100%;object-fit:cover;image-rendering:auto!important}
${s} .as-id-text{min-width:0;flex:1}
${s} .as-id-top{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
${s} .as-nickname{margin:0;font:bold var(--xp-title-size)/var(--xp-line) var(--xp-title-font);color:var(--xp-ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
${s} .as-hero-banner .as-nickname,${s} .as-hero-banner .as-sign,${s} .as-hero-banner .as-stat-item{color:#fff;text-shadow:0 1px 3px #000b}
${s} .as-badge{display:inline-flex;align-items:center;padding:0 5px;height:18px;border:1px solid var(--xp-shadow3d);background:var(--xp-window);color:var(--xp-ink);${import_chunk_CMSEFQFQ.xpFont};white-space:nowrap}
${s} .as-lv{background:var(--xp-caption);color:var(--xp-caption-ink);border-color:var(--xp-caption)}
${s} .as-vip{background:#d94b7a;color:#fff;border-color:#9e2a50}
${s} .as-official{background:var(--xp-face);color:var(--xp-task-link);max-width:260px;overflow:hidden;text-overflow:ellipsis}
${s} .as-ip{background:var(--xp-face);color:var(--xp-ink)}
${s} .as-sign{margin:4px 0 0;color:var(--xp-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
${s} .as-ops{display:flex;flex-direction:column;align-items:flex-end;gap:6px;flex:none}
${s} .as-stats{display:flex;align-items:center;gap:14px}
${s} .as-stat-item{display:flex;flex-direction:column;align-items:center;text-decoration:none;color:var(--xp-ink)}
${s} a.as-stat-item:hover{text-decoration:underline}
${s} .as-stat-item strong{font:bold var(--xp-title-size)/var(--xp-line) var(--xp-title-font);font-variant-numeric:tabular-nums}
${s} .as-stat-label{${import_chunk_CMSEFQFQ.xpFont};opacity:0.9}
${s} .as-actions{display:flex;align-items:center;flex-wrap:wrap;gap:4px}
${s} .vl-rel-blocked{color:var(--xp-danger)!important;font-weight:bold}

/* Sticky navigation bar */
${s} .as-nav-host{position:sticky;top:${import_chunk_AKDU5LI7.headerBottomCss};z-index:20;background:var(--xp-face);border-bottom:1px solid var(--xp-shadow3d);box-shadow:inset 0 1px var(--xp-light3d)}
${s} .as-nav-wrap{display:flex;align-items:flex-end;flex-wrap:wrap;gap:6px;padding:3px var(--as-padding) 0}
${s} .as-nav-tabs{padding:0;margin-bottom:-1px;flex:none}
${s} .as-nav-tab{min-height:24px;padding:2px 12px 3px}
${s} .as-nav-extras{display:flex;align-items:center;gap:8px;padding:0 4px 5px;margin-left:4px}
${s} .as-nav-native-link{color:var(--xp-task-link);text-decoration:none;white-space:nowrap}
${s} .as-nav-native-link:hover{color:var(--xp-link-hover,var(--xp-task-link));text-decoration:underline}
${s} .as-nav-search{display:flex;align-items:center;gap:4px;margin:0 0 3px auto}
${s} .as-nav-search-input{width:170px;height:23px}

/* Two-column resizable workspace */
${s} .as-columns{display:grid;grid-template-columns:minmax(0,1fr) clamp(${asideMin}px,var(--as-right,280px),calc(100% - ${mainMin + columnGap}px));gap:${columnGap}px;align-items:start;padding:12px var(--as-padding) 0}
${s} .as-columns[data-as-empty-aside]{grid-template-columns:minmax(0,1fr)}
${s} .as-columns[data-as-empty-aside]>.as-aside-host{display:none}
${s} .as-main-col{min-width:0;container:as-main / inline-size}
${s} .as-aside-host{min-width:0;position:relative;align-self:stretch}
${s} .as-aside-host>.lh-compact{top:calc(${import_chunk_AKDU5LI7.headerBottomCss} + 38px)}
${s} .as-divider{position:absolute;top:0;bottom:0;left:-${columnGap + 4}px;width:${columnGap + 8}px;cursor:ew-resize;touch-action:none;user-select:none;z-index:2}

/* Aside windows */
${s} .as-aside-pad{padding:8px 10px;background:var(--xp-window)}
${s} .as-live-box{display:flex;flex-direction:column;gap:6px}
${s} .as-live-cover-link{display:block;border:1px solid var(--xp-line);overflow:hidden}
${s} .as-live-cover{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;image-rendering:auto!important}
${s} .as-live-status{display:flex;align-items:center;gap:6px}
${s} .as-live-dot{display:inline-block;padding:0 5px;background:var(--xp-face);border:1px solid var(--xp-shadow3d);color:var(--xp-muted)}
${s} .as-live-dot.as-live-on{background:var(--xp-live-bg,#b82e24);border-color:var(--xp-live-bg,#b82e24);color:#fff;font-weight:bold}
${s} .as-live-title{margin:0;${import_chunk_CMSEFQFQ.xpFont};letter-spacing:normal;color:var(--xp-ink);overflow-wrap:anywhere}
${s} .as-live-btn{align-self:flex-start}
${s} .as-notice-text{margin:0;${import_chunk_CMSEFQFQ.xpFont};letter-spacing:normal;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--xp-ink)}
${s} .as-info-list{margin:0;${import_chunk_CMSEFQFQ.xpFont};letter-spacing:normal;display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 10px}
${s} .as-info-list :is(dt,dd){${import_chunk_CMSEFQFQ.xpFont};font-weight:normal;letter-spacing:normal}
${s} .as-info-list dt{color:var(--xp-muted);white-space:nowrap}
${s} .as-info-list dd{margin:0;color:var(--xp-ink);overflow-wrap:anywhere}
${s} .as-tools-win{position:sticky;top:calc(${import_chunk_AKDU5LI7.headerBottomCss} + 40px)}
${s} .as-aside-host:has(>.lh-compact:not([hidden])) .as-tools-win{top:calc(${import_chunk_AKDU5LI7.headerBottomCss} + 78px)}
${s} .as-tools-body{display:flex;flex-direction:column;gap:6px;background:var(--xp-face)}
${s} .as-tools-row{display:flex;align-items:center;justify-content:space-between;gap:8px;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)}
${s} .as-tools-label{white-space:nowrap}
${s} .as-tools-select{flex:1;min-width:0}
${s} .as-tools-btn{width:100%;justify-content:center}
${s} .as-tools-btn img{width:16px;height:16px;flex:none}
${s} :is(.as-sign,.as-card-title,.as-card-desc,.as-col-name,.as-col-count,.as-loading,.as-empty,.as-feed-note){${import_chunk_CMSEFQFQ.xpFont};letter-spacing:normal}

/* Video cards & grids: adaptive up to --as-cols (default 6), min 160px per card */
${s} .as-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,max(160px,calc((100% - (var(--as-cols,6) - 1) * 8px - 1px) / var(--as-cols,6)))),1fr));gap:10px 8px;padding:8px;background:var(--xp-window)}
${s} .as-mp-single{padding:8px;background:var(--xp-window)}
${s} .as-mp-single .as-card{flex-direction:row;align-items:center;gap:12px}
${s} .as-mp-single .as-card-media{width:min(42%,260px);flex:none}
${s} .as-mp-single .as-card-desc{display:-webkit-box}

${s} .as-card{position:relative;display:flex;flex-direction:column;gap:3px;min-width:0;padding:3px;border:1px solid transparent;background:var(--xp-window)}
${s} .as-card:hover{background:var(--atelier-hover);border-color:var(--xp-line)}
${s} .as-card-media{position:relative}
${s} .as-card-cover-link{display:block;text-decoration:none}
${s} .as-card-thumb{position:relative;aspect-ratio:16/9;border:1px solid var(--xp-line);background:var(--xp-face);overflow:hidden}
${s} .as-card-thumb>img{display:block;width:100%;height:100%;object-fit:cover;image-rendering:auto!important}
${s} .as-card:has(.as-card-viewed.btnIsView) .as-card-thumb>img{opacity:var(--atelier-viewed-opacity,.45)}
${s} .as-card-badge{position:absolute;left:3px;top:3px;padding:0 4px;background:var(--xp-caption);color:var(--xp-caption-ink);${import_chunk_CMSEFQFQ.xpFont}}
${s} .as-card-top{background:var(--xp-highlight);color:var(--xp-highlight-ink)}
${s} .as-card-dur{position:absolute;right:3px;bottom:3px;padding:0 4px;background:rgba(0,0,0,0.72);color:#fff;${import_chunk_CMSEFQFQ.xpFont};font-variant-numeric:tabular-nums}
${s} .as-card-viewed{position:absolute;left:3px;bottom:3px;z-index:2;min-height:19px!important;padding:0 5px!important}
${s} .as-card-info{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
${s} .as-card-title{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:calc(var(--xp-line) * 2);color:var(--xp-ink);text-decoration:none;overflow-wrap:anywhere}
${s} .as-card-title:hover{color:var(--xp-link-hover,var(--xp-task-link));text-decoration:underline}
${s} .as-card-desc{display:none;margin:2px 0;color:var(--xp-muted);-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
${s} .as-card-meta{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;color:var(--xp-muted);${import_chunk_CMSEFQFQ.xpFont}}
${s} .as-card-dm{display:none}
${s} .as-card-date{margin-left:auto;font-variant-numeric:tabular-nums}

/* List view mode for Uploads / Search */
${s} .as-uploads-body[data-view=list] .as-uploads-list{display:flex;flex-direction:column;gap:6px}
${s} .as-uploads-body[data-view=list] .as-card{flex-direction:row;align-items:flex-start;gap:10px;padding:5px;border-bottom:1px solid var(--xp-line)}
${s} .as-uploads-body[data-view=list] .as-card-media{width:168px;flex:none}
${s} .as-uploads-body[data-view=list] .as-card-title{min-height:0;-webkit-line-clamp:1;font-weight:bold}
${s} .as-uploads-body[data-view=list] .as-card-desc{display:-webkit-box}
${s} .as-uploads-body[data-view=list] .as-card-dm{display:inline}

/* Collections on Home */
${s} .as-collections{display:flex;flex-direction:column;gap:10px;padding:8px;background:var(--xp-window)}
${s} .as-col-block{border:1px solid var(--xp-line);background:var(--xp-face)}
${s} .as-col-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 8px;border-bottom:1px solid var(--xp-line)}
${s} .as-col-name{font-weight:bold;color:var(--xp-task-link);text-decoration:none}
${s} .as-col-name:hover{color:var(--xp-link-hover,var(--xp-task-link));text-decoration:underline}
${s} .as-col-count{color:var(--xp-muted);white-space:nowrap}

/* Uploads & Search toolbars, partitions, pagination */
${s} .as-uploads-toolbar,${s} .as-search-toolbar,${s} .as-dyn-toolbar{gap:3px;padding:3px 6px}
${s} .as-sort{height:23px;min-width:96px}
${s} .as-spring{flex:1 1 auto}
${s} .as-inline-search{display:flex;align-items:center;gap:4px}
${s} .as-inline-search-input{width:155px;height:23px}
${s} .as-partitions{display:flex;flex-wrap:wrap;gap:2px;padding:4px 6px;background:var(--xp-face);border-bottom:1px solid var(--xp-line)}
${s} .as-part-btn{min-height:20px;padding:1px 6px}
${s} .as-sub-tabs{padding:4px 6px 0;background:var(--xp-face);border-bottom:1px solid var(--xp-edge)}
${s} .as-pager-host{background:var(--xp-face);border-top:1px solid var(--xp-line)}
${s} .as-pager{display:flex;align-items:center;flex-wrap:wrap;gap:4px;padding:6px 8px}
${s} .as-pager-active{border-image-source:var(--xp-button-2)!important;font-weight:bold}
${s} .as-pager-gap{padding:0 3px;color:var(--xp-muted)}
${s} .as-pager-jump{display:inline-flex;align-items:center;gap:4px;margin-left:auto}
${s} .as-pager-info{color:var(--xp-muted)}
${s} .as-pager-input{width:54px;height:23px}

/* Dynamics & dynamic search grid */
${s} .as-dynamic-list{display:flex;flex-direction:column;gap:8px;padding:8px;background:var(--xp-window)}
${s} .as-dynamic-list.as-dyn-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,380px),1fr));align-items:start;gap:8px}
${s} .as-dyn-card{min-width:0}
${s} .as-dyn-card .adc-footer a{color:var(--xp-task-link)}
${s} .as-dyn-grid .as-video-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:inherit;text-decoration:none}
${s} .as-dyn-grid .as-byline{display:flex;gap:4px;flex-wrap:wrap;align-items:baseline;color:var(--xp-muted)}
${s} .as-dyn-grid .adc-media{--adc-cover-w:clamp(90px,35%,170px)}
${s} .as-dyn-grid .as-titled-video{display:grid;grid-template-columns:var(--adc-cover-w) minmax(0,1fr);align-items:center;gap:8px;padding:var(--adc-pad)}
${s} .as-dyn-grid .as-titled-video>.adc-media-link{display:block;padding:0}
${s} .as-dyn-grid .adc-last{flex-wrap:wrap}
${s} .as-dyn-grid .adc-last>:not(.adc-actions){flex:1 1 100%}
${s} .as-dyn-grid :is(.adc-actions,.acm-actions,.acm-compose-row,.adc-forward-box){flex-wrap:wrap}
${s} .as-dyn-grid :is(.adc-media-info,.acm-compose-row input,.adc-body){min-width:0}
${s} .as-feed-foot{display:flex;align-items:center;justify-content:center;gap:8px;padding:10px;background:var(--xp-window);border-top:1px solid var(--xp-line)}
${s} .as-feed-note{color:var(--xp-muted)}

/* Relation (followings / fans) list */
${s} .as-rel-toolbar{gap:4px;padding:3px 6px}
${s} .as-rel-list{display:flex;flex-direction:column;background:var(--xp-window)}
${s} .as-rel-row{display:flex;align-items:center;gap:10px;padding:8px 10px;border-bottom:1px solid var(--xp-line)}
${s} .as-rel-row:last-child{border-bottom:0}
${s} .as-rel-row:hover{background:var(--atelier-hover)}
${s} .as-rel-avatar-link{flex:none;width:42px;height:42px;border:1px solid var(--xp-shadow3d);background:var(--xp-face);padding:1px;display:block}
${s} .as-rel-avatar{display:block;width:100%;height:100%;object-fit:cover;image-rendering:auto!important}
${s} .as-rel-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
${s} .as-rel-top{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
${s} .as-rel-name{${import_chunk_CMSEFQFQ.xpFont};font-weight:bold;color:var(--xp-ink);text-decoration:none}
${s} .as-rel-name:hover{color:var(--xp-link-hover,var(--xp-task-link));text-decoration:underline}
${s} .as-rel-sign{margin:0;${import_chunk_CMSEFQFQ.xpFont};letter-spacing:normal;color:var(--xp-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
${s} .as-rel-actions{flex:none;display:flex;align-items:center;gap:4px}

/* States */
${s} .as-loading,${s} .as-empty{padding:24px 12px;text-align:center;color:var(--xp-muted);background:var(--xp-window)}
${s} .as-empty p{margin:0 0 8px}
${s} .as-error-bar{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:8px 12px;margin-bottom:10px;background:var(--xp-face);border:1px solid var(--xp-shadow3d)}

${(0, import_chunk_4IZY4NFG.dynamicCardStyles)(feed)}
${(0, import_chunk_4IZY4NFG.commentAreaStyles)(feed)}
${import_chunk_4IZY4NFG.imageWindowCss}
${import_chunk_4IZY4NFG.lunaDialogCss}

@container as-main (max-width:740px){
  ${s} .as-mp-single .as-card{flex-direction:column;align-items:stretch}
  ${s} .as-mp-single .as-card-media{width:100%}
}
@media (max-width:${narrowSpace}px){
  ${s} .as-columns{grid-template-columns:minmax(0,1fr)}
  ${s} .as-divider{display:none}
  ${s} .as-hero-inner{flex-direction:column;align-items:flex-start}
  ${s} .as-ops{align-items:flex-start;width:100%}
  ${s} .as-nav-search{width:100%}
  ${s} .as-nav-search-input{flex:1;width:auto}
}
`;
var iconImg5 = (src) => {
  const img = (0, import_chunk_JEXANQ6S.el)("img");
  img.alt = "";
  img.width = 16;
  img.height = 16;
  return (0, import_chunk_CMSEFQFQ.bindSkinIcon)(img, src);
};
var orderChoices = [
  ["pubdate", "\u6700\u65B0\u53D1\u5E03"],
  ["click", "\u6700\u591A\u64AD\u653E"],
  ["stow", "\u6700\u591A\u6536\u85CF"]
];
function saveUploadState(state) {
  try {
    history.replaceState({ ...history.state, atelierSpaceUploads: state }, "");
  } catch {
  }
}
function readUploadState(uid) {
  const s2 = history.state?.atelierSpaceUploads;
  return s2 && s2.uid === uid ? s2 : null;
}
function mountUploadsView(options) {
  const { uid, api, host } = options;
  const saved = readUploadState(uid);
  let page = saved?.page ?? 1;
  let order = saved?.order ?? "pubdate";
  let tid = saved?.tid ?? 0;
  let keyword = saved?.keyword ?? "";
  let viewMode = (0, import_chunk_3UHBYUZL.readUploadViewMode)();
  let restoreY = saved?.y ?? 0;
  let activeController;
  let cachedPartitions = [];
  const win = spaceWindow({
    className: "as-uploads-win",
    icon: iconImg5(import_chunk_CMSEFQFQ.ie_media_16_default),
    title: "\u89C6\u9891\u6295\u7A3F",
    foldName: "space-uploads"
  });
  const toolbar = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-toolbar as-uploads-toolbar"));
  toolbar.setAttribute("role", "toolbar");
  const sortSelect = toolbar.appendChild((0, import_chunk_JEXANQ6S.el)("select", "xp-field as-sort"));
  sortSelect.setAttribute("aria-label", "\u6295\u7A3F\u6392\u5E8F");
  for (const [value, label] of orderChoices) {
    const opt = (0, import_chunk_JEXANQ6S.el)("option", "", label);
    opt.value = value;
    sortSelect.append(opt);
  }
  sortSelect.value = order;
  sortSelect.addEventListener("change", () => {
    (0, import_chunk_CMSEFQFQ.sound)("click");
    order = sortSelect.value;
    page = 1;
    void load();
  });
  toolbar.append((0, import_chunk_JEXANQ6S.el)("span", "xp-tool-separator"));
  const gridBtn = (0, import_chunk_JEXANQ6S.el)("button", "xp-tool", "\u7F51\u683C");
  gridBtn.type = "button";
  const listBtn = (0, import_chunk_JEXANQ6S.el)("button", "xp-tool", "\u5217\u8868");
  listBtn.type = "button";
  const paintViewBtns = () => {
    gridBtn.setAttribute("aria-pressed", String(viewMode === "grid"));
    listBtn.setAttribute("aria-pressed", String(viewMode === "list"));
    body.dataset.view = viewMode;
  };
  gridBtn.addEventListener("click", () => {
    if (viewMode === "grid") return;
    (0, import_chunk_CMSEFQFQ.sound)("click");
    viewMode = "grid";
    (0, import_chunk_3UHBYUZL.writeUploadViewMode)(viewMode);
    paintViewBtns();
  });
  listBtn.addEventListener("click", () => {
    if (viewMode === "list") return;
    (0, import_chunk_CMSEFQFQ.sound)("click");
    viewMode = "list";
    (0, import_chunk_3UHBYUZL.writeUploadViewMode)(viewMode);
    paintViewBtns();
  });
  toolbar.append(gridBtn, listBtn);
  const spring = toolbar.appendChild((0, import_chunk_JEXANQ6S.el)("span", "as-spring"));
  spring.setAttribute("aria-hidden", "true");
  const searchForm = toolbar.appendChild((0, import_chunk_JEXANQ6S.el)("form", "as-inline-search"));
  searchForm.setAttribute("role", "search");
  const searchInput = searchForm.appendChild((0, import_chunk_JEXANQ6S.el)("input", "xp-field as-inline-search-input"));
  searchInput.type = "search";
  searchInput.placeholder = "\u7B5B\u9009 TA \u7684\u6295\u7A3F";
  searchInput.setAttribute("aria-label", searchInput.placeholder);
  searchInput.value = keyword;
  const searchBtn = searchForm.appendChild((0, import_chunk_JEXANQ6S.el)("button", "xp-button", "\u641C\u7D22"));
  searchBtn.type = "submit";
  const clearBtn = (0, import_chunk_JEXANQ6S.xpButton)("\u6E05\u7A7A", () => {
    if (!keyword && !searchInput.value) return;
    searchInput.value = "";
    keyword = "";
    page = 1;
    void load();
  });
  clearBtn.hidden = !keyword;
  searchForm.append(clearBtn);
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    (0, import_chunk_CMSEFQFQ.sound)("click");
    keyword = searchInput.value.trim();
    clearBtn.hidden = !keyword;
    page = 1;
    void load();
  });
  const partBar = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-partitions"));
  partBar.hidden = true;
  const body = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-uploads-body"));
  const pagerHost = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-pager-host"));
  paintViewBtns();
  host.replaceChildren(win.root);
  const renderPartitions = (partitions, totalAll) => {
    if (partitions.length > 0) cachedPartitions = partitions;
    if (!cachedPartitions.length) {
      partBar.hidden = true;
      return;
    }
    partBar.hidden = false;
    partBar.replaceChildren();
    const allCount = totalAll ?? cachedPartitions.reduce((sum, p) => sum + p.count, 0);
    const items = [
      { id: 0, label: allCount ? `\u5168\u90E8 (${allCount})` : "\u5168\u90E8" },
      ...cachedPartitions.map((p) => ({ id: p.tid, label: `${p.name} (${p.count})` }))
    ];
    for (const item of items) {
      const btn = (0, import_chunk_JEXANQ6S.el)("button", "xp-tool as-part-btn", item.label);
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(tid === item.id));
      btn.addEventListener("click", () => {
        if (tid === item.id) return;
        (0, import_chunk_CMSEFQFQ.sound)("click");
        tid = item.id;
        page = 1;
        void load();
      });
      partBar.append(btn);
    }
  };
  const persist = () => saveUploadState({ uid, page, order, tid, keyword, y: window.scrollY });
  const load = async () => {
    activeController?.abort();
    const controller = new AbortController();
    activeController = controller;
    clearBtn.hidden = !keyword;
    body.replaceChildren((0, import_chunk_JEXANQ6S.el)("div", "as-loading", "\u6B63\u5728\u52A0\u8F7D\u6295\u7A3F\u2026"));
    pagerHost.replaceChildren();
    try {
      const res = await api.archives({ uid, page, pageSize: 24, order, tid, keyword }, controller.signal);
      if (controller.signal.aborted) return;
      win.title.textContent = keyword ? `\u89C6\u9891\u6295\u7A3F \xB7 \u201C${keyword}\u201D (${res.total})` : res.total > 0 ? `\u89C6\u9891\u6295\u7A3F (${res.total})` : "\u89C6\u9891\u6295\u7A3F";
      renderPartitions(res.partitions, tid === 0 && !keyword ? res.total : void 0);
      if (res.videos.length === 0) {
        body.replaceChildren((0, import_chunk_JEXANQ6S.el)("div", "as-empty", keyword ? `\u6CA1\u6709\u627E\u5230\u5305\u542B\u300C${keyword}\u300D\u7684\u6295\u7A3F` : "\u6682\u65E0\u516C\u5F00\u89C6\u9891\u6295\u7A3F"));
      } else {
        const container = (0, import_chunk_JEXANQ6S.el)("div", "as-grid as-uploads-list");
        for (const video of res.videos) {
          container.append(renderSpaceVideoCard(video, { api, onOpen: persist }));
        }
        body.replaceChildren(container);
      }
      const pager = renderPagination({
        page: res.page,
        pageSize: res.pageSize,
        total: res.total,
        onChange: (next) => {
          page = next;
          restoreY = 0;
          persist();
          void load();
          win.root.scrollIntoView({ behavior: "auto", block: "start" });
        }
      });
      if (pager) pagerHost.replaceChildren(pager);
      persist();
      if (restoreY > 0) {
        const targetY = restoreY;
        restoreY = 0;
        requestAnimationFrame(() => window.scrollTo(0, targetY));
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      const errBox = (0, import_chunk_JEXANQ6S.el)("div", "as-empty");
      errBox.append((0, import_chunk_JEXANQ6S.el)("p", "", error instanceof Error ? error.message : "\u52A0\u8F7D\u6295\u7A3F\u5931\u8D25"));
      errBox.append((0, import_chunk_JEXANQ6S.xpButton)("\u91CD\u8BD5", () => void load()));
      body.replaceChildren(errBox);
    }
  };
  void load();
  return () => {
    persist();
    activeController?.abort();
  };
}
function mountSearchView(options) {
  const { uid, keyword, api, host } = options;
  let subTab = "video";
  let page = 1;
  let order = "pubdate";
  let viewMode = (0, import_chunk_3UHBYUZL.readUploadViewMode)();
  let videoController;
  let disposeDyn;
  const win = spaceWindow({
    className: "as-search-win",
    icon: iconImg5(import_chunk_CMSEFQFQ.folder_default),
    title: keyword ? `\u641C\u7D22\u7ED3\u679C\uFF1A\u201C${keyword}\u201D` : "\u7A7A\u95F4\u641C\u7D22"
  });
  if (!keyword.trim()) {
    win.body.append((0, import_chunk_JEXANQ6S.el)("div", "as-empty", "\u8BF7\u5728\u4E0A\u65B9\u641C\u7D22\u6846\u8F93\u5165\u5173\u952E\u8BCD\uFF0C\u641C\u7D22\u8BE5 UP \u7684\u89C6\u9891\u6216\u52A8\u6001"));
    host.replaceChildren(win.root);
    return () => {
    };
  }
  const tabBar = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-tabs as-sub-tabs"));
  tabBar.setAttribute("role", "tablist");
  const videoTabBtn = (0, import_chunk_JEXANQ6S.el)("button", "xp-tab", "\u89C6\u9891");
  videoTabBtn.type = "button";
  videoTabBtn.setAttribute("role", "tab");
  const dynTabBtn = (0, import_chunk_JEXANQ6S.el)("button", "xp-tab", "\u52A8\u6001");
  dynTabBtn.type = "button";
  dynTabBtn.setAttribute("role", "tab");
  tabBar.append(videoTabBtn, dynTabBtn);
  const toolbar = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-toolbar as-search-toolbar"));
  const sortSelect = toolbar.appendChild((0, import_chunk_JEXANQ6S.el)("select", "xp-field as-sort"));
  sortSelect.setAttribute("aria-label", "\u641C\u7D22\u6392\u5E8F");
  for (const [value, label] of orderChoices) {
    const opt = (0, import_chunk_JEXANQ6S.el)("option", "", label);
    opt.value = value;
    sortSelect.append(opt);
  }
  sortSelect.value = order;
  sortSelect.addEventListener("change", () => {
    (0, import_chunk_CMSEFQFQ.sound)("click");
    order = sortSelect.value;
    page = 1;
    void loadVideos();
  });
  toolbar.append((0, import_chunk_JEXANQ6S.el)("span", "xp-tool-separator"));
  const gridBtn = (0, import_chunk_JEXANQ6S.el)("button", "xp-tool", "\u7F51\u683C");
  gridBtn.type = "button";
  const listBtn = (0, import_chunk_JEXANQ6S.el)("button", "xp-tool", "\u5217\u8868");
  listBtn.type = "button";
  toolbar.append(gridBtn, listBtn);
  const videoPanel = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-search-panel"));
  const videoBody = videoPanel.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-uploads-body"));
  const videoPager = videoPanel.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-pager-host"));
  const dynPanel = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-search-panel"));
  dynPanel.hidden = true;
  const paintViewBtns = () => {
    gridBtn.setAttribute("aria-pressed", String(viewMode === "grid"));
    listBtn.setAttribute("aria-pressed", String(viewMode === "list"));
    videoBody.dataset.view = viewMode;
  };
  gridBtn.addEventListener("click", () => {
    if (viewMode === "grid") return;
    (0, import_chunk_CMSEFQFQ.sound)("click");
    viewMode = "grid";
    (0, import_chunk_3UHBYUZL.writeUploadViewMode)(viewMode);
    paintViewBtns();
  });
  listBtn.addEventListener("click", () => {
    if (viewMode === "list") return;
    (0, import_chunk_CMSEFQFQ.sound)("click");
    viewMode = "list";
    (0, import_chunk_3UHBYUZL.writeUploadViewMode)(viewMode);
    paintViewBtns();
  });
  paintViewBtns();
  let dynMounted = false;
  const paintSubTabs = () => {
    videoTabBtn.setAttribute("aria-selected", String(subTab === "video"));
    dynTabBtn.setAttribute("aria-selected", String(subTab === "dynamic"));
    toolbar.hidden = subTab !== "video";
    videoPanel.hidden = subTab !== "video";
    dynPanel.hidden = subTab !== "dynamic";
    if (subTab === "dynamic" && !dynMounted) {
      dynMounted = true;
      disposeDyn = mountDynamicSearchList({
        uid,
        keyword,
        api,
        host: dynPanel,
        onTotal: (total) => {
          if (total !== void 0) dynTabBtn.textContent = `\u52A8\u6001 (${total})`;
        }
      });
    }
  };
  videoTabBtn.addEventListener("click", () => {
    if (subTab === "video") return;
    (0, import_chunk_CMSEFQFQ.sound)("click");
    subTab = "video";
    paintSubTabs();
  });
  dynTabBtn.addEventListener("click", () => {
    if (subTab === "dynamic") return;
    (0, import_chunk_CMSEFQFQ.sound)("click");
    subTab = "dynamic";
    paintSubTabs();
  });
  const loadVideos = async () => {
    videoController?.abort();
    const controller = new AbortController();
    videoController = controller;
    videoBody.replaceChildren((0, import_chunk_JEXANQ6S.el)("div", "as-loading", "\u6B63\u5728\u641C\u7D22\u89C6\u9891\u2026"));
    videoPager.replaceChildren();
    try {
      const res = await api.archives({ uid, page, pageSize: 24, order, keyword }, controller.signal);
      if (controller.signal.aborted) return;
      videoTabBtn.textContent = `\u89C6\u9891 (${res.total})`;
      if (res.videos.length === 0) {
        videoBody.replaceChildren((0, import_chunk_JEXANQ6S.el)("div", "as-empty", `\u6CA1\u6709\u627E\u5230\u5305\u542B\u300C${keyword}\u300D\u7684\u89C6\u9891`));
      } else {
        const container = (0, import_chunk_JEXANQ6S.el)("div", "as-grid as-uploads-list");
        for (const video of res.videos) container.append(renderSpaceVideoCard(video, { api }));
        videoBody.replaceChildren(container);
      }
      const pager = renderPagination({
        page: res.page,
        pageSize: res.pageSize,
        total: res.total,
        onChange: (next) => {
          page = next;
          void loadVideos();
          win.root.scrollIntoView({ behavior: "auto", block: "start" });
        }
      });
      if (pager) videoPager.replaceChildren(pager);
    } catch (error) {
      if (controller.signal.aborted) return;
      const errBox = (0, import_chunk_JEXANQ6S.el)("div", "as-empty");
      errBox.append((0, import_chunk_JEXANQ6S.el)("p", "", error instanceof Error ? error.message : "\u641C\u7D22\u89C6\u9891\u5931\u8D25"));
      errBox.append((0, import_chunk_JEXANQ6S.xpButton)("\u91CD\u8BD5", () => void loadVideos()));
      videoBody.replaceChildren(errBox);
    }
  };
  paintSubTabs();
  host.replaceChildren(win.root);
  void loadVideos();
  return () => {
    videoController?.abort();
    disposeDyn?.();
  };
}
var mounted = false;
function startSpaceLuna() {
  if (location.hostname !== "space.bilibili.com") return;
  (0, import_chunk_3UHBYUZL.registerSpacePageMode)();
  if (mounted) return;
  const initialRoute = (0, import_chunk_3UHBYUZL.spaceRoute)();
  if (!initialRoute || !(0, import_chunk_3UHBYUZL.spaceLunaEnabled)()) return;
  if (document.documentElement.getAttribute(import_chunk_3UHBYUZL.spaceAttribute) !== "drawn" && !(0, import_chunk_3UHBYUZL.prepareSpaceLuna)()) return;
  mounted = true;
  (0, import_chunk_CMSEFQFQ.ensureAppearance)();
  (0, import_chunk_JEXANQ6S.mountLunaHeader)("space");
  if (!document.getElementById("atelier-space-style")) {
    const style = (0, import_chunk_JEXANQ6S.el)("style");
    style.id = "atelier-space-style";
    (0, import_chunk_CMSEFQFQ.setZoomedCss)(style, spaceCss);
    (document.head || document.documentElement).append(style);
  }
  const me = document.cookie.match(/(?:^|;\s*)DedeUserID=(\d+)/)?.[1] ?? "";
  const relay = (0, import_chunk_JEXANQ6S.startPageRelay)("space", import_chunk_AKDU5LI7.endpoints.space);
  const api = new SpaceApi(relay.read, relay.write, me);
  const layout = startSpaceLayout();
  const root = (0, import_chunk_JEXANQ6S.el)("main", "as-root");
  root.id = "atelier-space";
  root.setAttribute("data-bili-blocker-ui", "true");
  root.style.setProperty("--as-cols", String((0, import_chunk_3UHBYUZL.readSpaceMaxCols)()));
  document.body.prepend(root);
  let currentUid = "";
  let currentTab = initialRoute.tab;
  let currentKeyword = new URLSearchParams(location.search).get("keyword") ?? "";
  let currentRelationKind = initialRoute.relationKind ?? "follow";
  let profileAbort;
  let disposeTab;
  let disposeAside;
  let currentProfile = null;
  let currentNotice = "";
  const headerHost = root.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-header-host"));
  const navHost = root.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-nav-host"));
  const columns = root.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-columns"));
  const mainCol = columns.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-main-col"));
  const asideHost = columns.appendChild((0, import_chunk_JEXANQ6S.el)("div", "as-aside-host"));
  const textReleases = [headerHost, navHost, mainCol, asideHost].map((region) => (0, import_chunk_CMSEFQFQ.observeCrispText)(region));
  const headerAttrObserver = new MutationObserver(() => {
    window.dispatchEvent(new Event("resize"));
  });
  headerAttrObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
  const releaseText = () => {
    headerAttrObserver.disconnect();
    for (const fn of textReleases) fn();
  };
  let nav;
  const switchNative = () => {
    (0, import_chunk_3UHBYUZL.setSpaceLunaEnabled)(false);
    location.reload();
  };
  const teardown = () => {
    window.removeEventListener(import_chunk_V6NA6H3M.appAuthChanged, refreshSpaceIp);
    window.removeEventListener(import_chunk_CMSEFQFQ.interfaceChanged, refreshSpaceIp);
    disposeTab?.();
    disposeTab = void 0;
    disposeAside?.();
    disposeAside = void 0;
    profileAbort?.abort();
    releaseText();
    layout(null, null, null);
    (0, import_chunk_JEXANQ6S.unmountLunaHeader)();
    (0, import_chunk_3UHBYUZL.showNativeSpace)();
    mounted = false;
  };
  const syncAside = () => {
    disposeAside?.();
    disposeAside = void 0;
    asideHost.replaceChildren();
    if (!currentProfile) {
      columns.setAttribute("data-as-empty-aside", "");
      layout(root, columns, null);
      (0, import_chunk_JEXANQ6S.compactBar)()?.remove();
      return;
    }
    const { root: asideEl, hasContent, dispose } = buildAsideColumn(currentProfile, currentNotice, !!api.me);
    disposeAside = dispose;
    asideHost.append(asideEl);
    columns.toggleAttribute("data-as-empty-aside", !hasContent);
    layout(root, columns, hasContent ? asideHost : null);
    if (hasContent) (0, import_chunk_JEXANQ6S.dockCompactBar)(asideHost);
    else (0, import_chunk_JEXANQ6S.compactBar)()?.remove();
  };
  const mountTab = () => {
    disposeTab?.();
    disposeTab = void 0;
    nav?.sync(currentTab, currentKeyword);
    syncAside();
    if (currentTab === "home") {
      disposeTab = mountHomeView({
        uid: currentUid,
        api,
        host: mainCol,
        onMoreUploads: () => navigate("uploads")
      });
    } else if (currentTab === "dynamic") {
      disposeTab = mountSpaceDynamicView({
        uid: currentUid,
        api,
        host: mainCol
      });
    } else if (currentTab === "uploads") {
      disposeTab = mountUploadsView({
        uid: currentUid,
        api,
        host: mainCol
      });
    } else if (currentTab === "search") {
      disposeTab = mountSearchView({
        uid: currentUid,
        keyword: currentKeyword,
        api,
        host: mainCol
      });
    } else if (currentTab === "relation") {
      disposeTab = mountRelationView({
        uid: currentUid,
        kind: currentRelationKind,
        api,
        host: mainCol,
        onKindChange: (kind) => {
          currentRelationKind = kind;
          const nextUrl = (0, import_chunk_3UHBYUZL.spacePath)(currentUid, "relation", kind);
          if (location.pathname !== nextUrl) history.replaceState({ atelierSpaceTab: "relation", kind }, "", nextUrl);
        }
      });
    }
  };
  const navigate = (tab, extra = "") => {
    const nextUrl = (0, import_chunk_3UHBYUZL.spacePath)(currentUid, tab, extra);
    if (location.pathname + location.search !== nextUrl) {
      history.pushState({ atelierSpaceTab: tab, extra }, "", nextUrl);
    }
    currentTab = tab;
    currentKeyword = tab === "search" ? extra : "";
    if (tab === "relation") currentRelationKind = extra === "fans" ? "fans" : "follow";
    mountTab();
  };
  const loadUid = async (uid) => {
    profileAbort?.abort();
    const controller = new AbortController();
    profileAbort = controller;
    currentUid = uid;
    currentProfile = null;
    currentNotice = "";
    headerHost.replaceChildren((0, import_chunk_JEXANQ6S.el)("div", "as-loading", "\u6B63\u5728\u52A0\u8F7D UP \u4E3B\u8D44\u6599\u2026"));
    nav = buildNavBar({
      uid,
      activeTab: currentTab,
      keyword: currentKeyword,
      onTab: (tab) => navigate(tab, tab === "search" ? currentKeyword : tab === "relation" ? currentRelationKind : ""),
      onSearch: (kw) => {
        if (!kw) navigate("uploads");
        else navigate("search", kw);
      }
    });
    navHost.replaceChildren(nav.root);
    mountTab();
    try {
      const [profile, notice] = await Promise.all([
        api.profile(uid, controller.signal),
        api.notice(uid, controller.signal)
      ]);
      if (controller.signal.aborted) return;
      currentProfile = profile;
      currentNotice = notice;
      document.title = `${profile.name}\u7684\u4E2A\u4EBA\u7A7A\u95F4 - \u54D4\u54E9\u54D4\u54E9`;
      headerHost.replaceChildren(buildProfileWindow({
        profile,
        api,
        onRelation: (kind) => navigate("relation", kind),
        onSwitchNative: switchNative
      }));
      syncAside();
    } catch (error) {
      if (controller.signal.aborted) return;
      const errBox = (0, import_chunk_JEXANQ6S.el)("div", "as-error-bar");
      errBox.append(
        (0, import_chunk_JEXANQ6S.el)("span", "", error instanceof Error ? error.message : "\u52A0\u8F7D UP \u4E3B\u8D44\u6599\u5931\u8D25"),
        (0, import_chunk_JEXANQ6S.xpButton)("\u91CD\u8BD5", () => void loadUid(uid)),
        (0, import_chunk_JEXANQ6S.xpButton)("\u5207\u6362\u539F\u751F\u9875\u9762", switchNative)
      );
      headerHost.replaceChildren(errBox);
    }
  };
  const onRouteChange = () => {
    const route = (0, import_chunk_3UHBYUZL.spaceRoute)();
    if (!route) {
      teardown();
      return;
    }
    const kw = new URLSearchParams(location.search).get("keyword") ?? "";
    currentTab = route.tab;
    currentKeyword = route.tab === "search" ? kw : "";
    if (route.relationKind) currentRelationKind = route.relationKind;
    if (route.uid !== currentUid) {
      void loadUid(route.uid);
    } else {
      mountTab();
    }
  };
  const refreshSpaceIp = () => {
    if (!currentProfile || currentProfile.ipLocation) return;
    const snapshot = currentProfile;
    void (0, import_chunk_V6NA6H3M.readUserIpLocation)(snapshot.uid).then((loc) => {
      if (!loc || currentProfile !== snapshot || snapshot.ipLocation) return;
      snapshot.ipLocation = loc;
      headerHost.replaceChildren(buildProfileWindow({
        profile: snapshot,
        api,
        onRelation: (kind) => navigate("relation", kind),
        onSwitchNative: switchNative
      }));
      syncAside();
    });
  };
  window.addEventListener(import_chunk_V6NA6H3M.appAuthChanged, refreshSpaceIp);
  window.addEventListener(import_chunk_CMSEFQFQ.interfaceChanged, refreshSpaceIp);
  window.addEventListener("popstate", onRouteChange);
  void loadUid(initialRoute.uid);
}
