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
  mountVideoLuna: () => mountVideoLuna,
  registerVideoPageMode: () => registerVideoPageMode2
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_EKJQWKU4 = require("./shared-layout.js");
var import_chunk_VIAU2V6H = require("./core-video-luna-prefs.js");
var import_chunk_4IZY4NFG = require("./luna-shared.js");
var import_chunk_NNERAM7E = require("./core-blocker-actions.js");
var import_chunk_V6NA6H3M = require("./shared-ip-location.js");
var import_chunk_GUINEFIU = require("./core-blocker-content-editor.js");
var import_chunk_JEXANQ6S = require("./luna-header.js");
var import_chunk_ZFC6WNI5 = require("./core-core-config.js");
var import_chunk_A4RQWBVQ = require("./shared-shell-icon.js");
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
function ok(raw) {
  if (!raw || raw.code !== 0) throw new import_chunk_AKDU5LI7.BiliActionError(typeof raw?.message === "string" && raw.message ? raw.message : "\u64CD\u4F5C\u5931\u8D25", Number(raw?.code) || 0);
  return raw.data ?? {};
}
var pgcOk = (raw) => {
  ok(raw);
  return raw.result ?? raw.data ?? {};
};
var api = "https://api.bilibili.com";
var VideoActions = class {
  constructor(read, write) {
    this.read = read;
    this.write = write;
  }
  get(path) {
    return this.read(api + path, new AbortController().signal).then(ok, (error) => {
      throw error instanceof import_chunk_AKDU5LI7.BiliActionError ? error : new import_chunk_AKDU5LI7.BiliActionError(error instanceof Error ? error.message : "\u8BFB\u53D6\u5931\u8D25");
    });
  }
  async send(op, body) {
    return ok(await this.write(op, { body }));
  }
  /** 已点赞、已投币数、已收藏、已关注 for the signed-in viewer. */
  async relation(aid, bvid) {
    const data = await this.get(`/x/web-interface/archive/relation?aid=${aid}&bvid=${encodeURIComponent(bvid)}`);
    return { like: !!data.like, coin: Number(data.coin) || 0, favorite: !!data.favorite, attention: !!data.attention, seasonFav: !!data.season_fav };
  }
  async coins() {
    return Number((await this.get("/x/web-interface/nav")).money) || 0;
  }
  /** When each video went up (Unix seconds), by aid: Bilibili's batch read
   * of archives, 40 a request. Videos it does not know are left out. */
  async published(aids) {
    const times = /* @__PURE__ */ new Map();
    for (let at = 0; at < aids.length; at += 40) {
      const data = await this.get(`/x/v3/fav/resource/infos?resources=${aids.slice(at, at + 40).map((aid) => `${aid}:2`).join(",")}`);
      for (const item of Array.isArray(data) ? data : []) {
        const aid = Number(item?.id), time = Number(item?.pubtime);
        if (aid > 0 && time > 0) times.set(aid, time);
      }
    }
    return times;
  }
  like(aid, on3) {
    return this.send("like", { aid, like: on3 ? 1 : 2 });
  }
  /** 一键三连: Bilibili answers which of the three went through. */
  async triple(aid) {
    const data = await this.send("triple", { aid });
    return { like: !!data.like, coin: !!data.coin, favorite: !!data.fav, multiply: Number(data.multiply) || 0 };
  }
  coin(aid, multiply, alsoLike) {
    return this.send("coin", { aid, multiply, select_like: alsoLike ? 1 : 0, cross_domain: true });
  }
  async folders(aid, mid) {
    const data = await this.get(`/x/v3/fav/folder/created/list-all?type=2&rid=${aid}&up_mid=${mid}`);
    return (Array.isArray(data.list) ? data.list : []).map((item) => ({ id: Number(item.id), title: String(item.title ?? ""), count: Number(item.media_count) || 0, faved: Number(item.fav_state) === 1 })).filter((folder) => Number.isFinite(folder.id));
  }
  setFavorites(aid, add, remove) {
    return this.send("fav", { rid: aid, type: 2, add_media_ids: add.join(","), del_media_ids: remove.join(",") });
  }
  async createFolder(title) {
    return Number((await this.send("fav-folder", { title, privacy: 0 })).id) || 0;
  }
  /** 0 未关注, 1 悄悄关注, 2 已关注, 6 互相关注, 128 已拉黑. */
  async followState(mid) {
    return Number((await this.get(`/x/relation?fid=${mid}`)).attribute) || 0;
  }
  /** Several accounts at once (a 创作团队): mid → attribute. */
  async followStates(mids) {
    if (!mids.length) return {};
    const data = await this.get(`/x/relation/relations?fids=${mids.join(",")}`), states = {};
    for (const mid of mids) states[mid] = Number(data?.[mid]?.attribute) || 0;
    return states;
  }
  /** act 1 关注, 2 取消关注, 4 取消悄悄关注 (re_src 14 is the video page). */
  follow(mid, act) {
    return this.send("follow", { fid: mid, act, re_src: 14, cross_domain: true, gaia_source: "main_web" });
  }
  async followTags() {
    const data = await this.get("/x/relation/tags");
    return (Array.isArray(data) ? data : []).map((tag) => ({ id: Number(tag.tagid), name: String(tag.name ?? "") })).filter((tag) => Number.isFinite(tag.id));
  }
  async userTags(mid) {
    const data = await this.get(`/x/relation/tag/user?fid=${mid}`);
    return Object.keys(data && typeof data === "object" ? data : {}).map(Number).filter(Number.isFinite);
  }
  /** Moves the account into these groups; none means 默认分组. */
  setUserTags(mid, tags) {
    return this.send("follow-tags", { fids: mid, tagids: tags.length ? tags.join(",") : "0" });
  }
  /** The 高能进度条's counts, as Bilibili's player reads them: from its
   * video CDN, without cookies (it answers any origin). */
  pbp(aid, cid, bvid) {
    return this.read(`https://bvc.bilivideo.com/pbp/data?aid=${aid}&cid=${cid}&bvid=${encodeURIComponent(bvid)}&r=loader`, new AbortController().signal);
  }
  /** 进度条缩略图雪碧图与时间戳索引: `index=1` returns the JSON time table. */
  videoshot(aid, cid, bvid = "") {
    const query = new URLSearchParams({ cid: String(cid), index: "1" });
    if (bvid) query.set("bvid", bvid);
    else if (aid > 0) query.set("aid", String(aid));
    return this.get(`/x/player/videoshot?${query.toString()}`);
  }
  watchLater(aid) {
    return this.send("watchlater", { aid });
  }
  season(id, on3) {
    return this.send(on3 ? "season-fav" : "season-unfav", { platform: "web", season_id: id });
  }
  /** A 番剧 season: every episode, its sections, its other seasons, and the
   * viewer's 追番 and progress (`user_status`). */
  bangumiSeason(seasonId) {
    return this.pgcGet(`/pgc/view/web/season?season_id=${seasonId}`);
  }
  /** The same season's episodes and sections, each with its own 播放, 弹幕,
   * 点赞, 投币 and 评论 (`stat`), which the season read leaves out. */
  bangumiEpisodeStats(seasonId) {
    return this.pgcGet(`/pgc/view/web/ep/list?season_id=${seasonId}`);
  }
  /** Bilibili's 新番时间表 from today to a week ahead: 1 番剧, 4 国创. */
  bangumiTimeline(type) {
    return this.pgcGet(`/pgc/web/timeline?types=${type}&before=0&after=7`);
  }
  pgcGet(path) {
    return this.read(api + path, new AbortController().signal).then(pgcOk, (error) => {
      throw error instanceof import_chunk_AKDU5LI7.BiliActionError ? error : new import_chunk_AKDU5LI7.BiliActionError(error instanceof Error ? error.message : "\u8BFB\u53D6\u5931\u8D25");
    });
  }
  async pgc(op, query) {
    return pgcOk(await this.write(op, { query: Object.fromEntries(Object.entries(query).map(([name, value]) => [name, String(value)])) }));
  }
  /** 追番 / 追剧, or not. */
  followSeason(seasonId, on3) {
    return this.pgc(on3 ? "pgc-follow-add" : "pgc-follow-del", { season_id: seasonId });
  }
  /** 1 想看, 2 在看, 3 看过. */
  followStatus(seasonId, status) {
    return this.pgc("pgc-follow-status", { season_id: seasonId, status });
  }
  /** 一键三连 for an episode, the 番剧 page's own way. */
  async tripleEpisode(epId) {
    const data = await this.pgc("pgc-triple", { ep_id: epId, is_follow: 0 });
    return { like: !!data.like, coin: !!data.coin, favorite: !!(data.favorite ?? data.fav), multiply: Number(data.coin_number ?? data.multiply) || (data.coin ? 1 : 0) };
  }
};
function videoPageWorld(channel2) {
  const post = (message) => window.postMessage({ channel: channel2, ...message }, location.origin);
  const app = () => document.getElementById("app")?.__vue__;
  const actionList = () => document.querySelector(".action-list-container")?.__vue__;
  const clone = (value) => {
    try {
      return JSON.parse(JSON.stringify(value ?? null));
    } catch {
      return null;
    }
  };
  const playList = () => {
    const list = actionList();
    if (!list) return null;
    const items = (Array.isArray(list.visibleResourceList) ? list.visibleResourceList : []).map((item) => ({
      key: `${item.type}_${item.oid}`,
      index: item.index,
      aid: item.aid,
      bvid: item.bvid,
      cid: item.cid,
      type: item.type,
      attr: item.attr,
      title: item.title,
      view: item.viewStr,
      episodeId: item.episodeId,
      seasonId: item.seasonId,
      pages: Array.isArray(item.pages) ? item.pages.map((page) => ({ cid: page.cid, p: page.p, title: page.title, duration: page.duration })) : []
    }));
    return {
      type: list.playlist?.type,
      id: list.playlist?.id,
      title: list.listTitle,
      owner: list.listDisplayName,
      ownerLink: list.listOwnerSpaceLink,
      manage: list.detailLink,
      isOwner: !!list.isOwner,
      canFav: !!list.ifSupportFav,
      faved: !!list.isFaved,
      allowRandom: !!list.allowRandomPlay,
      random: !!list.isRandomPlay,
      reverse: !!list.playReverse,
      count: list.listCount,
      total: list.listTotal,
      head: !!list.hasReachedHead,
      tail: !!list.hasReachedTail,
      items
    };
  };
  let signature = "", timer = 0;
  const snapshot = () => {
    timer = 0;
    const state = app()?.$store?.state;
    if (!state?.bvid || !state.videoData) return;
    const video = state.videoData, list = state.playlist ? playList() : null;
    const up = state.upData ?? state.upInfo, staff = state.staffData ?? state.staffInfo;
    const next = [
      state.bvid,
      state.cid,
      state.p,
      video.bvid,
      video.stat?.view,
      video.stat?.like,
      state.related?.length,
      state.related?.[0]?.bvid,
      state.continuousPlay,
      state.sectionsFavState,
      state.tags?.length,
      up?.mid,
      up?.fans,
      staff?.length,
      state.sectionsInfo?.id,
      JSON.stringify(list)
    ].join("|");
    if (next === signature) return;
    signature = next;
    const related = Array.isArray(state.related) ? state.related.map((item) => item?.stat || !item ? item : { ...item, stat: { view: item.view, danmaku: item.danmaku } }) : state.related;
    post({ kind: "state", state: clone({
      aid: state.aid,
      bvid: state.bvid,
      cid: state.cid,
      p: state.p,
      videoData: video,
      upData: up,
      staffData: staff,
      sectionsInfo: state.sectionsInfo,
      sectionsFavState: state.sectionsFavState,
      tags: state.tags,
      related,
      continuousPlay: state.continuousPlay,
      isLogin: !!(state.user ?? state.userInfo)?.isLogin,
      list
    }) });
  };
  const bangumi = /^\/bangumi\/play\//.test(location.pathname);
  let client = null;
  const queryClient = () => {
    if (client) return client;
    const root = document.getElementById("__next"), key = root && Object.keys(root).find((name) => name.startsWith("__reactContainer"));
    const stack = key ? [root[key]] : [];
    for (let seen = 0; stack.length && seen < 2e4; seen++) {
      const fiber = stack.pop();
      if (!fiber) continue;
      if (typeof fiber.memoizedProps?.client?.getQueryCache === "function") return client = fiber.memoizedProps.client;
      if (fiber.sibling) stack.push(fiber.sibling);
      if (fiber.child) stack.push(fiber.child);
    }
    return null;
  };
  const bangumiSnapshot = () => {
    const cache = queryClient()?.getQueryCache();
    if (!cache) return;
    let manifest = null;
    try {
      manifest = window.player?.getManifest?.();
    } catch {
    }
    const routed = /^ep(\d+)$/.exec(String(window.next?.router?.query?.videoId ?? ""));
    const epId = Number(manifest?.episodeId) || Number(routed?.[1]) || 0;
    const queries = cache.getAll().filter((query) => query.state?.status === "success");
    const data = (name, match) => queries.find((query) => query.queryKey?.[0] === name && match(query.state.data, query.queryKey[1]))?.state.data;
    const seasonId = Number(manifest?.seasonId) || 0;
    const season = data("pgc/view/web/simple/season", (value, key) => seasonId ? Number(value?.season_id) === seasonId : key?.ep_id === epId);
    if (!epId || !season) return;
    const sid = Number(season.season_id);
    const next = clone({
      kind: "bangumi",
      epId,
      seasonId: sid,
      aid: Number(manifest?.aid) || 0,
      cid: Number(manifest?.cid) || 0,
      season,
      episode: data("pgc/season/episode/web/info", (_value, key) => Number(key) === epId) ?? null,
      related: data("/pgc/season/web/related/recommend", (_value, key) => Number(key) === sid)?.season ?? [],
      rating: data("pgc/review/user", (_value, key) => Number(key) === Number(season.media_id)) ?? null
    });
    const text2 = JSON.stringify(next);
    if (text2 === signature) return;
    signature = text2;
    post({ kind: "state", state: next });
  };
  const schedule = () => {
    if (!timer) timer = window.setTimeout(bangumi ? () => {
      timer = 0;
      bangumiSnapshot();
    } : snapshot, 60);
  };
  const watch = () => {
    if (bangumi) {
      const cache = queryClient()?.getQueryCache();
      if (!cache) {
        window.setTimeout(watch, 200);
        return;
      }
      cache.subscribe(schedule);
      window.next?.router?.events?.on?.("routeChangeComplete", schedule);
      schedule();
      window.setInterval(schedule, 1e3);
      return;
    }
    const store = app()?.$store;
    if (!store) {
      window.setTimeout(watch, 200);
      return;
    }
    store.subscribe(schedule);
    schedule();
    if (store.state.playlist) window.setInterval(schedule, 1e3);
  };
  watch();
  let playback = "";
  window.setInterval(() => {
    const player = window.player;
    if (typeof player?.getDuration !== "function") return;
    try {
      const media = player.mediaElement?.(), time = Number(player.getCurrentTime()) || 0, ranges = media?.buffered;
      let buffered = 0;
      for (let index = 0; ranges && index < ranges.length; index++) if (ranges.start(index) <= time + 1) buffered = Math.max(buffered, ranges.end(index));
      const paused = !!player.isPaused();
      const state = {
        time: Math.round(time * 10) / 10,
        duration: Number(player.getDuration()) || 0,
        buffered: Math.round(buffered),
        paused,
        ended: !!player.isEnded?.(),
        waiting: !paused && Number(media?.readyState ?? 4) < 3,
        volume: Math.round((Number(player.getVolume()) || 0) * 100) / 100,
        muted: !!player.isMuted()
      };
      const text2 = JSON.stringify(state);
      if (text2 !== playback) {
        playback = text2;
        post({ kind: "playback", state });
      }
    } catch {
    }
  }, 250);
  window.addEventListener("message", (event) => {
    const data = event.data;
    if (event.origin !== location.origin || data?.channel !== channel2) return;
    if (data.kind === "refresh") {
      signature = "";
      schedule();
    } else if (data.kind === "switch") {
      const vm = app(), list = actionList(), target = data.target ?? {};
      const router = window.next?.router;
      if (bangumi) {
        const ok2 = typeof router?.push === "function" && /^\/bangumi\/play\/(?:ep|ss)\d+$/.test(String(target.path ?? ""));
        if (ok2) router.push(target.path);
        post({ kind: "command-result", id: data.id, ok: ok2 });
        return;
      }
      if (list && typeof list.switchVideo === "function" && target.bvid) {
        list.switchVideo({ aid: target.aid, bvid: target.bvid, cid: target.cid, p: target.p || 1, type: target.type || 2, episodeId: target.episodeId, seasonId: target.seasonId });
        post({ kind: "command-result", id: data.id, ok: true });
        return;
      }
      if (typeof vm?.switchVideo !== "function" || !target.bvid) {
        post({ kind: "command-result", id: data.id, ok: false });
        return;
      }
      vm.switchVideo({ aid: target.aid, bvid: target.bvid, cid: target.cid, p: target.p || 1, spmIdFrom: target.spm || "333.788.0.0" });
      post({ kind: "command-result", id: data.id, ok: true });
    } else if (data.kind === "list") {
      const list = actionList(), done = (ok2) => post({ kind: "command-result", id: data.id, ok: ok2 });
      const has = (key) => (Array.isArray(list?.visibleResourceList) ? list.visibleResourceList : []).some((item) => `${item.type}_${item.oid}` === key);
      if (!list) {
        done(false);
        return;
      }
      try {
        if (data.op === "more") Promise.resolve(list.tryLoadMore(data.ahead ? "actionListAheadAnchor" : "actionListBehindAnchor")).then(() => done(true), () => done(false));
        else if (data.op === "order") {
          if (!!list.playReverse !== !!data.value) list.handlePlayOrder();
          done(true);
        } else if (data.op === "mode") {
          if (!!list.playLoop !== !!data.value) list.handlePlayMode();
          done(true);
        } else if (data.op === "fav") {
          const was = !!list.isFaved;
          Promise.resolve(list.handleCollect()).then(() => done(!!list.isFaved !== was), () => done(false));
        } else if (data.op === "remove") {
          const key = String(data.key ?? "");
          const wrap = [...document.querySelectorAll(".action-list-item-wrap")].find((node) => node.getAttribute("data-index") === key);
          const item = wrap?.querySelector(".action-list-item")?.__vue__;
          if (!item || typeof item.itemDelete !== "function") {
            done(false);
            return;
          }
          const started = Date.now(), wait = () => {
            if (!has(key)) done(true);
            else if (Date.now() - started > 3e3) done(false);
            else window.setTimeout(wait, 100);
          };
          Promise.resolve(item.itemDelete(item.info, { target: wrap })).then(wait, () => done(false));
        } else done(false);
      } catch {
        done(false);
      }
    } else if (data.kind === "seek") {
      const vm = app();
      if (typeof vm?.handleVideoSeek === "function") vm.handleVideoSeek({ time: Number(data.time) || 0 });
    } else if (data.kind === "player") {
      const player = window.player, value = Number(data.value);
      try {
        if (data.op === "seek" && Number.isFinite(value)) player.seek(Math.max(0, value));
        else if (data.op === "volume" && Number.isFinite(value)) {
          player.setVolume(Math.min(1, Math.max(0, value)));
          if (value > 0 && player.isMuted()) player.setMuted(false);
        } else if (data.op === "mute") player.setMuted(!!data.value);
        else if (data.op === "stop") {
          player.pause();
          player.seek(0);
        }
      } catch {
      }
      playback = "";
    }
  });
}
function startVideoBridge(onState) {
  const relay = (0, import_chunk_JEXANQ6S.startPageRelay)("video", import_chunk_AKDU5LI7.endpoints.video), channel2 = relay.channel;
  const commands = /* @__PURE__ */ new Map();
  const playbacks = /* @__PURE__ */ new Set();
  window.addEventListener("message", (event) => {
    const data = event.data;
    if (event.origin !== location.origin || data?.channel !== channel2) return;
    if (data.kind === "state" && data.state) onState(data.state);
    else if (data.kind === "playback" && data.state) for (const listener of playbacks) listener(data.state);
    else if (data.kind === "command-result") {
      commands.get(data.id)?.(!!data.ok);
      commands.delete(data.id);
    }
  });
  (0, import_chunk_AKDU5LI7.injectPageScript)(`(${videoPageWorld.toString()})(${JSON.stringify(channel2)});`);
  const send = (message) => window.postMessage({ channel: channel2, ...message }, location.origin);
  const command = (message, ms) => new Promise((resolve) => {
    const id = crypto.randomUUID();
    commands.set(id, resolve);
    send({ ...message, id });
    window.setTimeout(() => {
      if (commands.delete(id)) resolve(false);
    }, ms);
  });
  return {
    request: relay.read,
    write: relay.write,
    switchTo: (target) => command({ kind: "switch", target }, 3e3),
    list: ({ op, ...args }) => command({ kind: "list", op, ...args }, 1e4),
    seek: (seconds) => send({ kind: "seek", time: seconds }),
    refresh: () => send({ kind: "refresh" }),
    player: (command2) => send({ kind: "player", ...command2 }),
    onPlayback: (listener) => {
      playbacks.add(listener);
    }
  };
}
var guestTitle = "\u767B\u5F55\u540E\u53EF\u7528";
function failure(error) {
  return error instanceof import_chunk_AKDU5LI7.BiliActionError && error.needsVerification ? "\u9700\u8981\u9A8C\u8BC1\uFF0C\u8BF7\u5728\u7535\u89C6\u83DC\u5355\u5207\u5230\u539F\u751F\u9875\u9762\u64CD\u4F5C" : error instanceof Error ? error.message : "\u64CD\u4F5C\u5931\u8D25";
}
var note = (message, tone = "info") => (0, import_chunk_CMSEFQFQ.showInfoLog)(message, tone);
var urlPattern = /(https?:\/\/[^\s<>"]+)/;
var timePattern = /(?<![\d:])((?:\d{1,2}:)?[0-5]?\d:[0-5]\d)(?![\d:])/;
var toSeconds = (value) => value.split(":").reduce((total, part) => total * 60 + Number(part), 0);
function createInfoWindow(context) {
  const win = (0, import_chunk_JEXANQ6S.xpWindow)({ className: "vl-info-window", icon: (0, import_chunk_A4RQWBVQ.shellIcon)(151, 16), title: "\u7B80\u4ECB\u4E0E\u8BC4\u8BBA" });
  const toolbar = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-toolbar vl-toolbar"));
  toolbar.setAttribute("role", "toolbar");
  toolbar.setAttribute("aria-label", "\u89C6\u9891\u64CD\u4F5C");
  const like = (0, import_chunk_JEXANQ6S.tool)("\u70B9\u8D5E", import_chunk_JEXANQ6S.icons.like(), "\u70B9\u8D5E\uFF08\u957F\u6309\u4E00\u79D2\u4E00\u952E\u4E09\u8FDE\uFF09");
  const coin = (0, import_chunk_JEXANQ6S.tool)("\u6295\u5E01", import_chunk_JEXANQ6S.icons.coin()), favorite = (0, import_chunk_JEXANQ6S.tool)("\u6536\u85CF", import_chunk_JEXANQ6S.icons.star()), share = (0, import_chunk_JEXANQ6S.tool)("\u5206\u4EAB", import_chunk_JEXANQ6S.icons.share());
  share.append((0, import_chunk_JEXANQ6S.dropArrow)());
  const later = (0, import_chunk_JEXANQ6S.tool)("\u7A0D\u540E\u518D\u770B", (0, import_chunk_A4RQWBVQ.shellIcon)(21, 16), "\u6DFB\u52A0\u5230\u7A0D\u540E\u518D\u770B");
  toolbar.append(like, coin, favorite, share, later);
  const content = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-info"));
  const desc = content.appendChild((0, import_chunk_JEXANQ6S.el)("fieldset", "xp-groupbox vl-desc"));
  desc.append((0, import_chunk_JEXANQ6S.el)("legend", "", "\u7B80\u4ECB"));
  const descText = desc.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-desc-text"));
  const tags = desc.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-tags"));
  const comments = content.appendChild((0, import_chunk_JEXANQ6S.el)("div"));
  comments.id = "atelier-video-comments";
  let state = null, area, generation = 0;
  let mine = { like: false, coin: 0, favorite: false };
  let counts = { like: 0, coin: 0, favorite: 0, share: 0 };
  const aid = () => Number(state?.aid) || 0;
  const signedIn = !!context.me;
  for (const control of [like, coin, favorite, later]) if (!signedIn) {
    control.disabled = true;
    control.title = guestTitle;
  }
  function paint() {
    const label = (control, text2, count) => {
      control.querySelector(".vl-tool-label").textContent = count > 0 ? `${text2} ${(0, import_chunk_V6NA6H3M.formatCount)(count)}` : text2;
    };
    label(like, "\u70B9\u8D5E", counts.like);
    label(coin, "\u6295\u5E01", counts.coin);
    label(favorite, "\u6536\u85CF", counts.favorite);
    label(share, "\u5206\u4EAB", counts.share);
    like.setAttribute("aria-pressed", String(mine.like));
    coin.setAttribute("aria-pressed", String(mine.coin > 0));
    favorite.setAttribute("aria-pressed", String(mine.favorite));
  }
  function rich(parent, text2) {
    for (const [index, part] of text2.split(urlPattern).entries()) {
      if (!part) continue;
      if (index % 2) {
        parent.append((0, import_chunk_JEXANQ6S.link)("vl-link", part, part));
        continue;
      }
      for (const [inner, piece] of part.split(new RegExp(timePattern.source, "g")).entries()) {
        if (!piece) continue;
        if (!(inner % 2)) {
          parent.append(document.createTextNode(piece));
          continue;
        }
        const jump = parent.appendChild((0, import_chunk_JEXANQ6S.el)("a", "vl-link", piece));
        jump.href = "#";
        jump.title = `\u8DF3\u5230 ${piece}`;
        jump.addEventListener("click", (event) => {
          event.preventDefault();
          context.bridge.seek(toSeconds(piece));
        });
      }
    }
  }
  function renderDesc(video) {
    descText.replaceChildren();
    const pieces = Array.isArray(video.desc_v2) && video.desc_v2.length ? video.desc_v2 : [{ raw_text: String(video.desc ?? ""), type: 1 }];
    for (const piece of pieces) {
      const text2 = String(piece?.raw_text ?? "");
      if (Number(piece?.type) === 2 && /^\d+$/.test(String(piece?.biz_id))) descText.append((0, import_chunk_JEXANQ6S.link)("vl-link", `@${text2}`, `https://space.bilibili.com/${piece.biz_id}`));
      else rich(descText, text2);
    }
    if (!descText.textContent?.trim() || descText.textContent.trim() === "-") descText.replaceChildren((0, import_chunk_JEXANQ6S.el)("span", "vl-muted", "\u6CA1\u6709\u7B80\u4ECB"));
  }
  function renderTags(list) {
    tags.replaceChildren(...list.filter((tag) => typeof tag?.tag_name === "string" && tag.tag_name).map((tag) => (0, import_chunk_JEXANQ6S.link)("vl-tag", tag.tag_name, typeof tag.jump_url === "string" && /^https?:\/\//.test(tag.jump_url) ? tag.jump_url : `https://search.bilibili.com/all?keyword=${encodeURIComponent(tag.tag_name)}`)));
    tags.hidden = !tags.childElementCount;
  }
  async function loadMine(ticket) {
    if (!signedIn) return;
    try {
      const relation = await context.actions.relation(aid(), String(state.bvid));
      if (ticket !== generation) return;
      mine = { like: relation.like, coin: relation.coin, favorite: relation.favorite };
      paint();
    } catch {
    }
  }
  let holdTimer = 0, held = false;
  like.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || !signedIn) return;
    held = false;
    globalThis.clearTimeout(holdTimer);
    holdTimer = globalThis.setTimeout(() => {
      held = true;
      void triple();
    }, 1e3);
  });
  for (const type of ["pointerup", "pointerleave", "pointercancel"]) like.addEventListener(type, () => globalThis.clearTimeout(holdTimer));
  like.addEventListener("click", () => {
    if (held) {
      held = false;
      return;
    }
    void toggleLike();
  });
  async function toggleLike() {
    const on3 = !mine.like, before = { ...mine }, beforeCounts = { ...counts };
    mine.like = on3;
    counts.like += on3 ? 1 : -1;
    paint();
    try {
      await context.actions.like(aid(), on3);
    } catch (error) {
      mine = before;
      counts = beforeCounts;
      paint();
      note(failure(error), "error");
    }
  }
  async function triple() {
    try {
      const result = state?.kind === "bangumi" ? await context.actions.tripleEpisode(Number(state.epId)) : await context.actions.triple(aid());
      if (result.like && !mine.like) {
        mine.like = true;
        counts.like++;
      }
      if (result.coin) {
        mine.coin += result.multiply;
        counts.coin += result.multiply;
      }
      if (result.favorite && !mine.favorite) {
        mine.favorite = true;
        counts.favorite++;
      }
      paint();
      note("\u4E09\u8FDE\u6210\u529F", "success");
    } catch (error) {
      note(failure(error), "error");
    }
  }
  coin.addEventListener("click", () => void giveCoins());
  async function giveCoins() {
    const most = Number(state?.coinsMost) || (Number(state?.videoData?.copyright) === 2 ? 1 : 2), left = most - mine.coin;
    if (left <= 0) {
      note(`\u8FD9\u4E2A\u89C6\u9891\u6700\u591A\u6295 ${most} \u679A\u786C\u5E01\uFF0C\u5DF2\u7ECF\u6295\u6EE1\u4E86`);
      (0, import_chunk_CMSEFQFQ.sound)("click");
      return;
    }
    const wallet = await context.actions.coins().catch(() => null);
    const choice = await (0, import_chunk_4IZY4NFG.videoDialog)({ title: "\u6295\u5E01", confirm: "\u6295\u5E01", build: (body) => {
      body.append((0, import_chunk_JEXANQ6S.el)("p", "", "\u7ED9 UP \u4E3B\u6295\u4E0A\u786C\u5E01\uFF0C\u652F\u6301\u4E00\u4E0B\u3002"));
      const group = body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-dialog-row"));
      const radios = [1, 2].filter((count) => count <= left).map((count) => {
        const label = group.appendChild((0, import_chunk_JEXANQ6S.el)("label", "vl-choice"));
        const radio = label.appendChild((0, import_chunk_JEXANQ6S.el)("input"));
        radio.type = "radio";
        radio.name = "vl-coin";
        radio.checked = count === Math.min(left, 2);
        label.append(`${count} \u679A`);
        return [count, radio];
      });
      let both;
      if (!mine.like) {
        const label = body.appendChild((0, import_chunk_JEXANQ6S.el)("label", "vl-choice"));
        both = label.appendChild((0, import_chunk_JEXANQ6S.el)("input"));
        both.type = "checkbox";
        both.checked = true;
        label.append("\u540C\u65F6\u70B9\u8D5E");
      }
      if (wallet !== null) body.append((0, import_chunk_JEXANQ6S.el)("p", "vl-muted vl-dialog-note", `\u5269\u4F59\u786C\u5E01\uFF1A${wallet}`));
      return () => ({ count: radios.find(([, radio]) => radio.checked)?.[0] ?? 1, like: !!both?.checked });
    } });
    if (!choice) return;
    try {
      await context.actions.coin(aid(), choice.count, choice.like);
      mine.coin += choice.count;
      counts.coin += choice.count;
      if (choice.like && !mine.like) {
        mine.like = true;
        counts.like++;
      }
      paint();
      note("\u6295\u5E01\u6210\u529F\uFF0C\u611F\u8C22\u652F\u6301", "success");
    } catch (error) {
      note(failure(error), "error");
    }
  }
  favorite.addEventListener("click", () => void chooseFolders());
  async function chooseFolders() {
    let folders;
    try {
      folders = await context.actions.folders(aid(), context.me);
    } catch (error) {
      note(failure(error), "error");
      return;
    }
    const before = new Set(folders.filter((folder) => folder.faved).map((folder) => folder.id));
    const picked = await (0, import_chunk_4IZY4NFG.videoDialog)({ title: "\u6DFB\u52A0\u5230\u6536\u85CF\u5939", confirm: "\u786E\u5B9A", build: (body) => {
      const list = body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-folders"));
      const boxes = /* @__PURE__ */ new Map();
      const row = (folder) => {
        const label = list.appendChild((0, import_chunk_JEXANQ6S.el)("label", "vl-choice vl-folder"));
        const box = label.appendChild((0, import_chunk_JEXANQ6S.el)("input"));
        box.type = "checkbox";
        box.checked = folder.faved;
        label.append((0, import_chunk_JEXANQ6S.el)("span", "vl-folder-name", folder.title), (0, import_chunk_JEXANQ6S.el)("span", "vl-muted", String(folder.count)));
        boxes.set(folder.id, box);
      };
      folders.forEach(row);
      const create = body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-dialog-row vl-new-folder"));
      const name = create.appendChild((0, import_chunk_JEXANQ6S.el)("input"));
      name.type = "text";
      name.maxLength = 20;
      name.placeholder = "\u65B0\u5EFA\u6536\u85CF\u5939";
      const add2 = create.appendChild((0, import_chunk_JEXANQ6S.el)("button", "atelier-control", "\u65B0\u5EFA"));
      add2.type = "button";
      add2.addEventListener("click", async () => {
        (0, import_chunk_CMSEFQFQ.sound)("click");
        const title = name.value.trim();
        if (!title) {
          name.focus();
          return;
        }
        add2.disabled = true;
        try {
          const id = await context.actions.createFolder(title);
          if (id) {
            row({ id, title, count: 0, faved: true });
            name.value = "";
          }
        } catch (error) {
          note(failure(error), "error");
        } finally {
          add2.disabled = false;
        }
      });
      return () => new Set([...boxes].filter(([, box]) => box.checked).map(([id]) => id));
    } });
    if (!picked) return;
    const add = [...picked].filter((id) => !before.has(id)), remove = [...before].filter((id) => !picked.has(id));
    if (!add.length && !remove.length) return;
    try {
      await context.actions.setFavorites(aid(), add, remove);
      const was = mine.favorite;
      mine.favorite = picked.size > 0;
      counts.favorite += Number(mine.favorite) - Number(was);
      paint();
      note(mine.favorite ? "\u5DF2\u6536\u85CF" : "\u5DF2\u53D6\u6D88\u6536\u85CF", "success");
    } catch (error) {
      note(failure(error), "error");
    }
  }
  share.addEventListener("click", () => {
    const bvid = String(state?.bvid ?? ""), p = Number(state?.p) || 1, page = () => String(state?.pageUrl || (0, import_chunk_JEXANQ6S.videoUrl)(bvid, p));
    const copy = (text2, what) => void navigator.clipboard.writeText(text2).then(() => note(`\u5DF2\u590D\u5236${what}`, "success"), () => note("\u590D\u5236\u5931\u8D25", "error"));
    (0, import_chunk_ZFC6WNI5.openMenu)([
      { label: "\u590D\u5236\u94FE\u63A5", action: () => copy(page(), "\u94FE\u63A5"), bold: true },
      { label: "\u590D\u5236\u5E26\u5F53\u524D\u65F6\u95F4\u7684\u94FE\u63A5", action: () => {
        const time = Math.floor(document.querySelector("#bilibili-player video")?.currentTime ?? 0);
        const url = new URL(page());
        if (time > 0) url.searchParams.set("t", String(time));
        copy(url.href, time > 0 ? `\u94FE\u63A5\uFF08\u4ECE ${Math.floor(time / 60)}:${String(time % 60).padStart(2, "0")} \u5F00\u59CB\uFF09` : "\u94FE\u63A5");
      } },
      { label: "\u590D\u5236 BV \u53F7", disabled: !bvid, action: () => copy(bvid, " BV \u53F7") }
    ], share);
  });
  later.addEventListener("click", async () => {
    try {
      await context.actions.watchLater(aid());
      note("\u5DF2\u6DFB\u52A0\u5230\u7A0D\u540E\u518D\u770B", "success");
    } catch (error) {
      note(failure(error), "error");
    }
  });
  return {
    element: win.root,
    render(next) {
      const bangumi = next.kind === "bangumi", key = (value) => value ? value.kind === "bangumi" ? `ep${value.epId}` : value.bvid : "";
      const switched = key(next) !== key(state);
      state = next;
      const video = next.videoData ?? {}, stat = video.stat ?? {};
      if (switched) {
        generation++;
        mine = { like: false, coin: 0, favorite: false };
        const own = next.bangumi?.mine;
        if (own) mine = { like: !!Number(own.like), coin: Number(own.coin_number) || 0, favorite: !!Number(own.favorite) };
        else void loadMine(generation);
      }
      counts = { like: Number(stat.like) || 0, coin: Number(stat.coin) || 0, favorite: Number(stat.favorite) || 0, share: Number(stat.share) || 0 };
      win.title.textContent = bangumi ? "\u8BC4\u8BBA" : "\u7B80\u4ECB\u4E0E\u8BC4\u8BBA";
      win.root.setAttribute("aria-label", win.title.textContent);
      desc.hidden = bangumi;
      paint();
      if (!bangumi) {
        renderDesc(video);
        renderTags(Array.isArray(next.tags) ? next.tags : []);
      }
      if (switched) {
        area?.dispose();
        const made = (0, import_chunk_4IZY4NFG.createCommentArea)({
          api: context.interactions,
          me: context.me,
          owner: String(video.owner?.mid ?? ""),
          oid: String(next.aid),
          type: 1,
          page: String(next.pageUrl || (0, import_chunk_JEXANQ6S.videoUrl)(String(next.bvid))),
          blocking: import_chunk_ZFC6WNI5.config.blocker.enabled,
          onCount: () => {
          },
          onBlocked: context.rescan,
          seek: (seconds) => context.bridge.seek(seconds)
        });
        comments.replaceChildren(made.element);
        area = made;
      }
    }
  };
}
var coverUrl = (pic) => String(pic ?? "").replace(/@[^/]*$/, "").replace(/^(?:https?:)?\/\//, "https://");
function createCover() {
  const cover = (0, import_chunk_JEXANQ6S.el)("div", "vl-cover");
  cover.setAttribute("aria-hidden", "true");
  cover.setAttribute("data-bili-blocker-ui", "true");
  const image2 = cover.appendChild((0, import_chunk_JEXANQ6S.el)("img"));
  image2.alt = "";
  image2.referrerPolicy = "no-referrer";
  image2.decoding = "async";
  let played = false, src = "";
  const paint = () => {
    cover.hidden = played || !src || !(0, import_chunk_VIAU2V6H.videoCoverEnabled)();
  };
  const gone = () => {
    if (!played) {
      played = true;
      paint();
    }
  };
  window.addEventListener(import_chunk_VIAU2V6H.videoCoverChanged, paint);
  (0, import_chunk_CMSEFQFQ.relayRemoteChanges)(import_chunk_VIAU2V6H.coverKey, import_chunk_VIAU2V6H.videoCoverChanged);
  document.addEventListener("pointerdown", (event) => {
    if (event.button === 0 && event.target?.closest?.(".bpx-player-video-area .bpx-player-video-perch")) gone();
  }, true);
  document.addEventListener("playing", (event) => {
    if (event.target?.closest?.(".bpx-player-video-area")) gone();
  }, true);
  return {
    element: cover,
    render(state) {
      const next = coverUrl(state?.videoData?.pic);
      if (next !== src) {
        src = next;
        if (src) image2.src = src;
        else image2.removeAttribute("src");
      }
      paint();
    },
    playback(state) {
      if (!state.paused && state.time > 0) gone();
    },
    place() {
      const area = document.querySelector(".bpx-player-video-area");
      const after = area?.querySelector(":scope > .bpx-player-video-poster") ?? area?.querySelector(":scope > .bpx-player-video-perch");
      if (after && after.nextElementSibling !== cover) after.after(cover);
    }
  };
}
var stem = (state) => state?.kind === "bangumi" ? `ep${state.epId}` : `${state?.bvid || "video"}${(state?.videoData?.pages?.length ?? 0) > 1 ? `_P${Number(state.p) || 1}` : ""}`;
var fileClock = (seconds) => {
  const total = Math.floor(seconds);
  return [total / 3600, total % 3600 / 60, total % 60].map((value) => String(Math.floor(value)).padStart(2, "0")).join("-");
};
async function captureFrame() {
  const video = document.querySelector(".bpx-player-video-area video");
  if (!video?.videoWidth) throw new Error("\u753B\u9762\u8FD8\u6CA1\u6709\u52A0\u8F7D\u51FA\u6765");
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("\u8FD9\u4E2A\u89C6\u9891\u4E0D\u80FD\u622A\u53D6\u753B\u9762");
  try {
    context.drawImage(video, 0, 0);
    if (video.mediaKeys) {
      const probe = document.createElement("canvas");
      probe.width = 16;
      probe.height = 9;
      const small = probe.getContext("2d");
      small.drawImage(canvas, 0, 0, 16, 9);
      if (small.getImageData(0, 0, 16, 9).data.every((value, index) => index % 4 === 3 || value < 16)) throw new Error("protected");
    }
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("empty");
    return { blob, seconds: video.currentTime };
  } catch {
    throw new Error("\u8FD9\u4E2A\u89C6\u9891\u4E0D\u80FD\u622A\u53D6\u753B\u9762");
  }
}
function createPlayerWindow() {
  const win = (0, import_chunk_JEXANQ6S.xpWindow)({ className: "vl-player-window", icon: (0, import_chunk_A4RQWBVQ.shellIcon)(224, 16), title: "", label: "\u64AD\u653E\u5668" });
  win.root.classList.remove("xp-window");
  win.body.hidden = true;
  const viewedLabel = win.caption.appendChild((0, import_chunk_JEXANQ6S.el)("label", "vl-caption-check"));
  const check2 = viewedLabel.appendChild((0, import_chunk_JEXANQ6S.el)("input", "xp-check"));
  check2.type = "checkbox";
  const viewedText = viewedLabel.appendChild((0, import_chunk_JEXANQ6S.el)("span"));
  const webFull = (0, import_chunk_JEXANQ6S.captionButton)(win.caption, "maximize", "\u7F51\u9875\u5168\u5C4F", () => {
    (0, import_chunk_CMSEFQFQ.sound)(webFull.dataset.kind === "maximize" ? "maximize" : "restore");
    document.querySelector(".bpx-player-ctrl-web")?.click();
  });
  const frame2 = win.root.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-window vl-player-frame"));
  frame2.setAttribute("aria-hidden", "true");
  const status = (0, import_chunk_JEXANQ6S.el)("div", "xp-status vl-player-status");
  status.setAttribute("data-bili-blocker-ui", "true");
  status.setAttribute("role", "status");
  status.setAttribute("aria-label", "\u64AD\u653E\u5668\u72B6\u6001\u680F");
  const pane = (className = "") => status.appendChild((0, import_chunk_JEXANQ6S.el)("span", `xp-status-pane ${className}`.trim()));
  const views = pane(), danmaku = pane(), date = pane(), rights = pane();
  pane("vl-status-spring");
  let latest = null;
  const toolsPane = pane("vl-status-tools");
  const tools = toolsPane.appendChild((0, import_chunk_JEXANQ6S.tool)("\u5DE5\u5177", void 0, "\u5C01\u9762\u5927\u56FE\u3001\u5F53\u524D\u5E27\u56FE\u7247\u3001\u6295\u5C4F\u5230\u7535\u89C6"));
  tools.append((0, import_chunk_JEXANQ6S.dropArrow)());
  tools.setAttribute("aria-haspopup", "menu");
  tools.addEventListener("click", () => (0, import_chunk_ZFC6WNI5.openMenu)([
    { label: "\u5C01\u9762\u5927\u56FE\u2026", disabled: !coverUrl(latest?.videoData?.pic), action: showCover },
    { label: "\u5F53\u524D\u5E27\u56FE\u7247\u2026", action: () => void showFrame() },
    { label: "\u6295\u5C4F\u5230\u7535\u89C6\u2026", action: () => {
      (0, import_chunk_CMSEFQFQ.sound)("click");
      window.dispatchEvent(new CustomEvent("atelier-open-cast", { detail: { lunaState: latest } }));
    } }
  ], tools));
  function showCover() {
    const url = coverUrl(latest?.videoData?.pic);
    if (!url) return;
    const type = /.(?:jpe?g|png|webp|gif|avif)$/i.exec(url)?.[0] ?? ".jpg";
    (0, import_chunk_4IZY4NFG.showImageWindow)({
      title: "\u5C01\u9762\u5927\u56FE",
      src: url,
      name: `${stem(latest)}_\u5C01\u9762${type}`,
      save: () => fetch(url, { referrerPolicy: "no-referrer" }).then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.blob();
      })
    });
  }
  async function showFrame() {
    let frame3;
    try {
      frame3 = await captureFrame();
    } catch (error) {
      note(error.message, "error");
      return;
    }
    const url = URL.createObjectURL(frame3.blob), clock = (0, import_chunk_JEXANQ6S.formatDuration)(frame3.seconds);
    (0, import_chunk_4IZY4NFG.showImageWindow)({
      title: `\u5F53\u524D\u5E27 \xB7 ${clock}`,
      src: url,
      name: `${stem(latest)}_${fileClock(frame3.seconds)}.png`,
      save: async () => frame3.blob,
      dispose: () => URL.revokeObjectURL(url)
    });
  }
  const grip = status.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-status-grip"));
  grip.setAttribute("aria-hidden", "true");
  let viewedId = "", videoLocTicket = 0, currentLocBvid = "", currentLoc = "";
  const paintDate = (pubdate, loc = "") => {
    date.replaceChildren();
    const formatted = (0, import_chunk_JEXANQ6S.formatDate)(pubdate);
    if (formatted) date.append(formatted);
    if (loc) date.append((0, import_chunk_JEXANQ6S.el)("span", "atelier-ip-location", (formatted ? " \xB7 " : "") + loc));
  };
  const refreshVideoLocation = () => {
    if (!latest) return;
    const video = latest.videoData ?? {};
    const bvid = latest.kind === "bangumi" ? "" : String(latest.bvid ?? video.bvid ?? "");
    if (!bvid || currentLoc) return;
    const ticket = ++videoLocTicket, snapshot = latest;
    void (0, import_chunk_V6NA6H3M.readVideoIpLocation)(bvid).then((loc) => {
      if (ticket === videoLocTicket && latest === snapshot && loc) {
        currentLoc = loc;
        paintDate(video.pubdate, loc);
      }
    });
  };
  const paintViewed = () => {
    check2.checked = !!viewedId && (0, import_chunk_ZFC6WNI5.isViewedVideo)(viewedId);
    check2.disabled = !viewedId;
    check2.title = check2.checked ? "\u5DF2\u770B" : "\u672A\u770B";
  };
  check2.addEventListener("change", () => {
    if (viewedId) {
      (0, import_chunk_ZFC6WNI5.setViewedVideo)(viewedId, check2.checked);
      (0, import_chunk_CMSEFQFQ.sound)("click");
    }
  });
  window.addEventListener(import_chunk_ZFC6WNI5.viewedMarksChanged, paintViewed);
  window.addEventListener(import_chunk_CMSEFQFQ.interfaceChanged, refreshVideoLocation);
  return {
    element: win.root,
    status,
    grip,
    render(state) {
      latest = state;
      const video = state.videoData ?? {}, stat = video.stat ?? {};
      const nextBvid = state.kind === "bangumi" ? "" : String(state.bvid ?? video.bvid ?? "");
      if (nextBvid !== currentLocBvid) {
        currentLocBvid = nextBvid;
        currentLoc = "";
      }
      win.title.textContent = String(video.title ?? "");
      win.root.title = String(video.title ?? "");
      views.textContent = `\u64AD\u653E ${(0, import_chunk_V6NA6H3M.formatCount)(stat.view) || 0}`;
      danmaku.textContent = `\u5F39\u5E55 ${(0, import_chunk_V6NA6H3M.formatCount)(stat.danmaku) || 0}`;
      paintDate(video.pubdate, currentLoc);
      refreshVideoLocation();
      rights.textContent = Number(video.copyright) === 1 ? "\u672A\u7ECF\u4F5C\u8005\u6388\u6743\uFF0C\u7981\u6B62\u8F6C\u8F7D" : "";
      const parts = Array.isArray(video.pages) ? video.pages.length : 0, p = Number(state.p) || 1;
      viewedId = state.viewedId ?? (0, import_chunk_AKDU5LI7.viewedIdFromBvid)(String(state.bvid ?? ""), parts > 1 ? p : void 0) ?? "";
      viewedLabel.dataset.viewedId = viewedId;
      viewedText.textContent = parts > 1 ? `P${p} \u5DF2\u770B` : "\u5DF2\u770B";
      check2.setAttribute("aria-label", viewedText.textContent);
      paintViewed();
    },
    setWebFull(on3) {
      webFull.dataset.kind = on3 ? "restore" : "maximize";
      webFull.title = on3 ? "\u9000\u51FA\u7F51\u9875\u5168\u5C4F" : "\u7F51\u9875\u5168\u5C4F";
      webFull.setAttribute("aria-label", webFull.title);
    }
  };
}
function createPodWindow(context) {
  const win = (0, import_chunk_JEXANQ6S.xpWindow)({ className: "vl-small vl-pod-window", icon: (0, import_chunk_A4RQWBVQ.shellIcon)(4, 16), title: "\u89C6\u9891\u9009\u96C6" });
  (0, import_chunk_JEXANQ6S.foldable)(win, "pod");
  const top = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-pod-top"));
  const progress = top.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-muted"));
  const subscribe = top.appendChild((0, import_chunk_JEXANQ6S.xpButton)("\u8BA2\u9605\u5408\u96C6", () => void toggleSubscribe()));
  const tabs = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-tabs vl-pod-tabs"));
  tabs.setAttribute("role", "tablist");
  const panel = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-tabpanel vl-pod-panel"));
  const list = panel.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-listview vl-pod-list"));
  const head = list.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-lv-head"));
  for (const label of ["#", "\u6807\u9898", "\u65F6\u957F", "\u5DF2\u770B"]) head.append((0, import_chunk_JEXANQ6S.el)("span", "vl-lv-col", label));
  const rows = list.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-lv-rows"));
  rows.setAttribute("role", "list");
  let state = null, season = null, section = 0, subscribed = false, lastKey = "";
  const sections = () => Array.isArray(season?.sections) ? season.sections.filter((part) => Array.isArray(part?.episodes) && part.episodes.length) : [];
  async function toggleSubscribe() {
    if (!season?.id) return;
    const on3 = !subscribed;
    subscribe.disabled = true;
    try {
      await context.actions.season(Number(season.id), on3);
      subscribed = on3;
      paintSubscribe();
      note(on3 ? "\u5DF2\u8BA2\u9605\u5408\u96C6" : "\u5DF2\u53D6\u6D88\u8BA2\u9605", "success");
    } catch (error) {
      note(failure(error), "error");
    } finally {
      subscribe.disabled = !context.me;
    }
  }
  const paintSubscribe = () => {
    subscribe.textContent = subscribed ? "\u5DF2\u8BA2\u9605" : "\u8BA2\u9605\u5408\u96C6";
    subscribe.setAttribute("aria-pressed", String(subscribed));
    if (!context.me) {
      subscribe.disabled = true;
      subscribe.title = guestTitle;
    }
  };
  function collect() {
    const video = state.videoData ?? {}, bvid = String(state.bvid ?? ""), p = Number(state.p) || 1;
    const pages = Array.isArray(video.pages) ? video.pages : [];
    const partRows = (sub) => pages.map((page) => ({
      key: `p${page.page}`,
      index: sub ? `P${page.page}` : String(page.page),
      title: String(page.part ?? `P${page.page}`),
      duration: Number(page.duration) || 0,
      viewedId: (0, import_chunk_AKDU5LI7.viewedIdFromBvid)(bvid, Number(page.page)),
      current: Number(page.page) === p,
      sub,
      aid: Number(state.aid),
      target: { aid: Number(state.aid), bvid, cid: Number(page.cid), p: Number(page.page) }
    }));
    if (!season) return partRows(false);
    const episodes = sections()[section]?.episodes ?? [];
    return episodes.flatMap((episode, index) => {
      const current = episode.bvid === bvid;
      const row = {
        key: String(episode.bvid),
        index: String(index + 1),
        title: String(episode.title ?? episode.arc?.title ?? ""),
        duration: Number(episode.arc?.duration ?? episode.page?.duration) || 0,
        viewedId: (0, import_chunk_AKDU5LI7.viewedIdFromBvid)(String(episode.bvid)),
        current,
        aid: Number(episode.aid),
        target: { aid: Number(episode.aid), bvid: String(episode.bvid), cid: Number(episode.cid) }
      };
      return current && pages.length > 1 ? [row, ...partRows(true)] : [row];
    });
  }
  function draw() {
    const items = collect(), fresh = items.map((item) => item.key).join() + state.bvid + state.p;
    rows.replaceChildren(...items.map((item) => {
      const row = (0, import_chunk_JEXANQ6S.el)("a", "vl-lv-row");
      row.href = (0, import_chunk_JEXANQ6S.videoUrl)(item.target.bvid, item.target.p);
      row.setAttribute("role", "listitem");
      if (item.current) {
        row.dataset.current = "";
        row.setAttribute("aria-current", "true");
      }
      if (item.sub) row.dataset.sub = "";
      const viewed = !!item.viewedId && (0, import_chunk_ZFC6WNI5.isViewedVideo)(item.viewedId);
      if (viewed && !item.current) row.dataset.viewed = "";
      row.append((0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-num", item.index), (0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-ellipsis", item.title), (0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-num", (0, import_chunk_JEXANQ6S.formatDuration)(item.duration)));
      const check2 = row.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-check")).appendChild((0, import_chunk_JEXANQ6S.el)("input", "xp-check"));
      check2.type = "checkbox";
      check2.checked = viewed;
      check2.disabled = !item.viewedId;
      check2.title = viewed ? "\u5DF2\u770B" : "\u672A\u770B";
      check2.setAttribute("aria-label", `${item.title} \u5DF2\u770B`);
      check2.addEventListener("click", (event) => event.stopPropagation());
      check2.addEventListener("change", () => {
        (0, import_chunk_ZFC6WNI5.setViewedVideo)(item.viewedId, check2.checked);
        (0, import_chunk_CMSEFQFQ.sound)("click");
      });
      row.title = item.title;
      row.addEventListener("click", (event) => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (!item.current) context.open({ ...item.target, spm: season ? "333.788.videopod.sections" : "333.788.videopod.episodes" });
      });
      row.addEventListener("contextmenu", (event) => {
        if (event.shiftKey) return;
        event.preventDefault();
        const url = (0, import_chunk_JEXANQ6S.videoUrl)(item.target.bvid, item.target.p), seen = !!item.viewedId && (0, import_chunk_ZFC6WNI5.isViewedVideo)(item.viewedId);
        (0, import_chunk_ZFC6WNI5.openMenu)([
          { label: "\u5728\u65B0\u6807\u7B7E\u9875\u4E2D\u6253\u5F00", bold: true, action: () => {
            window.open(url, "_blank", "noopener");
          } },
          { label: "\u590D\u5236\u94FE\u63A5", action: () => void navigator.clipboard.writeText(url).then(() => note("\u5DF2\u590D\u5236\u94FE\u63A5", "success")) },
          "separator",
          { label: "\u6DFB\u52A0\u5230\u7A0D\u540E\u518D\u770B", disabled: !context.me || !item.aid, title: context.me ? "" : guestTitle, action: async () => {
            try {
              await context.actions.watchLater(item.aid);
              note("\u5DF2\u6DFB\u52A0\u5230\u7A0D\u540E\u518D\u770B", "success");
            } catch (error) {
              note(failure(error), "error");
            }
          } },
          { label: seen ? "\u6807\u8BB0\u4E3A\u672A\u770B" : "\u6807\u8BB0\u4E3A\u5DF2\u770B", disabled: !item.viewedId, action: () => {
            (0, import_chunk_ZFC6WNI5.setViewedVideo)(item.viewedId, !seen);
          } }
        ], { x: event.clientX, y: event.clientY });
      });
      return row;
    }));
    if (fresh !== lastKey) {
      lastKey = fresh;
      const current = rows.querySelector("[data-current]");
      if (current) rows.scrollTop = Math.max(0, current.offsetTop - rows.clientHeight / 2 + current.offsetHeight / 2);
    }
  }
  function drawTabs() {
    const parts = sections();
    tabs.hidden = parts.length < 2;
    tabs.replaceChildren(...parts.map((part, index) => {
      const tab = (0, import_chunk_JEXANQ6S.el)("button", "xp-tab", String(part.title || `\u7B2C ${index + 1} \u8282`));
      tab.type = "button";
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(index === section));
      tab.addEventListener("click", () => {
        if (index !== section) {
          section = index;
          (0, import_chunk_CMSEFQFQ.sound)("folder");
          drawTabs();
          draw();
        }
      });
      return tab;
    }));
  }
  window.addEventListener(import_chunk_ZFC6WNI5.viewedMarksChanged, () => {
    if (state) draw();
  });
  return {
    element: win.root,
    render(next) {
      const video = next.videoData ?? {}, pages = Array.isArray(video.pages) ? video.pages : [];
      const nextSeason = video.ugc_season && Array.isArray(video.ugc_season.sections) ? video.ugc_season : null;
      win.root.hidden = !!next.list || !nextSeason && pages.length < 2;
      const switched = next.bvid !== state?.bvid || nextSeason?.id !== season?.id;
      state = next;
      season = nextSeason;
      if (win.root.hidden) return;
      if (season) {
        if (switched) section = Math.max(0, sections().findIndex((part) => part.episodes.some((episode) => episode.bvid === next.bvid)));
        subscribed = !!next.sectionsFavState;
        const all = sections().flatMap((part) => part.episodes), at = all.findIndex((episode) => episode.bvid === next.bvid);
        win.title.textContent = `\u5408\u96C6 \xB7 ${season.title ?? ""}`;
        progress.textContent = at >= 0 ? `\u7B2C ${at + 1} / ${all.length} \u4E2A\u89C6\u9891` : `\u5171 ${all.length} \u4E2A\u89C6\u9891`;
        subscribe.hidden = false;
        paintSubscribe();
      } else {
        win.title.textContent = "\u89C6\u9891\u9009\u96C6";
        progress.textContent = `\u7B2C ${Number(next.p) || 1} / ${pages.length} P`;
        subscribe.hidden = true;
      }
      drawTabs();
      draw();
    }
  };
}
var watchLater = 2;
var favorites = 3;
var ugc = 2;
var ogv = 24;
var iconFor = (type) => type === watchLater ? 21 : type === favorites ? 44 : 4;
var https = (url) => {
  const value = url.startsWith("//") ? "https:" + url : url;
  return /^https?:\/\//.test(value) ? value : "";
};
function listUrl(item, p) {
  const url = new URL(location.pathname, location.origin), sid = new URLSearchParams(location.search).get("sid");
  if (sid) url.searchParams.set("sid", sid);
  url.searchParams.set("oid", String(item.aid));
  url.searchParams.set("bvid", item.bvid);
  if (p && p > 1) url.searchParams.set("p", String(p));
  return url.href;
}
function createListWindow(context) {
  const win = (0, import_chunk_JEXANQ6S.xpWindow)({ className: "vl-small vl-list-window", icon: (0, import_chunk_A4RQWBVQ.shellIcon)(4, 16), title: "\u64AD\u653E\u5217\u8868" });
  (0, import_chunk_JEXANQ6S.foldable)(win, "list");
  const tools = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-list-tools"));
  const order = tools.appendChild((0, import_chunk_JEXANQ6S.tool)("\u987A\u5E8F\u64AD\u653E", void 0, "\u64AD\u653E\u65B9\u5F0F"));
  order.append((0, import_chunk_JEXANQ6S.dropArrow)());
  tools.append((0, import_chunk_JEXANQ6S.el)("span", "vl-list-spacer"));
  const fav = tools.appendChild((0, import_chunk_JEXANQ6S.xpButton)("\u6536\u85CF\u6B64\u5217\u8868", () => toggleFav()));
  const manage = tools.appendChild((0, import_chunk_JEXANQ6S.el)("a", "xp-button vl-list-manage", "\u7BA1\u7406\u2026"));
  manage.target = "_blank";
  manage.rel = "noopener noreferrer";
  const view = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-listview vl-list-view"));
  const head = view.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-lv-head"));
  for (const label of ["#", "\u6807\u9898", "\u65F6\u957F", "\u64AD\u653E", "\u72B6\u6001"]) head.append((0, import_chunk_JEXANQ6S.el)("span", "vl-lv-col", label));
  const rows = view.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-lv-rows"));
  rows.setAttribute("role", "list");
  const status = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-status vl-list-status"));
  const position = status.appendChild((0, import_chunk_JEXANQ6S.el)("span", "xp-status-pane"));
  const owner = status.appendChild((0, import_chunk_JEXANQ6S.el)("span", "xp-status-pane"));
  let state = null, list = null, icon = -1, lastKey = "", loading = false;
  const expanded = /* @__PURE__ */ new Map();
  const tried = /* @__PURE__ */ new Set();
  let confirming = "", confirmTimer = 0;
  const command = (next) => context.bridge.list(next);
  order.addEventListener("click", () => {
    if (!list) return;
    const choose = (next) => () => void command(next);
    (0, import_chunk_ZFC6WNI5.openMenu)([
      { label: "\u987A\u5E8F\u64AD\u653E", radio: true, checked: !list.reverse, action: choose({ op: "order", value: false }) },
      { label: "\u5012\u5E8F\u64AD\u653E", radio: true, checked: list.reverse, action: choose({ op: "order", value: true }) },
      ...list.allowRandom ? [
        "separator",
        { label: "\u5217\u8868\u5FAA\u73AF", radio: true, checked: !list.random, action: choose({ op: "mode", value: true }) },
        { label: "\u968F\u673A\u64AD\u653E", radio: true, checked: list.random, action: choose({ op: "mode", value: false }) }
      ] : []
    ], order);
  });
  function toggleFav() {
    if (!list) return;
    const run = async () => {
      const was = !!list?.faved;
      fav.disabled = true;
      const ok2 = await command({ op: "fav" });
      fav.disabled = false;
      if (ok2) {
        note(was ? "\u5DF2\u53D6\u6D88\u6536\u85CF" : "\u5DF2\u6536\u85CF\u6B64\u5217\u8868", "success");
      } else {
        note(was ? "\u53D6\u6D88\u6536\u85CF\u5931\u8D25" : "\u6536\u85CF\u5931\u8D25", "error");
      }
    };
    if (list.faved) (0, import_chunk_ZFC6WNI5.openMenu)([{ label: "\u53D6\u6D88\u6536\u85CF", action: () => void run() }], fav);
    else void run();
  }
  const removable = (item) => !!list && (list.type === watchLater || list.isOwner && list.type === favorites && (item.attr & 1) !== 0);
  const removeLabel = () => list?.type === watchLater ? "\u4ECE\u7A0D\u540E\u518D\u770B\u4E2D\u79FB\u9664" : "\u4ECE\u6536\u85CF\u5939\u4E2D\u79FB\u9664";
  async function remove(item) {
    const ok2 = await command({ op: "remove", key: item.key });
    if (ok2) {
      note(list?.type === watchLater ? "\u5DF2\u4ECE\u7A0D\u540E\u518D\u770B\u4E2D\u79FB\u9664" : "\u5DF2\u4ECE\u6536\u85CF\u5939\u4E2D\u79FB\u9664", "success");
    } else {
      note("\u79FB\u9664\u5931\u8D25", "error");
    }
  }
  function removeButton(item) {
    const button2 = (0, import_chunk_JEXANQ6S.tool)(confirming === item.key ? "\u786E\u8BA4\uFF1F" : "\u79FB\u9664");
    button2.classList.add("vl-row-remove");
    if (confirming === item.key) button2.dataset.confirm = "";
    if (list?.random) {
      button2.disabled = true;
      button2.title = "\u968F\u673A\u64AD\u653E\u65F6\u4E0D\u80FD\u79FB\u9664";
    }
    button2.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      window.clearTimeout(confirmTimer);
      if (confirming !== item.key) {
        confirming = item.key;
        (0, import_chunk_CMSEFQFQ.sound)("select");
        draw();
        confirmTimer = window.setTimeout(() => {
          confirming = "";
          draw();
        }, 2500);
        return;
      }
      confirming = "";
      draw();
      void remove(item);
    });
    return button2;
  }
  function row(item, page, current, open) {
    const invalid = (item.attr & 1) !== 0, playable = !invalid && !!item.bvid && (item.type === ugc || item.type === ogv);
    const multi = item.pages.length > 1, p = page?.p;
    const node = (0, import_chunk_JEXANQ6S.el)("a", "vl-lv-row");
    node.dataset.rowKey = item.key + (page ? `#${page.p}` : "");
    node.setAttribute("role", "listitem");
    const url = playable ? listUrl(item, p) : "";
    if (url) node.href = url;
    if (current) {
      node.dataset.current = "";
      node.setAttribute("aria-current", "true");
    }
    if (page) node.dataset.sub = "";
    if (invalid) node.dataset.invalid = "";
    const viewedId = item.bvid ? (0, import_chunk_AKDU5LI7.viewedIdFromBvid)(item.bvid, page && multi ? page.p : void 0) : "";
    const viewed = !!viewedId && (0, import_chunk_ZFC6WNI5.isViewedVideo)(viewedId);
    if (viewed && !current) node.dataset.viewed = "";
    const duration = page ? page.duration : item.pages.reduce((sum, part) => sum + (Number(part.duration) || 0), 0);
    const title = (0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-ellipsis");
    if (multi && !page) {
      const toggle = title.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-tree-toggle"));
      toggle.dataset.open = String(!!open);
      toggle.title = open ? "\u6536\u8D77\u5206 P" : "\u5C55\u5F00\u5206 P";
      toggle.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        expanded.set(item.key, !open);
        (0, import_chunk_CMSEFQFQ.sound)("click");
        draw();
      });
    }
    title.append(page ? String(page.title || `P${page.p}`) : item.title);
    node.append(
      (0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-num", page ? `P${page.p}` : String((Number(item.index) || 0) + 1)),
      title,
      (0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-num", duration ? (0, import_chunk_JEXANQ6S.formatDuration)(duration) : ""),
      (0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-num", page ? "" : item.view || "")
    );
    const mark = node.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-check"));
    if (invalid) mark.textContent = "\u5DF2\u5931\u6548";
    else {
      const check2 = mark.appendChild((0, import_chunk_JEXANQ6S.el)("input", "xp-check"));
      check2.type = "checkbox";
      check2.checked = viewed;
      check2.disabled = !viewedId;
      check2.title = viewed ? "\u5DF2\u770B" : "\u672A\u770B";
      check2.setAttribute("aria-label", `${page?.title || item.title} \u5DF2\u770B`);
      check2.addEventListener("click", (event) => event.stopPropagation());
      check2.addEventListener("change", () => {
        (0, import_chunk_ZFC6WNI5.setViewedVideo)(viewedId, check2.checked);
        (0, import_chunk_CMSEFQFQ.sound)("click");
      });
    }
    if (!page && removable(item)) node.append(removeButton(item));
    node.title = page?.title || item.title;
    node.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (!playable) {
        if (!invalid) note("\u6682\u65F6\u4E0D\u652F\u6301\u5728\u7F51\u9875\u7684\u64AD\u653E\u5217\u8868\u91CC\u64AD\u653E\u8FD9\u4E00\u9879");
        return;
      }
      if (multi && !page && item.bvid === state.bvid) {
        expanded.set(item.key, !open);
        (0, import_chunk_CMSEFQFQ.sound)("click");
        draw();
        return;
      }
      if (current) return;
      context.open({ aid: item.aid, bvid: item.bvid, cid: page?.cid ?? item.cid, p: p ?? 1, type: item.type, episodeId: item.episodeId, seasonId: item.seasonId, url });
    });
    node.addEventListener("contextmenu", (event) => {
      if (event.shiftKey) return;
      event.preventDefault();
      const seen = !!viewedId && (0, import_chunk_ZFC6WNI5.isViewedVideo)(viewedId), random = !!list?.random;
      (0, import_chunk_ZFC6WNI5.openMenu)([
        { label: "\u5728\u65B0\u6807\u7B7E\u9875\u4E2D\u6253\u5F00", bold: true, disabled: !url, action: () => {
          window.open(url, "_blank", "noopener");
        } },
        { label: "\u590D\u5236\u94FE\u63A5", disabled: !url, action: () => void navigator.clipboard.writeText(url).then(() => note("\u5DF2\u590D\u5236\u94FE\u63A5", "success")) },
        "separator",
        ...list?.type === watchLater ? [] : [{ label: "\u6DFB\u52A0\u5230\u7A0D\u540E\u518D\u770B", disabled: !context.me || !item.aid || invalid, title: context.me ? "" : guestTitle, action: async () => {
          try {
            await context.actions.watchLater(item.aid);
            note("\u5DF2\u6DFB\u52A0\u5230\u7A0D\u540E\u518D\u770B", "success");
          } catch (error) {
            note(failure(error), "error");
          }
        } }],
        { label: seen ? "\u6807\u8BB0\u4E3A\u672A\u770B" : "\u6807\u8BB0\u4E3A\u5DF2\u770B", disabled: !viewedId, action: () => {
          (0, import_chunk_ZFC6WNI5.setViewedVideo)(viewedId, !seen);
        } },
        ...!page && removable(item) ? ["separator", { label: removeLabel(), disabled: random, title: random ? "\u968F\u673A\u64AD\u653E\u65F6\u4E0D\u80FD\u79FB\u9664" : "", action: () => void remove(item) }] : []
      ], { x: event.clientX, y: event.clientY });
    });
    return node;
  }
  function draw() {
    if (!list || !state) return;
    const bvid = String(state.bvid ?? ""), p = Number(state.p) || 1;
    const top = [...rows.children].find((node) => node.offsetTop + node.offsetHeight > rows.scrollTop);
    const anchor = top?.dataset.rowKey, offset = top ? rows.scrollTop - top.offsetTop : 0;
    rows.replaceChildren(...list.items.flatMap((item) => {
      const current = item.bvid === bvid, open = item.pages.length > 1 && (expanded.get(item.key) ?? current);
      const parent = row(item, void 0, current && !open, open);
      return open ? [parent, ...item.pages.map((page) => row(item, page, current && page.p === p))] : [parent];
    }));
    if (!list.items.length) rows.append((0, import_chunk_JEXANQ6S.el)("p", "vl-empty vl-muted", "\u5217\u8868\u662F\u7A7A\u7684"));
    const fresh = `${list.type}:${list.id}:${bvid}:${p}`;
    if (fresh !== lastKey) {
      lastKey = fresh;
      const current = rows.querySelector("[data-current]");
      if (current) rows.scrollTop = Math.max(0, current.offsetTop - rows.clientHeight / 2 + current.offsetHeight / 2);
    } else if (anchor) {
      const again = [...rows.children].find((node) => node.dataset.rowKey === anchor);
      if (again) rows.scrollTop = again.offsetTop + offset;
    }
  }
  async function more(ahead) {
    if (loading) return;
    loading = true;
    try {
      await command({ op: "more", ahead });
    } finally {
      loading = false;
    }
  }
  rows.addEventListener("scroll", () => {
    if (!list || loading) return;
    if (rows.scrollTop <= 30 && !list.head) void more(true);
    else if (rows.scrollTop + rows.clientHeight >= rows.scrollHeight - 30 && !list.tail) void more(false);
  }, { passive: true });
  function loadAround() {
    if (!list || loading) return;
    const at = list.items.findIndex((item) => item.bvid === state.bvid), size = list.items.length;
    if (at < 0) return;
    const ends = [[false, at >= size - 3 && !list.tail], [true, at <= 2 && !list.head]];
    for (const [ahead, wanted] of ends) {
      const key = `${state.bvid}|${ahead}|${size}`;
      if (!wanted || tried.has(key)) continue;
      tried.add(key);
      void more(ahead);
      return;
    }
  }
  function paintTools() {
    if (!list) return;
    order.querySelector(".vl-tool-label").textContent = list.random ? "\u968F\u673A\u64AD\u653E" : list.reverse ? "\u5012\u5E8F\u64AD\u653E" : "\u987A\u5E8F\u64AD\u653E";
    fav.hidden = !list.canFav;
    fav.replaceChildren(list.faved ? "\u5DF2\u6536\u85CF" : "\u6536\u85CF\u6B64\u5217\u8868");
    if (list.faved) fav.append((0, import_chunk_JEXANQ6S.dropArrow)());
    fav.setAttribute("aria-pressed", String(list.faved));
    const manageUrl = https(list.manage || "");
    manage.hidden = !manageUrl;
    if (manageUrl) manage.href = manageUrl;
  }
  function paintStatus() {
    if (!list) return;
    position.textContent = list.count > 0 ? `\u7B2C ${list.count} \u4E2A\uFF0C\u5171 ${list.total} \u4E2A` : `\u5171 ${list.total} \u4E2A`;
    const href = https(list.ownerLink || "");
    owner.replaceChildren();
    if (href) {
      const anchor = owner.appendChild((0, import_chunk_JEXANQ6S.el)("a", "vl-link", list.owner || ""));
      anchor.href = href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    } else owner.textContent = list.owner || "";
  }
  window.addEventListener(import_chunk_ZFC6WNI5.viewedMarksChanged, () => draw());
  return {
    element: win.root,
    render(next) {
      state = next;
      list = next.list ?? null;
      win.root.hidden = !list;
      if (!list) return;
      win.title.textContent = list.title || "\u64AD\u653E\u5217\u8868";
      win.root.setAttribute("aria-label", win.title.textContent);
      if (icon !== list.type) {
        icon = list.type;
        win.icon.replaceChildren((0, import_chunk_A4RQWBVQ.shellIcon)(iconFor(list.type), 16));
      }
      paintTools();
      paintStatus();
      draw();
      loadAround();
    }
  };
}
var episodeId = (episode) => Number(episode?.ep_id ?? episode?.id) || 0;
var bangumiUrl = (path) => `https://www.bilibili.com/bangumi/play/${path}`;
var bangumiViewedId = (kind, id) => {
  const value = `${kind}${id}`;
  return (0, import_chunk_AKDU5LI7.isViewedId)(value) ? value : "";
};
function episodeTitle(episode) {
  if (!episode) return "";
  if (typeof episode.show_title === "string" && episode.show_title) return episode.show_title;
  const title = String(episode.title ?? ""), long = String(episode.long_title ?? "");
  return [/^\d+$/.test(title) ? `\u7B2C${title}\u8BDD` : title, long].filter(Boolean).join(" ");
}
var followWord = (seasonType) => Number(seasonType) === 1 ? "\u8FFD\u756A" : "\u8FFD\u5267";
function bangumiState(raw, full2) {
  const all = [...Array.isArray(full2?.episodes) ? full2.episodes : [], ...(Array.isArray(full2?.section) ? full2.section : []).flatMap((part) => Array.isArray(part?.episodes) ? part.episodes : [])];
  const episode = all.find((item) => episodeId(item) === raw.epId) ?? null;
  const season = raw.season ?? {}, stat = raw.episode?.stat ?? {};
  const up = Array.isArray(raw.episode?.related_up) ? raw.episode.related_up[0] ?? null : null;
  const name = String(season.season_title || season.title || "");
  const aid = Number(raw.aid) || Number(episode?.aid) || 0, bvid = String(episode?.bvid ?? "");
  return {
    kind: "bangumi",
    epId: raw.epId,
    seasonId: raw.seasonId,
    aid,
    bvid,
    cid: Number(raw.cid) || Number(episode?.cid) || 0,
    p: 1,
    videoData: {
      title: [name, episodeTitle(episode)].filter(Boolean).join(" \xB7 "),
      aid,
      bvid,
      pubdate: episode?.pub_time,
      copyright: 0,
      pages: [],
      // The episode's own cover, else the season's.
      pic: String(episode?.cover || season.cover || ""),
      stat: { view: stat.view, danmaku: stat.dm, like: stat.like, coin: stat.coin, favorite: stat.favorite, share: stat.share },
      owner: { mid: up?.mid }
    },
    tags: [],
    related: [],
    viewedId: bangumiViewedId("ep", raw.epId),
    pageUrl: bangumiUrl(`ep${raw.epId}`),
    // An episode that is not the UP's own work takes one coin, as on Bilibili.
    coinsMost: Number(raw.episode?.user_community?.is_original) === 0 ? 1 : 2,
    bangumi: {
      season,
      full: full2 ?? null,
      fullFailed: full2 === null,
      episode,
      up,
      related: Array.isArray(raw.related) ? raw.related : [],
      rating: raw.rating ?? null,
      mine: raw.episode?.user_community ?? null
    }
  };
}
function startDanmakuFont() {
  const pixel = '"Atelier XP 12"';
  const page = typeof unsafeWindow === "undefined" ? window : unsafeWindow;
  const saved = /* @__PURE__ */ new WeakMap();
  let enabled = false, loaded = false, loading;
  let redraw = 0;
  const sync = () => {
    let engine;
    try {
      engine = page.player?.danmaku?.getDanmakuX?.();
    } catch {
      return;
    }
    if (!engine?.config?.setting || typeof engine.setSetting !== "function") return;
    const config2 = engine.config, setting = config2.setting;
    let previous = saved.get(engine);
    if (enabled && document.documentElement.dataset.atelierVideo === "luna") {
      if (!loaded) return;
      if (!previous) {
        const measure = {};
        if ("fontFamily" in config2) measure.fontFamily = config2.fontFamily;
        if ("bold" in config2) measure.bold = config2.bold;
        previous = { family: setting.fontFamily, measure };
        saved.set(engine, previous);
      }
      if (setting.fontFamily === pixel && config2.fontFamily === pixel && config2.bold === setting.bold) return;
      if (setting.fontFamily !== pixel) previous.family = setting.fontFamily;
      config2.fontFamily = pixel;
      config2.bold = setting.bold;
      engine.setSetting("fontFamily", pixel);
    } else {
      if (!previous) return;
      delete config2.fontFamily;
      delete config2.bold;
      Object.assign(config2, previous.measure);
      engine.setSetting("fontFamily", setting.fontFamily === pixel ? previous.family : setting.fontFamily);
      saved.delete(engine);
    }
    window.clearTimeout(redraw);
    redraw = window.setTimeout(() => {
      if (engine.container.isConnected) engine.seek(engine.currentTime, false);
    }, 16);
  };
  const preference = () => {
    enabled = (0, import_chunk_CMSEFQFQ.readInterfacePrefs)().danmakuFont === "pixel";
    if (enabled && !loading && document.fonts) {
      loading = Promise.all([400, 700].map((weight) => document.fonts.load(`${weight} 24px ${pixel}`))).then((faces) => {
        loaded = faces.every((matches) => matches.length > 0);
        sync();
      }, () => {
      });
    }
    sync();
  };
  preference();
  window.addEventListener(import_chunk_CMSEFQFQ.interfaceChanged, preference);
  return sync;
}
var wheelStep = 100;
var nativeArrowStep = 72;
var holdDelayMs = 300;
var holdIntervalMs = 65;
var scrollIdleMs = 150;
var minThumbHeight = 30;
var scrollbarWidth = 17;
function dispatchWheel(target, deltaY) {
  const Wheel = typeof WheelEvent === "function" ? WheelEvent : Event;
  const event = Wheel === WheelEvent ? new WheelEvent("wheel", { deltaY, deltaMode: 0, bubbles: true, cancelable: true }) : Object.assign(new Event("wheel", { bubbles: true, cancelable: true }), { deltaY, deltaMode: 0 });
  target.dispatchEvent(event);
}
function parseTranslateY(transform) {
  const ty = transform.match(/translateY\(\s*([-\d.]+)px/i);
  if (ty) return parseFloat(ty[1]) || 0;
  const t2 = transform.match(/translate(?:3d)?\(\s*[-\d.]+(?:px)?\s*,\s*([-\d.]+)px/i);
  return t2 ? parseFloat(t2[1]) || 0 : 0;
}
function makeArrowButton(dir, label, onStep) {
  const btn = (0, import_chunk_JEXANQ6S.el)("button", "vl-dm-sb-btn");
  btn.type = "button";
  btn.tabIndex = -1;
  btn.dataset.dir = dir;
  btn.setAttribute("aria-label", label);
  let holdTimer = 0;
  let repeatTimer = 0;
  const stop = () => {
    if (holdTimer) {
      window.clearTimeout(holdTimer);
      holdTimer = 0;
    }
    if (repeatTimer) {
      window.clearInterval(repeatTimer);
      repeatTimer = 0;
    }
    window.removeEventListener("pointerup", stop);
    window.removeEventListener("pointercancel", stop);
    window.removeEventListener("blur", stop);
  };
  btn.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    onStep();
    stop();
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    window.addEventListener("blur", stop);
    holdTimer = window.setTimeout(() => {
      holdTimer = 0;
      repeatTimer = window.setInterval(onStep, holdIntervalMs);
    }, holdDelayMs);
  });
  return btn;
}
function createDanmakuScrollbars() {
  const enhancedBetterScroll = /* @__PURE__ */ new WeakSet();
  const enhancedNative = /* @__PURE__ */ new WeakSet();
  const nativeSyncers = /* @__PURE__ */ new Set();
  let observedBox = null;
  let observer = null;
  let scanFrame = 0;
  let resizeFrame = 0;
  let scrollIdleTimer = 0;
  const markScrolling = (box) => {
    if (!box.hasAttribute("data-vl-dm-scrolling")) box.setAttribute("data-vl-dm-scrolling", "");
    if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer);
    scrollIdleTimer = window.setTimeout(() => {
      scrollIdleTimer = 0;
      box.removeAttribute("data-vl-dm-scrolling");
    }, scrollIdleMs);
  };
  const requestRefresh = () => {
    if (resizeFrame) return;
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = 0;
      window.dispatchEvent(new Event("resize"));
    });
  };
  const attachNative = (box, scroller) => {
    if (enhancedNative.has(scroller)) return;
    const parent = scroller.parentElement;
    if (!parent) return;
    enhancedNative.add(scroller);
    scroller.setAttribute("data-vl-dm-native-sb", "");
    parent.setAttribute("data-vl-dm-sb-host", "");
    const dmWrapHeader = scroller.classList.contains("bpx-player-dm-wrap") || !!scroller.closest(".bpx-player-dm-wrap") ? scroller.closest(".bpx-player-dm")?.querySelector(".bpx-player-dm-function") ?? null : null;
    const rail = (0, import_chunk_JEXANQ6S.el)("div", "vl-dm-sb");
    rail.setAttribute("aria-hidden", "true");
    const up = makeArrowButton("up", "\u5411\u4E0A\u6EDA\u52A8", () => {
      markScrolling(box);
      scroller.scrollTop = Math.max(0, scroller.scrollTop - nativeArrowStep);
    });
    const track = (0, import_chunk_JEXANQ6S.el)("div", "vl-dm-sb-track");
    const thumb2 = track.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-dm-sb-thumb"));
    const down = makeArrowButton("down", "\u5411\u4E0B\u6EDA\u52A8", () => {
      markScrolling(box);
      scroller.scrollTop = Math.min(scroller.scrollHeight - scroller.clientHeight, scroller.scrollTop + nativeArrowStep);
    });
    rail.append(up, track, down);
    parent.append(rail);
    let thumbH = minThumbHeight;
    let thumbTop = 0;
    let trackH = 0;
    let syncFrame = 0;
    let lastActive = null;
    const sync = () => {
      syncFrame = 0;
      if (!scroller.isConnected || !rail.isConnected) {
        nativeSyncers.delete(sync);
        return;
      }
      if (scroller.querySelector(":scope > .bscroll-vertical-scrollbar")) {
        rail.hidden = true;
        scroller.removeAttribute("data-vl-dm-native-sb");
        scroller.removeAttribute("data-vl-dm-native-sb-active");
        return;
      }
      const clientH = scroller.clientHeight;
      const scrollH = scroller.scrollHeight;
      const maxScroll = scrollH - clientH;
      const active = clientH > 0 && maxScroll > 1;
      if (active !== lastActive) {
        lastActive = active;
        rail.hidden = !active;
        scroller.toggleAttribute("data-vl-dm-native-sb-active", active);
        dmWrapHeader?.toggleAttribute("data-vl-dm-sb-pad", active);
      }
      if (!active) return;
      let topPx;
      let leftPx;
      if (scroller.offsetParent === parent) {
        topPx = scroller.offsetTop + scroller.clientTop;
        leftPx = scroller.offsetLeft + scroller.clientLeft + scroller.clientWidth - scrollbarWidth;
      } else {
        const z = (0, import_chunk_CMSEFQFQ.zoomOf)(parent);
        const sRect = scroller.getBoundingClientRect();
        const pRect = parent.getBoundingClientRect();
        topPx = Math.round((sRect.top - pRect.top) / z) + scroller.clientTop;
        leftPx = Math.round((sRect.left - pRect.left) / z) + scroller.clientLeft + scroller.clientWidth - scrollbarWidth;
      }
      const topStr = `${topPx}px`, leftStr = `${leftPx}px`, heightStr = `${clientH}px`;
      if (rail.style.top !== topStr) rail.style.top = topStr;
      if (rail.style.left !== leftStr) rail.style.left = leftStr;
      if (rail.style.height !== heightStr) rail.style.height = heightStr;
      trackH = Math.max(minThumbHeight, clientH - scrollbarWidth * 2);
      thumbH = Math.min(trackH, Math.max(minThumbHeight, Math.round(trackH * (clientH / scrollH))));
      const maxTop = Math.max(0, trackH - thumbH);
      const ratio = maxScroll > 0 ? Math.max(0, Math.min(1, scroller.scrollTop / maxScroll)) : 0;
      thumbTop = Math.round(maxTop * ratio);
      const thumbHStr = `${thumbH}px`;
      const transformStr = `translateY(${thumbTop}px)`;
      if (thumb2.style.height !== thumbHStr) thumb2.style.height = thumbHStr;
      if (thumb2.style.transform !== transformStr) thumb2.style.transform = transformStr;
    };
    const scheduleSync = () => {
      if (!syncFrame) syncFrame = requestAnimationFrame(sync);
    };
    nativeSyncers.add(sync);
    scroller.addEventListener("scroll", () => {
      markScrolling(box);
      scheduleSync();
    }, { passive: true });
    rail.addEventListener("wheel", (event) => {
      event.preventDefault();
      markScrolling(box);
      scroller.scrollTop += event.deltaY;
    }, { passive: false });
    track.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || event.target !== track) return;
      event.preventDefault();
      event.stopPropagation();
      const rect = track.getBoundingClientRect();
      const z = (0, import_chunk_CMSEFQFQ.zoomOf)(track);
      const y = (event.clientY - rect.top) / z;
      const page = Math.max(48, Math.round(scroller.clientHeight * 0.85));
      markScrolling(box);
      scroller.scrollTop += y < thumbTop ? -page : page;
      scheduleSync();
    });
    thumb2.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      event.stopPropagation();
      sync();
      const startY = event.clientY;
      const startTop = thumbTop;
      const z = (0, import_chunk_CMSEFQFQ.zoomOf)(track);
      const maxTop = Math.max(1, trackH - thumbH);
      let latestY = startY;
      let dragFrame = 0;
      thumb2.setAttribute("data-drag", "");
      box.setAttribute("data-vl-dm-dragging", "");
      const applyDrag = () => {
        dragFrame = 0;
        const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
        const nextTop = Math.max(0, Math.min(maxTop, startTop + (latestY - startY) / z));
        thumbTop = Math.round(nextTop);
        thumb2.style.transform = `translateY(${thumbTop}px)`;
        scroller.scrollTop = Math.round(nextTop / maxTop * maxScroll);
      };
      const onMove = (moveEvent) => {
        latestY = moveEvent.clientY;
        if (!dragFrame) dragFrame = requestAnimationFrame(applyDrag);
      };
      const onEnd = () => {
        if (dragFrame) {
          cancelAnimationFrame(dragFrame);
          applyDrag();
        }
        thumb2.removeAttribute("data-drag");
        box.removeAttribute("data-vl-dm-dragging");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onEnd);
        window.removeEventListener("pointercancel", onEnd);
        window.removeEventListener("blur", onEnd);
        scheduleSync();
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", onEnd);
      window.addEventListener("pointercancel", onEnd);
      window.addEventListener("blur", onEnd);
    });
    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(scheduleSync);
      ro.observe(scroller);
      if (scroller.firstElementChild) ro.observe(scroller.firstElementChild);
    }
    sync();
  };
  const attachBetterScroll = (box, host, track) => {
    if (enhancedBetterScroll.has(host)) return;
    enhancedBetterScroll.add(host);
    host.setAttribute("data-vl-dm-sb", "");
    const dmWrapHeader = host.closest(".bpx-player-dm-wrap") ? host.closest(".bpx-player-dm")?.querySelector(".bpx-player-dm-function") ?? null : null;
    let lastHidden = null;
    const syncVisibility = () => {
      const hidden = track.style.display === "none";
      if (hidden === lastHidden) return;
      lastHidden = hidden;
      host.toggleAttribute("data-vl-dm-sb-hidden", hidden);
      dmWrapHeader?.toggleAttribute("data-vl-dm-sb-pad", !hidden);
    };
    syncVisibility();
    let thumbFrame = 0;
    const syncThumb = () => {
      thumbFrame = 0;
      const indicator = track.querySelector(".bscroll-indicator");
      if (!indicator) return;
      const rawH = parseFloat(indicator.style.height) || 0;
      if (rawH > 0 && rawH < minThumbHeight) {
        const trackH = track.clientHeight || 0;
        const maxY = Math.max(1, trackH - rawH);
        const y = parseTranslateY(indicator.style.transform);
        const progress = Math.max(0, Math.min(1, y / maxY));
        const offset = -Math.round((minThumbHeight - rawH) * progress);
        const next = offset ? `${offset}px` : "";
        if (indicator.style.marginTop !== next) indicator.style.marginTop = next;
      } else if (indicator.style.marginTop) {
        indicator.style.marginTop = "";
      }
    };
    const scheduleThumb = () => {
      if (!thumbFrame) thumbFrame = requestAnimationFrame(syncThumb);
    };
    const trackObserver = new MutationObserver((records) => {
      for (const record of records) {
        if (record.target === track) syncVisibility();
        scheduleThumb();
      }
    });
    trackObserver.observe(track, { attributes: true, attributeFilter: ["style"], subtree: true, childList: true });
    syncThumb();
    host.append(
      makeArrowButton("up", "\u5411\u4E0A\u6EDA\u52A8", () => {
        markScrolling(box);
        dispatchWheel(host, -wheelStep);
      }),
      makeArrowButton("down", "\u5411\u4E0B\u6EDA\u52A8", () => {
        markScrolling(box);
        dispatchWheel(host, wheelStep);
      })
    );
    track.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      const indicator = event.target?.closest(".bscroll-indicator");
      if (!indicator) return;
      indicator.setAttribute("data-drag", "");
      box.setAttribute("data-vl-dm-dragging", "");
      const startY = event.clientY;
      let lastY = startY;
      const startTransform = indicator.style.transform;
      let nativeHandled = false;
      let fallbackActive = false;
      let moveFrame = 0;
      let replaying = false;
      let pendingMove = null;
      const dispatchPending = () => {
        if (!pendingMove) return;
        const next = pendingMove;
        pendingMove = null;
        replaying = true;
        try {
          window.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, cancelable: true, ...next }));
        } finally {
          replaying = false;
        }
      };
      const throttleMouseMove = (moveEvent) => {
        if (replaying) return;
        if (!moveFrame) {
          moveFrame = requestAnimationFrame(() => {
            moveFrame = 0;
            dispatchPending();
          });
          return;
        }
        pendingMove = {
          clientX: moveEvent.clientX,
          clientY: moveEvent.clientY,
          screenX: moveEvent.screenX,
          screenY: moveEvent.screenY,
          buttons: moveEvent.buttons
        };
        moveEvent.stopImmediatePropagation();
      };
      const onPointerMove = (moveEvent) => {
        if (!nativeHandled && !fallbackActive) {
          if (indicator.style.transform !== startTransform) {
            nativeHandled = true;
          } else if (Math.abs(moveEvent.clientY - startY) >= 4) {
            fallbackActive = true;
          }
        }
        if (fallbackActive) {
          const dy = moveEvent.clientY - lastY;
          if (Math.abs(dy) >= 2) {
            const trackH = track.clientHeight || 200;
            const indH = Math.max(16, parseFloat(indicator.style.height) || indicator.clientHeight || 40);
            const ratio = Math.max(1, trackH / indH);
            dispatchWheel(host, Math.round(dy * ratio * 2));
            lastY = moveEvent.clientY;
          }
        }
      };
      const onEnd = () => {
        if (moveFrame) {
          cancelAnimationFrame(moveFrame);
          moveFrame = 0;
        }
        dispatchPending();
        indicator.removeAttribute("data-drag");
        box.removeAttribute("data-vl-dm-dragging");
        window.removeEventListener("mousemove", throttleMouseMove, true);
        window.removeEventListener("mouseup", onEnd, true);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onEnd);
        window.removeEventListener("pointercancel", onEnd);
        window.removeEventListener("blur", onEnd);
        syncThumb();
      };
      window.addEventListener("mousemove", throttleMouseMove, true);
      window.addEventListener("mouseup", onEnd, true);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerup", onEnd);
      window.addEventListener("pointercancel", onEnd);
      window.addEventListener("blur", onEnd);
    });
    requestRefresh();
  };
  const scanNow = () => {
    scanFrame = 0;
    const box = document.getElementById("danmukuBox");
    if (!box) return;
    if (box !== observedBox) {
      observer?.disconnect();
      observedBox = box;
      box.addEventListener("scroll", () => markScrolling(box), { capture: true, passive: true });
      box.addEventListener("wheel", () => markScrolling(box), { capture: true, passive: true });
      observer = new MutationObserver((records) => {
        for (const record of records) {
          if (!record.addedNodes.length) continue;
          const target = record.target;
          if (target?.closest?.(".bui-long-list-list,.bpx-player-block-list-wrap,.vl-dm-sb")) continue;
          if (!scanFrame) scanFrame = requestAnimationFrame(scanNow);
          return;
        }
      });
      observer.observe(box, { childList: true, subtree: true });
    }
    for (const track of box.querySelectorAll(".bscroll-vertical-scrollbar")) {
      const host = track.parentElement;
      if (host) attachBetterScroll(box, host, track);
    }
    const wraplist = box.querySelector(".bpx-player-wraplist");
    if (wraplist) {
      for (const candidate of wraplist.querySelectorAll(".bpx-player-dm-wrap,.bui-long-list,.bpx-player-block-list-wrap,.bpx-player-block-list,.bpx-player-adv-danmaku-panel,div,ul")) {
        if (enhancedNative.has(candidate) || enhancedBetterScroll.has(candidate)) continue;
        if (candidate.classList.contains("bui-long-list-list") || candidate.closest(".dm-info-row,.bpx-player-block-list-item,.vl-dm-sb")) continue;
        if (candidate.querySelector(":scope > .bscroll-vertical-scrollbar")) continue;
        if (candidate.clientHeight > 0 && candidate.scrollHeight > candidate.clientHeight + 1) {
          const overflowY = getComputedStyle(candidate).overflowY;
          if (overflowY === "auto" || overflowY === "scroll" || overflowY === "overlay") {
            attachNative(box, candidate);
          }
        }
      }
    }
    for (const sync of nativeSyncers) sync();
  };
  return { scan: scanNow };
}
var rangeSize = 100;
var blockSize = 1e3;
var columns = [
  { key: "duration", label: "\u65F6\u957F", width: "46px", shown: true },
  { key: "date", label: "\u66F4\u65B0\u65E5\u671F", width: "70px", shown: true },
  { key: "view", label: "\u64AD\u653E", width: "50px", shown: false, stat: "play" },
  { key: "danmaku", label: "\u5F39\u5E55", width: "46px", shown: false, stat: "danmakus" },
  { key: "like", label: "\u70B9\u8D5E", width: "46px", shown: false, stat: "likes" },
  { key: "coin", label: "\u6295\u5E01", width: "46px", shown: false, stat: "coin" },
  { key: "reply", label: "\u8BC4\u8BBA", width: "46px", shown: false, stat: "reply" },
  { key: "badge", label: "\u5907\u6CE8", width: "40px", shown: true },
  { key: "viewed", label: "\u5DF2\u770B", width: "34px", shown: true }
];
var columnKey = (column) => `episodes-column-${column.key}`;
var titleWidth = 72;
function createEpisodeWindow(context) {
  const win = (0, import_chunk_JEXANQ6S.xpWindow)({ className: "vl-small vl-ep-window", icon: (0, import_chunk_A4RQWBVQ.shellIcon)(4, 16), title: "\u9009\u96C6" });
  (0, import_chunk_JEXANQ6S.foldable)(win, "episodes");
  const top = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-ep-top"));
  const seasons = top.appendChild((0, import_chunk_JEXANQ6S.el)("select", "xp-field vl-ep-seasons"));
  seasons.setAttribute("aria-label", "\u5B63");
  const ranges = top.appendChild((0, import_chunk_JEXANQ6S.el)("select", "xp-field vl-ep-ranges"));
  ranges.setAttribute("aria-label", "\u8303\u56F4");
  const where = top.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-muted vl-ep-where"));
  const tabs = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-tabs vl-pod-tabs"));
  tabs.setAttribute("role", "tablist");
  const panel = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-tabpanel vl-pod-panel"));
  const list = panel.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-listview vl-ep-list"));
  const rows = list.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-lv-rows"));
  rows.setAttribute("role", "list");
  const head = (0, import_chunk_JEXANQ6S.el)("div", "vl-lv-head");
  head.title = "\u53F3\u952E\u9009\u62E9\u8981\u663E\u793A\u7684\u5217";
  const sort = (0, import_chunk_JEXANQ6S.el)("button", "vl-lv-col vl-lv-sort", "#");
  sort.type = "button";
  let state = null, shown2 = 0, tab = "main", block = -1, lastKey = "", follow = false;
  let reversed = (0, import_chunk_JEXANQ6S.readFolded)("episodes-reversed");
  let visible = [];
  const loaded = /* @__PURE__ */ new Map();
  const seasonOf = (id) => id === Number(state?.seasonId) && state?.bangumi?.full ? Promise.resolve(state.bangumi.full) : loaded.get(id) ?? (() => {
    const read = context.actions.bangumiSeason(id).catch((error) => {
      loaded.delete(id);
      throw error;
    });
    loaded.set(id, read);
    return read;
  })();
  const counted = /* @__PURE__ */ new Map();
  let data = null;
  function pickColumns() {
    visible = columns.filter((column) => (0, import_chunk_JEXANQ6S.readFolded)(columnKey(column), column.shown));
    head.replaceChildren(sort, (0, import_chunk_JEXANQ6S.el)("span", "vl-lv-col", "\u6807\u9898"), ...visible.map((column) => (0, import_chunk_JEXANQ6S.el)("span", "vl-lv-col", column.label)));
    list.style.setProperty("--vl-ep-cols", ["34px", `minmax(${titleWidth}px,1fr)`, ...visible.map((column) => column.width)].join(" "));
    list.style.setProperty("--vl-ep-min", `${34 + titleWidth + visible.reduce((sum, column) => sum + parseInt(column.width, 10), 0)}px`);
  }
  pickColumns();
  head.addEventListener("contextmenu", (event) => {
    if (event.shiftKey) return;
    event.preventDefault();
    (0, import_chunk_ZFC6WNI5.openMenu)([
      { label: "\u6807\u9898", checked: true, disabled: true },
      ...columns.map((column) => ({ label: column.label, checked: visible.includes(column), action: () => {
        (0, import_chunk_JEXANQ6S.writeFolded)(columnKey(column), !visible.includes(column));
        pickColumns();
        draw();
      } }))
    ], { x: event.clientX, y: event.clientY });
  });
  sort.addEventListener("click", () => {
    reversed = !reversed;
    (0, import_chunk_JEXANQ6S.writeFolded)("episodes-reversed", reversed);
    (0, import_chunk_CMSEFQFQ.sound)("click");
    draw();
  });
  seasons.addEventListener("change", () => {
    void show(Number(seasons.value));
    (0, import_chunk_CMSEFQFQ.sound)("select");
  });
  ranges.addEventListener("change", () => {
    (0, import_chunk_CMSEFQFQ.sound)("select");
    jump(Number(ranges.value));
  });
  let scrolled = 0;
  rows.addEventListener("scroll", () => {
    scrolled ||= requestAnimationFrame(() => {
      scrolled = 0;
      followScroll();
    });
  }, { passive: true });
  async function show(id) {
    shown2 = id;
    tab = "main";
    block = -1;
    try {
      data = await seasonOf(id);
    } catch (error) {
      note(failure(error), "error");
      return;
    }
    if (shown2 === id) draw();
  }
  const main = () => Array.isArray(data?.episodes) ? data.episodes : [];
  const sections = () => (Array.isArray(data?.section) ? data.section : []).filter((part) => Array.isArray(part?.episodes) && part.episodes.length);
  function counts(id) {
    if (!visible.some((column) => column.stat)) return void 0;
    if (!counted.has(id)) {
      counted.set(id, null);
      context.actions.bangumiEpisodeStats(id).then((result) => {
        const all = [...result?.episodes ?? [], ...(result?.section ?? []).flatMap((part) => part?.episodes ?? [])];
        counted.set(id, new Map(all.map((episode) => [episodeId(episode), episode?.stat ?? {}])));
        if (shown2 === id) draw();
      }, (error) => {
        counted.set(id, /* @__PURE__ */ new Map());
        note(failure(error), "error");
      });
    }
    return counted.get(id) ?? void 0;
  }
  function collect() {
    if (tab === "other") return sections().flatMap((part) => [{ group: String(part.title ?? "") }, ...part.episodes.map((episode, index) => ({ episode, index }))]);
    const slice = main().map((episode, index) => ({ episode, index })).slice(block * blockSize, (block + 1) * blockSize);
    return reversed ? slice.reverse() : slice;
  }
  function row(episode, index, stats) {
    const id = episodeId(episode), current = id === Number(state?.epId), url = bangumiUrl(`ep${id}`);
    const node = (0, import_chunk_JEXANQ6S.el)("a", "vl-lv-row");
    node.href = url;
    node.setAttribute("role", "listitem");
    node.dataset.index = String(index);
    if (current) {
      node.dataset.current = "";
      node.setAttribute("aria-current", "true");
    }
    const viewedId = bangumiViewedId("ep", id), viewed = !!viewedId && (0, import_chunk_ZFC6WNI5.isViewedVideo)(viewedId);
    if (viewed && !current) node.dataset.viewed = "";
    const number = numberOf(episode, index);
    const title = String(episode.long_title || episode.show_title || episode.title || "");
    const published = (0, import_chunk_JEXANQ6S.formatDate)(episode.pub_time), stat = stats?.get(id);
    node.append((0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-num", number), (0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-ellipsis", title));
    for (const column of visible) {
      if (column.key === "duration") node.append((0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-num", Number(episode.duration) ? (0, import_chunk_JEXANQ6S.formatDuration)(Number(episode.duration) / 1e3) : ""));
      else if (column.key === "date") node.append((0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-ep-date", published.slice(0, 10)));
      else if (column.key === "badge") node.append((0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-ep-badge", String(episode.badge ?? "")));
      else if (column.stat) node.append((0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-num", stat ? (0, import_chunk_JEXANQ6S.shortCount)(stat[column.stat]) : ""));
      else if (column.key === "viewed") {
        const check2 = node.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-lv-cell vl-check")).appendChild((0, import_chunk_JEXANQ6S.el)("input", "xp-check"));
        check2.type = "checkbox";
        check2.checked = viewed;
        check2.disabled = !viewedId;
        check2.title = viewed ? "\u5DF2\u770B" : "\u672A\u770B";
        check2.setAttribute("aria-label", `${title} \u5DF2\u770B`);
        check2.addEventListener("click", (event) => event.stopPropagation());
        check2.addEventListener("change", () => {
          (0, import_chunk_ZFC6WNI5.setViewedVideo)(viewedId, check2.checked);
          (0, import_chunk_CMSEFQFQ.sound)("click");
        });
      }
    }
    const part = (span, label) => Number(span?.end) > Number(span?.start) ? `${label} ${(0, import_chunk_JEXANQ6S.formatDuration)(span.start)}\u2013${(0, import_chunk_JEXANQ6S.formatDuration)(span.end)}` : "";
    node.title = [
      episode.show_title || title,
      episode.badge,
      published && `\u66F4\u65B0\u4E8E ${published}\uFF08${(0, import_chunk_JEXANQ6S.weekday)(Number(episode.pub_time))}\uFF09`,
      part(episode.skip?.op, "\u7247\u5934"),
      part(episode.skip?.ed, "\u7247\u5C3E")
    ].filter(Boolean).join(" \xB7 ");
    node.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (!current) context.open({ aid: Number(episode.aid), bvid: String(episode.bvid ?? ""), cid: Number(episode.cid), path: `/bangumi/play/ep${id}`, episodeId: id, url });
    });
    node.addEventListener("contextmenu", (event) => {
      if (event.shiftKey) return;
      event.preventDefault();
      const seen = !!viewedId && (0, import_chunk_ZFC6WNI5.isViewedVideo)(viewedId), aid = Number(episode.aid);
      (0, import_chunk_ZFC6WNI5.openMenu)([
        { label: "\u5728\u65B0\u6807\u7B7E\u9875\u4E2D\u6253\u5F00", bold: true, action: () => {
          window.open(url, "_blank", "noopener");
        } },
        { label: "\u590D\u5236\u94FE\u63A5", action: () => void navigator.clipboard.writeText(url).then(() => note("\u5DF2\u590D\u5236\u94FE\u63A5", "success")) },
        "separator",
        { label: "\u6DFB\u52A0\u5230\u7A0D\u540E\u518D\u770B", disabled: !context.me || !aid, title: context.me ? "" : guestTitle, action: async () => {
          try {
            await context.actions.watchLater(aid);
            note("\u5DF2\u6DFB\u52A0\u5230\u7A0D\u540E\u518D\u770B", "success");
          } catch (error) {
            note(failure(error), "error");
          }
        } },
        { label: seen ? "\u6807\u8BB0\u4E3A\u672A\u770B" : "\u6807\u8BB0\u4E3A\u5DF2\u770B", disabled: !viewedId, action: () => {
          (0, import_chunk_ZFC6WNI5.setViewedVideo)(viewedId, !seen);
        } }
      ], { x: event.clientX, y: event.clientY });
    });
    return node;
  }
  function drawTop() {
    const others = Array.isArray(state?.bangumi?.full?.seasons) ? state.bangumi.full.seasons : [];
    seasons.hidden = others.length < 2;
    const options = others.map((season) => `${season.season_id}:${season.season_title}`).join("|");
    if (seasons.dataset.options !== options) {
      seasons.dataset.options = options;
      seasons.replaceChildren(...others.map((season) => Object.assign((0, import_chunk_JEXANQ6S.el)("option", "", String(season.season_title || season.title || season.season_id)), { value: String(season.season_id) })));
    }
    seasons.value = String(shown2);
    const count = main().length;
    ranges.hidden = tab !== "main" || count <= rangeSize;
    if (!ranges.hidden) {
      const parts = Math.ceil(count / rangeSize);
      const episodes = main(), name = (index) => numberOf(episodes[index], index);
      const labels = Array.from({ length: parts }, (_, index) => `${name(index * rangeSize)}\u2013${name(Math.min(count, (index + 1) * rangeSize) - 1)}`);
      if ([...ranges.options].map((option) => option.textContent).join("|") !== labels.join("|")) ranges.replaceChildren(...labels.map((label, index) => Object.assign((0, import_chunk_JEXANQ6S.el)("option", "", label), { value: String(index) })));
    }
    const at = main().findIndex((episode) => episodeId(episode) === Number(state?.epId));
    where.textContent = shown2 === Number(state?.seasonId) && at >= 0 ? `\u7B2C ${at + 1} / ${count} \u8BDD` : `\u5171 ${count} \u8BDD`;
    const other = sections().reduce((sum, part) => sum + part.episodes.length, 0);
    tabs.hidden = !other;
    const pageTab = (label, value) => {
      const button2 = (0, import_chunk_JEXANQ6S.el)("button", "xp-tab", label);
      button2.type = "button";
      button2.setAttribute("role", "tab");
      button2.setAttribute("aria-selected", String(value === tab));
      button2.addEventListener("click", () => {
        if (value !== tab) {
          tab = value;
          (0, import_chunk_CMSEFQFQ.sound)("folder");
          draw();
        }
      });
      return button2;
    };
    tabs.replaceChildren(pageTab("\u6B63\u7247", "main"), pageTab(`\u5176\u4ED6\uFF08${other}\uFF09`, "other"));
  }
  const numberOf = (episode, index) => /^\d+(?:\.\d+)?$/.test(String(episode?.title ?? "")) ? String(episode.title) : String(index + 1);
  const listed = () => [...rows.querySelectorAll(":scope > .vl-lv-row")];
  function jump(range) {
    const wanted = Math.floor(range * rangeSize / blockSize);
    if (wanted !== block) {
      block = wanted;
      draw();
    }
    const first = listed().find((node) => Math.floor(Number(node.dataset.index) / rangeSize) === range);
    if (first) rows.scrollTop = first.offsetTop - head.offsetHeight;
    ranges.value = String(range);
  }
  function followScroll() {
    if (ranges.hidden) return;
    const nodes = listed(), line = rows.scrollTop + head.offsetHeight;
    let low = 0, high = nodes.length - 1;
    while (low < high) {
      const middle = low + high >> 1;
      if (nodes[middle].offsetTop + nodes[middle].offsetHeight <= line) low = middle + 1;
      else high = middle;
    }
    if (nodes[low]) ranges.value = String(Math.floor(Number(nodes[low].dataset.index) / rangeSize));
  }
  function draw() {
    if (!data) return;
    if (block < 0) {
      const at = main().findIndex((episode) => episodeId(episode) === Number(state?.epId));
      block = Math.max(0, Math.floor(Math.max(0, at) / blockSize));
    }
    drawTop();
    sort.textContent = reversed ? "# \u25B2" : "#";
    sort.title = reversed ? "\u5012\u5E8F\uFF0C\u70B9\u51FB\u6539\u4E3A\u6B63\u5E8F" : "\u6B63\u5E8F\uFF0C\u70B9\u51FB\u6539\u4E3A\u5012\u5E8F";
    const stats = counts(shown2);
    const items = collect().map((item) => "group" in item ? (0, import_chunk_JEXANQ6S.el)("div", "vl-lv-group", item.group) : row(item.episode, item.index, stats));
    rows.replaceChildren(head, ...items.length ? items : [(0, import_chunk_JEXANQ6S.el)("p", "vl-empty vl-muted", "\u6CA1\u6709\u5176\u4ED6\u5185\u5BB9")]);
    const fresh = `${shown2}:${tab}:${block}:${state?.epId}`;
    if (fresh !== lastKey) {
      lastKey = fresh;
      const current = rows.querySelector("[data-current]");
      rows.scrollTop = current ? Math.max(0, current.offsetTop - (rows.clientHeight + head.offsetHeight) / 2 + current.offsetHeight / 2) : 0;
    }
    followScroll();
  }
  window.addEventListener(import_chunk_ZFC6WNI5.viewedMarksChanged, () => {
    if (data) draw();
  });
  return {
    element: win.root,
    render(next) {
      if (Number(next.epId) !== Number(state?.epId) || Number(next.seasonId) !== Number(state?.seasonId)) {
        shown2 = Number(next.seasonId);
        block = -1;
        follow = true;
      }
      state = next;
      if (shown2 === Number(next.seasonId)) data = next.bangumi?.full ?? null;
      if (!data) {
        rows.replaceChildren(head, (0, import_chunk_JEXANQ6S.el)("p", "vl-empty vl-muted", next.bangumi?.fullFailed ? "\u9009\u96C6\u8BFB\u53D6\u5931\u8D25" : "\u6B63\u5728\u8BFB\u53D6\u2026"));
        return;
      }
      if (follow) {
        follow = false;
        tab = sections().some((part) => part.episodes.some((episode) => episodeId(episode) === Number(next.epId))) ? "other" : "main";
      }
      draw();
    }
  };
}
var layouts = () => (0, import_chunk_JEXANQ6S.screenRecords)(
  "BiliAtelier_VideoLayoutByScreen",
  "BiliAtelier_VideoLayout",
  (value) => value && typeof value === "object" ? value : {}
);
var rightMin = 300;
var playerMin = 480;
var frameWidth = 4;
var playerHeight = (width) => Math.round(width * 9 / 16 + 46);
var playerWidth = (height) => (height - 46) * 16 / 9;
function columnWidths(native2, saved, total = native2.left + native2.right) {
  if (total - rightMin < playerMin) return null;
  const right = Math.round(Math.min(Math.max(saved || native2.right, rightMin), total - playerMin));
  return Math.abs(total - native2.left - native2.right) < 0.5 && right === Math.round(native2.right) ? null : { left: total - right, right };
}
var contentLeast = (gap) => frameWidth + playerMin + gap + rightMin;
function blankTotal(width, blank, gap) {
  const least = contentLeast(gap);
  if (width < least) return null;
  return width - 2 * Math.max(0, Math.min(blank, (width - least) / 2)) - frameWidth - gap;
}
var splitRight = (before, total) => Math.round(Math.min(Math.max(before.right + (total - before.left - before.right) / 2, rightMin), total - playerMin));
var cursors = { left: "ew", right: "ew", bottom: "ns", "bottom-left": "nesw", "bottom-right": "nwse" };
var columnSelectors = { video: [".left-container", ".right-container"], list: [".playlist-container--left", ".playlist-container--right"] };
var containers = { video: ".video-container-v1", list: ".playlist-container", bangumi: ".main-container" };
var stickyColumns = { video: ".right-container-inner", list: ".playlist-container--right", bangumi: ".plp-r" };
var bottomGaps = { video: 0, list: 0, bangumi: 280 };
var on = `html[${import_chunk_VIAU2V6H.videoAttribute}=luna]`;
function followTop(at, target, dy) {
  if (Math.abs(at - target) < 0.5) return at;
  const next = at > target ? Math.max(target, at - Math.max(dy, 0)) : Math.min(target, at - Math.min(dy, 0));
  return Math.abs(next - target) < 0.5 ? null : next;
}
function placeColumn(kind) {
  let column = null, width = -1, height = -1, hold = null, lastY = scrollY;
  const inFullScreen = () => {
    const screen = document?.documentElement?.getAttribute("data-atelier-screen");
    return screen === "web" || screen === "full";
  };
  const set = (top) => {
    hold = top;
    const host = column?.parentElement;
    if (top === null) host?.style.removeProperty("--vl-hold-top");
    else host?.style.setProperty("--vl-hold-top", `${top / (0, import_chunk_CMSEFQFQ.zoomOf)(host)}px`);
  };
  const place = () => {
    if (!column?.parentElement || !document || document.hidden || inFullScreen()) return;
    const header = document.getElementById("biliMainHeader")?.clientHeight || (0, import_chunk_AKDU5LI7.headerHeight)();
    const gap = document.documentElement.hasAttribute("data-vl-info-right") ? 0 : bottomGaps[kind];
    column.parentElement.style.setProperty("--vl-stick", `${Math.min(header, innerHeight / (0, import_chunk_CMSEFQFQ.zoomOf)(column) - column.offsetHeight - gap)}px`);
  };
  const free = (element) => {
    const held = hold;
    set(null);
    const top = element.getBoundingClientRect().top;
    set(held);
    return top;
  };
  const sizes = typeof ResizeObserver === "function" ? new ResizeObserver((entries) => {
    if (!document || document.hidden || inFullScreen()) return;
    const rect = entries[entries.length - 1].contentRect, resized = rect.width !== width;
    if (!column || !resized && rect.height === height) return;
    width = rect.width;
    height = rect.height;
    const at = column.getBoundingClientRect().top;
    place();
    if (resized) set(null);
    else if (Math.abs(free(column) - at) > 0.5) set(at);
  }) : null;
  const watch = () => {
    const next = document.querySelector(stickyColumns[kind]);
    if (next === column) return;
    set(null);
    if (column) sizes?.unobserve(column);
    column = next;
    width = height = -1;
    if (column) sizes?.observe(column);
  };
  watch();
  window.addEventListener("scroll", () => {
    if (inFullScreen()) return;
    const dy = scrollY - lastY;
    lastY = scrollY;
    watch();
    if (hold === null || !column) return;
    const at = column.getBoundingClientRect().top, next = followTop(at, free(column), dy);
    if (next === null || next !== at) set(next);
  }, { passive: true });
  window.addEventListener("resize", () => {
    if (!document || document.hidden || inFullScreen()) return;
    set(null);
    place();
  });
  window.addEventListener(import_chunk_VIAU2V6H.infoRightChanged, () => {
    set(null);
    place();
  });
  window.addEventListener("atelier-screen-changed", () => {
    if (!inFullScreen()) {
      lastY = scrollY;
      set(null);
      place();
    }
  });
}
function setSizePageWorld(attribute) {
  const page = window, original = page.setSize;
  if (typeof original !== "function") return;
  if (original.atelierZoom) {
    original();
    return;
  }
  const sized2 = function(...args) {
    const zoom = Number(document.documentElement.getAttribute(attribute)) || 1;
    if (zoom === 1) return original.apply(this, args);
    const width = Object.getOwnPropertyDescriptor(window, "innerWidth"), height = Object.getOwnPropertyDescriptor(window, "innerHeight");
    const across = innerWidth / zoom, down = innerHeight / zoom;
    try {
      Object.defineProperty(window, "innerWidth", { configurable: true, get: () => across });
      Object.defineProperty(window, "innerHeight", { configurable: true, get: () => down });
      return original.apply(this, args);
    } finally {
      if (width) Object.defineProperty(window, "innerWidth", width);
      else delete page.innerWidth;
      if (height) Object.defineProperty(window, "innerHeight", height);
      else delete page.innerHeight;
    }
  };
  sized2.atelierZoom = true;
  page.setSize = sized2;
  sized2();
}
var sized = `${on}:not([data-atelier-screen=wide],[data-atelier-screen=web],[data-atelier-screen=full])`;
function startLayout(kind) {
  const root = document.documentElement;
  const zoom = () => (0, import_chunk_CMSEFQFQ.zoomOf)(document.body);
  const style = document.createElement("style");
  style.id = "atelier-video-layout";
  (document.head || root).append(style);
  const records = layouts();
  let saved = records.load();
  const grips = [], lists = /* @__PURE__ */ new Map();
  const mode = () => root.getAttribute("data-atelier-screen") || "normal";
  const folded = (box) => box.hasAttribute("data-folded") || box.classList.contains("bui-collapse-wrap-folded");
  let columns2 = null;
  function native2() {
    if (style.sheet) style.sheet.disabled = true;
    try {
      if (kind === "bangumi") {
        const grid = document.querySelector(".plp-layout");
        const tracks = grid ? getComputedStyle(grid).gridTemplateColumns.split(" ").map(parseFloat) : [];
        return tracks.length === 3 && tracks.every((width) => width > 0) ? { left: tracks[0], gap: tracks[1], right: tracks[2] } : null;
      }
      const [left, right] = columnSelectors[kind].map((selector) => document.querySelector(selector)?.getBoundingClientRect());
      if (!left?.width || !right?.width) return null;
      const z = zoom();
      return { left: left.width / z, right: z === 1 ? right.width : innerWidth / z > 1680 ? 411 : 350, gap: Math.max(0, right.left - left.right) / z };
    } finally {
      if (style.sheet) style.sheet.disabled = false;
    }
  }
  function stage() {
    const container = document.querySelector(containers[kind]), box = (kind === "bangumi" ? container?.parentElement : container)?.getBoundingClientRect();
    return box?.width ? { left: box.left, right: box.right } : null;
  }
  function content() {
    const [left, right] = kind === "bangumi" ? [".plp-layout", ".plp-layout"] : columnSelectors[kind];
    const a = document.querySelector(left)?.getBoundingClientRect(), b = document.querySelector(right)?.getBoundingClientRect();
    return a?.width && b?.width ? { left: a.left - frameWidth * zoom(), right: b.right } : null;
  }
  function total(c) {
    const box = saved.blank === void 0 ? null : stage(), z = zoom();
    return (box && blankTotal((box.right - box.left) / z, saved.blank / z, c.gap)) ?? c.left + c.right;
  }
  function danmakuChrome() {
    const page = document.querySelector("#danmukuBox .bpx-player-wraplist"), list = document.querySelector("#danmukuBox .bpx-player-dm-wrap");
    const chrome = parseFloat(page?.style.height ?? "") - parseFloat(list?.style.height ?? "");
    return chrome > 0 && chrome < 200 ? chrome : 71;
  }
  const dm2 = `${on} #danmukuBox[style*="--vl-dm-h:"]`, wide2 = `${on}[data-atelier-screen=wide]`;
  const zoomed = `${on}[${import_chunk_CMSEFQFQ.pageZoomAttribute}]`, main = `.main-container:not([style*="--vl-main:"])`;
  const avh = "calc(1vh / var(--atelier-zoom, 1))", avw = "calc(1vw / var(--atelier-zoom, 1))", across = (fixed, right = " + var(--right-bar-width)") => `width:calc(177.778 * ${avh} - ${fixed}px + 30px${right})!important`;
  const bangumiZoom = `${zoomed}{--right-bar-width:350px;--danmu-bar-height:46px}
${zoomed}[data-vl-viewport~=w1680]{--right-bar-width:411px;--danmu-bar-height:56px}
${zoomed} ${main}{${across(470)};max-width:calc(100 * ${avw} - 80px)!important}
${zoomed}[data-vl-viewport~=w1680] ${main}{${across(505)}}
${zoomed}[data-vl-viewport~=w2560] ${main}{max-width:2480px!important}
${zoomed} .home-container.wide ${main}{${across(650)}}
${zoomed}[data-vl-viewport~=w1680] .home-container.wide ${main}{${across(735)}}
${zoomed} .home-container.special.wide ${main}{${across(460, "")};max-width:calc(100 * ${avw} - 80px)!important}
${zoomed}[data-vl-viewport~=w2221] .home-container.special.wide ${main}{max-width:2141px!important}`;
  style.textContent = `${kind === "bangumi" ? bangumiZoom + "\n" : ""}${on} :is(${containers.video},${containers.list})[style*="--vl-blank:"]{padding:0 0 0 ${frameWidth}px!important}
${on} ${containers.bangumi}[style*="--vl-main:"]{width:var(--vl-main)!important;max-width:none!important;min-width:0!important;padding:0 0 0 ${frameWidth}px!important}
${wide2} #bilibili-player[style*="--vl-wide-w:"]{width:var(--vl-wide-w)!important;height:var(--vl-wide-h)!important}
${wide2} #playerWrap[style*="--vl-wide-h:"]{height:var(--vl-wide-h)!important}
${wide2} #danmukuBox[style*="--vl-wide-h:"]{margin-top:calc(var(--vl-wide-h) + 28px)!important}
${wide2} #oldfanfollowEntry[style*="--vl-wide-h:"]{top:calc(var(--vl-wide-h) + 10px)!important}
${on} :is(${[...columnSelectors.video, ...columnSelectors.list].join(",")})[style*="--vl-col:"]{width:var(--vl-col)!important}
${sized} #bilibili-player[style*="--vl-col:"]{width:var(--vl-col)!important;height:var(--vl-col-h)!important}
${sized} #playerWrap[style*="--vl-col-h:"]{height:var(--vl-col-h)!important}
${on} .plp-layout[style*="--vl-grid:"]{grid-template-columns:var(--vl-grid)!important}
${dm2} .bpx-player-wraplist{height:var(--vl-dm-h)!important}
${dm2} :is(.bpx-player-dm-wrap,.bpx-player-dm-load-status){height:var(--vl-dm-list)!important}
${dm2} .bpx-player-dm-load-status{line-height:var(--vl-dm-list)!important}
${on} :is(${Object.values(stickyColumns).join(",")}){overflow-anchor:none}
${on} [style*="--vl-stick:"]>:is(${stickyColumns.video},${stickyColumns.list}).scroll-sticky{top:var(--vl-hold-top,var(--vl-stick))!important}
`;
  const mark = (selector, values) => {
    const element = document.querySelector(selector);
    if (!element) return;
    for (const [name, value] of Object.entries(values)) {
      if (value === null) element.style.removeProperty(name);
      else if (element.style.getPropertyValue(name) !== value) element.style.setProperty(name, value);
    }
  };
  function paint() {
    const all = columns2 ? total(columns2) : 0, sizes = columns2 && columnWidths(columns2, saved.right, all), px = (value) => value ? `${value}px` : null;
    const widened = !!columns2 && !!sizes && Math.abs(all - columns2.left - columns2.right) >= 0.5;
    if (kind === "bangumi") {
      mark(".plp-layout", { "--vl-grid": sizes ? `${sizes.left}px ${columns2.gap}px ${sizes.right}px` : null });
      mark(containers.bangumi, { "--vl-main": widened ? px(all + columns2.gap) : null });
    } else {
      const held = !sizes && columns2 && zoom() !== 1 ? columns2.right : 0;
      const [left, right] = columnSelectors[kind], height = px(sizes ? playerHeight(sizes.left) : 0);
      mark(left, { "--vl-col": px(sizes?.left) });
      mark(right, { "--vl-col": px(sizes?.right ?? held) });
      mark("#bilibili-player", { "--vl-col": px(sizes?.left), "--vl-col-h": height });
      mark("#playerWrap", { "--vl-col-h": height });
      const across2 = widened ? all + columns2.gap : 0, high = px(across2 ? playerHeight(across2) : 0);
      mark(containers[kind], { "--vl-blank": widened ? "1" : null });
      mark("#bilibili-player", { "--vl-wide-w": px(across2), "--vl-wide-h": high });
      for (const selector of ["#playerWrap", "#danmukuBox", "#oldfanfollowEntry"]) mark(selector, { "--vl-wide-h": high });
    }
    const danmaku = saved.heights?.danmaku;
    mark("#danmukuBox", { "--vl-dm-h": px(danmaku), "--vl-dm-list": px(danmaku ? danmaku - danmakuChrome() : 0) });
    for (const [name, rows] of lists) {
      const element = rows(), height = saved.heights?.[name];
      if (element) element.style.maxHeight = height ? `${height}px` : "";
    }
  }
  function measureColumns() {
    if (!document || document.hidden || mode() === "web" || mode() === "full") return;
    markViewport();
    columns2 = native2();
    paint();
  }
  function save() {
    records.save(saved);
    (0, import_chunk_JEXANQ6S.notifyPageLayoutChanged)();
  }
  const setHeight = (name, height) => {
    const heights = { ...saved.heights };
    if (height) heights[name] = Math.round(height);
    else delete heights[name];
    saved = { ...saved, heights };
  };
  function lineDrag(to) {
    columns2 = native2();
    const all = columns2 ? total(columns2) : 0;
    if (!columns2 || all - rightMin < playerMin) return null;
    const start = columnWidths(columns2, saved.right, all)?.right ?? columns2.right;
    return {
      move(dx, dy) {
        const z = zoom(), right = Math.min(Math.max(all - to(dx / z, dy / z, all - start), rightMin), all - playerMin);
        saved = { ...saved, right: Math.round(right) };
        paint();
      },
      end() {
        if (saved.right === Math.round(columns2.right)) {
          const { right, ...rest } = saved;
          saved = rest;
          paint();
        }
        save();
      }
    };
  }
  function heightDrag(name, box, start, least, after) {
    const z = zoom(), room = (innerHeight - (0, import_chunk_AKDU5LI7.headerScreenHeight)() - box.getBoundingClientRect().height) / z;
    return {
      move(_dx, dy) {
        setHeight(name, Math.min(Math.max(start + dy / z, least), Math.max(start + room, least)));
        paint();
      },
      end() {
        save();
        after?.();
      }
    };
  }
  const both = (line, height) => ({
    move(dx, dy) {
      line?.move(dx, dy);
      height.move(dx, dy);
    },
    end() {
      line?.end();
      height.end();
    }
  });
  const resetLine = () => {
    const { right, ...rest } = saved;
    saved = rest;
    measureColumns();
    save();
  };
  function setBlank(blank) {
    columns2 = native2();
    if (!columns2) return;
    const before = columnWidths(columns2, saved.right, total(columns2)) ?? { left: columns2.left, right: columns2.right };
    const { blank: _old, right: _right, ...rest } = saved;
    saved = blank === void 0 ? rest : { ...rest, blank };
    const right = splitRight(before, total(columns2));
    if (blank !== void 0 || right !== Math.round(columns2.right)) saved = { ...saved, right };
    paint();
    save();
    window.dispatchEvent(new Event("resize"));
  }
  const add = (grip) => grips.push(grip);
  const lineEdges = () => mode() === "web" || mode() === "full" ? [] : null;
  let cursor = "";
  const setCursor = (next) => {
    if (next === cursor) return;
    cursor = next;
    if (next) root.setAttribute("data-vl-resize", next);
    else root.removeAttribute("data-vl-resize");
  };
  const covered = (x, y, box) => {
    const top = document.elementFromPoint?.(x, y);
    return !!top && !box.contains(top) && !!top.closest(".bpx-player-container,.vl-menu-host,dialog,header.lh");
  };
  function hit(x, y) {
    for (const grip of grips) {
      const box = grip.box();
      if (!box?.isConnected || folded(box)) continue;
      const edges = grip.edges();
      if (!edges.length) continue;
      const rect = box.getBoundingClientRect();
      if (!rect.width || !rect.height) continue;
      const inside = x >= rect.left && x < rect.right && y >= rect.top && y < rect.bottom;
      const edge = grip.whole ? inside && edges.includes(grip.whole) ? grip.whole : null : (0, import_chunk_EKJQWKU4.hitEdge)(rect, x, y, edges, zoom());
      if (edge && !covered(x, y, box)) return { grip, edge };
    }
    return null;
  }
  let dragging = false, cancelDrag = null, hover = null, hoverFrame = 0;
  window.addEventListener("pointermove", (event) => {
    if (dragging) return;
    hover = event;
    hoverFrame ||= requestAnimationFrame(() => {
      hoverFrame = 0;
      const found = hover && hover.pointerType !== "touch" ? hit(hover.clientX, hover.clientY) : null;
      setCursor(found ? cursors[found.edge] : "");
    });
  }, { passive: true });
  window.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || dragging) return;
    const found = hit(event.clientX, event.clientY), drag = found?.grip.drag(found.edge);
    if (!found || !drag) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const sheet = document.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-resize-sheet"));
    sheet.setAttribute("data-bili-blocker-ui", "true");
    dragging = true;
    setCursor(cursors[found.edge]);
    root.setAttribute("data-vl-resizing", "");
    const x = event.clientX, y = event.clientY;
    let moved = false, last = [0, 0], frame2 = 0;
    const move = (next) => {
      last = [next.clientX - x, next.clientY - y];
      if (last[0] || last[1]) moved = true;
      frame2 ||= requestAnimationFrame(() => {
        frame2 = 0;
        drag.move(...last);
      });
    };
    const stop = (apply) => {
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("pointerup", finish, true);
      window.removeEventListener("pointercancel", finish, true);
      window.removeEventListener("blur", finish);
      cancelAnimationFrame(frame2);
      if (apply && moved) {
        drag.move(...last);
        drag.end();
      }
      sheet.remove();
      dragging = false;
      cancelDrag = null;
      root.removeAttribute("data-vl-resizing");
      setCursor("");
    };
    const finish = () => stop(true);
    cancelDrag = () => stop(false);
    window.addEventListener("pointermove", move, true);
    window.addEventListener("pointerup", finish, true);
    window.addEventListener("pointercancel", finish, true);
    window.addEventListener("blur", finish);
  }, true);
  window.addEventListener("dblclick", (event) => {
    const found = hit(event.clientX, event.clientY);
    if (!found) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    found.grip.reset(found.edge);
  }, true);
  let resizeFrame = 0;
  const remeasure = () => {
    resizeFrame ||= requestAnimationFrame(() => {
      resizeFrame = 0;
      measureColumns();
    });
  };
  if (typeof ResizeObserver === "function") {
    let lastWidth;
    new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      if (width !== lastWidth && saved.blank !== void 0) remeasure();
      lastWidth = width;
    }).observe(root);
  }
  window.addEventListener("resize", () => {
    markViewport();
    remeasure();
  });
  window.addEventListener(import_chunk_CMSEFQFQ.zoomChanged, () => {
    markViewport();
    remeasure();
  });
  const sizeStyle = document.getElementById("setSizeStyle");
  if (sizeStyle) new MutationObserver(remeasure).observe(sizeStyle, { childList: true, characterData: true, subtree: true });
  (0, import_chunk_JEXANQ6S.registerPageLayout)({
    isDefault: () => !saved.right && saved.blank === void 0 && !Object.keys(saved.heights ?? {}).length,
    reset() {
      saved = {};
      measureColumns();
      save();
      window.dispatchEvent(new Event("resize"));
    }
  });
  (0, import_chunk_JEXANQ6S.onScreenChange)(() => {
    cancelDrag?.();
    saved = records.load();
    markViewport();
    measureColumns();
    (0, import_chunk_JEXANQ6S.notifyPageLayoutChanged)();
    window.dispatchEvent(new Event("resize"));
  });
  function markViewport() {
    if (mode() === "web" || mode() === "full") return;
    const width = innerWidth / zoom(), marks = [1680, 2221, 2560].filter((at) => width >= at).map((at) => `w${at}`).join(" ");
    if (root.getAttribute("data-vl-viewport") !== marks) root.setAttribute("data-vl-viewport", marks);
  }
  markViewport();
  if (kind !== "bangumi") (0, import_chunk_AKDU5LI7.injectPageScript)(`(${setSizePageWorld.toString()})(${JSON.stringify(import_chunk_CMSEFQFQ.pageZoomAttribute)});`);
  measureColumns();
  placeColumn(kind);
  (0, import_chunk_JEXANQ6S.startSideBounds)({
    measure() {
      const box = stage(), edges = content();
      if (!columns2 || !box || !edges || mode() === "web" || mode() === "full") return null;
      return { stage: box, content: edges, least: contentLeast(columns2.gap) * zoom() };
    },
    commit: (blank) => setBlank(blank),
    reset: () => setBlank()
  });
  return {
    /** Bilibili resized its columns (a new mode): measure them again. */
    measure: measureColumns,
    /** The player window's frame: its right and bottom edges size the player,
     * keeping Bilibili's 16:9. Only in normal mode. */
    player(frame2, grip) {
      const drag = (edge) => lineDrag((dx, dy, left) => {
        const across2 = left + dx, down = playerWidth(playerHeight(left) + dy);
        if (edge === "right") return across2;
        if (edge === "bottom") return down;
        return Math.abs(across2 - left) >= Math.abs(down - left) ? across2 : down;
      });
      const edges = () => mode() === "normal" ? ["right", "bottom", "bottom-right"] : [];
      add({ box: frame2, edges, drag, reset: resetLine });
      if (grip) add({ box: () => grip, edges, drag, reset: resetLine, whole: "bottom-right" });
    },
    /** A window along the line between the columns, on its `side` (static or dynamic). */
    line(box, side) {
      const sideOf = typeof side === "function" ? side : () => side;
      add({ box: () => box, edges: () => lineEdges() ?? [sideOf()], drag: () => lineDrag((dx, _dy, left) => left + dx), reset: resetLine });
    },
    /** A list window in the right column: its bottom edge sets how tall its
     * list may grow (three rows of 22 px at least, with the header if the
     * header scrolls with them), its left edge is the line. When `active` is
     * provided and returns false, height dragging is skipped and `fallbackSide`
     * handles the column divider instead. */
    list(name, box, rows, options) {
      const isActive = options?.active ?? (() => true);
      lists.set(name, () => isActive() ? rows() : null);
      paint();
      const height = () => {
        if (!isActive()) return null;
        const element = rows();
        if (!element) return null;
        const head = element.querySelector(":scope > .vl-lv-head")?.offsetHeight ?? 0;
        return heightDrag(name, box, element.getBoundingClientRect().height / zoom(), options?.minHeight ?? head + 66);
      };
      add({
        box: () => box,
        edges: () => {
          const line = lineEdges();
          if (!isActive()) return line ?? (options?.fallbackSide ? [options.fallbackSide] : []);
          return line ?? ["left", "bottom", "bottom-left"];
        },
        drag: (edge) => {
          const line = edge === "bottom" ? null : lineDrag((dx, _dy, left) => left + dx), list = edge === "left" || edge === "right" ? null : height();
          return list ? both(line, list) : line;
        },
        reset: (edge) => {
          if (edge !== "left" && edge !== "right" && isActive()) {
            setHeight(name);
            paint();
            save();
          }
          if (edge !== "bottom") resetLine();
        }
      });
    },
    /** Re-apply list height variables (e.g. after swapping a window between columns). */
    syncLists: () => paint(),
    /** Bilibili's 弹幕 window: the same, on the player's tab page; its
     * virtual list draws rows for a new height on the next resize. */
    danmaku() {
      const box = () => document.querySelector("#danmukuBox .bui-collapse-wrap");
      const refill = () => window.dispatchEvent(new Event("resize"));
      const height = () => {
        const page = document.querySelector("#danmukuBox .bpx-player-wraplist"), wrap = box();
        if (!page || !wrap) return null;
        return heightDrag("danmaku", wrap, parseFloat(getComputedStyle(page).height) || page.getBoundingClientRect().height / zoom(), danmakuChrome() + 72, refill);
      };
      add({
        box,
        edges: () => lineEdges() ?? ["left", "bottom", "bottom-left"],
        drag: (edge) => {
          const line = edge === "bottom" ? null : lineDrag((dx, _dy, left) => left + dx), list = edge === "left" ? null : height();
          return list ? both(line, list) : line;
        },
        reset: (edge) => {
          if (edge !== "left") {
            setHeight("danmaku");
            paint();
            save();
            refill();
          }
          if (edge !== "bottom") resetLine();
        }
      });
    }
  };
}
var bar_fill_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAZAAAAA5CAYAAAAY231eAAABVUlEQVR42u3cMU7DQBRF0Yw9tmOzAVbA3ulYBX3qFKnSGiQQiBBlaNjA/0WUSOcs4TVXM9a4rB+ntgGAoLo7vFsBgHhAnl9erQBAPCBPj4sVAIgHZByqFQBIBGQUEAASAVm2oxUAEBAArhSQh2WwAgCJE8jsBAJA6gQiIAAkAjLPrrAA8BEdgKu9A5m8AwEgrrTLl7/xApAISGsCAkBYPZ9PVgAgHpD98ccKAMQDcjiuVgAgHpD17dsKAMQD8vvpBAJAIiB931sBgHhAhkFAAEgEpFYv0QFIBcQJBABXWAC4wgLgpgMyTX7nDkDqCssJBAABAUBAAPARHQDvQADg/19YnRUAiAek6wQEgERASilWACDM8QMAAQFAQAC4cXXTjACAEwgAAgKAgAAgIAAgIAAICAACAoCAACAgACAgAAgIAAICgIAAICAAICAACAgAAgLA3fkDOA4iGXdkaCkAAAAASUVORK5CYII=";
var bar_left_default = "data:image/png;base64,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";
var bar_right_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAA5CAYAAACrtgJtAAADqElEQVR42u3YW28bRRTA8f/Mrnc3Xt/iSxMTYjm4TaiSIiHyAggh8cQDX5Q3vgRIgFSgpG2gCmkJNGpCHTu+7XWGByetXcclLUY46h7JWmlsz/72nLlpRbMTaOY8zJ/2W8w98suvvrn4G61RKiYMPKLQRykFzCbpQgikYZJxMywtl2nUq6xUi9OR68vpC3yawPcYDNpU3zbZaFynUiliWRamaaK1RutXA2utUUrhhyFPT/vcu/eQw8NjBsc+d7sdDp9U2LpZw7FTk0grZU505vsDiFp88dkWN643yGazGIYxkyz2tabciigU13i494A7d35AxzFx32Fn94BbN2vY1rhJWpbJ6McwIAo6fPrhBre2NikUCjMDAqSFIAgMDGmwstZg64NtPK+JEfdwjZiTVn8yk2nHGmvodX0qecG7G+s4jjPxhwgIgSgGrf6pxM+vSoHvg+fFdDunaENiGDaL16qUl5cYtJuUikWsMCKtBaYhpyO9Xkx9dRnXdcfaY6A9gCCAKII4vty4PB+/Ko4JgoAojlBSoIRASYHhOORKZZpH90kZkM8YlBYzwyF3jnTTqRcyKcllXaSUY+1/HGl8zyMMA5RSL5/n4gIsAgRD4DlSCLQBwjBRKBxbks+mKOWhdSpGMrkwnkk37XBwdMxKx0MaGWwHuh1on7bQQqABLcUZRFx+dgNaDLFK8gwZxopOr0PKSuGmHQo5G8eWZNJiNJPjyHgxx87dR/yy+5hSuYwW56WRZzcBzrCvGlow7I/hNYwjWu0Tnjw+oF65xmIhQ6XkYFsmKh5BLiyMl9s089Rrq/x4+1s2398mt1hEWhY8Qwq0eA3gyMPFWhGGAa2TJnu7OyjPY3O9Qb1WJJuxEUJi22L6xNF2infqNdqnbb7/7mtWGzfIlytYjnMGFBeOPX3ZkgNB4NN6+heP9n6l2zzm848/YqPxFksVF4QDuoshn3cuDo+aE/0rpej1euz9ts/Puw9odXsoaSDESMlfMzSa0A+QKGrVJT7Zfo+1WpV8LouQ9vDJ9fhaKbTq62lLRxAE9Hp9BoMBURS98lb4sr3bsixc1yWdzmCmbOBsw9CDyd/rWd3534b2px8w0OGcHMjkdOT93735P0/u/9mcf2TzZDD/yLB7BTI5y7Pif4ZMpa4A0jTNq4BMyv0Gldu2ratQbjNBvjnIZJ2c3d4t5x/54puKuUQKIeYeOf9pTJCzHJPoJJMJMkEmyASZIBNkgkyQCTJB/u/xN5JRgIdsCmXCAAAAAElFTkSuQmCC";
var exit_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADYAAAASCAYAAAAQeC39AAAFYElEQVR42t2Xz4tdZx3GP++Pc+7NdCZQ0kXWzXIiBpoOCnYxhkK3zqR7NVCqUilKtJ1qE03TNkhpEaxmdFHcBZPaxLX6F1QqNIsJpl3YRRIINDAz57w/vy7ec957b7WQ6kZy4HAv59z3Od/n+zzP970HHtBDAZw8+bT8LyCXL//h/w5HnTz5tBw79mXW1h4n50xKiRgjMUZCCPS9w3tP13WEEIgxkXMiZ+HWrVvcu3ePrusA2Nj4BsePP1YxQgiEEIb1Pc459vf3ca5glvuRGzduLOAsLy9jrSFnQSQvfOacEZF6fvZo25au67AAa2uP88kn/8S5gPcO7wPOOQC8d4gI3kdCKMXkXB5ijGFlZaUWdPz4Y9y9exfnPM71OOfp+54YI13XEWOg7z3eu6FJkZyFgwcPknOuOJPJhJWVZZzz96GPoJRCBKxtOHToYT744O+FWEoJ5wJPPPE1VleP3pfc169/yPb2b1laWubOnTsAhBBxzvPII4e+EM7ly1dYXp7hgCACm5sbPProEUA+L0X13s2bN3nvvauEEAEKsRgj3jtWV49y/vz5oaMRESGEMMiucM4hCCkmXn/9PM55mqatjyrW7VhdPcqlS5fo+w7nisrOOVJKiAh97xGEnBLPP/99chZSSjMNBLTWHDlyhDfffAsZ7YeQswBCFsgpVWs+99z36Pu+EtXFbh7vQ7VeCLFmoBDy7O3tEmNg68UfI2MHFSilakHeO/q+WLjrOvre0XXdQEpwzrO/v08IjlPf/mZd27TNAs5ifgZCkokxEVPGh4h3nhgTp059q65t2xat9YxYyYSrdiqXNc4F3njjF3gfSDlz8eJvOHv259UEk7bFWlsLGomU7z0hJFLK9L3j9Okf4n0gpsy5c+e4eHG7rls6cGABpxDLAEURFFkgpsSLL/wIEUEpeOknW7zzzu8xxqCUZmlpqeLYsbveuwEIfHB411e/PvXUk2xsbPLMM88OCws1rQvgeHRdV4mFkHDO4eZwjh37Ehsbm5w5c5a2naC1GTo9WcCZn3opCzEEhIzkcu2rX1lj/esnePXV11BA07YoBYKqilmAvb09spQLvevxziGA0moY45u8++4VzHSKihHb2IGYwphZQbu7u4RYstL1Ha7vySI15yMOtsVaw3Q6GaZgu4AjUrIkgHe+ZGogJcD6+gn++pc/Y5oJjVa12YrEdDqdWTHGCIP0KUYEkJxLipkV9etfvkU7aTEDYaVmHSqWdsRQshpDIEsmp/RvOD/76RZLDx1gMimDp2maBZxCrKwb9y+GnI3xXl8/wQunf0DbtihVrGltQ9u2M8W89+zu7jKO/jKFCsCz3/kuWhu0AmUbrJJahFIardVcxvqKM07TEmzFuVdeQWtLYw3KNjw0bWsRxZYznJwzzntECo+UIlprjNZcuHCBtp0AmawMrVFDxopyxpjFce+c4/r1D3n77V/d9/7znxQbcc6cefm+cT6r2Lg9ffTRP3hpa4txYM5PzvH72LiPP76JtWaRmAhMp1O2t3+H1qpIrzUISE6IZJTSqCF3o1JKaeaeRYyRtm24evUa1679CVBoY9Bao1XJYztM0qYptmmahqZpF3CUUkwmLVeu/BGlFCFGrNFYa7G2AQRrTf230TR2IGWr8rYAlU2phlYEksw9SNc9XrIAiZRK6OenWdmAy9+bgikoQA82KSRsLdAYg9aG27dvLeB47+umrRSVlDEWa4epZxtEhKYp9iv3TJ3YFmBn50b1+/yhtS7eNkXiUer58/btO/X377//t/8a59NP79Xfj3Y6fPgwSpXGGlPWzxS3JfsLzlHs7Ow82K8tD+p7Jv8C+kaF0RPswkMAAAAASUVORK5CYII=";
var ffwd_default = "data:image/png;base64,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";
var menu_default = "data:image/png;base64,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";
var mute_default = "data:image/png;base64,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";
var next_default = "data:image/png;base64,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";
var pause_default = "data:image/png;base64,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";
var pin_default = "data:image/png;base64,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";
var play_default = "data:image/png;base64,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";
var prev_default = "data:image/png;base64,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";
var rew_default = "data:image/png;base64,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";
var seek_buffered_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAZAAAAANCAYAAACHMDjlAAAAaElEQVR42u3ZsQ2AMAwEwCASIMnALMEI7Aoz2AWiuBvhm9fbpQAAAHxlOe/rEQMAUbVtqxQAiBdI36sUAIgXyDGbFABILJCuQABIFMiYTlgAZE5YwwIBIHXCskAAyCwQPxAAAAAAfu0FZ1gDbZUiQwIAAAAASUVORK5CYII=";
var seek_played_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAZAAAAANCAYAAACHMDjlAAAAXElEQVR42u3XsQ2AMBAEQT9y/z0h1/LZp0AINZgAWWimhE1O1xoAAMBXYhz7LQMAs3pmqgDA/IBUlQoATNskAODVA2kRKgDggQBgQAAwIAD8TT/HpQIAAAAAC3sAeCkLt7XcBgQAAAAASUVORK5CYII=";
var seek_thumb_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEsAAAANCAYAAADhT5ObAAACyElEQVR42u3WX0hTURwH8O/d7tacTtfUYhPD/qISRiVEVP5BXA4iqOghRJEwg7KXeiiJmOJDhClJRVEhVkREDz1ErNpK1Arp39BKJVByMAflpt7p3XJ3Oz1I5yruYVfuffM8nd/lnPvhd8495/6AlZZwYxYGFXVWMmwaBJ82g2p/reSXPUjvQHJwNfJn9+JF+30m3piz9bUkVz8AcyqP7qkKyUax8SV8nB7DfAHabtyLa9jOVJGhlPfgU6dQ7T++rDz0nBF5M3vguP6QGuz/zsG7NrKlMBfFhhIAwIWNDZKR9BETAMAf/IO/FhtxnXcsSqazsZwcLmWRZLACAA5sb5ZsCG4dACAUnEBBRjmpaXQuMoqayohxGwerdjcAoMXWItngHD4AQHCOQ1FGGemxv2Hol3Wk5RDJKcnG48BTOsFrHYd3gk8YcLh6YDeJu3jMdBSjT2bw7GoHAwCtt06QkxY3krM+i5N2EslG7WYbjWe9hWh+uwNX2u8wAFBzu4qosyPo+vWajhk55ZdsXA5U0rg0x4rfTh2eX+tkWAD4FOrDJtX6RZMiQgy+CS4hQMOqljxjVSzcKW9obPG7ocqCrIaKAbYavtK4d7IbZev2yWqoGTUG0rrmPQDgk3lFLsRZwzTtZ2qVMcyGkHh8Vk0rYvCp0+JiEU1MESSmidK+jlXmD6XTENFjlc1DtVIQJN5UAKAOKbPtmrCW9qdCyiTAhdXi/aJUHiGtuFgpYQOEmCArIMQEZEbW0ng8rEGMyHw8CDAZMdI4idcjSqKyGlESRfrcGnGxRu0extnvlBVxDbjw7eIgrYHqmvuZ756wrMagJ4JKey81xpq8zIexj7IafZ4v+HFpiFlSwVtemeneNwU6JL94YZ01vt8Xt7p+15ZPjSFzq2Qjz3du/mhoBeyq/xnX2HDTRI0G0yPJxsI6a/R0gFm5rZfR/gGxmAVHlCLEQgAAAABJRU5ErkJggg==";
var stop_default = "data:image/png;base64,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";
var top_fill_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAZAAAAArCAYAAABWxd7OAAAA8ElEQVR42u3cuw3CQBRFwf0Z998DITXQCAGRUztBQtYGJqGBtyRGminhJkdvkcm970cCgKD2WHYrABAPyHNZrQBAPCDr9rYCAPGA9JcLBICBgNRarQBAPCDTJCAADASktWYFAEYC4gIBwBMWAJ6wADh1QOb5YgUARp6wXCAACAgAAgKAH9EB8B0IAHz/C6tYAYB4QEoREAAGApJztgIAYc4PAAQEAAEB4ORaOowAgAsEAAEBQEAAEBAAEBAABAQAAQHgD7Tr7W4FAMJySj4lBCB5wgJAQAAQEAAEBAAEBAABAUBAABAQAAQEAAQEgB99ABIoFEHmXFTqAAAAAElFTkSuQmCC";
var top_left_default = "data:image/png;base64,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";
var volume_fill_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEkAAAASCAYAAAAXOvPoAAABZklEQVR42u2VvUoEMRSFv5OM4g9Y2omVPoOlvSBsIViJjSCCD2ChoLBY+wDK4g/6euIuu846icUkMxkLGxH8yWnuJTmT3HNuJoGMjIyMjF8F/XcDLp8GHsHYPYNEQcHZ7pH+tEn9x4EHmLoRld6oKCn9GEm1WAkUhIeoMLZQLHHaO9avO0n9h1vvqHBBLPJM3AtSW72kTkSEeQUT4ljCC5zCGmwhVubX2N/s6cf8bhf3Nx7vmDAE4NUP8bhuh5NWi273o+DWgHrSSMiEGHJJGBNyI6yErLBWWCPmi0UONw707XfS+d21Byj9EIdj6idUlMkOqnUknZdpx6SQm3bOqMszkW/U5LX4movUmNSul3wTOaY1cnl2le31LX354j4ZXPmKkimjsGksJB7bKAhoiomF1cunotKOx/XMB/GSqfm2Kzg1gWgS9b4NT0lDwimMfARWMGPm2Fnd+/ePVkZGRkZGRsaneAdH3kcHXma4GAAAAABJRU5ErkJggg==";
var volume_thumb_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABsAAAARCAYAAAAsT9czAAACyElEQVR42q3Uy2tTaRjH8e97enJs0yQ218beklgVa2uCih2kMIJVcOGi4G42/gciguv5C2Y3IChuXDggakVBqtCd13HqWJ3p1FI8pfXS1nZaNLem72U2IsbUnFn0WX/4/Z4XXh4BMPb3ezP+51NmZ15TLpcQQhCJxOjpy3Hi2EGxWUY8eDZjbt24QufhKOHOAFuafGhjyP9bZPbxEj3t/XR0prh14wpDA1G62wP4mxyMNiytFrj3+wdaun74YqIHHEJtW3A+m/xKkYXnBXLbf0T8euGq0V3L3AvdpqiKfD0ZX5qO0f3E40n2JWbpj11CWKUqUy528cuTk0Tj21hrfcdI4TfKslxlkv529rw6ju260+weiODOu6zI1SoUDUZYlgvk3Tw/ZdewzAyWr7rMVxCI8jtct0Aq57DwYp585VOVaWkMs1R5jy0aIPEmxd39f/DtTEy+5JoaJtAgeLraT++BpRozVRpH6+uIBkit9HBnaKI255+XXH1xDVsphd/XRKKlkfHpxSoUCoZRSqO0wnKaNzT+YBSlNQqF/zsmFAqjlMFW2lBvpNRIvIxBWfWNkhpbKl0fGY3SHkZppKlvpNHYUnlsrTTSo0xqjTTGcyFbay9kUF5B2qCFd46lPJ6vtUF7lGlt8MpR2mB5BoF3mfkfC2GwAe4/eMSku1gXb4axiyVFfKiZ84s/11yQgeAhrOcpPpUUZwY/EhKnai5IZSXD6bETFEuKwFHNxb/O1VyQ3ngW2+Swkm0Z8i4IITb8QUE7TmtbmrG3IYTl1Jh1K4R0Wkm2ZSjPORu+aF1JtvoS2HtyB3k4MsyuI1nmnGmktQ5A43oAxmN07+gjluzg8uhNIscGSTguPiEBKMhGRib7SO/MEkt28HB0mHQ2y6xvCvUlpxlnMk33zr0IgMt3X5mpiWfMz72mUlkDYGs4RmZHL2dPDW6a+Q9viZ9QnIb/6wAAAABJRU5ErkJggg==";
var wmp12_default = (0, import_chunk_CMSEFQFQ.readCachedResourceUrl)("atelier_wmp12_png");
var wmp12Rects = { "bar_bg": [0, 69, 50, 62], "bar_pill": [0, 0, 558, 68], "dark_ffwd": [304, 266, 75, 25], "dark_menu": [380, 266, 75, 25], "dark_mute": [311, 237, 100, 25], "dark_next": [213, 208, 212, 28], "dark_pause": [185, 132, 184, 46], "dark_play": [0, 132, 184, 46], "dark_prev": [0, 208, 212, 28], "dark_rew": [228, 266, 75, 25], "dark_stop": [0, 237, 108, 28], "exit": [412, 237, 75, 25], "light_ffwd": [76, 266, 75, 25], "light_menu": [152, 266, 75, 25], "light_mute": [210, 237, 100, 25], "light_next": [213, 179, 212, 28], "light_pause": [236, 69, 184, 46], "light_play": [51, 69, 184, 46], "light_prev": [0, 179, 212, 28], "light_rew": [0, 266, 75, 25], "light_stop": [426, 208, 108, 28], "pin": [109, 237, 100, 25], "seek_buffered": [387, 292, 171, 9], "seek_played": [215, 292, 171, 9], "seek_thumb": [0, 316, 48, 9], "seek_track": [43, 292, 171, 9], "volume_fill": [456, 266, 80, 23], "volume_thumb": [0, 292, 42, 23] };
var wmp12Assets = { sheet: wmp12_default, rects: wmp12Rects };
var art = {
  "bar-left": bar_left_default,
  "bar-fill": bar_fill_default,
  "bar-right": bar_right_default,
  play: play_default,
  pause: pause_default,
  stop: stop_default,
  prev: prev_default,
  next: next_default,
  mute: mute_default,
  rew: rew_default,
  ffwd: ffwd_default,
  menu: menu_default,
  "seek-played": seek_played_default,
  "seek-buffered": seek_buffered_default,
  "seek-thumb": seek_thumb_default,
  "volume-fill": volume_fill_default,
  "volume-thumb": volume_thumb_default,
  "top-left": top_left_default,
  "top-fill": top_fill_default,
  pin: pin_default,
  exit: exit_default
};
var mediaArtNames = Object.keys(art);
function hsl(hex) {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, s, l];
}
var channel = (p, q, t) => {
  t = (t + 1) % 1;
  return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
};
var tinted = /* @__PURE__ */ new Map();
function mediaArt(scheme, dark) {
  if (scheme === "blue" && !dark) return Promise.resolve({ ...art });
  const key = `${scheme}:${dark}`;
  if (!tinted.has(key)) tinted.set(key, tint(scheme, dark).catch(() => ({ ...art })));
  return tinted.get(key);
}
async function tint(scheme, dark) {
  const [blueHue, blueSaturation] = hsl((0, import_chunk_CMSEFQFQ.lunaTokens)("blue", false).highlight), [hue, saturation] = hsl((0, import_chunk_CMSEFQFQ.lunaTokens)(scheme, false).highlight);
  const shift = hue - blueHue, scale = saturation / blueSaturation, bright = dark ? 0.7 : 1;
  const out = {};
  for (const name of mediaArtNames) {
    const image2 = new Image();
    image2.src = art[name];
    await image2.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image2.naturalWidth;
    canvas.height = image2.naturalHeight;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("no canvas");
    context.drawImage(image2, 0, 0);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height), data = pixels.data;
    for (let at = 0; at < data.length; at += 4) {
      if (!data[at + 3]) continue;
      let r = data[at] / 255, g = data[at + 1] / 255, b = data[at + 2] / 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
      let h = 0, s = 0;
      if (d) {
        s = d / (1 - Math.abs(2 * l - 1));
        h = (max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6;
      }
      if (d && h >= 0.47 && h <= 0.75) {
        h = (h + shift + 1) % 1;
        s = Math.min(1, s * scale);
        const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
        [r, g, b] = [channel(p, q, h + 1 / 3), channel(p, q, h), channel(p, q, h - 1 / 3)];
      }
      data[at] = Math.round(r * bright * 255);
      data[at + 1] = Math.round(g * bright * 255);
      data[at + 2] = Math.round(b * bright * 255);
    }
    context.putImageData(pixels, 0, 0);
    out[name] = canvas.toDataURL("image/png");
  }
  return out;
}
var wmp12Cache = /* @__PURE__ */ new Map();
function wmp12Art(dark) {
  if (!wmp12Cache.has(dark)) wmp12Cache.set(dark, sliceWmp12(dark).catch(() => ({ ...art })));
  return wmp12Cache.get(dark);
}
async function sliceWmp12(dark) {
  if (!wmp12Assets.sheet || /jsdom/i.test(navigator.userAgent)) return { ...art };
  const img = new Image();
  img.src = wmp12Assets.sheet;
  await img.decode();
  const mode = dark ? "dark" : "light";
  const cut = (part, dx = 0, dy = 0, dw, dh) => {
    const [x, y, w, h] = wmp12Assets.rects[part];
    const cw = dw ?? w, ch = dh ?? h;
    const c = document.createElement("canvas");
    c.width = cw;
    c.height = ch;
    c.getContext("2d").drawImage(img, x + dx, y + dy, cw, ch, 0, 0, cw, ch);
    return c.toDataURL("image/png");
  };
  return {
    ...art,
    // Crop #2164 to its exact visible 404x51 glass pill bounds (77,9..481,60).
    "bar-left": cut("bar_pill", 77, 9, 404, 51),
    "bar-fill": cut("bar_bg"),
    "bar-right": cut("seek_track"),
    play: cut(`${mode}_play`),
    pause: cut(`${mode}_pause`),
    stop: cut(`${mode}_stop`),
    prev: cut(`${mode}_prev`),
    next: cut(`${mode}_next`),
    mute: cut(`${mode}_mute`),
    rew: cut(`${mode}_rew`),
    ffwd: cut(`${mode}_ffwd`),
    menu: cut(`${mode}_menu`),
    "seek-played": cut("seek_played"),
    "seek-buffered": cut("seek_buffered"),
    "seek-thumb": cut("seek_thumb"),
    "volume-fill": cut("volume_fill"),
    "volume-thumb": cut("volume_thumb"),
    pin: cut("pin"),
    exit: cut("exit")
  };
}
var native = (selector) => document.querySelector(`#bilibili-player .bpx-player-control-wrap ${selector}`);
var text = (node) => (node?.textContent ?? "").replace(/\s+/g, " ").trim();
var square = (body) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" shape-rendering="crispEdges"><rect x="0.5" y="0.5" width="17" height="17" rx="2" fill="#e9ecf3" stroke="#6b7489"/><rect x="1.5" y="1.5" width="15" height="15" rx="1" fill="none" stroke="#fff"/>${body}</svg>`)}`;
var glyphs = {
  pip: square('<rect x="4" y="5" width="10" height="8" fill="none" stroke="#2b3550"/><rect x="9" y="9" width="5" height="4" fill="#2b3550"/>'),
  wide: square('<rect x="3" y="6" width="12" height="6" fill="none" stroke="#2b3550"/><path d="M5 9h8" stroke="#2b3550"/>'),
  web: square('<rect x="4" y="4" width="10" height="10" fill="none" stroke="#2b3550"/><path d="M4 6h10M7 10h4M9 8v4" stroke="#2b3550"/>'),
  full: square('<path d="M4 7V4h3M11 4h3v3M14 11v3h-3M7 14H4v-3" fill="none" stroke="#2b3550"/>')
};
var aeroGlyph = (color, body) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`)}`;
var aeroGlyphSet = (dark) => {
  const c = dark ? "#dce9fa" : "#1a5296";
  return {
    pip: aeroGlyph(c, `<rect x="2.5" y="4" width="13" height="10" rx="1.5"/><rect x="9" y="8.5" width="5" height="4" rx=".8" fill="${c}" stroke="none"/>`),
    wide: aeroGlyph(c, `<rect x="2" y="5" width="14" height="8" rx="1.5"/><path d="M5 9h8M6.5 7.5L5 9l1.5 1.5M11.5 7.5L13 9l-1.5 1.5"/>`),
    web: aeroGlyph(c, `<rect x="2.5" y="3.5" width="13" height="11" rx="1.5"/><path d="M2.5 6.5h13"/>`),
    full: aeroGlyph(c, `<path d="M3 6.5V3.5h3M12 3.5h3v3M15 11.5v3h-3M6 14.5H3v-3"/>`)
  };
};
var aeroGlyphs = { light: aeroGlyphSet(false), dark: aeroGlyphSet(true) };
function neighbors(state) {
  if (!state) return {};
  const around = (items2, at, target) => at < 0 ? {} : { prev: at > 0 ? target(items2[at - 1]) : void 0, next: at < items2.length - 1 ? target(items2[at + 1]) : void 0 };
  if (state.kind === "bangumi") {
    const episodes2 = Array.isArray(state.bangumi?.full?.episodes) ? state.bangumi.full.episodes : [];
    return around(episodes2, episodes2.findIndex((episode) => episodeId(episode) === Number(state.epId)), (episode) => {
      const id = episodeId(episode);
      return { aid: Number(episode.aid), bvid: String(episode.bvid ?? ""), cid: Number(episode.cid), path: `/bangumi/play/ep${id}`, episodeId: id, url: bangumiUrl(`ep${id}`) };
    });
  }
  const items = Array.isArray(state.list?.items) ? state.list.items : [];
  if (items.length) return around(items, items.findIndex((item) => item.bvid === state.bvid), (item) => ({ aid: item.aid, bvid: item.bvid, cid: item.cid, p: 1, type: item.type, episodeId: item.episodeId, seasonId: item.seasonId }));
  const pages = Array.isArray(state.videoData?.pages) ? state.videoData.pages : [];
  if (pages.length > 1) return around(pages, pages.findIndex((page) => Number(page.page) === (Number(state.p) || 1)), (page) => ({ aid: Number(state.aid), bvid: String(state.bvid), cid: Number(page.cid), p: Number(page.page), url: (0, import_chunk_JEXANQ6S.videoUrl)(String(state.bvid), Number(page.page)) }));
  const sections = Array.isArray(state.videoData?.ugc_season?.sections) ? state.videoData.ugc_season.sections : [];
  const episodes = sections.flatMap((section) => Array.isArray(section?.episodes) ? section.episodes : []);
  return around(episodes, episodes.findIndex((episode) => episode.bvid === state.bvid), (episode) => ({ aid: Number(episode.aid), bvid: String(episode.bvid), cid: Number(episode.cid), spm: "333.788.videopod.sections" }));
}
function createMediaBar(context, options = {}) {
  const root = (0, import_chunk_JEXANQ6S.el)("div", "vl-wmp");
  if (options.status === false) root.classList.add("vl-wmp-tight");
  root.setAttribute("data-bili-blocker-ui", "true");
  root.setAttribute("role", "toolbar");
  root.setAttribute("aria-label", "\u64AD\u653E\u63A7\u5236");
  const button2 = (art2, title) => {
    const node = root.appendChild((0, import_chunk_JEXANQ6S.el)("button", "vl-wmp-button"));
    node.type = "button";
    node.dataset.art = art2;
    node.title = title;
    node.setAttribute("aria-label", title.replace(/（.*）/, ""));
    node.addEventListener("click", () => (0, import_chunk_CMSEFQFQ.sound)("click"));
    return node;
  };
  const rew = button2("rew", "\u540E\u9000 5 \u79D2\uFF08\u2190\uFF09"), ffwd = button2("ffwd", "\u524D\u8FDB 5 \u79D2\uFF08\u2192\uFF09");
  const seek = root.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-wmp-seek"));
  seek.setAttribute("role", "slider");
  seek.setAttribute("aria-label", "\u64AD\u653E\u4F4D\u7F6E");
  seek.tabIndex = -1;
  const buffered = seek.appendChild((0, import_chunk_JEXANQ6S.el)("b", "vl-wmp-buffered")), played = seek.appendChild((0, import_chunk_JEXANQ6S.el)("b", "vl-wmp-played")), thumb2 = seek.appendChild((0, import_chunk_JEXANQ6S.el)("i", "vl-wmp-thumb"));
  const quick = button2("menu", "\u8BBE\u7F6E"), play = button2("play", "\u64AD\u653E\uFF08\u7A7A\u683C\uFF09"), stop = button2("stop", "\u505C\u6B62");
  const prev = button2("prev", "\u4E0A\u4E00\u4E2A"), next = button2("next", "\u4E0B\u4E00\u4E2A"), mute = button2("mute", "\u9759\u97F3\uFF08M\uFF09");
  const volume = root.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-wmp-volume"));
  volume.setAttribute("role", "slider");
  volume.setAttribute("aria-label", "\u97F3\u91CF");
  volume.tabIndex = -1;
  const level = volume.appendChild((0, import_chunk_JEXANQ6S.el)("b")), knob = volume.appendChild((0, import_chunk_JEXANQ6S.el)("i"));
  const plate = root.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-wmp-plate"));
  const status = plate.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-wmp-status"));
  const word = status.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-wmp-word")), clock = status.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-wmp-clock"));
  const tools = plate.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-wmp-tools"));
  const tool2 = (title, icon) => {
    const node = tools.appendChild((0, import_chunk_JEXANQ6S.el)("button", icon ? "vl-wmp-tool vl-wmp-icon" : "vl-wmp-tool"));
    node.type = "button";
    node.title = title;
    node.setAttribute("aria-label", title.replace(/（.*）/, ""));
    node.addEventListener("click", () => (0, import_chunk_CMSEFQFQ.sound)("click"));
    if (icon) {
      const image2 = node.appendChild((0, import_chunk_JEXANQ6S.el)("img"));
      image2.src = icon;
      image2.alt = "";
      image2.width = image2.height = 18;
    } else {
      node.setAttribute("aria-haspopup", "menu");
      node.append((0, import_chunk_JEXANQ6S.el)("span"), (0, import_chunk_JEXANQ6S.el)("span", "vl-drop"));
    }
    return node;
  };
  const rate = tool2("\u500D\u901F"), quality = tool2("\u753B\u8D28"), subtitle = tool2("\u5B57\u5E55");
  const screens = [["pip", "\u753B\u4E2D\u753B"], ["wide", "\u5BBD\u5C4F"], ["web", "\u7F51\u9875\u5168\u5C4F"], ["full", "\u5168\u5C4F\uFF08F\uFF09"]];
  const screenTools = screens.map(([key, title]) => [key, tool2(title, glyphs[key])]);
  let clockState = null, around = {};
  let seeking = null;
  root.classList.add("vl-wmp-art");
  let painted = "";
  function paintArt() {
    const { skin: skin2, scheme, dark } = (0, import_chunk_CMSEFQFQ.appearanceState)(), key = `${skin2}:${scheme}:${dark}`;
    if (key === painted) return;
    painted = key;
    const screenSet = skin2 === "aero" ? dark ? aeroGlyphs.dark : aeroGlyphs.light : glyphs;
    for (const [screenKey, node] of screenTools) {
      const img = node.querySelector("img");
      if (img) img.src = screenSet[screenKey];
    }
    if (clockState) paint();
    void (skin2 === "aero" ? wmp12Art(dark) : mediaArt(scheme, dark)).then((urls) => {
      if (painted !== key) return;
      let style = document.getElementById("atelier-wmp-art");
      if (!style) {
        style = document.createElement("style");
        style.id = "atelier-wmp-art";
        (document.head || document.documentElement).append(style);
      }
      style.textContent = `.vl-wmp-art{${mediaArtNames.map((name) => `--wmp-${name}:url("${urls[name]}")`).join(";")}}`;
    });
  }
  const vertical = () => seek.getAttribute("aria-orientation") === "vertical";
  const at = (element, event, inset = 0) => {
    const rect = element.getBoundingClientRect();
    const down = vertical();
    const offset = down ? event.clientY - rect.top : event.clientX - rect.left;
    return Math.min(1, Math.max(0, (offset - inset) / Math.max(1, (down ? rect.height : rect.width) - inset * 2)));
  };
  const preview = options.preview;
  let tip = null;
  const showTip = (event, seconds) => {
    if (preview) {
      preview.show(seek, seconds, { element: seek, bounds: root, vertical: vertical(), clientX: event.clientX, clientY: event.clientY });
      return;
    }
    if (!tip) {
      tip = (document.fullscreenElement ?? document.body).appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-tooltip vl-wmp-tip"));
      tip.setAttribute("role", "tooltip");
      tip.setAttribute("data-bili-blocker-ui", "true");
    }
    tip.textContent = (0, import_chunk_JEXANQ6S.formatDuration)(seconds);
    const width = (0, import_chunk_CMSEFQFQ.screenWidth)(tip), height = (0, import_chunk_CMSEFQFQ.screenHeight)(tip), rect = seek.getBoundingClientRect();
    const left = vertical() ? rect.right + 6 : event.clientX - width / 2;
    const top = vertical() ? event.clientY - height / 2 : rect.top - height - 6;
    (0, import_chunk_CMSEFQFQ.placeFixed)(tip, { left: Math.max(4, Math.min(left, innerWidth - width - 4)), top: Math.max(4, Math.min(top, innerHeight - height - 4)) });
  };
  const hideTip = () => {
    if (preview) {
      preview.hide(seek);
      return;
    }
    tip?.remove();
    tip = null;
  };
  const duration = () => clockState?.duration ?? 0;
  const thumbInset = () => (0, import_chunk_CMSEFQFQ.appearanceState)().skin === "aero" ? 8 : 12;
  const along = (event) => at(seek, event, thumbInset());
  seek.addEventListener("pointermove", (event) => {
    if (seeking === null && duration()) showTip(event, along(event) * duration());
  });
  seek.addEventListener("pointerleave", () => {
    if (seeking === null) hideTip();
  });
  seek.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || !duration()) return;
    event.preventDefault();
    seek.setPointerCapture?.(event.pointerId);
    seeking = along(event);
    seek.dataset.drag = "";
    paint();
    showTip(event, seeking * duration());
    const move = (next2) => {
      seeking = along(next2);
      paint();
      showTip(next2, seeking * duration());
    };
    const done = () => {
      seek.removeEventListener("pointermove", move);
      seek.removeEventListener("pointerup", done);
      seek.removeEventListener("pointercancel", done);
      const target = (seeking ?? 0) * duration();
      seeking = null;
      delete seek.dataset.drag;
      hideTip();
      context.bridge.player({ op: "seek", value: target });
      if (clockState) clockState = { ...clockState, time: target };
      paint();
    };
    seek.addEventListener("pointermove", move);
    seek.addEventListener("pointerup", done);
    seek.addEventListener("pointercancel", done);
  });
  let bubble = null, bubbleTimer = 0, onVolume = false;
  const paintBubble = () => {
    if (!bubble) return;
    bubble.textContent = clockState?.muted ? "\u9759\u97F3" : `\u97F3\u91CF ${Math.round((clockState?.volume ?? 1) * 100)}`;
    const knobBox = knob.getBoundingClientRect();
    const width = (0, import_chunk_CMSEFQFQ.screenWidth)(bubble), height = (0, import_chunk_CMSEFQFQ.screenHeight)(bubble), rect = volume.getBoundingClientRect();
    const left = vertical() ? rect.right + 5 : knobBox.left + knobBox.width / 2 - width / 2;
    const top = vertical() ? knobBox.top + knobBox.height / 2 - height / 2 : rect.top - height - 4;
    (0, import_chunk_CMSEFQFQ.placeFixed)(bubble, { left: Math.max(4, Math.min(left, innerWidth - width - 4)), top: Math.max(4, Math.min(top, innerHeight - height - 4)) });
  };
  const showBubble = () => {
    window.clearTimeout(bubbleTimer);
    if (!bubble) {
      bubble = (document.fullscreenElement ?? document.body).appendChild((0, import_chunk_JEXANQ6S.el)("div", "xp-tooltip vl-wmp-tip vl-wmp-bubble"));
      bubble.setAttribute("role", "tooltip");
      bubble.setAttribute("data-bili-blocker-ui", "true");
    }
    paintBubble();
  };
  const hideBubble = (after) => {
    window.clearTimeout(bubbleTimer);
    bubbleTimer = window.setTimeout(() => {
      if (!onVolume && volume.dataset.drag === void 0) {
        bubble?.remove();
        bubble = null;
      }
    }, after);
  };
  volume.addEventListener("pointerenter", () => {
    onVolume = true;
    showBubble();
  });
  volume.addEventListener("pointerleave", () => {
    onVolume = false;
    hideBubble(0);
  });
  volume.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    volume.setPointerCapture?.(event.pointerId);
    volume.dataset.drag = "";
    const set = (next2) => {
      const value = Math.round(at(volume, next2, 4) * 100) / 100;
      context.bridge.player({ op: "volume", value });
      if (clockState) clockState = { ...clockState, volume: value, muted: value > 0 ? false : clockState.muted };
      paint();
    };
    set(event);
    showBubble();
    const done = () => {
      volume.removeEventListener("pointermove", set);
      volume.removeEventListener("pointerup", done);
      delete volume.dataset.drag;
      paint();
      hideBubble(1e3);
    };
    volume.addEventListener("pointermove", set);
    volume.addEventListener("pointerup", done);
  });
  play.addEventListener("click", () => native(".bpx-player-ctrl-play")?.click());
  stop.addEventListener("click", () => context.bridge.player({ op: "stop" }));
  const jump = (by) => {
    if (clockState) context.bridge.player({ op: "seek", value: Math.min(Math.max(0, clockState.time + by), Math.max(0, clockState.duration - 1)) });
  };
  rew.addEventListener("click", () => jump(-5));
  ffwd.addEventListener("click", () => jump(5));
  prev.addEventListener("click", () => {
    if (around.prev) context.open(around.prev);
  });
  next.addEventListener("click", () => {
    if (around.next) context.open(around.next);
  });
  mute.addEventListener("click", () => {
    if (clockState) context.bridge.player({ op: "mute", value: !clockState.muted });
  });
  for (const [key, node] of screenTools) node.addEventListener("click", () => native(`.bpx-player-ctrl-${key}`)?.click());
  const choose = (item) => {
    item.click();
    window.setTimeout(paint, 100);
  };
  const items = (selector, label = text) => [...document.querySelectorAll(`#bilibili-player .bpx-player-control-wrap ${selector}`)].map((item) => ({
    label: label(item),
    radio: true,
    checked: item.classList.contains("bpx-state-active"),
    action: () => choose(item)
  }));
  const qualityLabel = (item) => {
    const badge = text(item.querySelector("[class*=badge]")), all = text(item);
    return badge && all.endsWith(badge) ? `${all.slice(0, -badge.length).trim()}\uFF08${badge}\uFF09` : all;
  };
  const menuFrom = (anchor, build) => anchor.addEventListener("click", () => {
    const list = build();
    (0, import_chunk_ZFC6WNI5.openMenu)(list.length ? list : [{ label: "\u6CA1\u6709\u53EF\u9009\u7684\u9879\u76EE", disabled: true }], anchor);
  });
  menuFrom(rate, () => items(".bpx-player-ctrl-playbackrate-menu-item"));
  menuFrom(quality, () => items(".bpx-player-ctrl-quality-menu-item", qualityLabel));
  menuFrom(subtitle, () => {
    const seen = /* @__PURE__ */ new Set();
    return [...document.querySelectorAll("#bilibili-player .bpx-player-ctrl-subtitle [class*=-item]")].filter((item) => !item.querySelector("[class*=-item]") && text(item) && !seen.has(text(item)) && seen.add(text(item))).map((item) => ({ label: text(item), radio: true, checked: item.classList.contains("bpx-state-active"), action: () => choose(item) }));
  });
  menuFrom(quick, () => {
    const panel = native(".bpx-player-ctrl-setting-menu");
    if (!panel) return [];
    const list = [];
    const tick = (input, label) => {
      if (input && label) list.push({ label, checked: input.checked, action: () => input.click() });
    };
    for (const input of panel.querySelectorAll("input.bui-switch-input")) tick(input, text(input.closest("[class*=bpx-player-ctrl-setting-]")));
    for (const group of panel.querySelectorAll("[class*=bpx-player-ctrl-setting-]")) {
      const title = [...group.children].find((child) => /-title(?:\s|$)/.test(child.className));
      if (!title || !group.querySelector("input[type=radio]")) continue;
      list.push("separator", { label: text(title), disabled: true, bold: true });
      for (const option of group.querySelectorAll("label.bui-radio-item")) {
        const input = option.querySelector("input") ?? option.nextElementSibling;
        if (input?.type === "radio") list.push({ label: text(option), radio: true, checked: input.checked, action: () => input.click() });
      }
    }
    const boxes = [...panel.querySelectorAll(".bpx-player-ctrl-setting-checkbox")];
    if (boxes.length) list.push("separator");
    for (const box of boxes) tick(box.querySelector("input"), text(box.querySelector(".bui-checkbox-name")) || text(box));
    return list;
  });
  function paint() {
    const now = clockState?.time ?? 0, total = clockState?.duration ?? 0;
    const playing = !!clockState && !clockState.paused && !clockState.ended;
    play.dataset.art = playing ? "pause" : "play";
    play.title = playing ? "\u6682\u505C\uFF08\u7A7A\u683C\uFF09" : "\u64AD\u653E\uFF08\u7A7A\u683C\uFF09";
    play.setAttribute("aria-label", playing ? "\u6682\u505C" : "\u64AD\u653E");
    stop.disabled = !clockState || !playing && now < 0.5;
    prev.disabled = !around.prev;
    next.disabled = !around.next;
    rew.disabled = ffwd.disabled = !total;
    mute.classList.toggle("vl-wmp-on", !!clockState?.muted);
    mute.setAttribute("aria-pressed", String(!!clockState?.muted));
    const shown2 = seeking ?? (total ? now / total : 0), loaded = total ? Math.min(1, (clockState?.buffered ?? 0) / total) : 0;
    const pad = thumbInset();
    const point = (share) => `calc(${share} * (100% - ${pad * 2}px) + ${pad}px)`;
    played.style.width = point(shown2);
    thumb2.style.left = point(shown2);
    buffered.style.width = `calc(${loaded} * (100% + 6px))`;
    seek.setAttribute("aria-valuenow", String(Math.round(now)));
    seek.setAttribute("aria-valuemax", String(Math.round(total)));
    const loud = clockState?.muted ? 0 : clockState?.volume ?? 1;
    knob.style.left = `${4 + loud * (volume.clientWidth - 9 || 64)}px`;
    level.style.width = `${4 + loud * (volume.clientWidth - 9 || 64) + 1}px`;
    volume.setAttribute("aria-valuenow", String(Math.round(loud * 100)));
    paintBubble();
    word.textContent = !clockState ? "" : clockState.waiting ? "\u6B63\u5728\u7F13\u51B2" : clockState.ended ? "\u64AD\u653E\u5B8C\u6BD5" : clockState.paused ? "\u5DF2\u6682\u505C" : "\u6B63\u5728\u64AD\u653E";
    clock.replaceChildren((0, import_chunk_JEXANQ6S.el)("b", "", (0, import_chunk_JEXANQ6S.formatDuration)(now)), ` / ${(0, import_chunk_JEXANQ6S.formatDuration)(total)}`);
    const activeRate = native(".bpx-player-ctrl-playbackrate-menu-item.bpx-state-active");
    rate.firstElementChild.textContent = activeRate ? text(activeRate) : "\u500D\u901F";
    const activeQuality = native(".bpx-player-ctrl-quality-menu-item.bpx-state-active");
    quality.firstElementChild.textContent = activeQuality ? qualityLabel(activeQuality).split(/[\s(（]/)[0] : "\u753B\u8D28";
    subtitle.firstElementChild.textContent = "\u5B57\u5E55";
    subtitle.hidden = !native(".bpx-player-ctrl-subtitle");
    for (const [key, node] of screenTools) node.hidden = !native(`.bpx-player-ctrl-${key}`);
  }
  const fit = () => {
    seek.style.setProperty("--track", `${seek.clientWidth}px`);
    if (options.status === false) return;
    root.classList.remove("vl-wmp-tight");
    if (plate.scrollWidth > plate.clientWidth + 1) root.classList.add("vl-wmp-tight");
  };
  if (typeof ResizeObserver === "function") new ResizeObserver(fit).observe(seek);
  window.setInterval(() => {
    if (document && !document.hidden && root.isConnected) paint();
  }, 1e3);
  document.addEventListener("visibilitychange", () => {
    if (document && !document.hidden && root.isConnected) paint();
  });
  return {
    element: root,
    seek,
    tools,
    setSideLayout(beforeExit) {
      const orientation = beforeExit ? "vertical" : "horizontal";
      seek.setAttribute("aria-orientation", orientation);
      volume.setAttribute("aria-orientation", orientation);
      if (beforeExit) beforeExit.before(tools);
      else plate.append(tools);
      hideTip();
      fit();
      paint();
    },
    paintArt,
    /** The page's state: what comes before and after this video. */
    render(next2) {
      around = neighbors(next2);
      paint();
      fit();
    },
    /** The player's clock, buffer and volume. */
    playback(next2) {
      clockState = seeking === null ? next2 : { ...next2, time: clockState?.time ?? next2.time };
      paint();
    }
  };
}
function createFullScreenBars(bar) {
  const root = (0, import_chunk_JEXANQ6S.el)("div", "vl-wmp-fs vl-wmp-art");
  root.setAttribute("data-bili-blocker-ui", "true");
  const top = root.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-wmp-fs-top"));
  top.setAttribute("role", "toolbar");
  top.setAttribute("aria-label", "\u5168\u5C4F\u6807\u9898\u680F");
  const pin = top.appendChild((0, import_chunk_JEXANQ6S.el)("button", "vl-wmp-button"));
  pin.type = "button";
  pin.dataset.art = "pin";
  const layout = top.appendChild((0, import_chunk_JEXANQ6S.el)("button", "vl-fs-layout"));
  layout.type = "button";
  layout.hidden = true;
  const title = top.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-wmp-fs-title"));
  const exit = top.appendChild((0, import_chunk_JEXANQ6S.el)("button", "vl-wmp-button"));
  exit.type = "button";
  exit.dataset.art = "exit";
  exit.title = "\u9000\u51FA\u5168\u5C4F\uFF08Esc\uFF09";
  exit.setAttribute("aria-label", "\u9000\u51FA\u5168\u5C4F");
  const bottom = root.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-wmp-fs-bottom"));
  const strip = bottom.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-wmp-fs-strip"));
  const now = strip.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-wmp-fs-now")), online = strip.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-wmp-fs-online"));
  bottom.append(bar.element);
  const send = bar.tools.appendChild((0, import_chunk_JEXANQ6S.el)("button", "vl-wmp-tool vl-side-send"));
  send.title = "\u53D1\u5F39\u5E55";
  send.setAttribute("aria-label", send.title);
  send.type = "button";
  send.hidden = true;
  send.setAttribute("aria-expanded", "false");
  let sides2 = (0, import_chunk_JEXANQ6S.readFolded)("web-fullscreen-sides"), web = false;
  function setComposer(open) {
    root.toggleAttribute("data-composing", open);
    send.setAttribute("aria-expanded", String(open));
    if (open) root.closest(".bpx-player-container")?.querySelector(".bpx-player-control-bottom-center .bpx-player-dm-input")?.focus({ preventScroll: true });
  }
  send.addEventListener("click", () => {
    (0, import_chunk_CMSEFQFQ.sound)("click");
    setComposer(!root.hasAttribute("data-composing"));
  });
  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.isComposing || !root.hasAttribute("data-sides")) return;
    const menuButton = root.querySelector("[data-menu-open]");
    if (!menuButton && !root.hasAttribute("data-composing")) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (menuButton) {
      (0, import_chunk_ZFC6WNI5.closeMenu)();
      menuButton.focus({ preventScroll: true });
    } else {
      setComposer(false);
      send.focus({ preventScroll: true });
    }
  }, true);
  function paintLayout() {
    const active = web && sides2;
    layout.hidden = !web;
    layout.title = active ? "\u6062\u590D\u4E0A\u4E0B\u63A7\u5236\u680F" : "\u63A7\u4EF6\u79FB\u5230\u4E24\u4FA7";
    layout.setAttribute("aria-label", layout.title);
    layout.setAttribute("aria-pressed", String(active));
    if (root.hasAttribute("data-sides") === active) return;
    if (root.querySelector("[data-menu-open]")) (0, import_chunk_ZFC6WNI5.closeMenu)();
    root.toggleAttribute("data-sides", active);
    send.hidden = !active;
    setComposer(false);
    bar.setSideLayout(active ? exit : null);
  }
  layout.addEventListener("click", () => {
    sides2 = !sides2;
    (0, import_chunk_JEXANQ6S.writeFolded)("web-fullscreen-sides", sides2);
    (0, import_chunk_CMSEFQFQ.sound)("click");
    paintLayout();
  });
  let pinned = (0, import_chunk_JEXANQ6S.readFolded)("fullscreen-pinned");
  const paintPin = () => {
    pin.classList.toggle("vl-wmp-on", pinned);
    pin.setAttribute("aria-pressed", String(pinned));
    root.toggleAttribute("data-pinned", pinned);
    pin.title = pinned ? "\u53D6\u6D88\u56FA\u5B9A\u63A7\u4EF6" : "\u56FA\u5B9A\u63A7\u4EF6";
    pin.setAttribute("aria-label", pin.title);
  };
  paintPin();
  pin.addEventListener("click", () => {
    pinned = !pinned;
    (0, import_chunk_JEXANQ6S.writeFolded)("fullscreen-pinned", pinned);
    (0, import_chunk_CMSEFQFQ.sound)("click");
    paintPin();
  });
  exit.addEventListener("click", () => {
    (0, import_chunk_CMSEFQFQ.sound)("click");
    const screen = document.querySelector(".bpx-player-container")?.getAttribute("data-screen");
    document.querySelector(screen === "full" ? ".bpx-player-ctrl-full" : ".bpx-player-ctrl-web")?.click();
  });
  for (const type of ["pointerdown", "mousedown", "pointerup", "mouseup", "click", "dblclick", "contextmenu", "wheel"]) root.addEventListener(type, (event) => event.stopPropagation());
  let over = false, x = 0, y = 0;
  for (const part of [top, bottom]) {
    part.addEventListener("pointerenter", () => {
      over = true;
    });
    part.addEventListener("pointerleave", () => {
      over = false;
    });
    part.addEventListener("pointerdown", () => {
      const field = document.activeElement;
      if (field instanceof HTMLElement && field.matches("input:not([type]),input[type=text],input[type=search],textarea,[contenteditable]:not([contenteditable=false])")) field.blur();
    });
  }
  root.addEventListener("pointermove", (event) => {
    x = event.clientX;
    y = event.clientY;
  });
  const syncControls = () => {
    if (!document || document.hidden) return;
    const area = root.parentElement, screen = root.closest(".bpx-player-container")?.getAttribute("data-screen");
    const menu = !!document.querySelector(".vl-menu-host");
    if ((pinned || over || menu || root.hasAttribute("data-composing")) && area && (screen === "web" || screen === "full")) area.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: x, clientY: y }));
    const count = area?.querySelector(".bpx-player-control-bottom-center .bpx-player-video-info-online") ? null : document.querySelector(".bpx-player-video-info-online");
    online.textContent = (count?.textContent ?? "").trim();
  };
  window.setInterval(syncControls, 1e3);
  document.addEventListener("visibilitychange", syncControls);
  return {
    element: root,
    setScreen(mode) {
      web = mode === "web";
      paintLayout();
    },
    /** What is playing, for the title bar and the strip. */
    render(name) {
      if (title.textContent !== name) {
        title.replaceChildren(...name.split(/(\d+)/).map((part) => /^\d{2}$/.test(part) ? (0, import_chunk_JEXANQ6S.el)("span", "vl-fs-digit-pair", part) : part));
        title.title = name;
        now.textContent = name ? `\u6B63\u5728\u64AD\u653E\uFF1A${name}` : "";
      }
    }
  };
}
function createMiniFrame() {
  const caption2 = (0, import_chunk_JEXANQ6S.el)("header", "xp-caption vl-mini-caption");
  caption2.setAttribute("data-bili-blocker-ui", "true");
  caption2.setAttribute("aria-label", "\u5C0F\u7A97\u64AD\u653E\u5668");
  const icon = caption2.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-caption-icon"));
  icon.append((0, import_chunk_A4RQWBVQ.shellIcon)(224, 16));
  const title = caption2.appendChild((0, import_chunk_JEXANQ6S.el)("h2", "xp-caption-title", "\u5C0F\u7A97\u64AD\u653E"));
  const close = caption2.appendChild((0, import_chunk_JEXANQ6S.el)("button", "xp-caption-button"));
  close.type = "button";
  close.dataset.kind = "close";
  close.title = "\u5173\u95ED\u5C0F\u7A97";
  close.setAttribute("aria-label", "\u5173\u95ED\u5C0F\u7A97");
  (0, import_chunk_CMSEFQFQ.observeCrispText)(caption2);
  let host = null;
  let movedMini = false;
  const clearDragStyles = (target) => {
    if (!target || !movedMini) return;
    movedMini = false;
    target.style.removeProperty("left");
    target.style.removeProperty("top");
    target.style.removeProperty("right");
    target.style.removeProperty("bottom");
    target.style.removeProperty("transform");
  };
  close.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    (0, import_chunk_CMSEFQFQ.sound)("close");
    const nativeClose = host?.querySelector(".bpx-player-mini-close") ?? document.querySelector(".bpx-player-mini-close");
    if (nativeClose) {
      nativeClose.click();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
  caption2.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || event.target.closest(".xp-caption-button")) return;
    const target = host;
    if (!target || target.getAttribute("data-screen") !== "mini") return;
    event.preventDefault();
    event.stopPropagation();
    const rect = target.getBoundingClientRect();
    const capRect = caption2.getBoundingClientRect();
    const dx = event.clientX - rect.left;
    const dy = event.clientY - rect.top;
    const capH = capRect.height || 29 * (0, import_chunk_CMSEFQFQ.zoomOf)(caption2);
    caption2.setPointerCapture?.(event.pointerId);
    const move = (next) => {
      const z = (0, import_chunk_CMSEFQFQ.zoomOf)(target);
      const minLeft = Math.round(40 * z - rect.width);
      const maxLeft = Math.round(innerWidth - 40 * z);
      const minTop = Math.round(capH);
      const maxTop = Math.round(innerHeight - 30 * z);
      const left = Math.round(Math.min(Math.max(next.clientX - dx, minLeft), maxLeft));
      const top = Math.round(Math.min(Math.max(next.clientY - dy, minTop), maxTop));
      movedMini = true;
      target.style.right = "auto";
      target.style.bottom = "auto";
      target.style.transform = "none";
      (0, import_chunk_CMSEFQFQ.placeFixed)(target, { left, top });
    };
    const done = () => {
      caption2.removeEventListener("pointermove", move);
      caption2.removeEventListener("pointerup", done);
      caption2.removeEventListener("pointercancel", done);
    };
    caption2.addEventListener("pointermove", move);
    caption2.addEventListener("pointerup", done);
    caption2.addEventListener("pointercancel", done);
  });
  return {
    element: caption2,
    place() {
      const container = document.querySelector("#bilibili-player .bpx-player-container") ?? document.querySelector(".bpx-player-container");
      if (!container) return;
      if (host !== container) {
        clearDragStyles(host);
        host = container;
      }
      if (caption2.parentElement !== container) container.prepend(caption2);
    },
    render(text2) {
      const next = text2.trim() || "\u5C0F\u7A97\u64AD\u653E";
      if (title.textContent !== next) {
        title.textContent = next;
        caption2.title = next;
      }
    },
    setScreen(mode) {
      if (mode !== "mini") clearDragStyles(host);
    }
  };
}
var endingClickDelay = 200;
function startEndingClicks() {
  let timer = 0;
  const passed = /* @__PURE__ */ new WeakSet();
  const blank = (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (passed.has(event) || !target) return null;
    const panel = target.closest(".bpx-player-ending-panel");
    if (!panel || target.closest("a,button,input,select,textarea,[data-action],[role=button],.bpx-player-ending-related-item")) return null;
    return panel;
  };
  document.addEventListener("click", (event) => {
    const panel = blank(event);
    if (!panel) return;
    event.stopImmediatePropagation();
    window.clearTimeout(timer);
    if (event.detail > 1) return;
    const target = event.target, at = { clientX: event.clientX, clientY: event.clientY };
    timer = window.setTimeout(() => {
      if (!target.isConnected) return;
      const click = new MouseEvent("click", { bubbles: true, cancelable: true, ...at });
      passed.add(click);
      target.dispatchEvent(click);
    }, endingClickDelay);
  }, true);
  document.addEventListener("dblclick", (event) => {
    const panel = blank(event);
    if (!panel) return;
    event.stopImmediatePropagation();
    window.clearTimeout(timer);
    const perch = panel.closest(".bpx-player-video-area")?.querySelector(".bpx-player-video-perch");
    perch?.dispatchEvent(new MouseEvent("dblclick", { bubbles: true, cancelable: true, clientX: event.clientX, clientY: event.clientY }));
  }, true);
}
function parsePbp(raw) {
  const module2 = (Array.isArray(raw?.modules) ? raw.modules : []).find((item) => item?.load_mode === "pbp");
  const data = module2?.params?.data, step = Number(data?.step_sec), values = data?.events?.default;
  if (!(step > 0) || !Array.isArray(values) || !values.length) return null;
  return { step, values: values.map((value) => Math.max(0, Number(value) || 0)) };
}
function pbpDots(data, duration, columns2, rows) {
  if (columns2 <= 0 || rows <= 0) return [];
  const steps = Math.max(data.values.length, Math.floor(duration / data.step)), loudest = Math.max(...data.values) || 1;
  return Array.from({ length: columns2 }, (_, column) => {
    const value = data.values[Math.floor((column + 0.5) / columns2 * steps)] ?? 0;
    return Math.max(1, Math.min(rows, Math.round((0.2 + 0.8 * value / loudest) * rows)));
  });
}
var pbpColours = { played: "#00ff00", ahead: "#008000" };
function createPbpDots(context, track = () => null, preview) {
  const element = (0, import_chunk_JEXANQ6S.el)("div", "vl-pbp");
  element.hidden = true;
  element.setAttribute("data-bili-blocker-ui", "true");
  const canvas = element.appendChild((0, import_chunk_JEXANQ6S.el)("canvas"));
  canvas.setAttribute("aria-label", "\u9AD8\u80FD\u8FDB\u5EA6\u6761\uFF0C\u5355\u51FB\u8DF3\u8F6C");
  let shown2 = (0, import_chunk_VIAU2V6H.pbpShown)();
  window.addEventListener(import_chunk_VIAU2V6H.pbpShownChanged, () => {
    if ((0, import_chunk_VIAU2V6H.pbpShown)() === shown2) return;
    shown2 = (0, import_chunk_VIAU2V6H.pbpShown)();
    paint();
  });
  (0, import_chunk_CMSEFQFQ.relayRemoteChanges)(import_chunk_JEXANQ6S.foldKey, import_chunk_VIAU2V6H.pbpShownChanged);
  for (const type of ["pointerdown", "mousedown", "pointerup", "mouseup", "click", "dblclick", "contextmenu", "wheel"]) element.addEventListener(type, (event) => event.stopPropagation());
  const pointerTime = (event) => {
    const rect = canvas.getBoundingClientRect();
    const down = element.hasAttribute("data-vertical");
    const length = down ? rect.height : rect.width, offset = down ? event.clientY - rect.top : event.clientX - rect.left;
    return length && duration > 0 ? Math.min(duration, Math.max(0, offset / length * duration)) : null;
  };
  canvas.addEventListener("pointermove", (event) => {
    const target = pointerTime(event);
    if (target !== null) {
      preview?.show(canvas, target, {
        element: canvas,
        bounds: element.closest(".bpx-player-video-area") ?? element,
        vertical: element.hasAttribute("data-vertical"),
        clientX: event.clientX,
        clientY: event.clientY
      });
    }
  });
  canvas.addEventListener("pointerleave", () => preview?.hide(canvas));
  canvas.addEventListener("click", (event) => {
    const target = pointerTime(event);
    if (target !== null) context.bridge.seek(target);
  });
  let data = null, key = "", duration = 0, played = 0, drawn = "";
  const reads = /* @__PURE__ */ new Map();
  function paint() {
    element.hidden = !(shown2 && data);
    if (element.hidden) preview?.hide(canvas);
    drawn = "";
    draw();
  }
  const watched = /* @__PURE__ */ new WeakSet();
  const resized = typeof ResizeObserver === "function" ? new ResizeObserver(() => draw()) : null;
  function align() {
    const seek = track(), area = element.parentElement;
    for (const node of [seek, area]) if (node && resized && !watched.has(node)) {
      watched.add(node);
      resized.observe(node);
    }
    const from = seek?.isConnected ? seek.getBoundingClientRect() : null, box = area?.getBoundingClientRect();
    const down = !!from?.height && !!box && seek?.getAttribute("aria-orientation") === "vertical";
    element.toggleAttribute("data-vertical", down);
    const pad = document.documentElement.dataset.atelierSkin === "aero" ? 8 : 12;
    const inset = pad * (0, import_chunk_CMSEFQFQ.zoomOf)(seek), z = (0, import_chunk_CMSEFQFQ.zoomOf)(element);
    element.style.top = down ? `${(from.top + inset - box.top) / z}px` : "";
    if (!from?.width || !box) {
      element.style.removeProperty("left");
      element.style.removeProperty("width");
      return;
    }
    const left = down ? from.right + 4 * z : from.left + inset;
    element.style.left = `${+((left - box.left) / z).toFixed(3)}px`;
    element.style.width = `${+(Math.max(0, (down ? from.height : from.width) - 2 * inset) / z).toFixed(3)}px`;
  }
  function draw() {
    if (!data || element.hidden || !element.isConnected) return;
    align();
    const rect = element.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const ratio = window.devicePixelRatio || 1, unit = Math.max(1, Math.round((0, import_chunk_CMSEFQFQ.currentPixelScale)().drawn)), pitch = 3 * unit;
    const down = element.hasAttribute("data-vertical");
    const width = Math.round((down ? rect.height : rect.width) * ratio), height = Math.round((down ? rect.width : rect.height) * ratio);
    const columns2 = Math.floor((width + unit) / pitch), rows = Math.floor((height + unit) / pitch);
    const reached = Math.round(played * columns2), next = [width, height, unit, reached, duration].join();
    if (next === drawn) return;
    drawn = next;
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    const paintCanvas = canvas.getContext("2d");
    if (!paintCanvas) return;
    paintCanvas.clearRect(0, 0, width, height);
    const left = Math.floor((width - (columns2 * pitch - unit)) / 2);
    pbpDots(data, duration, columns2, rows).forEach((lit, column) => {
      paintCanvas.fillStyle = column < reached ? pbpColours.played : pbpColours.ahead;
      for (let row = 0; row < lit; row++) paintCanvas.fillRect(left + column * pitch, height - row * pitch - 2 * unit, 2 * unit, 2 * unit);
    });
  }
  resized?.observe(element);
  window.addEventListener("resize", () => draw());
  window.addEventListener("atelier-screen-changed", () => {
    drawn = "";
    draw();
  });
  window.addEventListener(import_chunk_CMSEFQFQ.skinDriverChanged, () => {
    drawn = "";
    draw();
  });
  return {
    element,
    hasData: () => !!data,
    /** A new video (or part) reads its data once. */
    render(state) {
      const aid = Number(state?.aid) || 0, cid = Number(state?.cid) || 0, bvid = String(state?.bvid ?? ""), next = cid ? `${aid}:${cid}` : "";
      if (next === key) return;
      key = next;
      data = null;
      paint();
      if (!next) return;
      let read = reads.get(next);
      if (!read) {
        read = context.actions.pbp(aid, cid, bvid).then(parsePbp, () => {
          reads.delete(next);
          return null;
        });
        reads.set(next, read);
      }
      void read.then((result) => {
        if (key === next) {
          data = result;
          paint();
        }
      });
    },
    /** Where the video is: the dots light up to there. */
    playback(state) {
      duration = state?.duration ?? 0;
      played = state && state.duration > 0 ? Math.min(1, Math.max(0, state.time / state.duration)) : 0;
      draw();
    }
  };
}
var pbpDotsCss = (on3, full2) => `${on3} .bpx-player-pbp{display:none!important}
.vl-pbp{position:absolute;left:0;width:100%;bottom:0;height:28px;z-index:71;pointer-events:none;opacity:var(--atelier-pbp-opacity,1)}
.vl-pbp[hidden],html[data-atelier-screen=mini] .vl-pbp{display:none}
.vl-pbp[data-vertical]{height:18px;transform-origin:top left;transform:rotate(90deg) translateY(-100%)}
.vl-pbp>canvas{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:auto;cursor:pointer;image-rendering:pixelated}
${full2} .bpx-player-container:not([data-ctrl-hidden=true]) .vl-pbp,${full2} .bpx-player-video-area:has(>.vl-wmp-fs[data-pinned])>.vl-pbp{bottom:91px}`;
var shown = 20;
function createRecWindow(context) {
  const win = (0, import_chunk_JEXANQ6S.xpWindow)({ className: "vl-small vl-rec-window", icon: (0, import_chunk_A4RQWBVQ.shellIcon)(224, 16), title: "\u76F8\u5173\u63A8\u8350" });
  (0, import_chunk_JEXANQ6S.foldable)(win, "rec");
  let state = null, expanded = false;
  const opened = /* @__PURE__ */ new Set();
  const published = /* @__PURE__ */ new Map(), asked = /* @__PURE__ */ new Set();
  const dateLine = (aid) => {
    const stamp = (0, import_chunk_JEXANQ6S.formatTimestamp)(published.get(aid)).slice(0, 16);
    return stamp ? (0, import_chunk_JEXANQ6S.el)("span", "vl-tile-date", stamp) : null;
  };
  function readDates() {
    const missing = [...win.body.querySelectorAll(".vl-tile[data-aid]")].map((node) => Number(node.dataset.aid)).filter((aid) => aid > 0 && !published.has(aid) && !asked.has(aid));
    if (!missing.length) return;
    for (const aid of missing) asked.add(aid);
    void context.actions.published(missing).then((times) => {
      for (const [aid, time] of times) published.set(aid, time);
      for (const node of win.body.querySelectorAll(".vl-tile[data-aid]")) {
        const info = node.querySelector(".vl-tile-info"), line = info && !info.querySelector(".vl-tile-date") ? dateLine(Number(node.dataset.aid)) : null;
        if (line) info.append(line);
      }
    }, () => {
      for (const aid of missing) asked.delete(aid);
    });
  }
  function blockedBy(item, rules, holder) {
    if (!rules) return null;
    const target = { kind: "video", el: holder, insertionEl: holder, uid: Number(item?.owner?.mid) || void 0, name: item?.owner?.name, title: item?.title, content: item?.desc, bv: item?.bvid };
    const decision = (0, import_chunk_NNERAM7E.decideBlockableItem)(target, rules);
    if (decision) (0, import_chunk_AKDU5LI7.recordBlockHistory)(target, decision);
    return decision;
  }
  function tile(item, index, rules) {
    const node = (0, import_chunk_JEXANQ6S.el)("div", "vl-tile");
    if (Number(item?.aid) > 0) node.dataset.aid = String(Number(item.aid));
    const bvid = String(item?.bvid ?? ""), id = (0, import_chunk_AKDU5LI7.viewedIdFromBvid)(bvid), redirect = typeof item?.redirect_url === "string" && /^https?:\/\//.test(item.redirect_url) ? item.redirect_url : "";
    const url = redirect || (0, import_chunk_JEXANQ6S.videoUrl)(bvid);
    const decision = blockedBy(item, rules, node);
    if (decision && !decision.fold) {
      node.dataset.blocked = "";
      node.title = `Bili Atelier \u5DF2\u5C4F\u853D\uFF1A${decision.type} ${decision.matching}`;
    }
    if (id && (0, import_chunk_ZFC6WNI5.isViewedVideo)(id)) node.dataset.viewed = "";
    const anchor = node.appendChild((0, import_chunk_JEXANQ6S.el)("a", "vl-tile-link"));
    anchor.href = url;
    if (state.list) {
      anchor.target = "_blank";
      anchor.rel = "noopener";
    }
    const cover = anchor.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-cover"));
    const image2 = cover.appendChild((0, import_chunk_JEXANQ6S.el)("img"));
    image2.src = (0, import_chunk_JEXANQ6S.thumb)(item?.pic, "320w_180h_1c");
    image2.alt = "";
    image2.loading = "lazy";
    image2.referrerPolicy = "no-referrer";
    if (item?.duration) cover.append((0, import_chunk_JEXANQ6S.el)("span", "vl-duration", (0, import_chunk_JEXANQ6S.formatDuration)(item.duration)));
    const text2 = anchor.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-tile-info"));
    text2.append((0, import_chunk_JEXANQ6S.el)("span", "vl-tile-title", String(item?.title ?? "")));
    const owner = text2.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-tile-up"));
    const mid = Number(item?.owner?.mid), name = String(item?.owner?.name ?? ""), space = mid > 0 ? `https://space.bilibili.com/${mid}` : "";
    const up = space ? owner.appendChild((0, import_chunk_JEXANQ6S.link)("vl-tile-up-link", "", space)) : owner;
    up.append((0, import_chunk_JEXANQ6S.el)("span", "vl-up-badge", "UP"), document.createTextNode(name));
    if (space) up.title = "";
    const onName = (event) => !!space && !!event.target?.closest?.(".vl-tile-up-link");
    const blockUp = { label: `\u5C4F\u853D UP \u4E3B\uFF1A${name}`, disabled: !import_chunk_ZFC6WNI5.config.blocker.enabled || !mid && !name, action: () => {
      const result = mid ? (0, import_chunk_GUINEFIU.addRuleItem)("precise_uid", mid) : (0, import_chunk_GUINEFIU.addRuleItem)("precise_name", name);
      void (0, import_chunk_AKDU5LI7.atelierAlert)(String(result.res));
      if (result.status) context.rescan();
    } };
    const view = (0, import_chunk_V6NA6H3M.formatCount)(item?.stat?.view), danmaku = (0, import_chunk_V6NA6H3M.formatCount)(item?.stat?.danmaku);
    text2.append((0, import_chunk_JEXANQ6S.el)("span", "vl-tile-stats", [view && `${view}\u64AD\u653E`, danmaku && `${danmaku}\u5F39\u5E55`].filter(Boolean).join(" \xB7 ")));
    const date = dateLine(Number(item?.aid));
    if (date) text2.append(date);
    anchor.title = String(item?.title ?? "");
    if (id) node.append((0, import_chunk_JEXANQ6S.viewedButton)(id));
    anchor.addEventListener("click", (event) => {
      if (onName(event) || redirect || state.list || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      context.open({ aid: Number(item.aid), bvid, cid: Number(item.cid), spm: `333.788.recommend_more_video.${index}`, url });
    });
    node.addEventListener("contextmenu", (event) => {
      if (event.shiftKey) return;
      event.preventDefault();
      if (onName(event)) {
        (0, import_chunk_ZFC6WNI5.openMenu)([
          { label: "\u5728\u65B0\u6807\u7B7E\u9875\u4E2D\u6253\u5F00\u4E2A\u4EBA\u7A7A\u95F4", bold: true, action: () => {
            window.open(space, "_blank", "noopener");
          } },
          { label: "\u590D\u5236\u94FE\u63A5", action: () => void navigator.clipboard.writeText(space).then(() => note("\u5DF2\u590D\u5236\u94FE\u63A5", "success")) },
          "separator",
          blockUp
        ], { x: event.clientX, y: event.clientY });
        return;
      }
      const seen = !!id && (0, import_chunk_ZFC6WNI5.isViewedVideo)(id);
      (0, import_chunk_ZFC6WNI5.openMenu)([
        ...(0, import_chunk_NNERAM7E.linkMenuItems)(url),
        "separator",
        { label: "\u6DFB\u52A0\u5230\u7A0D\u540E\u518D\u770B", disabled: !context.me || !item?.aid, title: context.me ? "" : guestTitle, action: async () => {
          try {
            await context.actions.watchLater(Number(item.aid));
            note("\u5DF2\u6DFB\u52A0\u5230\u7A0D\u540E\u518D\u770B", "success");
          } catch (error) {
            note(failure(error), "error");
          }
        } },
        { label: seen ? "\u6807\u8BB0\u4E3A\u672A\u770B" : "\u6807\u8BB0\u4E3A\u5DF2\u770B", disabled: !id, action: () => {
          (0, import_chunk_ZFC6WNI5.setViewedVideo)(id, !seen);
        } },
        "separator",
        ...(0, import_chunk_NNERAM7E.ruleMenuItems)(node, "video", String(item?.title ?? "")),
        blockUp
      ], { x: event.clientX, y: event.clientY });
    });
    (0, import_chunk_NNERAM7E.foldContent)(node, url, !!decision?.fold, opened);
    return node;
  }
  function draw() {
    if (!state) return;
    const video = state.videoData ?? {}, related = Array.isArray(state.related) ? state.related.filter((item) => item?.bvid || item?.redirect_url) : [];
    const pod = !!state.list || !!video.ugc_season || Array.isArray(video.pages) && video.pages.length > 1;
    const rules = import_chunk_ZFC6WNI5.config.blocker.enabled ? (0, import_chunk_NNERAM7E.readRuleSnapshotWithHistoryAliases)() : null;
    win.body.replaceChildren();
    let rest = related;
    if (!pod && related.length) {
      const next = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-next"));
      const head = next.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-next-head"));
      head.append((0, import_chunk_JEXANQ6S.el)("strong", "", "\u63A5\u4E0B\u6765\u64AD\u653E"));
      const auto = head.appendChild((0, import_chunk_JEXANQ6S.el)("label", "vl-auto"));
      const box = auto.appendChild((0, import_chunk_JEXANQ6S.el)("input", "xp-check"));
      box.type = "checkbox";
      box.checked = !!state.continuousPlay;
      auto.append("\u81EA\u52A8\u8FDE\u64AD");
      box.addEventListener("change", () => {
        (0, import_chunk_CMSEFQFQ.sound)("select");
        const native2 = document.querySelector(".recommend-list-v1 .continuous-btn");
        if (native2) native2.click();
        else try {
          localStorage.setItem("recommend_auto_play", box.checked ? "open" : "close");
        } catch {
        }
      });
      next.append(tile(related[0], 0, rules));
      win.body.append((0, import_chunk_JEXANQ6S.el)("div", "vl-separator"));
      rest = related.slice(1);
    }
    const list = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-tiles"));
    const limit = expanded ? rest.length : Math.max(0, shown - (rest === related ? 0 : 1));
    rest.slice(0, limit).forEach((item, index) => list.append(tile(item, index + (rest === related ? 0 : 1), rules)));
    if (rest.length > limit) {
      const foot = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-expand"));
      foot.append((0, import_chunk_JEXANQ6S.xpButton)(`\u5C55\u5F00\uFF08\u8FD8\u6709 ${rest.length - limit} \u4E2A\uFF09`, () => {
        expanded = true;
        (0, import_chunk_CMSEFQFQ.sound)("restore");
        draw();
      }));
    }
    if (!related.length) win.body.append((0, import_chunk_JEXANQ6S.el)("p", "vl-empty vl-muted", "\u6CA1\u6709\u76F8\u5173\u63A8\u8350"));
    paintBlocked();
    readDates();
  }
  const paintBlocked = () => {
    for (const node of win.body.querySelectorAll(".vl-tile[data-blocked]")) node.hidden = !(0, import_chunk_ZFC6WNI5.isShowingBlocked)();
  };
  window.addEventListener(import_chunk_ZFC6WNI5.blockedVisibilityChangedEvent, paintBlocked);
  window.addEventListener("atelier-sync-applied", draw);
  window.addEventListener(import_chunk_ZFC6WNI5.viewedMarksChanged, () => {
    for (const node of win.body.querySelectorAll(".vl-tile")) {
      const id = node.querySelector(".vl-viewed")?.dataset.viewedId;
      if (id) node.toggleAttribute("data-viewed", (0, import_chunk_ZFC6WNI5.isViewedVideo)(id));
    }
  });
  return {
    element: win.root,
    render(next) {
      if (next.bvid !== state?.bvid) {
        expanded = false;
        opened.clear();
      }
      state = next;
      draw();
    },
    /** Rules changed: filter again. */
    rescan: draw
  };
}
function parseVideoshot(raw) {
  if (!raw || typeof raw !== "object") return null;
  const cols = Math.floor(Number(raw.img_x_len) || 0);
  const rows = Math.floor(Number(raw.img_y_len) || 0);
  if (cols <= 0 || rows <= 0) return null;
  const images = (Array.isArray(raw.image) ? raw.image : []).map((entry) => (0, import_chunk_V6NA6H3M.safeUrl)(entry)).filter(Boolean);
  if (!images.length) return null;
  const rawIndex = (Array.isArray(raw.index) ? raw.index : []).map((value) => Number(value)).filter((value) => Number.isFinite(value) && value >= 0);
  if (!rawIndex.length) return null;
  const times = rawIndex.length >= 2 && rawIndex[0] === 0 ? rawIndex.slice(1) : rawIndex;
  const tileWidth = Number(raw.img_x_size) > 0 ? Number(raw.img_x_size) : 0;
  const tileHeight = Number(raw.img_y_size) > 0 ? Number(raw.img_y_size) : 0;
  return { cols, rows, tileWidth, tileHeight, images, times };
}
function seekFrameIndex(times, seconds, maxFrames) {
  const limit = Math.max(0, Math.min(times.length, maxFrames) - 1);
  if (limit <= 0) return 0;
  const target = Math.max(0, Number(seconds) || 0);
  if (target < times[0]) return 0;
  let low = 0, high = limit;
  while (low < high) {
    const mid = low + high + 1 >> 1;
    if (times[mid] <= target) low = mid;
    else high = mid - 1;
  }
  return low;
}
function seekFrame(data, seconds) {
  const perSheet = data.cols * data.rows;
  const maxFrames = data.images.length * perSheet;
  const index = seekFrameIndex(data.times, seconds, maxFrames);
  const sheetIndex = Math.min(data.images.length - 1, Math.floor(index / perSheet));
  const inSheet = index - sheetIndex * perSheet;
  return {
    index,
    sheetIndex,
    url: data.images[sheetIndex],
    col: inSheet % data.cols,
    row: Math.floor(inSheet / data.cols)
  };
}
function fitShotSize(tileWidth, tileHeight, maxWidth = 160, maxHeight = 120) {
  if (!(tileWidth > 0) || !(tileHeight > 0)) return { width: 160, height: 90 };
  const scale = Math.min(maxWidth / tileWidth, maxHeight / tileHeight);
  return {
    width: Math.max(1, Math.round(tileWidth * scale)),
    height: Math.max(1, Math.round(tileHeight * scale))
  };
}
function sheetLayout(data, sheetWidth, sheetHeight) {
  const rawTileW = data.tileWidth > 0 ? data.tileWidth : sheetWidth > 0 ? sheetWidth / data.cols : 160;
  const rawTileH = data.tileHeight > 0 ? data.tileHeight : sheetHeight > 0 ? sheetHeight / data.rows : 90;
  const { width, height } = fitShotSize(rawTileW, rawTileH);
  const rowsOnSheet = rawTileW > 0 && rawTileH > 0 && sheetWidth > 0 && sheetHeight > 0 ? Math.max(1, Math.round(sheetHeight / sheetWidth * data.cols * (rawTileW / rawTileH))) : data.rows;
  return { width, height, imgWidth: width * data.cols, imgHeight: height * rowsOnSheet };
}
function defaultLoadImage(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.referrerPolicy = "no-referrer";
    img.decoding = "async";
    img.onload = () => resolve(img.naturalWidth > 0 && img.naturalHeight > 0 ? { width: img.naturalWidth, height: img.naturalHeight } : null);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}
function createSeekPreview(context, loadImage = defaultLoadImage) {
  const shots = /* @__PURE__ */ new Map();
  const pending = /* @__PURE__ */ new Map();
  const failedVideos = /* @__PURE__ */ new Set();
  const sheets = /* @__PURE__ */ new Map();
  let currentVideo = null;
  let active = null;
  let tip = null;
  let shotBox = null;
  let shotImg = null;
  let timeNode = null;
  let shownVideoKey = "";
  function ensureTip() {
    const host = document.fullscreenElement ?? document.body;
    if (!tip) {
      tip = (0, import_chunk_JEXANQ6S.el)("div", "xp-tooltip vl-wmp-tip");
      tip.setAttribute("role", "tooltip");
      tip.setAttribute("data-bili-blocker-ui", "true");
      shotBox = tip.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-seek-shot"));
      shotBox.hidden = true;
      shotImg = shotBox.appendChild((0, import_chunk_JEXANQ6S.el)("img", "vl-seek-shot-img"));
      shotImg.alt = "";
      shotImg.referrerPolicy = "no-referrer";
      shotImg.decoding = "async";
      timeNode = tip.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-seek-time"));
    }
    if (tip.parentElement !== host) host.append(tip);
  }
  function clearShot() {
    if (!tip || !shotBox || !shotImg) return;
    shotBox.hidden = true;
    delete tip.dataset.shot;
    shotImg.removeAttribute("src");
    shownVideoKey = "";
  }
  function positionTip(anchor) {
    if (!tip) return;
    const width = (0, import_chunk_CMSEFQFQ.screenWidth)(tip), height = (0, import_chunk_CMSEFQFQ.screenHeight)(tip);
    const rect = anchor.element.getBoundingClientRect();
    const bounds = anchor.bounds?.isConnected ? anchor.bounds.getBoundingClientRect() : null;
    const gap = 6;
    let left, top;
    if (anchor.vertical) {
      left = Math.max(4, Math.min(rect.right + gap, innerWidth - width - 4));
      const rawTop = anchor.clientY - height / 2;
      const minTop = Math.max(4, bounds && bounds.height > 0 ? bounds.top : 4);
      const maxTop = Math.min(innerHeight - height - 4, bounds && bounds.height > 0 ? bounds.bottom - height : innerHeight - height - 4);
      top = maxTop < minTop ? Math.max(4, Math.min(rawTop, innerHeight - height - 4)) : Math.max(minTop, Math.min(rawTop, maxTop));
    } else {
      const rawLeft = anchor.clientX - width / 2;
      const minLeft = Math.max(4, bounds && bounds.width > 0 ? bounds.left : 4);
      const maxLeft = Math.min(innerWidth - width - 4, bounds && bounds.width > 0 ? bounds.right - width : innerWidth - width - 4);
      left = maxLeft < minLeft ? Math.max(4, Math.min(rawLeft, innerWidth - width - 4)) : Math.max(minLeft, Math.min(rawLeft, maxLeft));
      top = Math.max(4, Math.min(rect.top - height - gap, innerHeight - height - 4));
    }
    (0, import_chunk_CMSEFQFQ.placeFixed)(tip, { left, top });
  }
  function requestVideoshot(video) {
    if (shots.has(video.key) || pending.has(video.key) || failedVideos.has(video.key)) return;
    const read = context.actions.videoshot(video.aid, video.cid, video.bvid).then(
      (raw) => {
        const parsed = parseVideoshot(raw);
        shots.set(video.key, parsed);
        return parsed;
      },
      () => {
        failedVideos.add(video.key);
        return null;
      }
    ).finally(() => {
      pending.delete(video.key);
      if (active && currentVideo?.key === video.key) paintActive();
    });
    pending.set(video.key, read);
  }
  function requestSheet(url, videoKey) {
    if (sheets.has(url)) return;
    sheets.set(url, { status: "loading" });
    void loadImage(url).then((result) => {
      sheets.set(url, result ? { status: "ready", width: result.width, height: result.height } : { status: "error" });
      if (active && currentVideo?.key === videoKey) paintActive();
    });
  }
  function paintActive() {
    if (!active) return;
    ensureTip();
    if (!tip || !shotBox || !shotImg || !timeNode) return;
    timeNode.textContent = (0, import_chunk_JEXANQ6S.formatDuration)(active.seconds);
    const video = currentVideo;
    if (!(0, import_chunk_VIAU2V6H.seekPreviewShown)() || !video) {
      clearShot();
      positionTip(active.anchor);
      return;
    }
    if (!shots.has(video.key)) {
      clearShot();
      requestVideoshot(video);
      positionTip(active.anchor);
      return;
    }
    const data = shots.get(video.key);
    if (!data) {
      clearShot();
      positionTip(active.anchor);
      return;
    }
    const frame2 = seekFrame(data, active.seconds);
    const sheet = sheets.get(frame2.url);
    if (!sheet) {
      if (shownVideoKey !== video.key) clearShot();
      requestSheet(frame2.url, video.key);
      positionTip(active.anchor);
      return;
    }
    if (sheet.status === "ready") {
      const layout = sheetLayout(data, sheet.width, sheet.height);
      shotBox.hidden = false;
      shotBox.style.width = `${layout.width}px`;
      shotBox.style.height = `${layout.height}px`;
      if (shotImg.getAttribute("src") !== frame2.url) shotImg.src = frame2.url;
      shotImg.style.width = `${layout.imgWidth}px`;
      shotImg.style.height = `${layout.imgHeight}px`;
      shotImg.style.transform = `translate(${-frame2.col * layout.width}px,${-frame2.row * layout.height}px)`;
      tip.dataset.shot = "";
      shownVideoKey = video.key;
    } else if (sheet.status === "error" || shownVideoKey !== video.key) {
      clearShot();
    }
    positionTip(active.anchor);
  }
  function hide(owner) {
    if (owner && active && active.owner !== owner) return;
    active = null;
    tip?.remove();
    tip = shotBox = shotImg = timeNode = null;
    shownVideoKey = "";
    failedVideos.clear();
    for (const [url, state] of sheets) if (state.status === "error") sheets.delete(url);
  }
  (0, import_chunk_CMSEFQFQ.relayRemoteChanges)(import_chunk_VIAU2V6H.seekPreviewKey, import_chunk_VIAU2V6H.seekPreviewChanged);
  window.addEventListener(import_chunk_VIAU2V6H.seekPreviewChanged, () => {
    if (active) paintActive();
  });
  window.addEventListener("blur", () => hide());
  window.addEventListener("atelier-screen-changed", () => hide());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) hide();
  });
  return {
    render(state) {
      const aid = Number(state?.aid) || 0, cid = Number(state?.cid) || 0, bvid = String(state?.bvid ?? "");
      const key = cid > 0 && (bvid || aid > 0) ? `${aid}:${cid}` : "";
      if (!key) {
        currentVideo = null;
        if (active) clearShot();
        return;
      }
      if (currentVideo?.key === key) {
        if (bvid && !currentVideo.bvid) currentVideo.bvid = bvid;
        return;
      }
      currentVideo = { key, aid, cid, bvid };
      shownVideoKey = "";
      if (active) paintActive();
    },
    show(owner, seconds, anchor) {
      active = { owner, seconds, anchor };
      paintActive();
    },
    hide
  };
}
function createSeasonRecWindow(context) {
  const win = (0, import_chunk_JEXANQ6S.xpWindow)({ className: "vl-small vl-rec-window vl-season-rec-window", icon: (0, import_chunk_A4RQWBVQ.shellIcon)(224, 16), title: "\u76F8\u5173\u63A8\u8350" });
  (0, import_chunk_JEXANQ6S.foldable)(win, "rec");
  const tiles = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-tiles"));
  let key = "";
  let seasons = [];
  const opened = /* @__PURE__ */ new Set();
  function tile(season, rules) {
    const id = Number(season?.season_id) || 0, url = bangumiUrl(`ss${id}`), viewedId = bangumiViewedId("ss", id);
    const node = (0, import_chunk_JEXANQ6S.el)("div", "vl-tile vl-season-tile");
    if (viewedId && (0, import_chunk_ZFC6WNI5.isViewedVideo)(viewedId)) node.dataset.viewed = "";
    const anchor = node.appendChild((0, import_chunk_JEXANQ6S.el)("a", "vl-tile-link"));
    anchor.href = url;
    anchor.title = String(season?.title ?? "");
    const cover = anchor.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-cover vl-poster"));
    const image2 = cover.appendChild((0, import_chunk_JEXANQ6S.el)("img"));
    image2.src = (0, import_chunk_JEXANQ6S.thumb)(season?.cover, "120w_160h_1c");
    image2.alt = "";
    image2.loading = "lazy";
    image2.referrerPolicy = "no-referrer";
    const text2 = anchor.appendChild((0, import_chunk_JEXANQ6S.el)("span", "vl-tile-info"));
    text2.append((0, import_chunk_JEXANQ6S.el)("span", "vl-tile-title", String(season?.title ?? "")));
    if (season?.new_ep?.index_show) text2.append((0, import_chunk_JEXANQ6S.el)("span", "vl-tile-stats", String(season.new_ep.index_show)));
    const view = (0, import_chunk_V6NA6H3M.formatCount)(season?.stat?.view), follows = (0, import_chunk_V6NA6H3M.formatCount)(season?.stat?.follow);
    text2.append((0, import_chunk_JEXANQ6S.el)("span", "vl-tile-stats", [view && `${view}\u64AD\u653E`, follows && `${follows}${followWord(season?.season_type)}`].filter(Boolean).join(" \xB7 ")));
    if (viewedId) node.append((0, import_chunk_JEXANQ6S.viewedButton)(viewedId));
    anchor.addEventListener("click", (event) => {
      if (!id || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      context.open({ bvid: "", path: `/bangumi/play/ss${id}`, seasonId: id, url });
    });
    node.addEventListener("contextmenu", (event) => {
      if (event.shiftKey) return;
      event.preventDefault();
      const seen = !!viewedId && (0, import_chunk_ZFC6WNI5.isViewedVideo)(viewedId);
      (0, import_chunk_ZFC6WNI5.openMenu)([
        ...(0, import_chunk_NNERAM7E.linkMenuItems)(url),
        "separator",
        { label: seen ? "\u6807\u8BB0\u4E3A\u672A\u770B" : "\u6807\u8BB0\u4E3A\u5DF2\u770B", disabled: !viewedId, action: () => {
          (0, import_chunk_ZFC6WNI5.setViewedVideo)(viewedId, !seen);
        } },
        "separator",
        ...(0, import_chunk_NNERAM7E.ruleMenuItems)(node, "video", season.title || "")
      ], { x: event.clientX, y: event.clientY });
    });
    (0, import_chunk_NNERAM7E.foldContent)(node, url, import_chunk_ZFC6WNI5.config.blocker.enabled && !!(0, import_chunk_GUINEFIU.matchContent)("video", [{ title: season.title, body: season.evaluate || season.desc }], rules), opened);
    return node;
  }
  function draw() {
    const rules = (0, import_chunk_GUINEFIU.readRuleSnapshot)();
    tiles.replaceChildren(...seasons.map((season) => tile(season, rules)));
    if (!seasons.length) tiles.append((0, import_chunk_JEXANQ6S.el)("p", "vl-empty vl-muted", "\u6CA1\u6709\u76F8\u5173\u63A8\u8350"));
  }
  window.addEventListener("atelier-sync-applied", draw);
  window.addEventListener(import_chunk_ZFC6WNI5.viewedMarksChanged, () => {
    for (const node of tiles.querySelectorAll(".vl-tile")) {
      const id = node.querySelector(".vl-viewed")?.dataset.viewedId;
      if (id) node.toggleAttribute("data-viewed", (0, import_chunk_ZFC6WNI5.isViewedVideo)(id));
    }
  });
  return {
    element: win.root,
    render(next) {
      seasons = (Array.isArray(next.bangumi?.related) ? next.bangumi.related : []).filter((season) => Number(season?.season_id) > 0);
      const now = seasons.map((season) => season.season_id).join();
      if (now === key) return;
      key = now;
      opened.clear();
      draw();
    }
  };
}
var statusNames = [[1, "\u60F3\u770B"], [2, "\u5728\u770B"], [3, "\u770B\u8FC7"]];
var counters = [
  ["\u64AD\u653E", import_chunk_CMSEFQFQ.television_default, "views"],
  ["\u8FFD\u756A", import_chunk_CMSEFQFQ.heart_default, "favorites"],
  ["\u5F39\u5E55", import_chunk_CMSEFQFQ.balloon_ellipsis_default, "danmakus"],
  ["\u70B9\u8D5E", import_chunk_CMSEFQFQ.thumb_up_default, "likes"],
  ["\u6295\u5E01", import_chunk_CMSEFQFQ.money_coin_default, "coins"],
  ["\u6536\u85CF", import_chunk_CMSEFQFQ.star_default, "favorite"],
  ["\u8BC4\u8BBA", import_chunk_CMSEFQFQ.balloons_default, "reply"],
  ["\u5206\u4EAB", import_chunk_CMSEFQFQ.arrow_curve_default, "share"]
];
function createSeasonWindow(context) {
  const win = (0, import_chunk_JEXANQ6S.xpWindow)({ className: "vl-small vl-season-window", icon: (0, import_chunk_A4RQWBVQ.shellIcon)(224, 16), title: "\u756A\u5267\u4FE1\u606F" });
  (0, import_chunk_JEXANQ6S.foldable)(win, "season");
  const head = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-season"));
  const cover = head.appendChild((0, import_chunk_JEXANQ6S.el)("a", "vl-season-cover"));
  cover.target = "_blank";
  cover.rel = "noopener noreferrer";
  const image2 = cover.appendChild((0, import_chunk_JEXANQ6S.el)("img"));
  image2.alt = "";
  image2.referrerPolicy = "no-referrer";
  const info = head.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-season-info"));
  const title = info.appendChild((0, import_chunk_JEXANQ6S.link)("vl-up-name", "", "https://www.bilibili.com/anime/"));
  const kind = info.appendChild((0, import_chunk_JEXANQ6S.el)("p", "vl-muted vl-season-kind"));
  const coming = info.appendChild((0, import_chunk_JEXANQ6S.el)("p", "vl-muted vl-season-next"));
  coming.hidden = true;
  const score = info.appendChild((0, import_chunk_JEXANQ6S.el)("p"));
  const actions = info.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-season-actions"));
  const follow = actions.appendChild((0, import_chunk_JEXANQ6S.xpButton)("\u8FFD\u756A", () => void toggleFollow()));
  const rate = actions.appendChild((0, import_chunk_JEXANQ6S.xpButton)("\u8BC4\u5206\u2026", () => openRating()));
  const stats = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("ul", "vl-season-stats"));
  stats.setAttribute("aria-label", "\u7EDF\u8BA1");
  let statKey = "";
  const progress = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-season-progress"));
  const producer = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-season-up"));
  const texts = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-season-texts"));
  const groups = ["\u7B80\u4ECB", "\u58F0\u4F18", "\u5236\u4F5C"].map((label) => {
    const box = texts.appendChild((0, import_chunk_JEXANQ6S.el)("fieldset", "xp-groupbox vl-season-text"));
    box.append((0, import_chunk_JEXANQ6S.el)("legend", "", label));
    const body = box.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-clamp"));
    const more = box.appendChild((0, import_chunk_JEXANQ6S.el)("button", "vl-link vl-more", "\u5C55\u5F00"));
    more.type = "button";
    more.addEventListener("click", () => {
      const open = box.toggleAttribute("data-open");
      more.textContent = open ? "\u6536\u8D77" : "\u5C55\u5F00";
      (0, import_chunk_CMSEFQFQ.sound)("click");
    });
    return { box, body, more };
  });
  let state = null, followed = false, followStatus = 2, upFollowed = false, upTicket = 0, lastSeason = 0, nextSeason = 0;
  const timelines = /* @__PURE__ */ new Map();
  const signedIn = !!context.me;
  if (!signedIn) for (const button2 of [follow, rate]) {
    button2.disabled = true;
    button2.title = guestTitle;
  }
  function paintFollow() {
    const word = followWord(state?.bangumi?.season?.season_type);
    follow.replaceChildren(followed ? `\u5DF2${word}` : word);
    if (followed) follow.append((0, import_chunk_JEXANQ6S.dropArrow)());
    follow.setAttribute("aria-pressed", String(followed));
    if (followed) follow.title = statusNames.find(([value]) => value === followStatus)?.[1] ?? "";
  }
  async function toggleFollow() {
    const seasonId = Number(state?.seasonId), word = followWord(state?.bangumi?.season?.season_type);
    if (!seasonId) return;
    const set = async (on3) => {
      follow.disabled = true;
      try {
        await context.actions.followSeason(seasonId, on3);
        followed = on3;
        if (on3) followStatus = 2;
        paintFollow();
        note(on3 ? `\u5DF2${word}` : `\u5DF2\u53D6\u6D88${word}`, "success");
      } catch (error) {
        note(failure(error), "error");
      } finally {
        follow.disabled = !signedIn;
      }
    };
    if (!followed) {
      await set(true);
      return;
    }
    (0, import_chunk_ZFC6WNI5.openMenu)([
      ...statusNames.map(([value, label]) => ({ label, radio: true, checked: followStatus === value, action: async () => {
        if (value === followStatus) return;
        try {
          await context.actions.followStatus(seasonId, value);
          followStatus = value;
          paintFollow();
          note(`\u5DF2\u6807\u8BB0\u4E3A\u300C${label}\u300D`, "success");
        } catch (error) {
          note(failure(error), "error");
        }
      } })),
      "separator",
      { label: `\u53D6\u6D88${word}`, action: () => void set(false) }
    ], follow);
  }
  function openRating() {
    const native2 = document.querySelector(".plp-l [class*=score_score]");
    if (native2) {
      native2.click();
      return;
    }
    const media = Number(state?.bangumi?.season?.media_id);
    if (media) window.open(`https://www.bilibili.com/bangumi/media/md${media}`, "_blank", "noopener");
  }
  function paintProducer(up) {
    producer.replaceChildren();
    producer.hidden = !up?.mid;
    if (!up?.mid) return;
    producer.append((0, import_chunk_JEXANQ6S.el)("span", "vl-muted", "\u51FA\u54C1\uFF1A"), (0, import_chunk_JEXANQ6S.link)("vl-link", String(up.uname ?? ""), `https://space.bilibili.com/${up.mid}`));
    const button2 = producer.appendChild((0, import_chunk_JEXANQ6S.xpButton)(upFollowed ? "\u5DF2\u5173\u6CE8" : "\u5173\u6CE8", async () => {
      const on3 = !upFollowed;
      button2.disabled = true;
      try {
        await context.actions.follow(String(up.mid), on3 ? 1 : 2);
        upFollowed = on3;
        note(on3 ? "\u5DF2\u5173\u6CE8" : "\u5DF2\u53D6\u6D88\u5173\u6CE8", "success");
        paintProducer(up);
      } catch (error) {
        note(failure(error), "error");
        button2.disabled = false;
      }
    }, "vl-follow-small"));
    button2.setAttribute("aria-pressed", String(upFollowed));
    if (!signedIn) {
      button2.disabled = true;
      button2.title = guestTitle;
    }
  }
  function paintProgress() {
    const full2 = state?.bangumi?.full, last = full2?.user_status?.progress;
    const lastId = Number(last?.last_ep_id) || 0;
    progress.replaceChildren();
    progress.hidden = !lastId || lastId === Number(state?.epId);
    if (progress.hidden) return;
    const all = [...full2?.episodes ?? [], ...(full2?.section ?? []).flatMap((part) => part?.episodes ?? [])];
    const episode = all.find((item) => episodeId(item) === lastId);
    const time = Number(last?.last_time) || 0;
    progress.append((0, import_chunk_JEXANQ6S.el)("span", "", `\u4E0A\u6B21\u770B\u5230\uFF1A${episode ? episodeTitle(episode) : `\u7B2C${last?.last_ep_index ?? ""}\u8BDD`}${time > 0 ? ` ${(0, import_chunk_JEXANQ6S.formatDuration)(time)}` : ""}`));
    const go = progress.appendChild((0, import_chunk_JEXANQ6S.tool)("\u7EE7\u7EED"));
    go.addEventListener("click", () => context.open({ bvid: String(episode?.bvid ?? ""), path: `/bangumi/play/ep${lastId}`, episodeId: lastId, url: bangumiUrl(`ep${lastId}`) }));
  }
  function paintKind(season, full2) {
    const publish = season.publish ?? full2?.publish ?? {}, parts = [];
    if (Array.isArray(season.styles) && season.styles.length) parts.push(season.styles.join(" / "));
    const start = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}:\d{2})/.exec(String(publish.pub_time ?? ""));
    if (start) parts.push(Number(publish.unknow_pub_date) ? `${start[1]}\u5E74` : `${start[1]}\u5E74${Number(start[2])}\u6708${Number(start[3])}\u65E5 ${start[4]} \u5F00\u64AD`);
    if (season.new_ep?.desc) parts.push(String(season.new_ep.desc));
    const airing = Number(publish.is_finish ?? full2?.publish?.is_finish) === 0, released = Array.isArray(full2?.episodes) ? full2.episodes.length : 0;
    const total = Number(season.total ?? full2?.total);
    if (airing && released) parts.push(`\u5DF2\u66F4\u65B0 ${released}${total > 0 ? ` / ${total}` : ""} \u8BDD`);
    kind.replaceChildren(...parts.flatMap((part, index) => [...index ? [" \xB7 "] : [], index ? (0, import_chunk_JEXANQ6S.el)("span", "vl-nowrap", part) : part]));
  }
  function paintNext(season, full2) {
    const id = Number(state?.seasonId), type = Number(season.type ?? full2?.type ?? season.season_type);
    const airing = Number((season.publish ?? full2?.publish)?.is_finish) === 0;
    if (!airing || type !== 1 && type !== 4 || !id) {
      coming.hidden = true;
      nextSeason = 0;
      return;
    }
    if (nextSeason === id) return;
    nextSeason = id;
    coming.hidden = true;
    const key = type;
    let read = timelines.get(key);
    if (!read) {
      read = context.actions.bangumiTimeline(key).then((days) => (Array.isArray(days) ? days : []).flatMap((day) => Array.isArray(day?.episodes) ? day.episodes : []));
      read.catch(() => timelines.delete(key));
      timelines.set(key, read);
    }
    read.then((episodes) => {
      if (Number(state?.seasonId) !== id) return;
      const next = episodes.filter((item) => Number(item?.season_id) === id && !Number(item?.published)).sort((a, b) => Number(a.pub_ts) - Number(b.pub_ts))[0];
      if (!next) return;
      const when = Number(next.pub_ts), date = new Date(when * 1e3);
      coming.textContent = Number(next.delay) ? `\u4E0B\u4E00\u8BDD\uFF1A${next.delay_index || next.pub_index} \u5EF6\u671F${next.delay_reason ? `\uFF08${next.delay_reason}\uFF09` : ""}` : `\u4E0B\u4E00\u8BDD\uFF1A${next.pub_index} \xB7 ${date.getMonth() + 1}\u6708${date.getDate()}\u65E5 ${(0, import_chunk_JEXANQ6S.weekday)(when)} ${(0, import_chunk_JEXANQ6S.formatDate)(when).slice(11)}`;
      coming.hidden = false;
    }, () => {
    });
  }
  function paintStats(stat) {
    stats.hidden = !stat;
    const key = stat ? JSON.stringify([...counters.map(([, , field]) => stat[field]), stat.follow_text]) : "";
    if (!stat || key === statKey) return;
    statKey = key;
    stats.replaceChildren(...counters.map(([label, icon, field]) => {
      const item = (0, import_chunk_JEXANQ6S.el)("li", "xp-button vl-counter");
      const image3 = item.appendChild((0, import_chunk_JEXANQ6S.el)("img"));
      image3.alt = label;
      image3.width = image3.height = 16;
      (0, import_chunk_CMSEFQFQ.bindSkinIcon)(image3, icon);
      item.append((0, import_chunk_JEXANQ6S.el)("span", "", (0, import_chunk_JEXANQ6S.shortCount)(stat[field])));
      item.title = `${label} ${(Number(stat[field]) || 0).toLocaleString("zh-CN")}${field === "favorites" && stat.follow_text ? ` \xB7 ${stat.follow_text}` : ""}`;
      return item;
    }));
  }
  function paintTexts(season) {
    const values = [season.evaluate, season.actors, season.staff];
    groups.forEach(({ box, body, more }, index) => {
      const text2 = String(values[index] ?? "").trim();
      box.hidden = !text2;
      body.textContent = text2;
      box.removeAttribute("data-open");
      more.textContent = "\u5C55\u5F00";
      requestAnimationFrame(() => {
        more.hidden = body.scrollHeight <= body.clientHeight + 1;
      });
    });
  }
  return {
    element: win.root,
    render(next) {
      state = next;
      const bangumi = next.bangumi ?? {}, season = bangumi.season ?? {};
      const name = String(season.season_title || season.title || "\u756A\u5267\u4FE1\u606F");
      win.title.textContent = name;
      win.root.setAttribute("aria-label", name);
      const page = Number(season.media_id) ? `https://www.bilibili.com/bangumi/media/md${season.media_id}` : bangumiUrl(`ss${next.seasonId}`);
      title.textContent = String(season.title || name);
      title.href = page;
      cover.href = page;
      const src = (0, import_chunk_JEXANQ6S.thumb)(season.cover, "144w_192h_1c");
      if (image2.getAttribute("src") !== src) image2.src = src;
      paintKind(season, bangumi.full);
      paintNext(season, bangumi.full);
      paintStats(season.stat ?? bangumi.full?.stat);
      const rating = season.rating, mine = bangumi.rating;
      score.textContent = rating?.score ? `\u8BC4\u5206 ${rating.score}\uFF08${(0, import_chunk_V6NA6H3M.formatCount)(rating.count) || 0}\u4EBA\uFF09` : "\u6682\u65E0\u8BC4\u5206";
      if (mine?.rated && Number(mine.ratingScore)) score.append((0, import_chunk_JEXANQ6S.el)("span", "vl-muted", ` \xB7 \u6211\u8BC4\u4E86 ${mine.ratingScore} \u5206`));
      const status = bangumi.full?.user_status;
      if (status && Number(next.seasonId) !== lastSeason) {
        lastSeason = Number(next.seasonId);
        followed = !!Number(status.follow);
        followStatus = Number(status.follow_status) || 2;
      }
      if (!signedIn) follow.disabled = true;
      paintFollow();
      paintProgress();
      const up = bangumi.up;
      if (up?.mid && upTicket !== Number(up.mid)) {
        upTicket = Number(up.mid);
        upFollowed = !!Number(up.is_follow);
      }
      paintProducer(up);
      if (String(next.seasonId) !== texts.dataset.season) {
        texts.dataset.season = String(next.seasonId);
        paintTexts(season);
      }
    }
  };
}
var on2 = `html[${import_chunk_VIAU2V6H.videoAttribute}=luna]`;
var wide = `${on2}[data-atelier-screen=wide]`;
var full = `${on2}[data-vl-wmp]:is([data-atelier-screen=web],[data-atelier-screen=full])`;
var sides = ".vl-wmp-fs[data-sides]";
var sidePlayer = `${full} .bpx-player-container:has(${sides})`;
var skin = `${on2}:not([${import_chunk_VIAU2V6H.nativeAttribute}~=skin])`;
var image = (part, state, fill = true) => `border-image-source:var(--xp-${part}-${state});border-image-slice:var(--xp-${part}-slice)${fill ? " fill" : ""};border-image-width:var(--xp-${part}-edge);border-image-repeat:stretch`;
var imageImportant = (part, state, fill = true) => `border-image-source:var(--xp-${part}-${state})!important;border-image-slice:var(--xp-${part}-slice)${fill ? " fill" : ""}!important;border-image-width:var(--xp-${part}-edge)!important;border-image-repeat:stretch!important`;
var frame = `border:0 solid var(--xp-caption);border-width:var(--xp-frame-edge,0 4px 4px 4px);${image("frame", 0, false)};border-image-width:var(--xp-caption-h,29px) var(--xp-frame-r,4px) var(--xp-frame-b,4px) var(--xp-frame-l,4px);image-rendering:pixelated`;
var caption = `box-sizing:border-box;display:flex;align-items:center;gap:3px;min-height:var(--xp-caption-h,29px);margin:0 calc(-1 * var(--xp-frame-r,4px)) 0 calc(-1 * var(--xp-frame-l,4px));padding:3px 5px 2px 6px;color:var(--xp-caption-ink);background:var(--xp-fallback-caption,var(--xp-caption));${image("caption", 0)};image-rendering:pixelated;user-select:none`;
var sunken = "border:1px solid;border-color:var(--xp-shadow3d) var(--xp-light3d) var(--xp-light3d) var(--xp-shadow3d)";
var crisp = "filter:var(--xp-crisp)";
var videoWindowCss = `
/* Bilibili sets pointer-events:none on its right column (in wide mode it
   overlaps the player) and turns it back on per block: so do we. */
.vl-window,.vl-player-window{${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink);text-align:left;letter-spacing:normal;pointer-events:auto}
:is(.vl-window,.vl-player-window) *{box-sizing:border-box}
:is(.vl-window,.vl-player-window) [hidden]{display:none!important}
.vl-window{margin:0 0 8px}
.vl-body{display:flex;flex-direction:column;min-width:0;background:var(--xp-face)}
.vl-caption-icon{flex:none;display:inline-flex;width:16px;height:16px}
.vl-caption-face{width:16px;height:16px;object-fit:cover}
.vl-icon{flex:none;width:16px;height:16px}
.vl-muted{color:var(--xp-muted)}
.vl-link{color:var(--xp-task-link)!important;text-decoration:none}.vl-link:hover{text-decoration:underline}
.vl-drop{flex:none;width:0;height:0;margin-left:3px;border:3px solid transparent;border-top-color:currentColor;border-bottom:0}

/* Resizing (layout.ts): the cursor over a window's edge and while its drag
   lasts, when a sheet over the page takes the pointer. */
:is(html[data-vl-resize=ns],html[data-vl-resize=ns] *){cursor:ns-resize!important}
:is(html[data-vl-resize=ew],html[data-vl-resize=ew] *){cursor:ew-resize!important}
:is(html[data-vl-resize=nesw],html[data-vl-resize=nesw] *){cursor:nesw-resize!important}
:is(html[data-vl-resize=nwse],html[data-vl-resize=nwse] *){cursor:nwse-resize!important}
html[data-vl-resizing] *{user-select:none!important}
.vl-resize-sheet{position:fixed;inset:0;z-index:2147483647}

/* The player window: caption and statistics above Bilibili's player, a
   frame around it that takes no space. */
.vl-player-window{position:relative;display:flex;flex-direction:column;margin:0 -4px;padding:0 4px;z-index:2}
${wide} .vl-player-window{box-sizing:border-box;width:calc(var(--vl-player-w,0px) + 8px);max-width:none}
.vl-player-window>.xp-caption,.vl-player-window>.vl-body{position:relative;z-index:2}
/* \u5DF2\u770B in the caption, left of \u5BBD\u5C4F: caption ink with the title's shadow;
   a long title gives way first. */
.vl-caption-check{flex:none;display:inline-flex;align-items:center;gap:3px;margin:0 4px 0 6px;${import_chunk_CMSEFQFQ.xpFont};color:inherit;white-space:nowrap;text-shadow:var(--xp-dot) var(--xp-dot) var(--xp-caption-shadow);cursor:default}.vl-caption-check .xp-check{margin:0}
.vl-player-frame{position:absolute!important;left:0;top:0;width:100%;height:calc(100% + var(--vl-player-h,0px) + var(--vl-wmp-h,0px) + var(--vl-status-h,0px) + 4px);z-index:1;pointer-events:none;background:none!important;display:block!important}
${on2}[data-atelier-screen=web] .vl-player-frame,${on2}[data-atelier-screen=full] .vl-player-frame{display:none!important}
/* Its status bar, at the bottom of the window under the Media Player bar,
   with XP's size grip in the corner. */
${on2}{--vl-status-h:24px}
.vl-player-status{position:relative;z-index:2;box-sizing:border-box;height:var(--vl-status-h);min-height:0;margin:0;padding:2px 0 1px 3px;${import_chunk_CMSEFQFQ.xpFont};pointer-events:auto}
${wide} .vl-player-status{width:var(--vl-player-w)}
.vl-player-status>.xp-status-pane{flex:none}
.vl-player-status>.vl-status-spring{flex:1 1 auto}
/* \u663E\u793A \u25BE and \u5DE5\u5177 \u25BE in the player status bar: flat buttons filling their panes. */
.vl-player-status>:is(.vl-status-tools,.vl-status-display){padding:0}
:is(.vl-status-tools,.vl-status-display)>.xp-tool{height:100%;min-height:0;padding-top:0;padding-bottom:0}
/* The cover over the picture until the page first plays (cover.ts); the
   pointer on the picture shows the first frame instead. */
.bpx-player-video-area>.vl-cover{position:absolute!important;inset:0!important;width:auto!important;height:auto!important;margin:0;background:#000;pointer-events:none}
.bpx-player-video-area>.vl-cover:is([hidden],:hover),.bpx-player-video-area:hover>.vl-cover{display:none}
.vl-cover>img{display:block;width:100%;height:100%;object-fit:contain}
/* The picture window (image-window.ts), over the page. */
${import_chunk_4IZY4NFG.imageWindowCss}
/* The \u9AD8\u80FD\u8FDB\u5EA6\u6761 as LED dots (pbp-dots.ts). */
${pbpDotsCss(on2, full)}
.vl-status-grip{flex:none;align-self:flex-end;width:var(--xp-gripper-w,13px);height:var(--xp-gripper-h,13px);background:var(--xp-gripper-0) right bottom no-repeat}

/* The Media Player bar (media-bar.ts) under the player, inside its frame.
   Its art is on <html> as --wmp-*, tinted for the theme; each sprite holds
   its states side by side: normal, hover, down, disabled. Places are those of
   Media Player's FULLSCREENBOTTOMLAYOUT.WSZ: each button covers its socket
   in the bar art exactly. */
${on2}[data-vl-wmp]{--vl-wmp-h:57px}
.vl-wmp{position:relative;z-index:2;height:57px;margin:0;background:var(--wmp-bar-left) left top no-repeat,var(--wmp-bar-right) right top no-repeat,var(--wmp-bar-fill) left top repeat-x;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink);user-select:none;pointer-events:auto}
.vl-wmp *{box-sizing:border-box}
${wide} .vl-wmp{width:var(--vl-player-w)}
.vl-wmp-button{position:absolute;margin:0;padding:0;border:0;background:var(--art) 0 0 no-repeat;cursor:default}
.vl-wmp-button:hover{background-position:calc(-1 * var(--w)) 0}
.vl-wmp-button:active,.vl-wmp-button.vl-wmp-on{background-position:calc(-2 * var(--w)) 0}
.vl-wmp-button:disabled{background-position:calc(-3 * var(--w)) 0}
.vl-wmp-button:is([data-art=pause],[data-art=rew],[data-art=ffwd],[data-art=menu]):disabled{background-position:0 0;opacity:.5}
.vl-wmp-button:focus-visible{outline:1px dotted var(--xp-ink);outline-offset:-2px}
/* \u25C4\u25C4 \u25BA\u25BA lie over the seek bar's ends, as the layout stacks them (5 and 15
   over its 2): the green track comes out from under them. */
.vl-wmp-button[data-art=rew]{--art:var(--wmp-rew);--w:34px;left:4px;top:0;width:34px;height:20px;z-index:1}
.vl-wmp-button[data-art=ffwd]{--art:var(--wmp-ffwd);--w:34px;right:4px;top:0;width:34px;height:20px;z-index:1}
.vl-wmp-button[data-art=menu]{--art:var(--wmp-menu);--w:20px;left:11px;top:20px;width:20px;height:19px}
.vl-wmp-button[data-art=play]{--art:var(--wmp-play);--w:30px;left:33px;top:22px;width:30px;height:30px}
.vl-wmp-button[data-art=pause]{--art:var(--wmp-pause);--w:32px;left:32px;top:21px;width:32px;height:32px}
.vl-wmp-button[data-art=stop]{--art:var(--wmp-stop);--w:20px;left:68px;top:27px;width:20px;height:20px}
.vl-wmp-button[data-art=prev]{--art:var(--wmp-prev);--w:20px;left:106px;top:27px;width:20px;height:20px}
.vl-wmp-button[data-art=next]{--art:var(--wmp-next);--w:20px;left:131px;top:27px;width:20px;height:20px}
.vl-wmp-button[data-art=mute]{--art:var(--wmp-mute);--w:20px;left:169px;top:27px;width:20px;height:20px}
.vl-wmp-seek{position:absolute;left:33px;right:40px;top:2px;height:13px;outline:0}
.vl-wmp-seek>b{position:absolute;left:0;top:0;height:13px;overflow:hidden;pointer-events:none}
/* The strips are drawn 6 px past the track's right end, under \u25BA\u25BA's pill to
   its rounded rows: Media Player leaves a gap there that read as a break. */
.vl-wmp-seek>b::before{content:"";position:absolute;left:0;top:0;width:calc(var(--track,400px) + 6px);height:13px;background:var(--wmp-seek-played) 0 0/100% 13px no-repeat}
.vl-wmp-seek>.vl-wmp-buffered{opacity:.4}
.vl-wmp-seek>.vl-wmp-buffered::before{background-image:var(--wmp-seek-buffered)}
/* Media Player puts the thumb (rows 1-11) level with the strip, whose green
   is rows 2-9 over a grey line: it read as hanging low. A row up, it ends
   flush with that line (the user's pick, 2026-11-08). */
.vl-wmp-thumb{position:absolute;top:-1px;width:25px;height:13px;margin-left:-12px;background:var(--wmp-seek-thumb) 0 0 no-repeat;pointer-events:none}
.vl-wmp-seek:hover .vl-wmp-thumb{background-position:-25px 0}
.vl-wmp-seek[data-drag] .vl-wmp-thumb{background-position:-50px 0}
.vl-wmp-volume{position:absolute;left:194px;top:28px;width:73px;height:18px;outline:0}
.vl-wmp-volume>b{position:absolute;left:0;top:0;height:18px;overflow:hidden;background:var(--wmp-volume-fill) 0 0 no-repeat;pointer-events:none}
.vl-wmp-volume>i{position:absolute;top:0;width:9px;height:17px;margin-left:-4px;background:var(--wmp-volume-thumb) 0 0 no-repeat;pointer-events:none}
.vl-wmp-volume:hover>i{background-position:-9px 0}
.vl-wmp-volume[data-drag]>i{background-position:-18px 0}
.vl-wmp-plate{position:absolute;left:290px;right:44px;top:28px;height:22px;display:flex;align-items:center;gap:8px}
.vl-wmp-status{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vl-wmp-word{margin-right:1em}
.vl-wmp-tight .vl-wmp-word{display:none}
.vl-wmp-tools{flex:none;display:flex;align-items:center;gap:2px}
.vl-wmp-tool{display:inline-flex;align-items:center;gap:1px;height:20px;margin:0;padding:0 5px;border:1px solid transparent;border-radius:2px;background:none;color:inherit;font:inherit;white-space:nowrap;cursor:default}
.vl-wmp-tool:hover{border-color:color-mix(in srgb,currentColor 45%,transparent);background:color-mix(in srgb,#fff 35%,transparent)}
.vl-wmp-tool:active{border-color:color-mix(in srgb,currentColor 60%,transparent);background:color-mix(in srgb,#000 8%,transparent)}
.vl-wmp-tool.vl-wmp-icon{width:20px;padding:0;justify-content:center}
/* A button whose menu is open stays pressed, as XP's drop-downs do. */
.xp-tool[data-menu-open]{border-image-source:var(--xp-tool-2)}
.xp-button[data-menu-open]{border-image-source:var(--xp-button-2)!important}
.vl-wmp-button[data-menu-open]{background-position:calc(-2 * var(--w)) 0}
.vl-wmp-tool[data-menu-open]{border-color:color-mix(in srgb,currentColor 60%,transparent);background:color-mix(in srgb,#000 8%,transparent)}
.vl-wmp-tool img{display:block;width:18px;height:18px}
.vl-wmp-tip{position:fixed;z-index:2147483646;pointer-events:none}
.vl-wmp-tip[data-shot]{display:flex;flex-direction:column;align-items:center;gap:2px;max-width:none;padding:3px 3px 2px;white-space:nowrap}
.vl-seek-shot{position:relative;flex:none;overflow:hidden;background:#000;border:1px solid var(--xp-shadow3d)}
.vl-seek-shot[hidden]{display:none}
.vl-seek-shot-img{position:absolute;left:0;top:0;display:block;max-width:none!important;max-height:none!important;image-rendering:auto!important;pointer-events:none}
.vl-seek-time{display:block;text-align:center;font-variant-numeric:tabular-nums}
/* Bilibili's own control bar hides while ours is up; the mini player and
   full screen keep theirs. Its buttons stay in the page and do the work. */
${on2}[data-vl-wmp]:not([data-atelier-screen=web],[data-atelier-screen=full],[data-atelier-screen=mini]) :is(.bpx-player-control-wrap,[class*=bpx-player-shadow-progress]){opacity:0!important;pointer-events:none!important}
/* \u5168\u5C4F and \u7F51\u9875\u5168\u5C4F (media-fullscreen.ts): Media Player's full-screen bars
   over the picture, inside Bilibili's player box. Its control bar keeps only
   its sending bar, moved into the middle of our black strip; its title bar
   gives way to ours. They hide with Bilibili's controls when the pointer
   rests (data-ctrl-hidden). */
.vl-wmp-fs{display:none}
/* Window chrome, as the bar under the player: a click on it leaves no text
   caret (one blinked on in the header left of the pin). */
${full} .vl-wmp-fs{display:block;position:absolute;inset:0;z-index:70;pointer-events:none;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink);user-select:none}
.vl-wmp-fs *{box-sizing:border-box}
.vl-wmp-fs-top,.vl-wmp-fs-bottom{position:absolute;left:0;right:0;pointer-events:auto;visibility:visible;transition:opacity .2s,visibility 0s}
.bpx-player-container[data-ctrl-hidden=true] .vl-wmp-fs:not([data-pinned]) :is(.vl-wmp-fs-top,.vl-wmp-fs-bottom){opacity:0;visibility:hidden;pointer-events:none;transition:opacity .2s,visibility 0s linear .2s}
/* Media Player's top bar is 32 rows of its 43: its pin hangs in a round
   socket into the 11 black rows under it, over the picture. Here the header
   is the bar alone: the left of its art (the Windows logo) without the
   socket, the pin in the bar, cut to its round button. The title is 12 pt
   in the XP pixel font (--xp-title-*), centred on the bar. */
.vl-wmp-fs-top{top:0;height:32px;background:var(--wmp-top-fill) left top repeat-x}
.vl-wmp-fs-top::before{content:"";position:absolute;left:0;top:0;width:110px;height:32px;background:var(--wmp-top-left) left top no-repeat;pointer-events:none}
.vl-wmp-fs-title{position:absolute;left:150px;right:44px;top:0;font:bold var(--xp-title-size,15px)/32px var(--xp-title-font,var(--xp-font));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vl-wmp-button[data-art=pin]{--art:var(--wmp-pin);--w:24px;left:118px;top:4px;width:24px;height:24px;clip-path:circle(11.5px at 12px 12px)}
.vl-wmp-button[data-art=exit]{--art:var(--wmp-exit);--w:18px;right:12px;top:7px;width:18px;height:18px}
.vl-wmp-fs :is(.vl-wmp-button[data-art=pin],.vl-wmp-button[data-art=exit]):disabled{background-position:0 0;opacity:.5}
.vl-wmp-fs-bottom{bottom:0}
.vl-wmp-fs-strip{display:flex;align-items:center;justify-content:space-between;gap:16px;height:34px;padding:0 8px;background:#000;color:#fff}
.vl-wmp-fs-strip>span{min-width:0;max-width:calc(50% - 330px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${full} :is(.bpx-player-control-top,.bpx-player-control-bottom-left,.bpx-player-control-bottom-right,.bpx-player-control-mask,.bpx-player-top-wrap,[class*=bpx-player-shadow-progress]){display:none!important}
${full} .bpx-player-control-wrap{z-index:80!important;pointer-events:none!important}
${full} .bpx-player-control-bottom-center{position:absolute!important;left:50%!important;bottom:57px!important;height:34px!important;transform:translateX(-50%);max-width:640px;pointer-events:auto}

.vl-fs-layout{position:absolute;left:146px;top:5px;width:22px;height:22px;padding:0;border:1px solid var(--xp-shadow3d);border-radius:3px;background:var(--xp-face);color:var(--xp-ink);cursor:pointer}
.vl-fs-layout::before{content:"";display:block;width:14px;height:10px;margin:auto;box-sizing:border-box;border:1px solid currentColor;border-inline-width:3px}
.vl-fs-layout:hover,.vl-fs-layout[aria-pressed=true]{box-shadow:inset 0 0 0 1px currentColor}
.vl-fs-layout:not([hidden])~.vl-wmp-fs-title{left:174px}
.vl-wmp-fs [hidden]{display:none!important}
/* Rotate the transport with its artwork and clock. The tools move to the title bar. */
${sides}{container-type:size}
${sides} .vl-wmp-fs-bottom{inset:0;pointer-events:none}
${sides} .vl-wmp-fs-strip{display:none}
${sides} .vl-wmp{position:absolute;left:57px;top:0;width:100cqh;transform-origin:0 0;transform:rotate(90deg)}
${sides} :is(.vl-wmp-seek,.vl-wmp-volume){touch-action:none}
${sides} .vl-wmp-plate{pointer-events:none}
${sides} .vl-wmp-fs-top{--logo-space:clamp(22px,calc(100cqh - 440px),98px);isolation:isolate;inset:0 0 0 auto;display:flex;flex-direction:column;align-items:center;gap:4px;width:32px;height:100%;padding:var(--logo-space) 0 8px;background:none;overflow:hidden}
${sides} .vl-wmp-fs-top::before,${sides} .vl-wmp-fs-top::after{content:"";position:absolute;left:32px;top:0;height:32px;transform-origin:0 0;transform:rotate(90deg);pointer-events:none;z-index:-1}
${sides} .vl-wmp-fs-top::before{width:100cqh;background:var(--wmp-top-fill) left top repeat-x}
${sides} .vl-wmp-fs-top::after{width:var(--logo-space);background:var(--wmp-top-left) calc((var(--logo-space) - 110px) / 2) top no-repeat}
${sides} .vl-wmp-fs-top>button{position:static;flex:none}
${sides} .vl-wmp-fs-top>[data-art=exit]{margin-top:4px}
${sides} .vl-wmp-fs-top .vl-wmp-fs-title{position:static;flex:1 1 0;min-height:min(3em,9cqh);width:100%;margin:5px 0;writing-mode:vertical-rl;text-orientation:upright;letter-spacing:1px}
${sides} .vl-fs-digit-pair{text-combine-upright:all;letter-spacing:0}
${sides} .vl-wmp-tools{flex:0 1 auto;flex-direction:column;gap:2px;width:100%;min-height:0;overflow:auto;scrollbar-width:none}
${sides} .vl-wmp-tool{flex:none;justify-content:center}
${sides} .vl-wmp-tool[aria-haspopup=menu]{flex-direction:column;height:auto;padding:2px 0}
${sides} .vl-wmp-tool[aria-haspopup=menu]>span:first-child{writing-mode:vertical-rl;text-orientation:sideways;line-height:18px}
${sides} .vl-wmp-tool .vl-drop{transform:rotate(90deg);margin:2px 0}
/* The XP filter snaps text on screen axes. Keep the rotated glyphs on their own baseline. */
${sides} :is(.vl-wmp-clock,.vl-wmp-tool[aria-haspopup=menu]) .xp-text{position:static;filter:none}
${sides} .vl-side-send{width:22px;height:22px;padding:0;background:var(--vl-icon-bubble) center/16px 16px no-repeat}
@container (max-height:480px){${sides} .vl-wmp-plate{left:auto;right:4px;top:44px;width:max-content;max-width:100%;height:13px;line-height:13px}}
html:has(${sides} [data-menu-open]) .vl-menu{min-width:96px}
.bpx-player-container[data-ctrl-hidden=true] ${sides}:not([data-pinned],[data-composing]) :is(.vl-wmp-fs-top,.vl-wmp-fs-bottom){visibility:hidden}
.bpx-player-container[data-ctrl-hidden=true] ${sides}[data-composing] :is(.vl-wmp-fs-top,.vl-wmp-fs-bottom){opacity:1;visibility:visible;pointer-events:auto}
/* Web fullscreen occlusion: keep the page behind the fixed player dark and
   un-painted (visibility:hidden preserves layout and scroll geometry) so GPU
   video-surface transitions after tab switches can never bleed page chrome through.
   Also clear --xp-crisp on hidden background containers in web/full screen:
   visibility:hidden does not suppress SVG url(#atelier-xp-crisp) filter passes,
   and hidden SVG filters behind the fixed <video> cause Chromium's compositor
   to clear the video rect to transparent RGBA(0,0,0,0) (white screen) on tab resume. */
${on2} .bpx-player-video-area{background-color:#000!important}
${on2}[data-atelier-screen=web],${on2}[data-atelier-screen=web] :is(body,#app,#__next,.bpx-player-container[data-screen=web],.bpx-player-primary-area,.bpx-player-video-area){background-color:#000!important;background-image:none!important}
${on2}[data-atelier-screen=web] :is(.vl-player-window,.vl-player-status,.vl-window:not(.vl-image-window):not(.vl-dialog),#danmukuBox,#bilibili-player-placeholder,#biliMainHeader,#bili-header-container,.left-container-under-player,.right-container,.playlist-container--right,.plp-r,.video-info-container){visibility:hidden!important}
${on2}[data-atelier-screen=web] .vl-wmp:not(.vl-wmp-fs .vl-wmp){visibility:hidden!important}
${on2}:is([data-atelier-screen=web],[data-atelier-screen=full]) :is(.vl-player-window,.vl-player-status,.vl-window:not(.vl-image-window):not(.vl-dialog),#danmukuBox,#bilibili-player-placeholder,#biliMainHeader,#bili-header-container,.left-container-under-player,.right-container,.playlist-container--right,.plp-r,.video-info-container),${on2}:is([data-atelier-screen=web],[data-atelier-screen=full]) .vl-wmp:not(.vl-wmp-fs .vl-wmp){--xp-crisp:none}
${sidePlayer} .bpx-player-control-bottom-center{display:none!important}
${sidePlayer}:has(.vl-wmp-fs[data-composing]) .bpx-player-control-bottom-center{display:flex!important;left:auto!important;right:36px!important;bottom:34px!important;transform:none!important;width:min(284px,calc(100% - 42px))!important;height:auto!important;padding:0!important}
${sidePlayer} .bpx-player-sending-bar{display:grid!important;grid-template-columns:auto auto 1fr;align-items:center;justify-items:start;width:100%!important;min-width:0!important;height:auto!important;padding:4px!important}
${sidePlayer} .bpx-player-dm-root{display:contents!important}
${sidePlayer} .bpx-player-video-inputbar{display:flex!important;grid-column:1 / -1;width:100%!important;min-width:0!important;margin:0!important}

/* \u7B80\u4ECB\u4E0E\u8BC4\u8BBA */
.vl-info-window{margin:12px -4px 0}
.vl-toolbar{padding:3px 4px}
.vl-toolbar .xp-tool{gap:5px;min-height:28px;padding:3px 9px;font-variant-numeric:tabular-nums}
.vl-info{display:flex;flex-direction:column;gap:8px;padding:2px 8px 10px;min-width:0}
.vl-desc{margin:12px 0 0;min-width:0}
.vl-desc>legend{float:none;width:auto;font-size:inherit;line-height:inherit}
.vl-desc-text{white-space:pre-wrap;overflow-wrap:anywhere;margin:0 0 8px}

/* Swapped layout (\u8BC4\u8BBA\u53F3\u680F): \u7B80\u4ECB\u4E0E\u8BC4\u8BBA moves to the right column with its own
   XP scrollbar aligned 4px above the viewport bottom (capped to one viewport and
   never stretched past actual content), while \u76F8\u5173\u63A8\u8350 moves under the player. */
${on2}[data-vl-info-right] :is(.right-container-inner,.playlist-container--right,.plp-r){padding-bottom:4px!important}
${on2}[data-vl-info-right] .vl-info-window{margin:0}
${on2}[data-vl-info-right] .vl-info-window .vl-toolbar{padding:2px 3px}
${on2}[data-vl-info-right] .vl-info-window .vl-toolbar .xp-tool{min-height:24px;padding:2px 6px}
${on2}[data-vl-info-right] .vl-info-window .vl-info{max-height:max(180px,calc(100vh - ${import_chunk_AKDU5LI7.headerBottomCss} - 120px));overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:2px 6px 10px}
${on2}[data-vl-info-right] :is(.vl-rec-window,.vl-season-rec-window){margin:12px -4px 0}
${on2}[data-vl-info-right] :is(.vl-rec-window,.vl-season-rec-window) .vl-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));gap:4px 8px;padding:6px 8px 0}
${on2}[data-vl-info-right] :is(.vl-rec-window,.vl-season-rec-window) .vl-next .vl-tile{max-width:420px}

/* In-page mini-player (\u753B\u4E2D\u753B, data-screen="mini") XP Luna window frame */
.vl-mini-caption{display:none}
${on2}[data-atelier-screen=mini] .bpx-player-container[data-screen=mini]{overflow:visible!important;border-radius:0!important;box-sizing:content-box!important;background-color:#000!important;box-shadow:2px 3px 10px #0006!important;border:0 solid var(--xp-caption)!important;border-width:0 var(--xp-frame-r,4px) var(--xp-frame-b,4px) var(--xp-frame-l,4px)!important;border-image-source:var(--xp-frame-0)!important;border-image-slice:var(--xp-frame-slice)!important;border-image-width:0 var(--xp-frame-r,4px) var(--xp-frame-b,4px) var(--xp-frame-l,4px)!important;border-image-repeat:stretch!important;image-rendering:pixelated}
${on2}[data-atelier-screen=mini] .bpx-player-container[data-screen=mini]>.vl-mini-caption{display:flex;position:absolute;bottom:100%;left:calc(-1 * var(--xp-frame-l,4px));right:calc(-1 * var(--xp-frame-r,4px));z-index:20;margin:0;pointer-events:auto}
${on2}[data-atelier-screen=mini] .bpx-player-container[data-screen=mini] :is(.bpx-player-primary-area,.bpx-player-video-area,.bpx-player-mini-warp){border-radius:0!important}
${on2}[data-atelier-screen=mini] .bpx-player-container[data-screen=mini] .bpx-player-mini-close{opacity:0!important;pointer-events:none!important}
.vl-tags{display:flex;flex-wrap:wrap;gap:4px 14px}
.vl-tag{color:var(--xp-task-link)!important;text-decoration:none}.vl-tag::before{content:"#"}.vl-tag:hover{text-decoration:underline}
${(0, import_chunk_4IZY4NFG.commentAreaStyles)("#atelier-video-comments")}
#atelier-video-comments .adc-comments{margin:0}
#atelier-video-comments .acm-original{display:none}

/* Right column */
${wide} .vl-up-window{margin-top:calc(var(--vl-head-h,0px) + var(--vl-player-h,0px) + var(--vl-wmp-h,0px) + var(--vl-status-h,0px) + 12px)}
/* The folded header's compact bar over the UP window takes that place under
   the \u5BBD\u5C4F player; it sticks at the top once the page scrolls to it. */
${wide} .lh-compact:not([hidden]):has(~.vl-up-window){margin-top:calc(var(--vl-head-h,0px) + var(--vl-player-h,0px) + var(--vl-wmp-h,0px) + var(--vl-status-h,0px) + 12px)}
${wide} .lh-compact:not([hidden])~.vl-up-window{margin-top:0}
/* On the \u756A\u5267 page Bilibili's cashier keeps 14 px above it: under the bar the
   column's windows start 8 px down, as on the other player pages. */
${on2} .plp-r>.lh-compact:not([hidden])~#pc-cashier-wrapper-normal{margin-top:0!important}
.vl-up{display:flex;gap:9px;padding:9px 9px 6px}
.vl-up-face{flex:none;display:block;width:48px;height:48px;border:1px solid var(--xp-edge)}
.vl-up-face img{display:block;width:100%;height:100%;object-fit:cover}
.vl-up-info{min-width:0;display:flex;flex-direction:column;gap:3px}
.vl-up-info p{margin:0;overflow-wrap:anywhere}
.vl-up-name{font-weight:bold;color:var(--xp-task-link)!important;text-decoration:none;overflow-wrap:anywhere}.vl-up-name:hover{text-decoration:underline}
.vl-up-actions{display:flex;flex-wrap:wrap;gap:4px;padding:0 9px 9px}
.vl-up-actions>*{min-width:0!important;padding-left:8px!important;padding-right:8px!important}
.vl-up-actions>.vl-up-block{min-width:56px!important}
.vl-team{display:flex;flex-direction:column;max-height:260px;overflow:auto;padding:4px}
.vl-member{display:flex;align-items:center;gap:8px;padding:4px}
.vl-member-face{flex:none;display:block;width:32px;height:32px;border:1px solid var(--xp-edge)}
.vl-member-face img{display:block;width:100%;height:100%;object-fit:cover}
.vl-member-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.vl-member-text>*{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vl-follow-small{min-height:21px!important;padding:1px 6px!important}

.vl-listview{display:flex;flex-direction:column;background:var(--xp-window);border:1px solid var(--xp-edge);min-height:0}
.vl-lv-head{display:grid;flex:none;background:var(--xp-face)}
.vl-lv-col{padding:2px 6px;border:0 solid transparent;${image("header", 0)};image-rendering:pixelated;white-space:nowrap}
.vl-lv-rows{position:relative;overflow:auto}
.vl-lv-row{position:relative;display:grid;align-items:center;min-height:22px;color:var(--xp-ink)!important;text-decoration:none!important;cursor:default}
.vl-lv-row:hover{background:color-mix(in srgb,var(--xp-highlight) 12%,var(--xp-window))}
.vl-lv-row[data-current]{background:var(--xp-highlight);color:var(--xp-highlight-ink)!important}
.vl-lv-row[data-viewed]{color:var(--xp-graytext)!important}
.vl-lv-row[data-sub] .vl-lv-cell:nth-child(2){padding-left:18px}
.vl-lv-cell{padding:0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vl-num{text-align:right}.vl-check{display:flex;justify-content:center}.vl-check .xp-check{margin:0}
.vl-pod-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 6px 0}
.vl-pod-tabs{margin:4px 4px -1px}
.vl-pod-panel{margin:4px 6px 6px;padding:4px}
.vl-pod-tabs:not([hidden])+.vl-pod-panel{margin-top:0}
.vl-pod-list .vl-lv-rows{max-height:250px}
.vl-pod-list :is(.vl-lv-head,.vl-lv-row){grid-template-columns:34px minmax(0,1fr) 58px 40px}

/* /list/'s play list: a toolbar, the details view and a status bar. With the
   danmaku window folded the column ends about where the player does, as on
   Bilibili's page; in wide mode the list is 344 px, as there. */
.vl-list-tools{display:flex;align-items:center;gap:4px;padding:3px 4px}
.vl-list-tools .xp-tool{gap:3px;min-height:24px;padding:2px 7px}
.vl-list-spacer{flex:1}
.vl-list-tools .xp-button{min-width:0!important;padding-left:8px!important;padding-right:8px!important;text-decoration:none!important}
.vl-list-view{margin:0 6px 6px}
.vl-list-view .vl-lv-rows{max-height:max(160px,calc(var(--vl-player-h,480px) + var(--vl-wmp-h,0px) + var(--vl-status-h,0px) - 252px))}
${wide} .vl-list-view .vl-lv-rows{max-height:344px}
/* Numbers get just their width: 153.2\u4E07, 1:02:03 and \u5DF2\u5931\u6548 fit, the title takes the rest. */
.vl-list-view :is(.vl-lv-head,.vl-lv-row){grid-template-columns:28px minmax(0,1fr) 50px 54px 44px}
.vl-list-view :is(.vl-lv-cell,.vl-lv-col):not(:nth-child(2)){padding-left:4px;padding-right:4px}
.vl-lv-row[data-invalid]{color:var(--xp-graytext)!important}
.vl-tree-toggle{position:relative;display:inline-block;width:9px;height:9px;margin:0 4px 0 0;vertical-align:-1px;border:1px solid var(--xp-shadow3d);background:var(--xp-window)}
.vl-tree-toggle::before{content:"";position:absolute;left:1px;right:1px;top:3px;height:1px;background:var(--xp-ink)}
.vl-tree-toggle[data-open=false]::after{content:"";position:absolute;top:1px;bottom:1px;left:3px;width:1px;background:var(--xp-ink)}
.vl-row-remove{position:absolute;right:2px;top:50%;transform:translateY(-50%);min-height:18px!important;padding:0 6px!important;visibility:hidden;background:var(--xp-face)}
.vl-lv-row:hover .vl-row-remove,.vl-row-remove[data-confirm]{visibility:visible}
.vl-list-status .xp-status-pane:last-child{flex:0 1 auto;max-width:60%}

/* \u756A\u5267: the player has a grid cell of its own and the left column starts a
   player's height below the top (runtime.ts pads it). The page's 30 px under
   the header goes, so the windows start under it as on /video/ and /list/. */
${on2} .main-container:has(>.plp-layout){margin-top:0!important}
/* Bilibili sticks the shorter column at min(header + 14 px, viewport - column
   - 280 px); the 14 px sat inside that margin. Under the header now, a column
   short enough (a window minimized) would drop 14 px, the windows above too.
   layout.ts places it by the same rule (--vl-stick) without the delay, and
   holds it in place (--vl-hold-top) when a window minimized would move it. */
${on2} .main-container .plp-r.sticky{top:var(--vl-hold-top,var(--vl-stick,min(var(--plp-right-sticky-top,0px),${import_chunk_AKDU5LI7.headerBottomCss})))!important}
.vl-season{display:flex;gap:9px;padding:9px 9px 6px}
.vl-season-cover{flex:none;display:block;width:72px;height:96px;border:1px solid var(--xp-edge);background:var(--xp-window)}
.vl-season-cover img{display:block;width:100%;height:100%;object-fit:cover;image-rendering:auto}
.vl-season-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.vl-season-info p{margin:0;overflow-wrap:anywhere}
.vl-season-actions{display:flex;flex-wrap:wrap;gap:4px;margin-top:auto}
.vl-season-actions .xp-button{min-width:0!important;padding-left:8px!important;padding-right:8px!important}
.vl-season-info .vl-nowrap{white-space:nowrap}
.vl-season-stats{display:grid;grid-template-columns:repeat(auto-fill,minmax(69px,1fr));gap:3px;margin:0 9px 6px;padding:0;list-style:none}
.vl-season-stats[hidden]{display:none}
.vl-counter{min-width:0!important;padding:2px 4px!important;gap:3px!important;margin:0!important}
.vl-counter:is(:hover,:active){border-image-source:var(--xp-button-0)!important}
.vl-counter img{display:block;width:16px;height:16px}
.vl-season-progress,.vl-season-up{display:flex;align-items:center;gap:6px;padding:0 9px 6px}
.vl-season-progress .xp-tool{min-height:21px;padding:1px 7px}
.vl-season-texts{display:flex;flex-direction:column;gap:6px;padding:0 9px 9px}
.vl-season-text{display:flex;flex-direction:column;margin:0;min-width:0}
.vl-season-text>legend{float:none;width:auto;font-size:inherit;line-height:inherit}
.vl-clamp{white-space:pre-wrap;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.vl-season-text[data-open] .vl-clamp{display:block}
.vl-more{align-self:flex-end;margin:2px 0 0;padding:0;border:0;background:none;font:inherit;cursor:pointer}
.vl-ep-top{display:flex;align-items:center;gap:6px;padding:6px 6px 0}
.vl-ep-top select{min-width:0;max-width:140px}
.vl-ep-where{margin-left:auto;white-space:nowrap}
.vl-ep-list .vl-lv-rows{max-height:300px}
.vl-ep-list :is(.vl-lv-head,.vl-lv-row){grid-template-columns:var(--vl-ep-cols,34px minmax(72px,1fr) 46px 70px 40px 34px);min-width:var(--vl-ep-min,0)}
.vl-ep-list .vl-lv-head{position:sticky;top:0;z-index:1}
.vl-ep-list :is(.vl-lv-cell,.vl-lv-col):not(:nth-child(2)){padding-left:4px;padding-right:4px}
.vl-lv-sort{margin:0;font:inherit;color:inherit;text-align:left;background:none;cursor:default}
.vl-ep-badge{color:var(--xp-muted)}
.vl-lv-row[data-current] .vl-ep-badge{color:inherit}
.vl-lv-group{padding:3px 6px;font-weight:bold;background:var(--xp-face);border-bottom:1px solid var(--xp-shadow3d)}
.vl-season-tile .vl-poster{width:60px;height:80px}
.vl-tile.vl-season-tile>.vl-viewed{left:calc(5px + 60px - 4px)}

.vl-next{padding:6px 6px 0}
.vl-next-head{display:flex;align-items:center;justify-content:space-between;padding:0 3px 2px}
.vl-auto{display:inline-flex;align-items:center;cursor:default}
.vl-separator{height:0;margin:6px 6px 2px;border-top:1px solid var(--xp-shadow3d);border-bottom:1px solid var(--xp-light3d)}
.vl-tiles{display:flex;flex-direction:column;padding:4px 6px 0}
.vl-tile{position:relative}
.vl-tile-link{display:flex;gap:8px;padding:4px;color:var(--xp-ink)!important;text-decoration:none!important;border:1px solid transparent}
.vl-tile-link:hover{background:color-mix(in srgb,var(--xp-highlight) 12%,var(--xp-face));border-color:color-mix(in srgb,var(--xp-highlight) 45%,var(--xp-face))}
.vl-cover{position:relative;flex:none;width:140px;height:79px;border:1px solid var(--xp-edge);background:var(--xp-window);overflow:hidden}
.vl-cover img{display:block;width:100%;height:100%;object-fit:cover;image-rendering:auto}
.vl-duration{position:absolute;right:2px;bottom:2px;padding:0 3px;color:#fff;background:#000b}
.vl-tile-info{display:flex;flex-direction:column;gap:3px;min-width:0}
.vl-tile-title{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.vl-tile-up,.vl-tile-stats,.vl-tile-date{color:var(--xp-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vl-up-badge{display:inline-block;margin-right:4px;padding:0 2px;border:1px solid currentColor;line-height:1}
.vl-tile-up-link{color:inherit!important;text-decoration:none!important}.vl-tile-up-link:hover{color:var(--xp-task-link)!important;text-decoration:underline!important}
.vl-tile[data-viewed] .vl-tile-link,.vl-tile[data-viewed] .vl-tile-link :is(.vl-tile-up,.vl-tile-stats,.vl-tile-date){color:var(--xp-graytext)!important}
.vl-tile[data-viewed] .vl-cover img{opacity:var(--atelier-viewed-opacity,.45)}
.vl-tile[data-blocked]{outline:1px dashed #a33024;outline-offset:-1px}
.vl-tile>.vl-viewed{position:absolute;top:9px;left:calc(5px + 140px - 4px);transform:translateX(-100%);min-width:0!important;min-height:21px!important;padding:1px 6px!important;z-index:1}
.vl-expand{display:flex;justify-content:center;padding:6px 0 10px}
.vl-empty{margin:0;padding:16px;text-align:center}

/* Menus and dialogs */
${import_chunk_4IZY4NFG.lunaDialogCss}
`;
var dm = `${skin} #danmukuBox`;
var adv = `${dm} .bpx-player-adv-danmaku-panel`;
var locked = `${dm} .bpx-player-adv-danmaku-panel.mask`;
var button = `box-sizing:border-box;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important;background:var(--xp-fallback,var(--xp-face))!important;border:0 solid transparent;border-radius:0!important;box-shadow:none!important;${image("button", 0)};image-rendering:pixelated;cursor:default!important`;
var buttonInside = "background:none!important;border:0!important;border-radius:0!important;padding:0!important;min-width:0!important;height:auto!important;line-height:inherit!important;font:inherit!important;color:inherit!important";
var check = (part) => `content:"";flex:none;width:var(--xp-${part}-w,13px);height:var(--xp-${part}-h,13px);margin:0 4px 0 0;background:var(--xp-${part}-0) center/100% 100% no-repeat;image-rendering:pixelated`;
var videoSkinCss = `
${dm}{margin:0 0 8px!important}
/* Bilibili's placeholder around the player's box is 44 px of gray: folded,
   it would show under our caption. */
${dm} :is(.danmaku-wrap,.bpx-docker){min-height:0!important;background:none!important;border-radius:0!important}
/* Fold and unfold instantly, matching our other XP windows instead of Bilibili's slide transition. */
${dm} :is(.danmaku-wrap,.bpx-docker,.bui-collapse-wrap,.bui-collapse-header,.bui-collapse-arrow,.bui-collapse-body,.bpx-player-wraplist,.bpx-player-filter-wrap,.bpx-player-dm,.bpx-player-dm-wrap){transition:none!important;animation:none!important}
${dm} .bui-collapse-wrap{position:relative;box-sizing:border-box;width:100%;${frame};background:linear-gradient(var(--xp-face),var(--xp-face)) 0 var(--xp-caption-h,29px)/100% 100% no-repeat;border-radius:0;box-shadow:none;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)}
/* The caption is the player's collapse header. It lets the pointer through,
   so its tabs stay apart from it; runtime.ts folds the window from a click on
   the caption, as our windows fold, through the player's arrow. */
${dm} .bui-collapse-header{${caption};position:static!important;width:auto!important;height:auto;border-radius:0;cursor:default;pointer-events:none}
${dm} .bui-collapse-header::before{content:"";flex:none;width:16px;height:16px;background:var(--vl-dm-icon) no-repeat;image-rendering:pixelated}
${dm} .bpx-player-filter{order:1;flex:1;min-width:0;width:auto;height:auto;margin:0!important;padding:0!important;position:static!important}
${dm} .bpx-player-filter::before{content:"\u5F39\u5E55";font:bold var(--xp-caption-size)/var(--xp-line) var(--xp-caption-font);color:var(--xp-caption-ink);text-shadow:var(--xp-dot) var(--xp-dot) var(--xp-caption-shadow);${crisp}}
${dm} :is(.bpx-player-filter>.bui-area,.bui-dropdown-wrap){position:static!important}
/* The player pins this arrow absolutely to the corner; ours sits in the caption row. */
${dm} .bui-collapse-arrow{position:static!important;inset:auto!important;transform:none!important;order:2;flex:none;width:var(--xp-close-w,21px);height:var(--xp-close-h,21px);margin:0;background:var(--xp-minimize-0) center/100% 100% no-repeat;image-rendering:pixelated;pointer-events:auto}
${dm} .bui-collapse-arrow:hover{background-image:var(--xp-minimize-1)}
${dm} .bui-collapse-wrap-folded .bui-collapse-arrow{background-image:var(--xp-restore-0)}
${dm} .bui-collapse-wrap-folded .bui-collapse-arrow:hover{background-image:var(--xp-restore-1)}
${dm} .bui-collapse-arrow *{display:none}
/* \u5F39\u5E55\u5217\u8868 \u25BE is gone. Its menu, always open under the caption, is the
   window's tabs: the player hides the current page's item, we show it as
   the selected tab. A click lands on the player's own item. */
${dm} .bui-dropdown-display{display:none!important}
${dm} .bui-dropdown-items{position:absolute!important;inset:calc(var(--xp-caption-h,29px) + 4px) 8px auto 8px!important;z-index:3;display:flex!important;align-items:flex-end;height:22px;padding:0 2px!important;margin:0!important;background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;transform:none!important;opacity:1!important;visibility:visible!important;pointer-events:auto}
/* At fractional zoom, CSS borders snap but the caption's negative margins
   do not. Reserve the same lengths as padding and let border-image paint
   the frame. The inset shadows supply the sides until its bitmap loads. */
${on2}[data-atelier-page-zoom] .xp-window.vl-window,${skin}[data-atelier-page-zoom] #danmukuBox .bui-collapse-wrap{border-inline-width:0;padding-inline:var(--xp-frame-l,4px) var(--xp-frame-r,4px);box-shadow:inset var(--xp-frame-l,4px) 0 var(--xp-fallback-caption,var(--xp-caption)),inset calc(-1 * var(--xp-frame-r,4px)) 0 var(--xp-fallback-caption,var(--xp-caption))}
${skin}[data-atelier-page-zoom] #danmukuBox .bui-dropdown-items{left:calc(8px + var(--xp-frame-l,4px))!important;right:calc(8px + var(--xp-frame-r,4px))!important}
${dm} .bui-collapse-wrap-folded .bui-dropdown-items{display:none!important}
${dm} .bui-dropdown-item{${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important;position:relative;top:0;display:inline-flex!important;align-items:center;height:auto!important;min-height:21px;padding:2px 7px 3px!important;margin:0!important;border:0 solid transparent;border-radius:0!important;background:var(--xp-fallback,var(--xp-face))!important;${image("tab", 0)};image-rendering:pixelated;cursor:default;white-space:nowrap}
${dm} .bui-dropdown-item:first-child{border-image-source:var(--xp-tab-left-0)}
${dm} .bui-dropdown-item:hover{border-image-source:var(--xp-tab-1)}
${dm} .bui-dropdown-item:first-child:hover{border-image-source:var(--xp-tab-left-1)}
${dm} .bui-dropdown-item.bui-hide{top:-1px;z-index:2;border-image-source:var(--xp-tab-2);color:var(--xp-pressed-ink)!important;box-shadow:0 1px 0 var(--xp-tab-active-bg,var(--xp-window))}
${dm} .bui-dropdown-item.bui-hide:first-child{border-image-source:var(--xp-tab-left-2)}
/* One tab page under the tabs holds the player's panes. The player sizes
   the body and the page; our tabs and margins go around them (the page's
   bottom border lands in the body's padding, which nothing clips). */
${dm} .bui-collapse-body{box-sizing:content-box!important;width:auto!important;padding:25px 6px 6px;background:var(--xp-face)}
${dm} .bui-collapse-wrap:not(.bui-collapse-wrap-folded) .bui-collapse-body{height:auto!important}
${dm} .bui-collapse-wrap-folded .bui-collapse-body{height:0!important;padding:0!important;overflow:hidden!important}
${dm} .bpx-player-wraplist{box-sizing:content-box!important;width:auto!important;background:var(--xp-tab-body-0) left top/100% var(--xp-tab-body-h) no-repeat,var(--xp-window);border:0 solid var(--xp-edge);${image("tab-pane", 0, false)};border-width:1px;image-rendering:pixelated}
${dm}[style*="--vl-dm-cap-h:"] .bpx-player-wraplist{max-height:var(--vl-dm-cap-h)!important}
${dm}[style*="--vl-dm-cap-list:"] :is(.bpx-player-dm-wrap,.bpx-player-dm-load-status){max-height:var(--vl-dm-cap-list)!important}
${dm} .bpx-player-filter-wrap{background:transparent!important;color:var(--xp-ink)}
${dm} .bui-collapse-body :is(span,div,label,p,li,button){font-family:var(--xp-font)}
${dm} .bui-collapse-body :is(input[type=text],input[type=number],input:not([type]),textarea){${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink);background:var(--xp-window);border:1px solid var(--xp-edge);border-radius:0;box-shadow:none;outline:none}
${dm} .bui-collapse-body :is(input,textarea)::placeholder{color:var(--xp-graytext);opacity:1}
${(0, import_chunk_CMSEFQFQ.xpScrollbarCss)(dm)}
/* Permanent 17px XP Luna scrollbars for BetterScroll panels inside #danmukuBox
   (\u5F39\u5E55\u5217\u8868, \u5C4F\u853D\u8BBE\u5B9A, \u9AD8\u7EA7\u5F39\u5E55), with 17px right reservation, 30px min thumb
   height, and up/down arrow buttons. Attributes are toggled in danmaku-scrollbar.ts
   so scrolling never triggers expensive :has([style*=...]) recalculations. */
${dm} [data-vl-dm-sb]:not([data-vl-dm-sb-hidden]) .bui-long-list-list{box-sizing:border-box;padding-right:var(--xp-arrow-w,17px)!important}
${dm} .bpx-player-dm-function[data-vl-dm-sb-pad]{padding-right:var(--xp-arrow-w,17px)!important}
${dm} :is(.bpx-player-block,.bpx-player-block-list,.bpx-player-adv-danmaku-panel)[data-vl-dm-sb]:not([data-vl-dm-sb-hidden])>:first-child{box-sizing:border-box;padding-right:var(--xp-arrow-w,17px)!important}
${dm} .bscroll-vertical-scrollbar{position:absolute!important;top:var(--xp-arrow-h,17px)!important;bottom:var(--xp-arrow-h,17px)!important;right:0!important;width:var(--xp-arrow-w,17px)!important;opacity:1!important;visibility:visible!important;pointer-events:auto!important;z-index:10!important;box-sizing:border-box!important;border-width:0!important;border-style:solid!important;border-color:transparent!important;border-radius:0!important;${imageImportant("shaft-v", 0)};image-rendering:pixelated;transition:none!important}
${dm} .bscroll-indicator{left:0!important;right:0!important;width:100%!important;min-height:30px!important;box-sizing:border-box!important;border-width:0!important;border-style:solid!important;border-color:transparent!important;border-radius:0!important;${imageImportant("thumb-v", 0)};background:var(--xp-gripper-v-0) center/var(--xp-gripper-v-w) var(--xp-gripper-v-h) no-repeat!important;image-rendering:pixelated;cursor:default}
${dm} .bscroll-indicator:hover{border-image-source:var(--xp-thumb-v-1)!important;background-image:var(--xp-gripper-v-1)!important}
${dm} .bscroll-indicator:active,${dm} .bscroll-indicator[data-drag]{border-image-source:var(--xp-thumb-v-2)!important;background-image:var(--xp-gripper-v-2)!important}
${dm} .vl-dm-sb-btn{position:absolute;right:0;z-index:11;width:var(--xp-arrow-w,17px);height:var(--xp-arrow-h,17px);margin:0;padding:0;border:0;border-radius:0;background:var(--xp-arrow-0) center/100% 100% no-repeat;image-rendering:pixelated;cursor:default;pointer-events:auto}
${dm} .vl-dm-sb-btn[data-dir=up]{top:0}
${dm} .vl-dm-sb-btn[data-dir=up]:hover{background-image:var(--xp-arrow-1)}
${dm} .vl-dm-sb-btn[data-dir=up]:active{background-image:var(--xp-arrow-2)}
${dm} .vl-dm-sb-btn[data-dir=down]{bottom:0;background-image:var(--xp-arrow-4)}
${dm} .vl-dm-sb-btn[data-dir=down]:hover{background-image:var(--xp-arrow-5)}
${dm} .vl-dm-sb-btn[data-dir=down]:active{background-image:var(--xp-arrow-6)}
${dm} [data-vl-dm-sb-hidden]>.vl-dm-sb-btn{display:none}
/* Custom 17px XP Luna scrollbars for native scrollable lists inside #danmukuBox
   (\u5F39\u5E55\u5217\u8868, \u5C4F\u853D\u8BBE\u5B9A) \u2014 Chromium ignores min-height on ::-webkit-scrollbar-thumb,
   so long virtual lists replace the native bar with a real 30px-min XP rail. */
${dm} [data-vl-dm-sb-host]{position:relative!important}
${dm} [data-vl-dm-native-sb]{scrollbar-width:none!important}
${dm} [data-vl-dm-native-sb]::-webkit-scrollbar{display:none!important}
${dm} [data-vl-dm-native-sb-active]{box-sizing:border-box!important;padding-right:var(--xp-arrow-w,17px)!important}
${dm} .vl-dm-sb{position:absolute;z-index:12;display:flex;flex-direction:column;width:var(--xp-arrow-w,17px);box-sizing:border-box;pointer-events:auto;user-select:none}
${dm} .vl-dm-sb[hidden]{display:none!important}
${dm} .vl-dm-sb .vl-dm-sb-btn{position:static;flex:none}
${dm} .vl-dm-sb-track{position:relative;flex:1 1 auto;min-height:0;width:100%;overflow:hidden;box-sizing:border-box;border-width:0;border-style:solid;border-color:transparent;${image("shaft-v", 0)};image-rendering:pixelated}
${dm} .vl-dm-sb-thumb{position:absolute;top:0;left:0;right:0;min-height:30px;box-sizing:border-box;border-width:0;border-style:solid;border-color:transparent;${image("thumb-v", 0)};background:var(--xp-gripper-v-0) center/var(--xp-gripper-v-w) var(--xp-gripper-v-h) no-repeat;image-rendering:pixelated;will-change:transform;cursor:default}
${dm} .vl-dm-sb-thumb:hover{border-image-source:var(--xp-thumb-v-1);background-image:var(--xp-gripper-v-1)}
${dm} .vl-dm-sb-thumb:active,${dm} .vl-dm-sb-thumb[data-drag]{border-image-source:var(--xp-thumb-v-2);background-image:var(--xp-gripper-v-2)}
/* While actively scrolling or dragging the scrollbar thumb, suspend per-row SVG
   crisp filters so virtual-list DOM recycling stays smooth; crisp pixels return
   once scrolling settles. */
${dm}:is([data-vl-dm-dragging],[data-vl-dm-scrolling]) :is(.dm-info-row,.dm-info-row *,.bpx-player-block-list-content){filter:none!important}
${dm}[data-vl-dm-dragging] :is(.bui-long-list-list,.bpx-player-block-list-wrap){pointer-events:none!important}

/* \u5F39\u5E55\u5217\u8868: a details view over a status bar. The player sizes the list and
   keeps 32 px above it and 39 px below; ours fill exactly those. */
${dm} .bpx-player-dm-management{background:var(--xp-face)!important;color:var(--xp-ink)!important}
${dm} .bpx-player-up-btn{${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important;fill:var(--xp-ink)!important;border-color:var(--xp-shadow3d)!important}
${dm} .bpx-player-dm-function{box-sizing:border-box;display:flex;height:22px!important;margin:10px 8px 0!important;overflow:hidden;background:var(--xp-face)!important;border:1px solid var(--xp-edge);border-bottom:0}
${dm} .bpx-player-dm-function>div{display:flex;align-items:center;gap:2px;height:auto!important;padding:0 6px;border:0 solid transparent;${image("header", 0)};image-rendering:pixelated;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important;cursor:default!important}
${dm} .bpx-player-dm-function>div:hover{border-image-source:var(--xp-header-1)}
${dm} .bpx-player-dm-function>div:active{border-image-source:var(--xp-header-2)}
${dm} .bpx-player-dm-function span{${crisp}}
${dm} .bpx-player-dm-btn-icon{fill:var(--xp-ink)!important;color:var(--xp-ink)!important}
${dm} .bpx-player-dm-wrap{box-sizing:border-box;margin:0 8px!important;background:var(--xp-window)!important;border:1px solid var(--xp-edge);border-top:0;contain:layout style}
${dm} :is(.bpx-player-dm-load-status,.bpx-player-no-dm){background:var(--xp-window)!important;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-graytext)!important}
${dm} .dm-info-row{${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink);contain:layout style}
${dm} .dm-info-row:hover{background:color-mix(in srgb,var(--xp-highlight) 12%,var(--xp-window))}
${dm} .dm-info-row :is(.dm-info-time,.dm-info-dm,.dm-info-date){${import_chunk_CMSEFQFQ.xpFont};color:inherit;${crisp}}
${dm} .dm-info-date{color:var(--xp-muted)}
${dm} :is(.dm-info-block-btn,.dm-info-report-btn){${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink);background:var(--xp-face);padding:0 5px;border:0 solid transparent;border-radius:0;${image("tool", 1)};image-rendering:pixelated}
${dm} .bpx-player-dm-btn-footer{box-sizing:border-box;display:flex;align-items:stretch;gap:6px;height:23px!important;margin:8px!important;cursor:default!important}
${dm} .bpx-player-dm-btn-footer::before{content:attr(data-vl-count);flex:1;min-width:0;display:flex;align-items:center;padding:0 4px;${sunken};${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink);white-space:nowrap;overflow:hidden}
/* The player shows \u67E5\u770B\u5386\u53F2\u5F39\u5E55 once the list has loaded: no display here. */
${dm} .bpx-player-dm-btn-history{flex:none;width:auto!important;height:23px!important;margin:0!important;padding:2px 9px!important;line-height:19px!important;text-align:center;${button}}
${dm} .bpx-player-dm-btn-history::after{content:"\u2026"}
${dm} .bpx-player-dm-btn-history:hover{border-image-source:var(--xp-button-1)}
${dm} .bpx-player-dm-btn-history:active{border-image-source:var(--xp-button-2)}
${dm} .bpx-player-dm-btn-history.bpx-player-disable{border-image-source:var(--xp-button-3);color:var(--xp-graytext)!important}
${dm} .bpx-player-date-picker{background:var(--xp-window)!important;border:1px solid var(--xp-shadow3d)!important;border-radius:0!important;box-shadow:2px 2px 2px #0006!important;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important}

/* \u5C4F\u853D\u8BBE\u5B9A: Bilibili's account-synced block list as a property page. */
${dm} .bpx-player-block-area{padding:8px 8px 12px!important}
${dm} .bpx-player-block-top{flex-wrap:wrap;gap:4px 8px;line-height:var(--xp-line)}
${dm} .bpx-player-block-top::after{content:"\u6309\u7C7B\u578B\u5C4F\u853D\u548C\u663E\u793A\u8BBE\u7F6E\u5728\u5F39\u5E55\u53D1\u9001\u680F\u7684\u300C\u8BBE\u7F6E\u300D\u91CC";flex-basis:100%;color:var(--xp-graytext)}
/* \u5C4F\u853D\u5217\u8868 and its switch are one check box. The switch's own transparent
   box, stretched over both, still takes the click. */
${dm} .bpx-player-block-top>div:first-child{position:relative;display:inline-flex;align-items:center}
${dm} :is(.bpx-player-block-switch,.bpx-player-block-switch>.bui-area){position:static!important;width:auto!important;height:auto!important}
${dm} .bpx-player-block-switch{order:-1}
${dm} .bpx-player-block-switch .bui-switch-input{inset:0;width:100%!important;height:100%!important;cursor:default!important}
${dm} .bpx-player-block-switch .bui-switch-label{display:block;${check("checkbox")}}
${dm} .bpx-player-block-switch .bui-switch-label>*{display:none!important}
${dm} .bpx-player-block-top>div:first-child:hover .bui-switch-label{background-image:var(--xp-checkbox-1)}
${dm} .bpx-player-block-switch .bui-switch-input:checked+.bui-switch-label{background-image:var(--xp-checkbox-4)}
${dm} .bpx-player-block-top>div:first-child:hover .bui-switch-input:checked+.bui-switch-label{background-image:var(--xp-checkbox-5)}
${dm} .bpx-player-block-label{margin:0!important;font-size:0!important;line-height:normal!important;font-weight:normal!important;${crisp}}
${dm} .bpx-player-block-label::after{content:"\u542F\u7528\u5C4F\u853D\u5217\u8868";${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)}
${dm} .bpx-player-block-sync-btn{position:relative;display:inline-flex;align-items:center;min-height:23px;margin:0!important;padding:2px 9px!important;line-height:var(--xp-line)!important;${button}}
${dm} .bpx-player-block-sync-btn:hover{border-image-source:var(--xp-button-1)}
${dm} .bpx-player-block-sync-btn:active{border-image-source:var(--xp-button-2)}
${dm} .bpx-player-block-sync-btn.bpx-player-hide{border-image-source:var(--xp-button-3);color:var(--xp-graytext)!important}
${dm} .bpx-player-sync-icon{display:none!important}
${dm} .bpx-player-block-sync-btn::after,${dm} .bpx-player-block-sync-btn:hover::after{top:calc(100% + 2px)!important;right:0;z-index:4;padding:1px 4px 2px!important;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-info-ink)!important;background:var(--xp-info)!important;border:1px solid var(--xp-ink);border-radius:0!important;box-shadow:2px 2px 2px #0005;transition:none!important;white-space:nowrap}
${dm} .bpx-player-block-add{gap:4px;margin-top:8px;line-height:var(--xp-line)!important}
${dm} .bpx-player-block-add-input{flex:1;min-width:0;width:auto!important;height:23px!important;margin:0!important;padding:2px 3px!important;line-height:normal!important}
${dm} .bpx-player-block-add-btn{flex:none!important;min-width:64px;height:23px!important;line-height:19px!important;padding:2px 9px!important;text-align:center;${button}}
${dm} .bpx-player-block-add-btn:hover{border-image-source:var(--xp-button-1)}
${dm} .bpx-player-block-add-btn:active{border-image-source:var(--xp-button-2)}
${dm} .bpx-player-block-add-btn .bui-area{${buttonInside}}
/* \u5C4F\u853D\u6587\u672C / \u5C4F\u853D\u6B63\u5219 / \u5C4F\u853D\u7528\u6237 only filter the list below (\u6DFB\u52A0 tells a
   /\u6B63\u5219/ apart by itself): option buttons, not tabs inside a tab. */
${dm} .bpx-player-block-tab{margin:10px 0 6px!important}
${dm} .bpx-player-block-tab .bui-tabs-header{display:flex;align-items:center;gap:12px;height:auto!important;padding:0!important;border:0!important;background:none!important}
${dm} .bpx-player-block-tab .bui-tabs-header::before{content:"\u663E\u793A\uFF1A";${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink);margin-right:-6px}
${dm} .bpx-player-block-tab .bui-tabs-header-item{display:inline-flex!important;align-items:center;height:auto!important;margin:0!important;padding:0!important;font-size:0!important;line-height:normal!important;color:var(--xp-ink)!important;background:none!important;border:0!important;cursor:default!important}
${dm} .bpx-player-block-tab .bui-tabs-header-item::before{${check("radio")}}
${dm} .bpx-player-block-tab .bui-tabs-header-item:hover::before{background-image:var(--xp-radio-1)}
${dm} .bpx-player-block-tab .bui-tabs-header-item-active::before{background-image:var(--xp-radio-4)}
${dm} .bpx-player-block-tab .bui-tabs-header-item-active:hover::before{background-image:var(--xp-radio-5)}
${dm} .bpx-player-block-tab .bui-tabs-header-item::after{position:static!important;display:inline!important;width:auto!important;height:auto!important;background:none!important;border:0!important;transform:none!important;opacity:1!important;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)}
${["\u6587\u672C", "\u6B63\u5219", "\u7528\u6237"].map((name, index) => `${dm} .bpx-player-block-tab .bui-tabs-header-item:nth-child(${index + 1})::after{content:"${name}"}`).join("\n")}
${dm} .bpx-player-block-list{background:var(--xp-window);border:1px solid var(--xp-edge)}
${dm} .bpx-player-block-list-function{padding:0!important;line-height:var(--xp-line)!important;background:var(--xp-face);color:var(--xp-ink)!important}
${dm} :is(.bpx-player-block-list-function-content,.bpx-player-block-list-function .bpx-player-state-list-wrap>div){box-sizing:border-box;padding:2px 6px!important;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important;border:0 solid transparent;${image("header", 0)};image-rendering:pixelated}
${dm} .bpx-player-block-list-function .bpx-player-state-list-wrap>div{width:auto!important;min-width:44px}
${dm} :is(.bpx-player-block-list-function-content,.bpx-player-block-list-content){flex:1;min-width:0;width:auto!important}
${dm} .bpx-player-block-list-item{padding:0!important}
${dm} .bpx-player-block-list-line{height:20px!important;align-items:center;padding:0!important;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important;background:none!important}
${dm} .bpx-player-block-list-line:hover{background:color-mix(in srgb,var(--xp-highlight) 12%,var(--xp-window))!important}
${dm} .bpx-player-block-list-line.bpx-player-disabled{color:var(--xp-graytext)!important}
${dm} .bpx-player-block-list-content{padding:0 6px!important;${crisp}}
${dm} .bpx-player-block-list-line .bpx-player-state-list-wrap>*{box-sizing:border-box;width:44px!important;padding:0!important;text-align:center}
${dm} .bpx-player-block-list-line .bpx-player-block-list-state{color:var(--xp-task-link)!important;cursor:default!important}
${dm} .bpx-player-block-list-line .bpx-player-block-list-state:hover{text-decoration:underline}
${dm} .bpx-player-block-list-line .bpx-player-block-list-delete{display:inline-flex;align-items:center;justify-content:center;height:18px;font-size:0;border:0 solid transparent;cursor:default!important}
${dm} .bpx-player-block-list-line .bpx-player-block-list-delete>*{display:none!important}
${dm} .bpx-player-block-list-line .bpx-player-block-list-delete::after{content:"\u5220\u9664";${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)}
${dm} .bpx-player-block-list-line .bpx-player-block-list-delete:hover{${image("tool", 1)}}
${dm} .bpx-player-block-list-line .bpx-player-block-list-delete:active{${image("tool", 2)}}
${dm} .bpx-player-block-list-sync{fill:var(--xp-graytext)!important;color:var(--xp-graytext)!important}
${dm} .bpx-player-block-list-line .bpx-player-block-list-sync>svg{display:block;width:14px;height:18px;margin:0 auto}

/* \u9AD8\u7EA7\u5F39\u5E55: the player's three groups as group boxes. Locked, the player
   veils the page in white; we gray the controls and say why. */
${adv}{border-bottom:0!important;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)}
${locked}::after{display:none!important}
/* Inside the scrolled content: BetterScroll would shift its content over a
   line in front of it. */
${locked} .bpx-player-adv-danmaku-group-wrap::before{content:"\u9700\u8981\u9AD8\u7EA7\u5F39\u5E55\u6743\u9650";display:block;padding:8px 10px 0;color:var(--xp-graytext)}
/* BetterScroll moves this content; a margin collapsing through its top
   would read as an offset and scroll the page up. */
${dm} .bpx-player-adv-danmaku-group-wrap{display:flow-root}
${locked} .bpx-player-adv-danmaku-group-wrap{pointer-events:none}
${dm} .bpx-player-adv-danmaku-group{position:relative;margin:14px 8px 0!important;padding:0 8px;border:0 solid var(--xp-line);border-width:var(--xp-group-box-edge,1px)!important;${image("group-box", 0, false)};image-rendering:pixelated}
${dm} .bpx-player-adv-danmaku-group:last-child{margin-bottom:12px!important}
${dm} .bpx-player-adv-danmaku-group::before{position:absolute;z-index:1;top:calc(var(--xp-line) / -2);left:6px;padding:0 2px;background:var(--xp-window);${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-group-text)!important}
${["\u6587\u5B57", "\u8FD0\u52A8", "\u53D1\u9001"].map((name, index) => `${dm} .bpx-player-adv-danmaku-group:nth-child(${index + 1})::before{content:"${name}"}`).join("\n")}
${dm} .bpx-player-adv-danmaku-group-row{margin:8px 0!important}
${dm} .bpx-player-adv-danmaku-group-row:first-child{padding-top:12px!important}
${dm} .bpx-player-adv-danmaku-group-row:last-child{padding-bottom:10px!important}
${dm} .bpx-player-adv-danmaku-group-item{margin-right:12px!important}
${dm} .bpx-player-adv-danmaku-title{margin-bottom:3px!important;font-weight:normal!important;color:var(--xp-ink)!important}
${dm} :is(.bpx-player-adv-danmaku-pos-title,.bpx-player-adv-danmaku-pos-axis){color:var(--xp-ink)!important}
${dm} .bpx-player-adv-danmaku-color-picker:not(:empty){padding:3px;${sunken}}
${dm} .bpx-player-adv-danmaku-spinner{height:21px!important}
${adv} .bui-input-wrap{display:flex;align-items:stretch;box-sizing:border-box;height:100%;background:var(--xp-window)!important;border:1px solid var(--xp-edge)!important;border-radius:0!important;box-shadow:none!important}
${adv} .bui-input-input{flex:1;min-width:0;width:auto!important;height:auto!important;margin:0!important;padding:0 3px!important;border:0!important;border-radius:0!important;background:transparent!important;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important;${crisp}}
${adv} .bui-input-stepper{position:static!important;flex:none;display:flex!important;flex-direction:column;width:var(--xp-combo-w,15px)!important;height:auto!important;margin:0!important;border:0!important;opacity:1!important;visibility:visible!important}
${adv} .bui-input-stepper-half{flex:1;position:static!important;height:auto!important;border:0!important;background:var(--xp-arrow-0) center/100% 100% no-repeat!important;image-rendering:pixelated}
${adv} .bui-input-stepper-up:hover{background-image:var(--xp-arrow-1)!important}
${adv} .bui-input-stepper-up:active{background-image:var(--xp-arrow-2)!important}
${adv} .bui-input-stepper-down{background-image:var(--xp-arrow-4)!important}
${adv} .bui-input-stepper-down:hover{background-image:var(--xp-arrow-5)!important}
${adv} .bui-input-stepper-down:active{background-image:var(--xp-arrow-6)!important}
${adv} .bui-input-arrow{opacity:0!important}
${dm} .bpx-player-adv-danmaku-showtime-input{height:21px}
${adv} .bui-disabled .bui-input-wrap{background:var(--xp-face)!important}
${adv} .bui-disabled .bui-input-input{color:var(--xp-graytext)!important}
${adv} .bui-select-border{border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}
${adv} .bui-select-header{box-sizing:border-box;display:flex;align-items:center;height:21px!important;padding:0 calc(var(--xp-combo-w,15px) + 4px) 0 3px!important;background:var(--xp-combo-0) right 1px center/var(--xp-combo-w,15px) calc(100% - 2px) no-repeat,var(--xp-window)!important;border:1px solid var(--xp-edge)!important;border-radius:0!important;line-height:normal!important;image-rendering:pixelated}
${adv} .bui-select-header:hover{background-image:var(--xp-combo-1)!important}
${adv} .bui-select-arrow{display:none!important}
${adv} .bui-select-result{${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important;${crisp}}
/* Folded, the list is 0 px high: a border would show as a line. */
${adv} .bui-select-list{padding:0!important;background:var(--xp-window)!important;border:0!important;border-radius:0!important;box-shadow:none!important}
${adv} .bui-select-unfold .bui-select-list{border:1px solid var(--xp-ink)!important}
${adv} .bui-select-item{height:auto!important;padding:1px 3px!important;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important;background:none!important}
${adv} .bui-select-item:hover{background:var(--xp-highlight)!important;color:var(--xp-highlight-ink)!important}
${dm} .bpx-player-adv-danmaku-checkbox .bui-checkbox-label{display:inline-flex;align-items:center}
${dm} .bpx-player-adv-danmaku-checkbox .bui-checkbox-icon{display:none!important}
${dm} .bpx-player-adv-danmaku-checkbox .bui-checkbox-label::before{${check("checkbox")}}
${dm} .bpx-player-adv-danmaku-checkbox:hover .bui-checkbox-label::before{background-image:var(--xp-checkbox-1)}
${dm} .bpx-player-adv-danmaku-checkbox .bui-checkbox-input:checked+.bui-checkbox-label::before{background-image:var(--xp-checkbox-4)}
${dm} .bpx-player-adv-danmaku-checkbox:hover .bui-checkbox-input:checked+.bui-checkbox-label::before{background-image:var(--xp-checkbox-5)}
${dm} .bpx-player-adv-danmaku-checkbox .bui-checkbox-name{${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important;${crisp}}
${dm} .bpx-player-adv-danmaku-btn{width:auto!important;min-width:68px;height:23px!important;margin-right:8px;padding:0 9px!important;line-height:21px!important;text-align:center;${button}}
${dm} .bpx-player-adv-danmaku-btn .bui-area{${buttonInside}}
${dm} .bpx-player-adv-danmaku-btn:hover{border-image-source:var(--xp-button-1)}
${dm} .bpx-player-adv-danmaku-btn:active{border-image-source:var(--xp-button-2)}
${dm} .bpx-player-adv-danmaku-btn.active{border-image-source:var(--xp-button-pressed,var(--xp-button-2));background:var(--xp-fallback,var(--xp-pressed-bg));color:var(--xp-pressed-ink)!important}
${skin}[data-atelier-skin=aero] #danmukuBox .bpx-player-adv-danmaku-btn.active{border-radius:3px;border-image-source:none;background:var(--xp-pressed-bg);box-shadow:inset 0 0 0 1px var(--xp-pressed-border),inset 0 1px 2px rgba(0,0,0,0.24)}
${dm} .bpx-player-adv-danmaku-btn.bui-disabled{border-image-source:var(--xp-button-3);color:var(--xp-graytext)!important}
${dm} .bpx-player-adv-danmaku-send{gap:8px}
${dm} .bpx-player-adv-danmaku-send .bpx-player-adv-danmaku-btn{flex:1;width:auto!important;height:25px!important;margin:0!important;line-height:23px!important}
${dm} .bpx-player-adv-danmaku-send-send{border-image-source:var(--xp-button-4)}
${locked} .bpx-player-adv-danmaku-group-wrap :is(span,div,li,label,input,textarea){color:var(--xp-graytext)!important}
${locked} :is(.bui-input-wrap,.bui-select-header){background-color:var(--xp-face)!important}
${locked} .bui-select-header{background-image:var(--xp-combo-3)!important}
${locked} .bui-input-stepper-up{background-image:var(--xp-arrow-3)!important}
${locked} .bui-input-stepper-down{background-image:var(--xp-arrow-7)!important}
${locked} .bpx-player-adv-danmaku-btn{border-image-source:var(--xp-button-3)!important}
${locked} .bui-checkbox-label::before{background-image:var(--xp-checkbox-3)!important}
${locked} .bui-checkbox-input:checked+.bui-checkbox-label::before{background-image:var(--xp-checkbox-7)!important}
/* Logged in, opening the page may ask for the 2 \u786C\u5E01: an XP message box. */
${dm} .bpx-player-adv-danmaku-dialog .bui-dialog-wrap{position:relative;box-sizing:border-box;padding:0!important;${frame};background:linear-gradient(var(--xp-face),var(--xp-face)) 0 var(--xp-caption-h,29px)/100% 100% no-repeat!important;border-radius:0!important;box-shadow:2px 2px 4px #0006!important}
${dm} .bpx-player-adv-danmaku-dialog .bui-dialog-title{${caption};padding-right:30px;font:bold var(--xp-caption-size)/var(--xp-line) var(--xp-caption-font);text-shadow:var(--xp-dot) var(--xp-dot) var(--xp-caption-shadow);text-align:left}
${dm} .bpx-player-adv-danmaku-dialog .bui-dialog-close{position:absolute!important;inset:4px 1px auto auto!important;width:var(--xp-close-w,21px)!important;height:var(--xp-close-h,21px)!important;margin:0!important;background:var(--xp-close-0) center/100% 100% no-repeat!important;image-rendering:pixelated;cursor:default!important}
${dm} .bpx-player-adv-danmaku-dialog .bui-dialog-close:hover{background-image:var(--xp-close-1)!important}
${dm} .bpx-player-adv-danmaku-dialog .bui-dialog-close>*{opacity:0!important}
${dm} .bpx-player-adv-danmaku-dialog-content{padding:12px 10px 0!important}
${dm} .bpx-player-adv-danmaku-dialog-text{${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important;text-align:left!important}
${dm} .bpx-player-adv-danmaku-dialog-functions{gap:6px;justify-content:flex-end!important}
${dm} .bpx-player-adv-danmaku-dialog-function{min-width:75px!important;height:23px!important;margin:0!important;padding:0 9px!important;line-height:21px!important;${button}}
${dm} .bpx-player-adv-danmaku-dialog-function:hover{border-image-source:var(--xp-button-1)}
${dm} .bpx-player-adv-danmaku-dialog-function:active{border-image-source:var(--xp-button-2)}

${skin} .bpx-player-sending-area{background:var(--xp-face)!important}
${skin} .bpx-player-sending-bar{display:flex;align-items:center;gap:2px;height:100%;padding:0 6px!important;background:var(--xp-face)!important;border-top:1px solid var(--xp-light3d);box-shadow:0 -1px var(--xp-shadow3d);${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important}
${skin} .bpx-player-video-info{flex:none;display:flex!important;align-items:center;height:23px!important;margin:0 6px 0 0!important;padding:0 6px;${sunken};${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important}
${skin} .bpx-player-video-info *{${import_chunk_CMSEFQFQ.xpFont};color:inherit!important;${crisp}}
${skin} .bpx-player-dm-root{flex:1;min-width:0;display:flex;align-items:center;gap:2px}
${skin} .bpx-player-dm-switch{position:relative!important;flex:none;display:inline-flex!important;align-items:center;gap:4px;width:auto!important;height:26px!important;padding:2px 6px!important;margin:0!important;border:0 solid transparent;border-radius:0;cursor:default;image-rendering:pixelated}
${skin} .bpx-player-dm-switch::before{content:"";flex:none;width:16px;height:16px;background:var(--vl-icon-bubble) no-repeat}
${skin} .bpx-player-dm-switch::after{content:"\u5F39\u5E55";${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)}
${skin} .bpx-player-dm-switch:hover{${image("tool", 1)}}
${skin} .bpx-player-dm-switch:has(input:checked){${image("tool", 4)}}
/* The player toggles on its own transparent check box, not on the label:
   stretch that box over our button so every click lands on it. */
${skin} .bpx-player-dm-switch .bui-area{position:absolute!important;inset:0;z-index:1;display:block!important;width:auto!important;height:auto!important;margin:0!important;padding:0!important}
${skin} .bpx-player-dm-switch .bui-danmaku-switch-input{position:absolute!important;inset:0;width:100%!important;height:100%!important;margin:0!important;opacity:0!important;cursor:default}
${skin} .bpx-player-dm-switch .bui-danmaku-switch-label{visibility:hidden!important}
${skin} .bpx-player-dm-setting{flex:none;display:inline-flex!important;align-items:center;gap:3px;width:auto!important;height:26px!important;padding:2px 6px!important;margin:0!important;border:0 solid transparent;cursor:default;image-rendering:pixelated}
/* Native icons stay where the player listens for the pointer: transparent
   and stretched over our drawn face instead of removed. */
${skin} .bpx-player-dm-setting{position:relative!important}
${skin} .bpx-player-dm-setting>.bpx-common-svg-icon{position:absolute!important;inset:0;z-index:1;width:100%!important;height:100%!important;margin:0!important;opacity:0!important}
${skin} .bpx-player-dm-setting::before{content:"\u8BBE\u7F6E";${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)}
${skin} .bpx-player-dm-setting::after{content:"";width:0;height:0;border:3px solid transparent;border-top-color:var(--xp-ink);border-bottom:0}
${skin} .bpx-player-dm-setting:hover{${image("tool", 1)}}
${skin} .bpx-player-dm-setting-wrap{bottom:100%}
${skin} .bpx-player-dm-setting-box,${skin} .bpx-player-dm-setting-box .bui-area{background:var(--xp-face)!important;color:var(--xp-ink)!important;border-radius:0!important}
${skin} .bpx-player-dm-setting-box{border:1px solid var(--xp-shadow3d)!important;box-shadow:2px 2px 2px #0006!important}
${skin} .bpx-player-dm-setting-box *{font-family:var(--xp-font)!important;color:var(--xp-ink)!important}
${skin} .bpx-player-dm-setting-box :is(.bui-slider-tracker,.bui-track){background:var(--xp-window)!important;${sunken};height:4px!important;border-radius:0!important}
${skin} .bpx-player-dm-setting-box :is(.bui-slider-handle,.bui-thumb){width:11px!important;height:19px!important;border-radius:2px 2px 5px 5px!important;background:linear-gradient(var(--xp-window),var(--xp-face))!important;border:1px solid var(--xp-dark3d)!important;border-bottom:3px solid #21a121!important;box-shadow:none!important}
${skin} .bpx-player-video-inputbar{flex:1;min-width:0;display:flex!important;align-items:center;height:auto!important;margin:0 0 0 4px!important;padding:0!important;background:none!important;border:0!important;border-radius:0!important}
${skin} .bpx-player-video-inputbar-wrap{flex:1;min-width:0;display:flex!important;align-items:center;gap:2px;height:23px!important;background:var(--xp-window)!important;border:1px solid var(--xp-edge)!important;border-radius:0!important}
${skin} .bpx-player-video-btn-dm{flex:none;display:inline-flex!important;align-items:center;justify-content:center;width:22px!important;height:21px!important;margin:0!important;cursor:default}
${skin} .bpx-player-video-btn-dm{position:relative!important}
/* Only the icon: the player appends its \u5B57\u53F7/\u6A21\u5F0F/\u989C\u8272 popup inside the
   button too, and a stretched transparent popup never shows. */
${skin} .bpx-player-video-btn-dm>.bpx-player-iconfont{position:absolute!important;inset:0;z-index:1;width:100%!important;height:100%!important;margin:0!important;opacity:0!important}
${skin} .bpx-player-video-btn-dm::before{content:"";width:16px;height:16px;background:var(--vl-icon-font) no-repeat}
${skin} .bpx-player-video-btn-dm:hover{${image("tool", 1)}}
/* Its \u5B57\u53F7/\u6A21\u5F0F/\u989C\u8272 popup, opened on hover: a menu box like \u8BBE\u7F6E's,
   standing on the button so the pointer never leaves the hover. Choices
   are toolbar toggles, the colours XP swatches. The toggles' bitmap sits
   on a layer behind the text: pixelated scaling, inherited, breaks the
   XP glyphs in this popup (and \u5C0F/\u6807\u51C6 are bare text). */
${skin} .bpx-player-mode-selection-container{bottom:100%!important;background:var(--xp-face)!important;border:1px solid var(--xp-shadow3d);border-radius:0!important;box-shadow:2px 2px 2px #0006;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)}
${skin} .bpx-player-mode-selection-container *{font-family:var(--xp-font)!important}
${skin} .bpx-player-mode-selection-container::after{background:var(--xp-shadow3d)!important;box-shadow:1px 0 var(--xp-light3d)}
${skin} .bpx-player-mode-selection-row .row-title{color:var(--xp-ink)!important;${crisp}}
${skin} .bpx-player-mode-selection-row .selection-span{position:relative;box-sizing:border-box;fill:var(--xp-ink)!important;color:var(--xp-ink)!important;background:transparent!important;border-radius:0!important;cursor:default!important}
${skin} .bpx-player-mode-selection-row .selection-span::before{content:"";position:absolute;inset:0;z-index:-1;border:0 solid transparent;image-rendering:pixelated;pointer-events:none}
${skin} .bpx-player-mode-selection-row .selection-span:not([data-type=mode]){line-height:20px}
/* Room for the frame around icon and name; the icon stays on the title's edge. */
${skin} .bpx-player-mode-selection-row.mode .selection-span{padding:3px 4px;margin:-3px 14px 3px -4px!important}
${skin} .bpx-player-mode-selection-row .selection-span:hover::before{${image("tool", 1)}}
${skin} .bpx-player-mode-selection-row .selection-span:active::before{${image("tool", 2)}}
${skin} .bpx-player-mode-selection-row .selection-span.active{fill:var(--xp-pressed-ink)!important;color:var(--xp-pressed-ink)!important}
${skin} .bpx-player-mode-selection-row .selection-span.active::before{${image("tool", 4)};background:var(--xp-fallback,var(--xp-pressed-bg))}
${skin} .bpx-player-mode-selection-row .selection-span.active:hover::before{border-image-source:var(--xp-tool-5)}
${skin}[data-atelier-skin=aero] .bpx-player-mode-selection-row .selection-span.active::before,${skin}[data-atelier-skin=aero] .bpx-player-mode-selection-row .selection-span.active:hover::before{border-radius:3px;border-image-source:none;background:var(--xp-pressed-bg);box-shadow:inset 0 0 0 1px var(--xp-pressed-border),inset 0 1px 2px rgba(0,0,0,0.24)}
${skin} .bpx-player-mode-selection-row .selection-span.disabled{fill:var(--xp-graytext)!important;color:var(--xp-graytext)!important}
${skin} .bpx-player-mode-selection-row .selection-span.disabled::before{border-image:none!important}
${skin} .bpx-player-mode-selection-row .selection-name{${crisp}}
${skin} .bpx-player-mode-selection-row .selection-span-mask span{padding:1px 4px 2px!important;color:var(--xp-info-ink)!important;background:var(--xp-info)!important;border:1px solid var(--xp-ink);border-radius:0!important;box-shadow:2px 2px 2px #0005}
${skin} .bpx-player-mode-selection-row .selection-span-mask span::before{display:none}
${skin} .bpx-player-mode-selection-row .bui-input-wrap{height:100%;background:var(--xp-window)!important;border:1px solid var(--xp-edge)!important;border-radius:0!important;box-shadow:none!important}
${skin} .bpx-player-mode-selection-row .bui-input-input{height:100%!important;padding:0 3px!important;border:0!important;border-radius:0!important;background:transparent!important;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important}
${skin} .bpx-player-mode-selection-row .bui-color-picker-display{border-radius:0!important;${sunken}}
${skin} .bpx-player-mode-selection-row :is(.bui-color-picker-option,.vip-danmaku-color li){border:1px solid var(--xp-shadow3d)!important;border-radius:0!important;box-shadow:none!important}
${skin} .bpx-player-mode-selection-row :is(.bui-color-picker-option-active,.vip-danmaku-color .active){outline:1px solid var(--xp-ink);outline-offset:1px}
${skin} .bpx-player-mode-selection-mask{background:color-mix(in srgb,var(--xp-face) 85%,transparent)!important}
${skin} .bpx-player-mode-selection-mask-warning{padding:2px 9px;${button}}
${skin} .bpx-player-mode-selection-mask-warning:hover{border-image-source:var(--xp-button-1)}
${skin} .bpx-player-mode-selection-mask-warning:active{border-image-source:var(--xp-button-2)}
${skin} .bpx-player-mode-selection-mask-warning .bui-area{${buttonInside};image-rendering:auto}
${skin} .bpx-player-dm-input{${import_chunk_CMSEFQFQ.xpFont};height:21px!important;padding:0 3px!important;color:var(--xp-ink)!important;background:transparent!important}
${skin} .bpx-player-dm-input::placeholder{color:var(--xp-graytext)!important}
${skin} .bpx-player-dm-wrap{${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-graytext)!important}
${skin} .bpx-player-dm-wrap a{color:var(--xp-task-link)!important}
${skin} .bpx-player-dm-hint{display:flex;align-items:center;padding:0 6px}
${skin} .bpx-player-dm-hint a{${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-task-link)!important}
${skin} .bpx-player-dm-btn-send{flex:none;min-width:64px!important;width:auto!important;height:23px!important;margin:0 0 0 4px!important;padding:0!important;border:0 solid transparent;border-radius:0;background:var(--xp-face);${image("button", 4)};image-rendering:pixelated}
${skin} .bpx-player-dm-btn-send:hover{border-image-source:var(--xp-button-1)}
${skin} .bpx-player-dm-btn-send.bui-disabled{border-image-source:var(--xp-button-3)}
${skin} .bpx-player-dm-btn-send .bui-area{display:flex;align-items:center;justify-content:center;width:100%;height:100%;min-width:0;padding:0;background:none!important;border-radius:0!important;${import_chunk_CMSEFQFQ.xpFont};color:var(--xp-ink)!important}
${skin} .bpx-player-dm-btn-send.bui-disabled .bui-area{color:var(--xp-graytext)!important}
html[data-atelier-skin=aero] .vl-player-window{margin:0 -6px;padding:0 6px}
html[data-atelier-skin=aero] .vl-player-window>.xp-caption{margin:0 -6px;padding:0 6px 1px 8px;border:0;border-radius:6px 6px 0 0;background:var(--xp-dwm-reflect-0,none) 0 0/802px 604px repeat fixed,linear-gradient(180deg,rgba(255,255,255,0.22) 0%,rgba(255,255,255,0.04) 12px,transparent 20px),var(--xp-aero-glass);box-shadow:0 -1px 0 var(--xp-aero-glass-border),-1px 0 0 var(--xp-aero-glass-border),1px 0 0 var(--xp-aero-glass-border),inset 0 1px 0 var(--xp-aero-glass-inner),inset 1px 0 0 var(--xp-aero-glass-inner),inset -1px 0 0 var(--xp-aero-glass-inner)}
html[data-atelier-skin=aero][data-atelier-brightness=dark] .vl-player-window>.xp-caption{background:var(--xp-dwm-reflect-0,none) 0 0/802px 604px repeat fixed,linear-gradient(180deg,rgba(255,255,255,0.14) 0%,rgba(255,255,255,0.02) 12px,transparent 20px),var(--xp-aero-glass)}
html[data-atelier-skin=aero] .vl-player-frame{border:6px solid var(--xp-aero-glass);border-top-width:0;border-radius:6px;padding:0;height:calc(100% + var(--vl-player-h,0px) + var(--vl-wmp-h,0px) + var(--vl-status-h,0px) + 6px);background:none!important;box-shadow:0 0 0 1px var(--xp-aero-glass-border),inset 0 0 0 1px var(--xp-aero-glass-border),0 6px 20px rgba(0,0,0,0.32)}
html[data-atelier-skin=aero] .vl-caption-check{text-shadow:var(--xp-aero-glass-glow)}
html[data-atelier-skin=aero] .vl-caption-check .xp-check{filter:drop-shadow(0 0 1px rgba(255,255,255,0.45))}
html[data-atelier-skin=aero][data-atelier-brightness=dark] .vl-caption-check .xp-check{filter:drop-shadow(0 0 2px rgba(0,0,0,0.75))}
/* Genuine Windows Media Player 12 transport bar (sprites from Win7 wmploc.dll, aligned to #2164 404x51 pill sockets) */
${on2}[data-atelier-skin=aero][data-vl-wmp]{--vl-wmp-h:68px}
html[data-atelier-skin=aero] .vl-wmp{height:68px;background:var(--wmp-bar-fill) left top/auto 100% repeat-x,#eaf2fb;border-top:1px solid var(--xp-line);border-left:1px solid var(--xp-aero-glass-border);border-right:1px solid var(--xp-aero-glass-border);color:var(--xp-ink)}
html[data-atelier-skin=aero][data-atelier-brightness=dark] .vl-wmp{background:linear-gradient(180deg,#252d3a 0%,#1a202b 48%,#141923 100%);border-top-color:rgba(255,255,255,0.12);color:#e8f0fa}
html[data-atelier-skin=aero] .vl-player-status{border-left:1px solid var(--xp-aero-glass-border);border-right:1px solid var(--xp-aero-glass-border);border-bottom:1px solid var(--xp-aero-glass-border);border-radius:0 0 2px 2px}
html[data-atelier-skin=aero] .vl-wmp::before{content:"";position:absolute;left:10px;top:15px;width:404px;height:51px;background:var(--wmp-bar-left) 0 0 no-repeat;pointer-events:none}
html[data-atelier-skin=aero][data-atelier-dpi-mode=fractional] :is(.vl-wmp,.vl-wmp::before,.vl-wmp-button,.vl-wmp-seek,.vl-wmp-seek>b::before,.vl-wmp-thumb,.vl-wmp-volume>b,.vl-wmp-volume>i,.vl-player-window,.vl-player-caption,.vl-player-frame){image-rendering:auto}
html[data-atelier-skin=aero][data-atelier-dpi-mode=integer] :is(.vl-wmp::before,.vl-wmp-button,.vl-wmp-seek,.vl-wmp-seek>b::before,.vl-wmp-thumb,.vl-wmp-volume>b,.vl-wmp-volume>i){image-rendering:pixelated}
html[data-atelier-skin=aero] .vl-wmp-button[data-art=menu]{--w:25px;left:18px;top:28px;width:25px;height:25px}
html[data-atelier-skin=aero] .vl-wmp-button[data-art=rew]{--w:25px;left:43px;top:28px;width:25px;height:25px;z-index:1}
html[data-atelier-skin=aero] .vl-wmp-button[data-art=ffwd]{--w:25px;left:68px;right:auto;top:28px;width:25px;height:25px;z-index:1}
html[data-atelier-skin=aero] .vl-wmp-button[data-art=stop]{--w:27px;left:105px;top:27px;width:27px;height:28px}
html[data-atelier-skin=aero] .vl-wmp-button[data-art=prev]{--w:53px;left:139px;top:27px;width:53px;height:28px}
html[data-atelier-skin=aero] .vl-wmp-button[data-art=play],html[data-atelier-skin=aero] .vl-wmp-button[data-art=pause]{--w:46px;left:189px;top:18px;width:46px;height:46px;z-index:2}
html[data-atelier-skin=aero] .vl-wmp-button[data-art=next]{--w:53px;left:232px;top:27px;width:53px;height:28px}
html[data-atelier-skin=aero] .vl-wmp-button[data-art=mute]{--w:25px;left:296px;top:28px;width:25px;height:25px}
html[data-atelier-skin=aero] .vl-wmp-button[data-art=pause]:disabled{background-position:calc(-3 * var(--w)) 0;opacity:1}
html[data-atelier-skin=aero] .vl-wmp-seek{left:6px;right:6px;top:4px;height:9px;border:0 solid transparent;border-image-source:var(--wmp-bar-right);border-image-slice:0 20 0 20 fill;border-image-width:0 20px;border-image-repeat:stretch}
html[data-atelier-skin=aero] .vl-wmp-seek>b{height:9px}
html[data-atelier-skin=aero] .vl-wmp-seek>b::before{width:var(--track,400px);height:9px;background:none;border:0 solid transparent;border-image-source:var(--wmp-seek-played);border-image-slice:0 20 0 20 fill;border-image-width:0 20px;border-image-repeat:stretch}
html[data-atelier-skin=aero] .vl-wmp-seek>.vl-wmp-buffered::before{border-image-source:var(--wmp-seek-buffered)}
html[data-atelier-skin=aero] .vl-wmp-thumb{top:0;width:16px;height:9px;margin-left:-8px;background-image:var(--wmp-seek-thumb)}
html[data-atelier-skin=aero] .vl-wmp-seek:hover .vl-wmp-thumb{background-position:-16px 0}
html[data-atelier-skin=aero] .vl-wmp-seek[data-drag] .vl-wmp-thumb{background-position:-32px 0}
html[data-atelier-skin=aero] .vl-wmp-volume{left:325px;top:29px;width:80px;height:23px}
html[data-atelier-skin=aero] .vl-wmp-volume>b{height:23px;background-image:var(--wmp-volume-fill)}
html[data-atelier-skin=aero] .vl-wmp-volume>i{top:0;width:14px;height:23px;margin-left:-7px;background-image:var(--wmp-volume-thumb)}
html[data-atelier-skin=aero] .vl-wmp-volume:hover>i{background-position:-14px 0}
html[data-atelier-skin=aero] .vl-wmp-volume[data-drag]>i{background-position:-28px 0}
html[data-atelier-skin=aero] .vl-wmp-plate{left:422px;right:10px;top:29px;height:24px}
/* WMP 12 dark translucent glass fullscreen top bar + genuine pin/exit sprites */
html[data-atelier-skin=aero] .vl-wmp-fs-top{background:linear-gradient(180deg,rgba(42,56,78,0.86) 0%,rgba(18,24,36,0.82) 52%,rgba(8,12,20,0.88) 100%);border-bottom:1px solid rgba(255,255,255,0.16);box-shadow:inset 0 1px 0 rgba(255,255,255,0.22),0 2px 10px rgba(0,0,0,0.42);color:#eef4fc;text-shadow:0 1px 3px rgba(0,0,0,0.9)}
html[data-atelier-skin=aero][data-atelier-glass=on] .vl-wmp-fs-top{backdrop-filter:blur(10px) saturate(1.2);-webkit-backdrop-filter:blur(10px) saturate(1.2)}
html[data-atelier-skin=aero] .vl-wmp-fs-top::before{display:none}
html[data-atelier-skin=aero] .vl-wmp-button[data-art=pin]{--w:25px;left:10px;top:3px;width:25px;height:25px;clip-path:none}
html[data-atelier-skin=aero] .vl-fs-layout{left:42px;top:5px;border-color:rgba(255,255,255,0.28);background:rgba(255,255,255,0.12);color:#eef4fc}
html[data-atelier-skin=aero] .vl-wmp-fs-title{left:44px;right:42px;font-weight:normal}
html[data-atelier-skin=aero] .vl-fs-layout:not([hidden])~.vl-wmp-fs-title{left:72px}
html[data-atelier-skin=aero] .vl-wmp-button[data-art=exit]{--w:25px;right:8px;top:3px;width:25px;height:25px}
html[data-atelier-skin=aero] ${sides} .vl-wmp-fs-top{padding-top:10px;border-bottom:0;border-left:1px solid rgba(255,255,255,0.16)}
html[data-atelier-skin=aero] ${sides} .vl-wmp-fs-top::before,html[data-atelier-skin=aero] ${sides} .vl-wmp-fs-top::after{display:none}
${full}[data-atelier-skin=aero] .bpx-player-control-bottom-center{bottom:68px!important}
html[data-atelier-skin=aero] ${sides} .vl-wmp{left:68px}
${full}[data-atelier-skin=aero] .bpx-player-container:not([data-ctrl-hidden=true]) .vl-pbp,${full}[data-atelier-skin=aero] .bpx-player-video-area:has(>.vl-wmp-fs[data-pinned])>.vl-pbp{bottom:102px}
html[data-atelier-skin=aero] .vl-wmp-tool{border-radius:3px}
html[data-atelier-skin=aero] .vl-wmp-tip[data-shot]{padding:5px 5px 4px;gap:3px;border:1px solid var(--xp-aero-glass-border);border-radius:5px;background:linear-gradient(180deg,rgba(255,255,255,0.22) 0%,rgba(255,255,255,0.04) 45%,transparent 100%),var(--xp-aero-glass);color:var(--xp-caption-ink);text-shadow:var(--xp-aero-glass-glow);box-shadow:inset 0 0 0 1px var(--xp-aero-glass-inner),0 6px 18px rgba(0,0,0,0.34),0 1px 4px rgba(0,0,0,0.22)}
html[data-atelier-skin=aero][data-atelier-brightness=dark] .vl-wmp-tip[data-shot]{background:linear-gradient(180deg,rgba(255,255,255,0.14) 0%,rgba(255,255,255,0.02) 45%,transparent 100%),var(--xp-aero-glass)}
html[data-atelier-skin=aero][data-atelier-glass=on] .vl-wmp-tip[data-shot]{backdrop-filter:blur(12px) saturate(1.25);-webkit-backdrop-filter:blur(12px) saturate(1.25)}
html[data-atelier-skin=aero] .vl-wmp-tip[data-shot] .vl-seek-shot{border:1px solid rgba(0,0,0,0.48);border-radius:2px;box-shadow:0 1px 0 var(--xp-aero-glass-inner)}
html[data-atelier-skin=aero] .bpx-player-dm-btn-send{border:1px solid var(--xp-aero-live-border,var(--xp-aero-btn-border));border-radius:3px;background:var(--xp-aero-live-bg,var(--xp-aero-btn-bg));image-rendering:auto}
html[data-atelier-skin=aero] .bpx-player-dm-btn-send:hover{background:var(--xp-aero-live-bg,var(--xp-aero-btn-hover));border-color:var(--xp-aero-live-border,var(--xp-aero-btn-hover-border))}
html[data-atelier-skin=aero] .bpx-player-mode-selection-container{border-radius:4px!important;border-color:var(--xp-edge);box-shadow:0 4px 14px rgba(0,0,0,0.28)}
/* Right-column Danmaku window (#danmukuBox) in Aero glass clothes */
${on2}[data-atelier-skin=aero] #danmukuBox .bui-collapse-wrap{border:1px solid var(--xp-aero-glass-border)!important;border-image:none!important;border-radius:7px 7px 6px 6px!important;padding:0 6px 6px!important;background:var(--xp-dwm-reflect-0,none) 0 0/802px 604px repeat fixed,linear-gradient(180deg,rgba(255,255,255,0.22) 0%,rgba(255,255,255,0.04) 12px,transparent 20px),var(--xp-aero-glass)!important;box-shadow:inset 0 0 0 1px var(--xp-aero-glass-inner),0 6px 20px rgba(0,0,0,0.32),0 1px 4px rgba(0,0,0,0.22)!important;image-rendering:auto;overflow:hidden}
${on2}[data-atelier-skin=aero] #danmukuBox .bui-collapse-header{min-height:28px;margin:0 -6px!important;padding:0 6px 1px 8px!important;gap:5px;border:0!important;border-image:none!important;background:transparent!important;color:var(--xp-caption-ink);image-rendering:auto}
${on2}[data-atelier-skin=aero] #danmukuBox .bui-collapse-header::before{image-rendering:auto;filter:drop-shadow(0 1px 1px rgba(0,0,0,0.35))}
${on2}[data-atelier-skin=aero] #danmukuBox .bpx-player-filter::before{font:normal var(--xp-caption-size)/18px var(--xp-caption-font);text-shadow:var(--xp-aero-glass-glow)}
${on2}[data-atelier-skin=aero] #danmukuBox .bui-collapse-arrow{align-self:flex-start;margin:0!important;width:var(--xp-dwm-min-solo-w,29px)!important;height:var(--xp-dwm-min-solo-h,20px)!important;border:0!important;border-radius:0!important;background:var(--xp-dwm-min-solo-0,${import_chunk_CMSEFQFQ.aeroGlyphMin}) center/100% 100% no-repeat!important;box-shadow:none;image-rendering:auto}
${on2}[data-atelier-skin=aero] #danmukuBox .bui-collapse-arrow:hover{background-image:var(--xp-dwm-min-solo-1,${import_chunk_CMSEFQFQ.aeroGlyphMin})!important}
${on2}[data-atelier-skin=aero] #danmukuBox .bui-collapse-arrow:active{background-image:var(--xp-dwm-min-solo-2,${import_chunk_CMSEFQFQ.aeroGlyphMin})!important}
${on2}[data-atelier-skin=aero] #danmukuBox .bui-collapse-wrap-folded .bui-collapse-arrow{background-image:var(--xp-dwm-restore-solo-0,${import_chunk_CMSEFQFQ.aeroGlyphRestore})!important}
${on2}[data-atelier-skin=aero] #danmukuBox .bui-collapse-wrap-folded .bui-collapse-arrow:hover{background-image:var(--xp-dwm-restore-solo-1,${import_chunk_CMSEFQFQ.aeroGlyphRestore})!important}
${on2}[data-atelier-skin=aero] #danmukuBox .bui-collapse-body{border:1px solid var(--xp-aero-glass-border);border-radius:0 0 2px 2px;padding:27px 6px 6px}
${on2}[data-atelier-skin=aero] #danmukuBox .bui-collapse-wrap-folded .bui-collapse-body{border:0}
${on2}[data-atelier-skin=aero] #danmukuBox .bui-dropdown-items{inset:33px 12px auto 12px!important;height:23px;gap:2px;padding:0 2px!important}
${on2}[data-atelier-skin=aero] #danmukuBox .bui-dropdown-item{top:0;min-height:22px;padding:2px 9px 3px!important;border:1px solid var(--xp-aero-live-border,var(--xp-aero-btn-border));border-bottom:1px solid var(--xp-edge);border-radius:3px 3px 0 0!important;background:var(--xp-aero-live-bg,var(--xp-aero-btn-bg))!important;image-rendering:auto}
${on2}[data-atelier-skin=aero] #danmukuBox .bui-dropdown-item:hover{background:var(--xp-aero-live-bg,var(--xp-aero-btn-hover))!important;border-color:var(--xp-aero-live-border,var(--xp-aero-btn-hover-border))}
${on2}[data-atelier-skin=aero] #danmukuBox .bui-dropdown-item.bui-hide{top:-1px;background:var(--xp-window)!important;border-color:var(--xp-edge);border-bottom-color:var(--xp-window);border-image:none!important;color:var(--xp-pressed-ink)!important;box-shadow:inset 0 2px 0 var(--xp-tab-active-bar),0 1px 0 var(--xp-window)}
${on2}[data-atelier-skin=aero] #danmukuBox .bpx-player-wraplist{background:var(--xp-window)!important;border:1px solid var(--xp-edge)!important;border-image:none!important;border-radius:0 3px 3px 3px;image-rendering:auto}
${on2}[data-atelier-skin=aero][data-atelier-dpi-mode=fractional] #danmukuBox :is(.bscroll-vertical-scrollbar,.bscroll-indicator,.vl-dm-sb-btn,.vl-dm-sb-track,.vl-dm-sb-thumb,.bpx-player-dm-function>div,.bpx-player-dm-btn-history,.bpx-player-block-sync-btn,.bpx-player-block-add-btn,.bpx-player-adv-danmaku-btn,.bpx-player-adv-danmaku-group,.bui-select-header,.bui-input-stepper-half,.dm-info-block-btn,.dm-info-report-btn,.bpx-player-block-list-function-content,.bpx-player-block-list-function .bpx-player-state-list-wrap>div,.bui-checkbox-label::before,.bui-radio-label::before,.bui-collapse-arrow,.bui-collapse-header::before,.bui-dropdown-item,.bpx-player-wraplist,.bui-dialog-close){image-rendering:auto}
${on2}[data-atelier-skin=aero][data-atelier-dpi-mode=integer] #danmukuBox :is(.bui-collapse-arrow,.bui-collapse-header::before,.bui-dropdown-item,.bpx-player-wraplist,.bui-dialog-close){image-rendering:pixelated}
html[data-atelier-skin=aero][data-atelier-dpi-mode=integer] .bpx-player-dm-btn-send{image-rendering:pixelated}
${on2}[data-atelier-skin=aero] #danmukuBox .bpx-player-adv-danmaku-group{border:1px solid var(--xp-line)!important;border-image:none!important;border-radius:4px}
${on2}[data-atelier-skin=aero] #danmukuBox .bui-collapse-body :is(input[type=text],input[type=number],input:not([type]),textarea){border-radius:2px}
${on2}[data-atelier-skin=aero] #danmukuBox .bpx-player-adv-danmaku-dialog .bui-dialog-wrap{border:1px solid var(--xp-aero-glass-border)!important;border-image:none!important;border-radius:7px 7px 6px 6px!important;padding:0 5px 5px!important;background:var(--xp-aero-glass)!important;box-shadow:inset 0 0 0 1px var(--xp-aero-glass-inner),0 6px 20px rgba(0,0,0,0.34)!important}
${on2}[data-atelier-skin=aero] #danmukuBox .bpx-player-adv-danmaku-dialog .bui-dialog-title{margin:0 -5px!important;background:transparent!important;border-image:none!important;font:normal var(--xp-caption-size)/18px var(--xp-caption-font);text-shadow:var(--xp-aero-glass-glow)}
${on2}[data-atelier-skin=aero] #danmukuBox .bpx-player-adv-danmaku-dialog .bui-dialog-close{inset:0 6px auto auto!important;width:var(--xp-dwm-close-solo-w,49px)!important;height:var(--xp-dwm-close-solo-h,20px)!important;border:0!important;border-radius:0!important;background:var(--xp-dwm-close-solo-0,${import_chunk_CMSEFQFQ.aeroGlyphClose}) center/100% 100% no-repeat!important;image-rendering:auto}
${on2}[data-atelier-skin=aero] #danmukuBox .bpx-player-adv-danmaku-dialog .bui-dialog-close:hover{background-image:var(--xp-dwm-close-solo-1,${import_chunk_CMSEFQFQ.aeroGlyphClose})!important}
/* In-page mini-player (\u753B\u4E2D\u753B) in Aero glass clothes */
${on2}[data-atelier-skin=aero][data-atelier-screen=mini] .bpx-player-container[data-screen=mini]{background-color:#000!important;background-clip:padding-box!important;border:5px solid var(--xp-aero-glass)!important;border-top-width:0!important;border-image:none!important;border-radius:0 0 6px 6px!important;box-shadow:0 6px 20px rgba(0,0,0,0.35),0 0 0 1px var(--xp-aero-glass-border)!important;image-rendering:auto}
${on2}[data-atelier-skin=aero][data-atelier-screen=mini] .bpx-player-container[data-screen=mini]>.vl-mini-caption{left:-6px;right:-6px;margin:0;padding:0 6px 1px 8px;border:1px solid var(--xp-aero-glass-border);border-bottom:0;border-radius:7px 7px 0 0;background:var(--xp-dwm-reflect-0,none) 0 0/802px 604px repeat fixed,linear-gradient(180deg,rgba(255,255,255,0.22) 0%,rgba(255,255,255,0.04) 12px,transparent 20px),var(--xp-aero-glass);box-shadow:inset 0 1px 0 var(--xp-aero-glass-inner)}
`;
function createUpWindow(context) {
  const face = (0, import_chunk_JEXANQ6S.el)("img", "vl-caption-face");
  face.alt = "";
  face.referrerPolicy = "no-referrer";
  const win = (0, import_chunk_JEXANQ6S.xpWindow)({ className: "vl-small vl-up-window", icon: face, title: "", label: "UP \u4E3B" });
  (0, import_chunk_JEXANQ6S.foldable)(win, "up");
  let people = [], key = "", generation = 0;
  let upLocTicket = 0, currentUpMid = "", currentUpFans, currentUpLoc = "";
  let metaHost = null, metaLine = null;
  const paintUpMeta = () => {
    if (!metaLine || !metaHost) return;
    metaLine.replaceChildren();
    const hasFans = currentUpFans !== void 0;
    if (hasFans) metaLine.append(`\u7C89\u4E1D ${(0, import_chunk_V6NA6H3M.formatCount)(currentUpFans) || 0}`);
    if (currentUpLoc) metaLine.append((0, import_chunk_JEXANQ6S.el)("span", "atelier-ip-location", (hasFans ? " \xB7 " : "") + currentUpLoc));
    if (hasFans || currentUpLoc) {
      if (!metaLine.isConnected) metaHost.append(metaLine);
    } else {
      metaLine.remove();
    }
  };
  const refreshUpLocation = () => {
    if (people.length !== 1 || !currentUpMid || currentUpLoc) return;
    const mid = currentUpMid, ticket = ++upLocTicket;
    void (0, import_chunk_V6NA6H3M.readUserIpLocation)(mid).then((loc) => {
      if (ticket === upLocTicket && currentUpMid === mid && loc && loc !== currentUpLoc) {
        currentUpLoc = loc;
        paintUpMeta();
      }
    });
  };
  window.addEventListener(import_chunk_CMSEFQFQ.interfaceChanged, refreshUpLocation);
  window.addEventListener(import_chunk_V6NA6H3M.appAuthChanged, refreshUpLocation);
  const follow = { api: context.actions, me: context.me, failure };
  function draw() {
    win.body.replaceChildren();
    metaHost = null;
    metaLine = null;
    currentUpMid = "";
    currentUpFans = void 0;
    currentUpLoc = "";
    if (people.length > 1) {
      win.title.textContent = `\u521B\u4F5C\u56E2\u961F\uFF08${people.length}\uFF09`;
      face.src = (0, import_chunk_JEXANQ6S.thumb)(people[0].face, "32w_32h_1c");
      const list = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-team"));
      for (const person2 of people) {
        const row = list.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-member"));
        const avatar2 = row.appendChild((0, import_chunk_JEXANQ6S.link)("vl-member-face", "", `https://space.bilibili.com/${person2.mid}`)).appendChild((0, import_chunk_JEXANQ6S.el)("img"));
        avatar2.src = (0, import_chunk_JEXANQ6S.thumb)(person2.face, "64w_64h_1c");
        avatar2.alt = "";
        avatar2.referrerPolicy = "no-referrer";
        const text2 = row.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-member-text"));
        text2.append((0, import_chunk_JEXANQ6S.link)("vl-up-name", person2.name, `https://space.bilibili.com/${person2.mid}`), (0, import_chunk_JEXANQ6S.el)("span", "vl-muted", person2.role ?? ""));
        row.append((0, import_chunk_4IZY4NFG.followButton)(person2, follow, "vl-follow-small"));
      }
      return;
    }
    const person = people[0];
    if (!person) return;
    win.title.textContent = person.name;
    face.src = (0, import_chunk_JEXANQ6S.thumb)(person.face, "32w_32h_1c");
    const top = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-up"));
    const avatar = top.appendChild((0, import_chunk_JEXANQ6S.link)("vl-up-face", "", `https://space.bilibili.com/${person.mid}`)).appendChild((0, import_chunk_JEXANQ6S.el)("img"));
    avatar.src = (0, import_chunk_JEXANQ6S.thumb)(person.face, "96w_96h_1c");
    avatar.alt = "";
    avatar.referrerPolicy = "no-referrer";
    const info = top.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-up-info"));
    info.append((0, import_chunk_JEXANQ6S.link)("vl-up-name", person.name, `https://space.bilibili.com/${person.mid}`));
    if (person.sign) info.append((0, import_chunk_JEXANQ6S.el)("p", "vl-up-sign", person.sign));
    currentUpMid = person.mid;
    currentUpFans = person.fans;
    currentUpLoc = (0, import_chunk_V6NA6H3M.cachedUserIpLocation)(person.mid) ?? "";
    metaHost = info;
    metaLine = (0, import_chunk_JEXANQ6S.el)("p", "vl-muted");
    paintUpMeta();
    refreshUpLocation();
    const actions = win.body.appendChild((0, import_chunk_JEXANQ6S.el)("div", "vl-up-actions"));
    actions.append((0, import_chunk_4IZY4NFG.followButton)(person, follow), (0, import_chunk_JEXANQ6S.link)("xp-button", "\u79C1\u4FE1", `https://message.bilibili.com/#whisper/mid${person.mid}`));
    const charge = document.querySelector(".up-panel-container .new-charge-btn");
    if (charge) actions.append((0, import_chunk_JEXANQ6S.xpButton)("\u5145\u7535", () => charge.click()));
    actions.append((0, import_chunk_4IZY4NFG.localFollowButton)(person));
    if (import_chunk_ZFC6WNI5.config.blocker.enabled) actions.append((0, import_chunk_NNERAM7E.createUpBlockButton)({ uid: Number(person.mid) || void 0, name: person.name }, context.rescan));
  }
  async function loadStates(ticket) {
    if (!context.me) return;
    try {
      const mids = people.map((person) => person.mid);
      const next = mids.length === 1 ? { [mids[0]]: await context.actions.followState(mids[0]) } : await context.actions.followStates(mids);
      if (ticket === generation) for (const [mid, attribute] of Object.entries(next)) (0, import_chunk_4IZY4NFG.setFollowState)(mid, attribute);
    } catch {
    }
  }
  return {
    element: win.root,
    render(state) {
      const staff = Array.isArray(state.staffData) ? state.staffData : [], up = state.upData ?? {}, owner = state.videoData?.owner ?? {};
      people = staff.length > 1 ? staff.map((member) => ({ mid: String(member.mid), name: String(member.name ?? ""), face: String(member.face ?? ""), role: String(member.title ?? "") })) : [{ mid: String(up.mid ?? owner.mid ?? ""), name: String(up.name ?? owner.name ?? ""), face: String(up.face ?? owner.face ?? ""), sign: typeof up.sign === "string" ? up.sign : "", fans: Number.isFinite(Number(up.fans)) ? Number(up.fans) : void 0 }];
      people = people.filter((person) => /^\d+$/.test(person.mid));
      const next = people.map((person) => person.mid).join(",") + "|" + people.map((person) => person.fans ?? "").join(",");
      if (next === key) return;
      const sameAccounts = key.split("|")[0] === next.split("|")[0];
      key = next;
      draw();
      if (!sameAccounts) {
        generation++;
        void loadStates(generation);
      }
    }
  };
}
var giveUpMs = 1e4;
var mounted = false;
function registerVideoPageMode2() {
  (0, import_chunk_VIAU2V6H.registerVideoPageMode)(() => mountVideoLuna());
}
function mountVideoLuna() {
  if (mounted || !(0, import_chunk_VIAU2V6H.isLunaVideoLocation)() || !(0, import_chunk_VIAU2V6H.videoLunaEnabled)()) return;
  if (document.documentElement.getAttribute(import_chunk_VIAU2V6H.videoAttribute) !== "luna" && !(0, import_chunk_VIAU2V6H.prepareVideoLuna)()) return;
  mounted = true;
  (0, import_chunk_CMSEFQFQ.ensureAppearance)();
  (0, import_chunk_JEXANQ6S.mountLunaHeader)("video");
  if ((0, import_chunk_VIAU2V6H.isLunaListPath)(location.pathname) && !document.getElementById("playerWrap") && document.querySelector(".error-page")) {
    (0, import_chunk_VIAU2V6H.showNativePage)();
    return;
  }
  const style = document.createElement("style");
  style.id = "atelier-video-luna";
  (0, import_chunk_CMSEFQFQ.setZoomedCss)(style, videoWindowCss + videoSkinCss);
  (document.head || document.documentElement).append(style);
  const syncDanmakuFont = startDanmakuFont();
  const me = document.cookie.match(/(?:^|;\s*)DedeUserID=(\d+)/)?.[1] ?? "";
  const bangumi = (0, import_chunk_VIAU2V6H.isLunaBangumiPath)(location.pathname);
  let latest = null, raw = null;
  const waiters = /* @__PURE__ */ new Set();
  const seasons = /* @__PURE__ */ new Map();
  const receive = (state) => {
    if (state?.kind === "bangumi") {
      raw = state;
      const id = Number(state.seasonId);
      if (id && !seasons.has(id)) {
        seasons.set(id, void 0);
        actions.bangumiSeason(id).then((full2) => full2, () => null).then((full2) => {
          seasons.set(id, full2);
          if (raw) receive(raw);
        });
      }
      latest = bangumiState(state, seasons.get(id));
    } else latest = state;
    render();
    for (const wake of [...waiters]) wake();
  };
  const bridge = startVideoBridge(receive);
  const actions = new VideoActions(bridge.request, bridge.write);
  const signing = new import_chunk_GUINEFIU.LocalFollowApi(bridge.request);
  const interactions = new import_chunk_4IZY4NFG.FeedInteractions(bridge.request, bridge.write, (signal) => signing.signingKey(signal), me);
  const waitFor = (ready, ms) => new Promise((resolve) => {
    if (ready()) {
      resolve(true);
      return;
    }
    const check2 = () => {
      if (ready()) {
        done();
        resolve(true);
      }
    };
    const done = () => {
      waiters.delete(check2);
      window.clearTimeout(timer);
    };
    const timer = window.setTimeout(() => {
      done();
      resolve(false);
    }, ms);
    waiters.add(check2);
  });
  const context = {
    bridge,
    actions,
    interactions,
    me,
    open: async (target) => {
      const url = target.url || (0, import_chunk_JEXANQ6S.videoUrl)(target.bvid, target.p);
      if (!await bridge.switchTo(target)) {
        location.href = url;
        return;
      }
      const arrived = () => !target.path ? latest?.bvid === target.bvid && (!target.p || Number(latest?.p) === target.p) : target.episodeId ? Number(latest?.epId) === target.episodeId : Number(latest?.seasonId) === target.seasonId;
      if (!await waitFor(arrived, bangumi ? 8e3 : 5e3)) location.href = url;
    },
    rescan: () => recommendations?.rescan()
  };
  const player = createPlayerWindow(), info = createInfoWindow(context);
  const cover = createCover();
  const recommendations = bangumi ? null : createRecWindow(context);
  const up = bangumi ? createSeasonWindow(context) : createUpWindow(context);
  const pod = bangumi ? createEpisodeWindow(context) : createPodWindow(context);
  const rec = recommendations ?? createSeasonRecWindow(context);
  const list = (0, import_chunk_VIAU2V6H.isLunaListPath)(location.pathname) ? createListWindow(context) : null;
  const windows = [["head", player], ["info", info], ["up", up], ["pod", pod], ...list ? [["list", list]] : [], ["rec", rec]];
  for (const [, pane] of windows) {
    pane.element.setAttribute("data-bili-blocker-ui", "true");
    (0, import_chunk_CMSEFQFQ.observeCrispText)(pane.element);
  }
  const layout = startLayout(bangumi ? "bangumi" : list ? "list" : "video");
  layout.player(() => player.element.querySelector(".vl-player-frame"), player.grip);
  layout.line(info.element, () => (0, import_chunk_VIAU2V6H.videoInfoRightEnabled)() ? "left" : "right");
  layout.line(up.element, "left");
  layout.line(rec.element, () => (0, import_chunk_VIAU2V6H.videoInfoRightEnabled)() ? "right" : "left");
  for (const [name, pane] of [[bangumi ? "episodes" : "pod", pod], ["list", list]]) {
    if (pane) layout.list(name, pane.element, () => pane.element.querySelector(".vl-lv-rows"));
  }
  layout.danmaku();
  const seekPreview = createSeekPreview(context);
  let bar = createMediaBar(context, { preview: seekPreview });
  let fullBar = createMediaBar(context, { status: false, preview: seekPreview });
  let fullscreen = createFullScreenBars(fullBar);
  const miniFrame = createMiniFrame();
  (0, import_chunk_CMSEFQFQ.observeCrispText)(bar.element);
  (0, import_chunk_CMSEFQFQ.observeCrispText)(fullscreen.element);
  startEndingClicks();
  const pbp = createPbpDots(context, () => {
    const full2 = /^(web|full)$/.test(root.getAttribute("data-atelier-screen") ?? "");
    return (full2 ? fullBar : bar)?.seek ?? null;
  }, seekPreview);
  const displayPane = (0, import_chunk_JEXANQ6S.el)("span", "xp-status-pane vl-status-display");
  const displayButton = displayPane.appendChild((0, import_chunk_JEXANQ6S.tool)("\u663E\u793A", void 0, "\u8FDB\u5EA6\u6761\u7F29\u7565\u56FE\u3001\u9AD8\u80FD\u8FDB\u5EA6\u6761\u3001\u8BC4\u8BBA\u53F3\u680F"));
  displayButton.append((0, import_chunk_JEXANQ6S.dropArrow)());
  displayButton.setAttribute("aria-haspopup", "menu");
  displayButton.addEventListener("click", () => (0, import_chunk_ZFC6WNI5.openMenu)([
    { label: "\u8FDB\u5EA6\u6761\u7F29\u7565\u56FE", checked: (0, import_chunk_VIAU2V6H.seekPreviewShown)(), action: () => (0, import_chunk_VIAU2V6H.setSeekPreviewShown)(!(0, import_chunk_VIAU2V6H.seekPreviewShown)()) },
    { label: pbp.hasData() ? "\u9AD8\u80FD\u8FDB\u5EA6\u6761" : "\u9AD8\u80FD\u8FDB\u5EA6\u6761\uFF08\u5F53\u524D\u89C6\u9891\u65E0\u6570\u636E\uFF09", checked: (0, import_chunk_VIAU2V6H.pbpShown)(), action: () => (0, import_chunk_VIAU2V6H.setPbpShown)(!(0, import_chunk_VIAU2V6H.pbpShown)()) },
    { label: "\u8BC4\u8BBA\u53F3\u680F", checked: (0, import_chunk_VIAU2V6H.videoInfoRightEnabled)(), action: () => (0, import_chunk_VIAU2V6H.setVideoInfoRightEnabled)(!(0, import_chunk_VIAU2V6H.videoInfoRightEnabled)()) }
  ], displayButton));
  (0, import_chunk_CMSEFQFQ.observeCrispText)(displayPane);
  const dmScrollbars = createDanmakuScrollbars();
  const infoBottomMargin = 4;
  let fitInfoFrame = 0;
  const rightColumnTopInset = () => {
    const compact = (0, import_chunk_JEXANQ6S.compactBar)();
    const compactHeight = compact && !compact.hidden && compact.isConnected ? compact.offsetHeight : 0;
    const header = (0, import_chunk_AKDU5LI7.headerHeight)();
    return header > 0 ? header + 4 : compactHeight > 0 ? compactHeight + 4 : 4;
  };
  const danmakuChrome = () => {
    const page = document.querySelector("#danmukuBox .bpx-player-wraplist");
    const list2 = document.querySelector("#danmukuBox .bpx-player-dm-wrap");
    const chrome = parseFloat(page?.style.height ?? "") - parseFloat(list2?.style.height ?? "");
    return chrome > 0 && chrome < 200 ? chrome : 71;
  };
  const root = document.documentElement;
  const isFullScreen = (mode = root.getAttribute("data-atelier-screen") || "normal") => mode === "web" || mode === "full";
  const fitDanmaku = () => {
    if (!document || document.hidden || isFullScreen()) return;
    const box = document.getElementById("danmukuBox");
    const wrap = box?.querySelector(".bui-collapse-wrap");
    const page = box?.querySelector(".bpx-player-wraplist");
    if (!box || !wrap || !page || wrap.classList.contains("bui-collapse-wrap-folded")) {
      box?.style.removeProperty("--vl-dm-cap-h");
      box?.style.removeProperty("--vl-dm-cap-list");
      return;
    }
    const pageRect = page.getBoundingClientRect();
    if (!pageRect.width && !pageRect.height) return;
    const z = (0, import_chunk_CMSEFQFQ.zoomOf)(page);
    const wrapRect = wrap.getBoundingClientRect();
    const body = wrap.querySelector(".bui-collapse-body");
    const chromeAbove = wrapRect.height ? Math.max(0, (pageRect.top - wrapRect.top) / z) : 54;
    const wrapCs = getComputedStyle(wrap);
    const wrapBottom = (parseFloat(wrapCs.borderBottomWidth) || 0) + (parseFloat(wrapCs.paddingBottom) || 0) || 4;
    const bodyPadBottom = body ? parseFloat(getComputedStyle(body).paddingBottom) || 6 : 6;
    const wraplistBorder = 2;
    const col = box.closest(".right-container-inner,.playlist-container--right,.plp-r");
    const colRect = col?.getBoundingClientRect();
    const header = document.getElementById("biliMainHeader")?.clientHeight || (0, import_chunk_AKDU5LI7.headerHeight)();
    const pinnedTop = colRect && colRect.height > 0 ? header + Math.max(chromeAbove, (pageRect.top - colRect.top) / z) : rightColumnTopInset() + chromeAbove;
    const effectiveTop = Math.max(pinnedTop, pageRect.top / z);
    const chrome = danmakuChrome();
    const colPadBottom = col ? Math.max(infoBottomMargin, Math.ceil(parseFloat(getComputedStyle(col).paddingBottom) || 0)) : infoBottomMargin;
    const capH = Math.max(chrome + 72, Math.floor(window.innerHeight / z - Math.ceil(effectiveTop) - wraplistBorder - bodyPadBottom - wrapBottom - colPadBottom));
    const capList = Math.max(72, capH - chrome);
    const hPx = `${capH}px`, lPx = `${capList}px`;
    if (box.style.getPropertyValue("--vl-dm-cap-h") !== hPx) box.style.setProperty("--vl-dm-cap-h", hPx);
    if (box.style.getPropertyValue("--vl-dm-cap-list") !== lPx) box.style.setProperty("--vl-dm-cap-list", lPx);
    dmScrollbars.scan();
  };
  const fitRightInfo = () => {
    fitInfoFrame = 0;
    if (!document || document.hidden || isFullScreen()) return;
    fitDanmaku();
    const scroll = info.element.querySelector(".vl-info");
    if (!scroll) return;
    if (!(0, import_chunk_VIAU2V6H.videoInfoRightEnabled)() || !scroll.isConnected) {
      scroll.style.removeProperty("height");
      scroll.style.removeProperty("max-height");
      return;
    }
    const rect = scroll.getBoundingClientRect();
    if (!rect.width && !rect.height) return;
    const z = (0, import_chunk_CMSEFQFQ.zoomOf)(scroll);
    const winRect = info.element.getBoundingClientRect();
    const chromeAbove = winRect.height ? Math.max(0, (rect.top - winRect.top) / z) : 0;
    const infoCs = getComputedStyle(info.element);
    const winBottom = (parseFloat(infoCs.borderBottomWidth) || 0) + (parseFloat(infoCs.paddingBottom) || 0) || 4;
    const col = info.element.parentElement;
    const colRect = col?.getBoundingClientRect();
    const header = document.getElementById("biliMainHeader")?.clientHeight || (0, import_chunk_AKDU5LI7.headerHeight)();
    const pinnedTop = colRect && colRect.height > 0 ? header + Math.max(chromeAbove, (rect.top - colRect.top) / z) : rightColumnTopInset() + chromeAbove;
    const effectiveTop = Math.max(pinnedTop, rect.top / z);
    const colPadBottom = col ? Math.max(infoBottomMargin, Math.ceil(parseFloat(getComputedStyle(col).paddingBottom) || 0)) : infoBottomMargin;
    const target = Math.max(180, Math.floor(window.innerHeight / z - Math.ceil(effectiveTop) - winBottom - colPadBottom));
    const px = `${target}px`;
    scroll.style.removeProperty("height");
    if (scroll.style.maxHeight !== px) scroll.style.maxHeight = px;
  };
  const scheduleFitRightInfo = () => {
    if (!document || document.hidden || isFullScreen()) return;
    if (!fitInfoFrame) fitInfoFrame = requestAnimationFrame(fitRightInfo);
  };
  window.addEventListener("scroll", scheduleFitRightInfo, { passive: true });
  window.addEventListener("resize", scheduleFitRightInfo);
  window.addEventListener(import_chunk_CMSEFQFQ.zoomChanged, scheduleFitRightInfo);
  const rightInfoSizes = typeof ResizeObserver === "function" ? new ResizeObserver(scheduleFitRightInfo) : null;
  let watchedRightCol = null;
  const applySwap = () => {
    const swapped = (0, import_chunk_VIAU2V6H.videoInfoRightEnabled)();
    document.documentElement.toggleAttribute("data-vl-info-right", swapped);
    if (latest) place();
    layout.measure();
    fitRightInfo();
  };
  window.addEventListener(import_chunk_VIAU2V6H.infoRightChanged, applySwap);
  (0, import_chunk_CMSEFQFQ.relayRemoteChanges)(import_chunk_VIAU2V6H.infoRightKey, import_chunk_VIAU2V6H.infoRightChanged);
  player.status.insertBefore(displayPane, player.status.querySelector(".vl-status-tools"));
  applySwap();
  const barFailed = (error) => {
    seekPreview.hide();
    bar?.element.remove();
    fullscreen?.element.remove();
    bar = fullBar = fullscreen = null;
    root.removeAttribute("data-vl-wmp");
    (0, import_chunk_ZFC6WNI5.warnLog)("Luna \u89C6\u9891\u9875\uFF1A\u64AD\u653E\u63A7\u5236\u6761\u51FA\u9519\uFF0C\u5DF2\u6062\u590D B \u7AD9\u7684\u63A7\u5236\u680F", error);
  };
  bridge.onPlayback((state) => {
    cover.playback(state);
    pbp.playback(state);
    if (!bar) return;
    try {
      bar.playback(state);
      fullBar?.playback(state);
      if (!root.hasAttribute("data-vl-wmp")) root.setAttribute("data-vl-wmp", "");
    } catch (error) {
      barFailed(error);
    }
  });
  const failed = /* @__PURE__ */ new Set();
  function render() {
    if (!latest) return;
    for (const [area, pane] of windows) {
      if (failed.has(area)) continue;
      try {
        pane.render(latest);
      } catch (error) {
        failed.add(area);
        pane.element.remove();
        (0, import_chunk_VIAU2V6H.showNativeArea)(area);
        (0, import_chunk_ZFC6WNI5.warnLog)(`Luna \u89C6\u9891\u9875\uFF1A${area} \u7A97\u53E3\u51FA\u9519\uFF0C\u5DF2\u6062\u590D\u539F\u751F\u533A\u5757`, error);
      }
    }
    cover.render(latest);
    pbp.render(latest);
    seekPreview.render(latest);
    try {
      const titleText = player.element.querySelector(".xp-caption-title")?.textContent ?? "";
      bar?.render(latest);
      fullBar?.render(latest);
      fullscreen?.render(titleText);
      miniFrame.render(titleText);
    } catch (error) {
      barFailed(error);
    }
    place();
  }
  let placed = false;
  function place() {
    const wrap = document.getElementById(bangumi ? "bilibili-player-wrap" : "playerWrap");
    const inner = document.querySelector(bangumi ? ".plp-r" : ".right-container-inner,.playlist-container--right");
    if (!wrap?.parentElement || !inner) return false;
    cover.place();
    if (!failed.has("head") && player.element.nextElementSibling !== wrap) wrap.before(player.element);
    const toolbar = document.querySelector(bangumi ? ".plp-l .toolbar" : "#arc_toolbar_report,#playlistToolbar");
    const under = bangumi ? toolbar : toolbar?.parentElement === wrap.parentElement ? toolbar : wrap;
    const barAfter = bangumi ? wrap : under;
    if (bar && barAfter && bar.element.previousElementSibling !== barAfter) barAfter.after(bar.element);
    const statusAfter = bar?.element.isConnected ? bar.element : barAfter;
    if (!failed.has("head") && statusAfter && player.status.previousElementSibling !== statusAfter) statusAfter.after(player.status);
    const infoAfter = !bangumi && player.status.isConnected && player.status.parentElement === under?.parentElement ? player.status : under;
    const area = wrap.querySelector(".bpx-player-video-area");
    if (fullscreen && area && fullscreen.element.parentElement !== area) area.append(fullscreen.element);
    if (area && pbp.element.parentElement !== area) area.append(pbp.element);
    miniFrame.place();
    const swapped = (0, import_chunk_VIAU2V6H.videoInfoRightEnabled)();
    const leftArea = swapped ? "rec" : "info";
    const leftPane = swapped ? rec : info;
    if (!failed.has(leftArea) && infoAfter && leftPane.element.previousElementSibling !== infoAfter) infoAfter.after(leftPane.element);
    const above = inner.querySelector(":scope > .video-pod-above-modules") ?? inner.querySelector(":scope > #danmukuBox");
    if (!failed.has("up")) {
      if (above) {
        if (up.element.nextElementSibling !== above) above.before(up.element);
      } else if (up.element.parentElement !== inner) inner.prepend(up.element);
    }
    let after = above ?? (failed.has("up") ? null : up.element);
    const rightTail = swapped ? ["info", info] : ["rec", rec];
    for (const [area2, pane] of [["pod", pod], ["list", list], rightTail]) {
      if (!pane || failed.has(area2)) continue;
      if (after?.isConnected && pane.element.previousElementSibling !== after) after.after(pane.element);
      after = pane.element;
    }
    (0, import_chunk_JEXANQ6S.dockCompactBar)(inner);
    if (rightInfoSizes && inner !== watchedRightCol) {
      if (watchedRightCol) rightInfoSizes.unobserve(watchedRightCol);
      watchedRightCol = inner;
      rightInfoSizes.observe(inner);
      rightInfoSizes.observe(info.element);
    }
    scheduleFitRightInfo();
    placed = true;
    return true;
  }
  let queued = 0;
  const columns2 = new MutationObserver(() => {
    if (!queued) queued = requestAnimationFrame(() => {
      queued = 0;
      if (latest) place();
    });
  });
  const watched = /* @__PURE__ */ new WeakSet();
  const watchColumns = () => {
    for (const column of document.querySelectorAll(".left-container,.right-container-inner,.playlist-container--left,.playlist-container--right,.plp-player,.plp-l .player-left-components,.plp-r")) {
      if (watched.has(column)) continue;
      watched.add(column);
      columns2.observe(column, { childList: true });
    }
  };
  window.setInterval(() => {
    if (!document || document.hidden) return;
    trackPlayer();
    if (isFullScreen()) {
      if (latest) place();
      return;
    }
    watchColumns();
    dmFold();
    dmCount();
    dmScrollbars.scan();
    if (latest) place();
  }, 1e3);
  document.addEventListener("visibilitychange", () => {
    if (!document || document.hidden) return;
    trackPlayer();
    if (!isFullScreen()) {
      watchColumns();
      dmFold();
      dmCount();
      dmScrollbars.scan();
      if (latest) place();
      scheduleFitRightInfo();
    }
  });
  watchColumns();
  const sizes = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
  let watchedPlayer = null, watchedContainer = null;
  let lastPicture;
  function refreshDanmakuOrigin() {
    if (!document || root.dataset.atelierVideo !== "luna" || document.hidden || isFullScreen()) return;
    const area = document.querySelector("#bilibili-player .bpx-player-video-area");
    if (!area) return;
    const rect = area.getBoundingClientRect(), x = Math.round(rect.left + window.scrollX), y = Math.round(rect.top + window.scrollY);
    const old = lastPicture;
    lastPicture = { area, x, y, width: rect.width, height: rect.height };
    if (old?.area === area && (old.x === x && old.y === y || old.width !== rect.width || old.height !== rect.height)) return;
    if (rect.width && rect.height) area.animate?.([{ marginRight: "1px" }, { marginRight: "1px" }], 80);
  }
  window.addEventListener("resize", () => requestAnimationFrame(refreshDanmakuOrigin));
  document.addEventListener("scrollend", refreshDanmakuOrigin, true);
  const screen = new MutationObserver(paintScreen);
  const readers = {
    "--vl-player-w": () => [player.element, bar?.element, player.status],
    // The compact bar, above the UP window, takes its 宽屏 offset.
    "--vl-player-h": () => [player.element, up.element, list?.element, (0, import_chunk_JEXANQ6S.compactBar)()],
    "--vl-head-h": () => [up.element, (0, import_chunk_JEXANQ6S.compactBar)()]
  };
  const share = (name, value) => {
    for (const target of readers[name]()) if (target && target.style.getPropertyValue(name) !== value) target.style.setProperty(name, value);
  };
  function measure() {
    const element = document.getElementById("bilibili-player");
    if (element) {
      share("--vl-player-w", `${element.offsetWidth}px`);
      share("--vl-player-h", `${element.offsetHeight}px`);
    }
    share("--vl-head-h", `${player.element.offsetHeight}px`);
    const cell = bangumi ? document.querySelector(".plp-player") : null, column = cell && document.querySelector(".plp-left-wrap");
    if (cell && column) {
      const padding = root.getAttribute("data-atelier-screen") === "wide" ? "" : `${cell.offsetHeight}px`;
      if (column.style.paddingTop !== padding) column.style.setProperty("padding-top", padding, padding ? "important" : "");
    }
  }
  let savedFullscreenScroll = null;
  function paintScreen() {
    const prev = root.getAttribute("data-atelier-screen") || "normal";
    const mode = document.querySelector(".bpx-player-container")?.getAttribute("data-screen") || "normal";
    const enteringFull = !isFullScreen(prev) && isFullScreen(mode);
    const leavingFull = isFullScreen(prev) && !isFullScreen(mode);
    if (enteringFull) savedFullscreenScroll = { x: window.scrollX, y: window.scrollY };
    if (root.getAttribute("data-atelier-screen") !== mode) root.setAttribute("data-atelier-screen", mode);
    fullscreen?.setScreen(mode);
    miniFrame.place();
    miniFrame.setScreen(mode);
    player.setWebFull(mode === "web");
    if (!isFullScreen(mode)) {
      measure();
      layout.measure();
    }
    if (leavingFull) {
      const target = savedFullscreenScroll;
      savedFullscreenScroll = null;
      if (target) {
        window.scrollTo?.(target.x, target.y);
        requestAnimationFrame(() => {
          if (isFullScreen()) return;
          if (Math.abs(window.scrollX - target.x) > 1 || Math.abs(window.scrollY - target.y) > 1) {
            window.scrollTo?.(target.x, target.y);
          }
          fitRightInfo();
        });
      } else {
        scheduleFitRightInfo();
      }
      window.dispatchEvent(new Event("atelier-screen-changed"));
    } else if (enteringFull) {
      window.dispatchEvent(new Event("atelier-screen-changed"));
    }
  }
  function trackPlayer() {
    syncDanmakuFont();
    refreshDanmakuOrigin();
    const element = document.getElementById("bilibili-player"), container = document.querySelector(".bpx-player-container");
    if (element && element !== watchedPlayer) {
      if (watchedPlayer) sizes?.unobserve(watchedPlayer);
      watchedPlayer = element;
      sizes?.observe(element);
      sizes?.observe(player.element);
      const cell = bangumi ? document.querySelector(".plp-player") : null;
      if (cell) sizes?.observe(cell);
    }
    if (container && container !== watchedContainer) {
      watchedContainer = container;
      screen.observe(container, { attributes: true, attributeFilter: ["data-screen"] });
      paintScreen();
    }
  }
  trackPlayer();
  let dmSeen = null, dmSyncing = false;
  function dmFold() {
    const wrap = document.querySelector("#danmukuBox .bui-collapse-wrap");
    if (!wrap) return;
    const folded = wrap.classList.contains("bui-collapse-wrap-folded");
    if (dmSeen === null) {
      dmSeen = folded;
      if ((0, import_chunk_JEXANQ6S.readFolded)("danmaku", true) !== folded) wrap.querySelector(".bui-collapse-header")?.click();
      const syncDmSkin = () => {
        if (!wrap.isConnected) return;
        const cur = wrap.classList.contains("bui-collapse-wrap-folded"), target = (0, import_chunk_JEXANQ6S.readFolded)("danmaku", true);
        if (cur === target) return;
        dmSyncing = true;
        wrap.querySelector(".bui-collapse-header")?.click();
        queueMicrotask(() => {
          dmSyncing = false;
        });
      };
      window.addEventListener("atelier-skin-driver-changed", syncDmSkin);
      window.addEventListener("atelier-appearance-changed", syncDmSkin);
      let click = null;
      wrap.addEventListener("click", (event) => {
        if (!event.isTrusted) return;
        const arrow = wrap.querySelector(".bui-collapse-arrow"), head = wrap.querySelector(".bui-collapse-header")?.getBoundingClientRect();
        const caption2 = event.target === wrap && !!head && event.clientY >= head.top && event.clientY < head.bottom;
        if (!caption2 && !arrow?.contains(event.target)) return;
        const task = click = (0, import_chunk_CMSEFQFQ.soundTask)();
        window.setTimeout(() => {
          if (click === task) click = null;
        }, 0);
        if (caption2) arrow?.click();
      }, true);
      new MutationObserver(() => {
        const now = wrap.classList.contains("bui-collapse-wrap-folded");
        if (now !== dmSeen) {
          dmSeen = now;
          if (!dmSyncing) (0, import_chunk_JEXANQ6S.writeFolded)("danmaku", now);
          click?.finish(now ? "minimize" : "restore");
          click = null;
          fitRightInfo();
          const body = wrap.querySelector(".bui-collapse-body");
          if (body) queueMicrotask(() => {
            const ev = typeof TransitionEvent === "function" ? new TransitionEvent("transitionend", { propertyName: "height", bubbles: true }) : new Event("transitionend", { bubbles: true });
            body.dispatchEvent(ev);
          });
          if (!now) {
            dmCount();
            dmScrollbars.scan();
            requestAnimationFrame(() => {
              fitRightInfo();
              dmCount();
              dmScrollbars.scan();
              window.dispatchEvent(new Event("resize"));
            });
          }
        }
      }).observe(wrap, { attributes: true, attributeFilter: ["class"] });
    }
  }
  dmFold();
  dmScrollbars.scan();
  function dmCount() {
    const list2 = document.querySelector("#danmukuBox .bpx-player-dm .bui-long-list-list");
    const footer = document.querySelector("#danmukuBox .bpx-player-dm-btn-footer");
    if (!list2 || !footer) return;
    const text2 = `\u5171 ${Math.round((parseFloat(list2.style.height) || 0) / 24)} \u6761`;
    if (footer.getAttribute("data-vl-count") !== text2) footer.setAttribute("data-vl-count", text2);
  }
  dmCount();
  function paintIcons() {
    const dark = (0, import_chunk_CMSEFQFQ.appearanceState)().dark, index = import_chunk_A4RQWBVQ.shellIconIds.indexOf(151);
    if (import_chunk_A4RQWBVQ.shellIconSheets[16] && index >= 0) root.style.setProperty("--vl-dm-icon", `url("${import_chunk_A4RQWBVQ.shellIconSheets[16]}") ${-(index % import_chunk_A4RQWBVQ.shellIconColumns) * 16}px ${-Math.floor(index / import_chunk_A4RQWBVQ.shellIconColumns) * 16}px`);
    root.style.setProperty("--vl-icon-bubble", (0, import_chunk_JEXANQ6S.iconUrl)("bubble", "#000"));
    root.style.setProperty("--vl-icon-font", (0, import_chunk_JEXANQ6S.iconUrl)("fontColor", dark ? "#e8e8e8" : "#000"));
    bar?.paintArt();
    fullBar?.paintArt();
  }
  paintIcons();
  window.addEventListener(import_chunk_CMSEFQFQ.appearanceChanged, paintIcons);
  document.addEventListener("biliThemeChange", () => window.setTimeout(paintIcons, 0));
  new MutationObserver(paintIcons).observe(root, { attributes: true, attributeFilter: ["class"] });
  window.addEventListener("atelier-sync-applied", () => window.dispatchEvent(new Event(import_chunk_ZFC6WNI5.viewedMarksChanged)));
  window.setTimeout(() => {
    if (latest && placed) return;
    for (const [, pane] of windows) pane.element.remove();
    (0, import_chunk_VIAU2V6H.showNativePage)();
    syncDanmakuFont();
    (0, import_chunk_ZFC6WNI5.warnLog)("Luna \u89C6\u9891\u9875\u6CA1\u80FD\u753B\u51FA\u6765\uFF0C\u5DF2\u6062\u590D B \u7AD9\u539F\u6765\u7684\u9875\u9762");
  }, giveUpMs);
}
