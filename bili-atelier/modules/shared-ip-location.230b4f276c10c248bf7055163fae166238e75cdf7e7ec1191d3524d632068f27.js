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
  appAuthChanged: () => appAuthChanged,
  bilibiliThumb: () => bilibiliThumb,
  cachedUserIpLocation: () => cachedUserIpLocation,
  clearAppAuth: () => clearAppAuth,
  formatCount: () => formatCount,
  hasAppRequestSupport: () => hasAppRequestSupport,
  pollTvQrCode: () => pollTvQrCode,
  readAppAuth: () => readAppAuth,
  readUserIpLocation: () => readUserIpLocation,
  readVideoIpLocation: () => readVideoIpLocation,
  requestTvQrCode: () => requestTvQrCode,
  safeUrl: () => safeUrl,
  stripIpPrefix: () => stripIpPrefix
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_D7JLLO2C = require("./core-blocker-content-editor.js");
var import_chunk_O6TKS443 = require("./core-core-bili-endpoints.js");
var appKey = "dfca71928277209b";
var appSec = "b5475a8825547a4fc26c7d518eaaa02e";
var authStorageKey = "BiliAtelier_AppAuth";
var cacheStorageKey = "BiliAtelier_IpCache";
var USER_IP_CACHE_TTL_MS = 30 * 60 * 1e3;
var maxUserCacheEntries = 200;
var maxVideoCacheEntries = 200;
var appAuthChanged = "atelier-app-auth-changed";
var userAgentApp = "Mozilla/5.0 BiliDroid/8.43.0 (bbcallen@gmail.com) os/android model/android mobi_app/android build/8430300 channel/master innerVer/8430300 osVer/15 network/2";
var userAgentHd = "Mozilla/5.0 BiliDroid/2.0.1 (bbcallen@gmail.com) os/android model/android_hd mobi_app/android_hd build/2001100 channel/master innerVer/2001100 osVer/15 network/2";
var statisticsApp = '{"appId":1,"platform":3,"version":"8.43.0","abtest":""}';
var allowedEndpoints = {
  "https://app.bilibili.com/x/v2/view": "GET",
  "https://app.bilibili.com/x/v2/space": "GET",
  "https://passport.bilibili.com/x/passport-tv-login/qrcode/auth_code": "POST",
  "https://passport.bilibili.com/x/passport-tv-login/qrcode/poll": "POST"
};
function stripIpPrefix(value) {
  if (typeof value !== "string") return "";
  return value.replace(/^[\s·•]*IP\s*属地\s*[：:]\s*/i, "").trim();
}
function appSignQuery(params, now = Date.now()) {
  const all = { ...params, appkey: appKey, ts: String(Math.floor(now / 1e3)) };
  const query = Object.keys(all).sort().map((key) => {
    const val = all[key] ?? "";
    return val ? `${encodeURIComponent(key)}=${encodeURIComponent(val)}` : encodeURIComponent(key);
  }).join("&");
  return `${query}&sign=${(0, import_chunk_D7JLLO2C.localFollowMd5)(query + appSec)}`;
}
function assertAllowedAppUrl(method, rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error("\u65E0\u6548\u7684\u5C5E\u5730\u63A5\u53E3\u5730\u5740");
  }
  const base = `${parsed.origin}${parsed.pathname}`;
  if (parsed.protocol !== "https:" || parsed.port || parsed.username || parsed.password || allowedEndpoints[base] !== method) {
    throw new Error("\u672A\u6388\u6743\u7684\u5C5E\u5730\u63A5\u53E3\u5730\u5740");
  }
  return parsed.href;
}
function readRawAuth() {
  startAppAuthRelay();
  const raw = typeof GM_getValue === "function" ? GM_getValue(authStorageKey, null) : null;
  return raw && typeof raw === "object" ? raw : {};
}
var relayStarted = false;
function startAppAuthRelay() {
  if (relayStarted) return;
  relayStarted = true;
  (0, import_chunk_O6TKS443.relayRemoteChanges)(authStorageKey, appAuthChanged);
}
function readAppAuth() {
  const stored = readRawAuth();
  const key = typeof stored.accessKey === "string" ? stored.accessKey.trim() : "";
  const mid = typeof stored.mid === "string" && /^\d+$/.test(stored.mid) ? stored.mid : "";
  const authorizedAt = typeof stored.authorizedAt === "number" && Number.isFinite(stored.authorizedAt) ? stored.authorizedAt : 0;
  if (!key) return { status: "none", mid: "", authorizedAt: 0 };
  if (stored.expired) return { status: "expired", mid, authorizedAt };
  return { status: "active", mid, authorizedAt };
}
function writeAppAuth(next) {
  if (typeof GM_setValue === "function") GM_setValue(authStorageKey, next);
  window.dispatchEvent(new Event(appAuthChanged));
}
function clearAppAuth() {
  if (typeof GM_deleteValue === "function") GM_deleteValue(authStorageKey);
  else if (typeof GM_setValue === "function") GM_setValue(authStorageKey, {});
  window.dispatchEvent(new Event(appAuthChanged));
}
function markAuthExpired() {
  const current = readRawAuth();
  if (!current.accessKey || current.expired) return;
  writeAppAuth({ ...current, expired: true });
}
function hasAppRequestSupport() {
  return typeof GM_xmlhttpRequest === "function";
}
function appRequest(method, rawUrl, headers, signal) {
  if (typeof GM_xmlhttpRequest !== "function") {
    return Promise.reject(new Error("\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301 GM_xmlhttpRequest \u8DE8\u57DF\u8BF7\u6C42"));
  }
  const url = assertAllowedAppUrl(method, rawUrl);
  return new Promise((resolve, reject) => {
    let settled = false;
    let handle;
    const finish = (err, data) => {
      if (settled) return;
      settled = true;
      signal?.removeEventListener("abort", onAbort);
      if (err) reject(err);
      else resolve(data);
    };
    const onAbort = () => {
      if (settled) return;
      finish(new DOMException("\u8BF7\u6C42\u5DF2\u53D6\u6D88", "AbortError"));
      handle?.abort?.();
    };
    if (signal?.aborted) {
      onAbort();
      return;
    }
    signal?.addEventListener("abort", onAbort, { once: true });
    try {
      handle = GM_xmlhttpRequest({
        method,
        url,
        anonymous: true,
        timeout: 15e3,
        headers: { Accept: "application/json", ...headers },
        onload: (res) => {
          try {
            if (res.finalUrl) assertAllowedAppUrl(method, res.finalUrl);
            if (res.status < 200 || res.status >= 300) throw new Error(`HTTP ${res.status}`);
            finish(void 0, JSON.parse(res.responseText));
          } catch (err) {
            finish(err);
          }
        },
        onerror: () => finish(new Error("\u7F51\u7EDC\u8BF7\u6C42\u5931\u8D25")),
        ontimeout: () => finish(new Error("\u7F51\u7EDC\u8BF7\u6C42\u8D85\u65F6")),
        onabort: onAbort
      });
    } catch (err) {
      finish(err);
    }
  });
}
async function requestTvQrCode(signal) {
  const query = appSignQuery({
    local_id: "0",
    mobi_app: "android_hd",
    platform: "android"
  });
  const raw = await appRequest(
    "POST",
    `https://passport.bilibili.com/x/passport-tv-login/qrcode/auth_code?${query}`,
    {
      "User-Agent": userAgentHd,
      "Content-Type": "application/x-www-form-urlencoded; charset=utf-8",
      "app-key": "android_hd",
      env: "prod"
    },
    signal
  );
  const authCode = typeof raw?.data?.auth_code === "string" ? raw.data.auth_code.trim() : "";
  const url = typeof raw?.data?.url === "string" ? raw.data.url.trim() : "";
  if (Number(raw?.code) !== 0 || !authCode || !url) {
    throw new Error(typeof raw?.message === "string" && raw.message ? raw.message : "\u83B7\u53D6\u6388\u6743\u4E8C\u7EF4\u7801\u5931\u8D25");
  }
  return { authCode, url };
}
async function pollTvQrCode(authCode, signal) {
  const query = appSignQuery({
    auth_code: authCode,
    local_id: "0"
  });
  const raw = await appRequest(
    "POST",
    `https://passport.bilibili.com/x/passport-tv-login/qrcode/poll?${query}`,
    {
      "User-Agent": userAgentHd,
      "Content-Type": "application/x-www-form-urlencoded; charset=utf-8",
      "app-key": "android_hd",
      env: "prod"
    },
    signal
  );
  const code = Number(raw?.code);
  if (code === 0 && raw?.data) {
    const data = raw.data;
    const tokenInfo = data.token_info ?? data;
    const accessKey = typeof tokenInfo?.access_token === "string" ? tokenInfo.access_token.trim() : "";
    const refreshToken = typeof tokenInfo?.refresh_token === "string" ? tokenInfo.refresh_token.trim() : "";
    if (!accessKey) throw new Error("\u6388\u6743\u54CD\u5E94\u7F3A\u5C11\u51ED\u8BC1");
    let mid = String(tokenInfo?.mid ?? data.mid ?? "").trim();
    if (!/^\d+$/.test(mid) && Array.isArray(data.cookie_info?.cookies)) {
      const dede = data.cookie_info.cookies.find((c) => c?.name === "DedeUserID");
      if (dede && /^\d+$/.test(String(dede.value ?? ""))) mid = String(dede.value);
    }
    if (!/^\d+$/.test(mid)) mid = "";
    writeAppAuth({
      accessKey,
      refreshToken: refreshToken || void 0,
      mid: mid || void 0,
      authorizedAt: Date.now(),
      expired: false
    });
    return { done: true, mid };
  }
  if (code === 86038) {
    return { done: false, expired: true, scanned: false, message: "\u4E8C\u7EF4\u7801\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u70B9\u51FB\u5237\u65B0" };
  }
  if (code === 86090) {
    return { done: false, expired: false, scanned: true, message: "\u5DF2\u626B\u7801\uFF0C\u8BF7\u5728\u624B\u673A\u7AEF\u70B9\u51FB\u786E\u8BA4" };
  }
  if (code === 86039) {
    return { done: false, expired: false, scanned: false, message: "\u8BF7\u4F7F\u7528\u624B\u673A\u54D4\u54E9\u54D4\u54E9 App \u626B\u7801" };
  }
  return {
    done: false,
    expired: false,
    scanned: false,
    message: typeof raw?.message === "string" && raw.message ? raw.message : "\u7B49\u5F85\u626B\u7801\u786E\u8BA4\u2026"
  };
}
var videoLocationCache = /* @__PURE__ */ new Map();
var inFlightVideos = /* @__PURE__ */ new Map();
var userMemoryCache = /* @__PURE__ */ new Map();
var inFlightUsers = /* @__PURE__ */ new Map();
var storageHydrated = false;
function hydrateUserCache(now = Date.now()) {
  if (storageHydrated) return;
  storageHydrated = true;
  const raw = typeof GM_getValue === "function" ? GM_getValue(cacheStorageKey, null) : null;
  if (!raw || typeof raw !== "object") return;
  for (const [uid, entry] of Object.entries(raw)) {
    if (!/^\d+$/.test(uid) || !entry || typeof entry.location !== "string" || typeof entry.expiresAt !== "number") continue;
    if (entry.expiresAt > now) {
      userMemoryCache.set(uid, { location: stripIpPrefix(entry.location), expiresAt: entry.expiresAt });
    }
  }
}
function persistUserCache(now = Date.now()) {
  if (typeof GM_setValue !== "function") return;
  const valid = [];
  for (const [uid, entry] of userMemoryCache) {
    if (entry.expiresAt > now) valid.push([uid, entry]);
    else userMemoryCache.delete(uid);
  }
  if (valid.length > maxUserCacheEntries) {
    valid.sort((a, b) => a[1].expiresAt - b[1].expiresAt);
    const drop = valid.splice(0, valid.length - maxUserCacheEntries);
    for (const [uid] of drop) userMemoryCache.delete(uid);
  }
  const out = {};
  for (const [uid, entry] of valid) out[uid] = entry;
  GM_setValue(cacheStorageKey, out);
}
function cachedUserIpLocation(uid, now = Date.now()) {
  if (!/^\d+$/.test(uid)) return void 0;
  hydrateUserCache(now);
  const hit = userMemoryCache.get(uid);
  if (!hit) return void 0;
  if (hit.expiresAt <= now) {
    userMemoryCache.delete(uid);
    return void 0;
  }
  return hit.location;
}
async function readVideoIpLocation(bvid, signal) {
  const cleanBvid = typeof bvid === "string" ? bvid.trim() : "";
  if (!cleanBvid || !/^BV[0-9A-Za-z]+$/.test(cleanBvid)) return "";
  if (!(0, import_chunk_O6TKS443.readInterfacePrefs)().ipLocation) return "";
  const cached = videoLocationCache.get(cleanBvid);
  if (cached !== void 0) return cached;
  if (!hasAppRequestSupport()) return "";
  let pending = inFlightVideos.get(cleanBvid);
  if (!pending) {
    const query = appSignQuery({
      build: "8430300",
      bvid: cleanBvid,
      mobi_app: "android",
      platform: "android"
    });
    pending = appRequest(
      "GET",
      `https://app.bilibili.com/x/v2/view?${query}`,
      {
        "User-Agent": userAgentApp,
        "app-key": "android64",
        env: "prod",
        "x-bili-aurora-zone": "sh001"
      }
    ).then((raw) => {
      if (Number(raw?.code) !== 0 || !raw?.data) return "";
      const loc = stripIpPrefix(raw.data.pub_location);
      if (videoLocationCache.size >= maxVideoCacheEntries) {
        const oldest = videoLocationCache.keys().next().value;
        if (oldest !== void 0) videoLocationCache.delete(oldest);
      }
      videoLocationCache.set(cleanBvid, loc);
      return loc;
    }, () => "").finally(() => {
      inFlightVideos.delete(cleanBvid);
    });
    inFlightVideos.set(cleanBvid, pending);
  }
  if (!signal) return pending;
  return Promise.race([
    pending,
    new Promise((resolve) => {
      if (signal.aborted) resolve("");
      else signal.addEventListener("abort", () => resolve(""), { once: true });
    })
  ]);
}
async function readUserIpLocation(uid, signal) {
  const cleanUid = typeof uid === "string" ? uid.trim() : "";
  if (!/^\d+$/.test(cleanUid)) return "";
  if (!(0, import_chunk_O6TKS443.readInterfacePrefs)().ipLocation) return "";
  const cached = cachedUserIpLocation(cleanUid);
  if (cached !== void 0) return cached;
  const stored = readRawAuth();
  const accessKey = typeof stored.accessKey === "string" && !stored.expired ? stored.accessKey.trim() : "";
  if (!accessKey || !hasAppRequestSupport()) return "";
  let pending = inFlightUsers.get(cleanUid);
  if (!pending) {
    const query = appSignQuery({
      access_key: accessKey,
      build: "8430300",
      c_locale: "zh_CN",
      channel: "master",
      mobi_app: "android",
      platform: "android",
      s_locale: "zh_CN",
      statistics: statisticsApp,
      version: "8.43.0",
      vmid: cleanUid
    });
    pending = appRequest(
      "GET",
      `https://app.bilibili.com/x/v2/space?${query}`,
      {
        "User-Agent": userAgentApp,
        "app-key": "android64",
        env: "prod",
        "x-bili-aurora-zone": "sh001"
      }
    ).then((raw) => {
      const code = Number(raw?.code);
      if (code === -101) {
        markAuthExpired();
        return "";
      }
      if (code !== 0 || !raw?.data) return "";
      const tags = Array.isArray(raw.data.card?.space_tag) ? raw.data.card.space_tag : [];
      const tag = tags.find((item) => item?.type === "location" && typeof item?.title === "string");
      const loc = stripIpPrefix(tag?.title);
      const now = Date.now();
      userMemoryCache.set(cleanUid, { location: loc, expiresAt: now + USER_IP_CACHE_TTL_MS });
      persistUserCache(now);
      return loc;
    }, () => "").finally(() => {
      inFlightUsers.delete(cleanUid);
    });
    inFlightUsers.set(cleanUid, pending);
  }
  if (!signal) return pending;
  return Promise.race([
    pending,
    new Promise((resolve) => {
      if (signal.aborted) resolve("");
      else signal.addEventListener("abort", () => resolve(""), { once: true });
    })
  ]);
}
function safeUrl(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const url = new URL(value.startsWith("//") ? `https:${value}` : value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href.replace(/^http:/, "https:") : "";
  } catch {
    return "";
  }
}
function bilibiliThumb(value, size) {
  const url = safeUrl(value);
  return /^https:\/\/[^/]*hdslb\.com\//.test(url) && !url.includes("@") ? `${url}@${size}.webp` : url;
}
var formatCount = (value) => {
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) return typeof value === "string" && value && value !== "0" ? value : "";
  return number >= 1e4 ? `${(number / 1e4).toFixed(number >= 1e5 ? 0 : 1)}\u4E07` : String(number);
};
