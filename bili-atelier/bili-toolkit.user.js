// ==UserScript==
// @name         Bili Atelier
// @name:zh-CN   Bili Atelier - B站精修工作台
// @namespace    https://github.com/dukeNashor/bili-atelier
// @version      0.15.0
// @description  一体化 B 站工具箱：已看标记、屏蔽增强、评论区 IP 属地显示。
// @author       dukeNashor
// @match        https://www.bilibili.com/*
// @match        https://search.bilibili.com/*
// @match        https://space.bilibili.com/*
// @match        https://t.bilibili.com/*
// @match        https://live.bilibili.com/*
// @exclude      https://member.bilibili.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=bilibili.com
// @homepageURL  https://dukenashor.github.io/bili-atelier/
// @run-at       document-start
// @grant        unsafeWindow
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_deleteValue
// @connect      backblazeb2.com
// @connect      backblaze.com
// @connect      api.bilibili.com
// @connect      app.bilibili.com
// @connect      passport.bilibili.com
// @connect      192.168.42.151
// @connect      localhost
// @connect      127.0.0.1
// @grant        GM_xmlhttpRequest
// @grant        GM_addValueChangeListener
// @grant        GM_listValues
// @grant        GM_registerMenuCommand
// @grant        GM_getResourceURL
// @grant        GM_getResourceText
// @license      CC-BY-NC-SA-4.0
// @resource     atelier_aero_icons_png https://dukenashor.github.io/bili-atelier/resources/aero-icons.c5b5918888e47ad827650801839f83978668c0648518f57afcbab463c398c170.png#sha256=c5b5918888e47ad827650801839f83978668c0648518f57afcbab463c398c170
// @resource     atelier_aero_shell32_16_png https://dukenashor.github.io/bili-atelier/resources/aero-shell32-16.39bc97f3599ef7ba6212e4ec23d115560312abc8fae5bb9666cf0ba149767489.png#sha256=39bc97f3599ef7ba6212e4ec23d115560312abc8fae5bb9666cf0ba149767489
// @resource     atelier_aero_shell32_32_png https://dukenashor.github.io/bili-atelier/resources/aero-shell32-32.63f89ed252a5934690eb86291d15bc71eda031f4212249b107b7583d8cef0193.png#sha256=63f89ed252a5934690eb86291d15bc71eda031f4212249b107b7583d8cef0193
// @resource     atelier_aero_shell32_64_png https://dukenashor.github.io/bili-atelier/resources/aero-shell32-64.18e37fcf15e5337935b373535749a1deb583631fe4ddd931410330cc79243daf.png#sha256=18e37fcf15e5337935b373535749a1deb583631fe4ddd931410330cc79243daf
// @resource     atelier_win7nav_wav https://dukenashor.github.io/bili-atelier/resources/win7nav.682c8a7cf410de17c249775aee568ec1f9e3341bd4409e96ccbba4882f1d8670.wav#sha256=682c8a7cf410de17c249775aee568ec1f9e3341bd4409e96ccbba4882f1d8670
// @resource     atelier_harmony_night_jpg https://dukenashor.github.io/bili-atelier/resources/harmony-night.8e45a6469abfe5c4f44c2612c1a9d83bf9af1cc32decbf155dbd62f3bd38ec48.jpg#sha256=8e45a6469abfe5c4f44c2612c1a9d83bf9af1cc32decbf155dbd62f3bd38ec48
// @resource     atelier_harmony_jpg https://dukenashor.github.io/bili-atelier/resources/harmony.f880e9f8875e81928ecfd408e4a16174b3bbc89dfb66781278fdfa73923299db.jpg#sha256=f880e9f8875e81928ecfd408e4a16174b3bbc89dfb66781278fdfa73923299db
// @resource     atelier_aero_png https://dukenashor.github.io/bili-atelier/resources/aero.392a7b76aa8226408512c0389381be559414e0d5f05b60f6bba98c2b686b10ea.png#sha256=392a7b76aa8226408512c0389381be559414e0d5f05b60f6bba98c2b686b10ea
// @resource     atelier_xp_simsun_12_bold_woff https://dukenashor.github.io/bili-atelier/resources/xp-simsun-12-bold.dc3fef4f30a1a0227505e99c4ccf77657fb19ac04e8bd319f2a1b598673fa6ce.woff#sha256=dc3fef4f30a1a0227505e99c4ccf77657fb19ac04e8bd319f2a1b598673fa6ce
// @resource     atelier_xp_simsun_12_woff https://dukenashor.github.io/bili-atelier/resources/xp-simsun-12.fc911e4307d83bd87b76bd8aff89fd490b22e96ebc2ba36d07c0ceacdd797d2f.woff#sha256=fc911e4307d83bd87b76bd8aff89fd490b22e96ebc2ba36d07c0ceacdd797d2f
// @resource     atelier_xp_simsun_15_bold_woff https://dukenashor.github.io/bili-atelier/resources/xp-simsun-15-bold.a7e6845efb689319b1560634465640e7ffb56f41190fb3e2f802f520d57d395a.woff#sha256=a7e6845efb689319b1560634465640e7ffb56f41190fb3e2f802f520d57d395a
// @resource     atelier_xp_simsun_15_woff https://dukenashor.github.io/bili-atelier/resources/xp-simsun-15.81258b3cb2894a7fb6d20e9a971285f5c14435cf651edde55f446d185dd760dd.woff#sha256=81258b3cb2894a7fb6d20e9a971285f5c14435cf651edde55f446d185dd760dd
// @resource     atelier_xp_simsun_18_bold_woff https://dukenashor.github.io/bili-atelier/resources/xp-simsun-18-bold.a85cebd488807914f31075269da1da93a6c63d48bacdfcedf7b2f0cb42d50ec7.woff#sha256=a85cebd488807914f31075269da1da93a6c63d48bacdfcedf7b2f0cb42d50ec7
// @resource     atelier_xp_simsun_18_woff https://dukenashor.github.io/bili-atelier/resources/xp-simsun-18.fd3d9b68af0e4c88a7102ed1ad3501447dbf91179bca72fd53727396ecfa88d3.woff#sha256=fd3d9b68af0e4c88a7102ed1ad3501447dbf91179bca72fd53727396ecfa88d3
// @resource     atelier_blue_png https://dukenashor.github.io/bili-atelier/resources/blue.c0acc29a2d8e4655d952713b5732a69aa8db50462f1ab43a90b3ae40f3667bd8.png#sha256=c0acc29a2d8e4655d952713b5732a69aa8db50462f1ab43a90b3ae40f3667bd8
// @resource     atelier_luna_blue_theme_json https://dukenashor.github.io/bili-atelier/resources/luna-blue-theme.7bfe2c2e4462c3b5cb59038879acf25484636a72b9fa0dbc2d1707601187db31.json#sha256=7bfe2c2e4462c3b5cb59038879acf25484636a72b9fa0dbc2d1707601187db31
// @resource     atelier_olive_png https://dukenashor.github.io/bili-atelier/resources/olive.c69dc259aad8740762850846a09a39b16ce5a29804150846031cdbc155c80f56.png#sha256=c69dc259aad8740762850846a09a39b16ce5a29804150846031cdbc155c80f56
// @resource     atelier_luna_olive_theme_json https://dukenashor.github.io/bili-atelier/resources/luna-olive-theme.24acafc809803948788dce72a6b61c7dd1377a8267849c380da2968f3d2f6e2e.json#sha256=24acafc809803948788dce72a6b61c7dd1377a8267849c380da2968f3d2f6e2e
// @resource     atelier_silver_png https://dukenashor.github.io/bili-atelier/resources/silver.ff5811615f16d9b326dd2aa3ad1f8ca7f8e62795428b38fd5dda47beb53fa739.png#sha256=ff5811615f16d9b326dd2aa3ad1f8ca7f8e62795428b38fd5dda47beb53fa739
// @resource     atelier_luna_silver_theme_json https://dukenashor.github.io/bili-atelier/resources/luna-silver-theme.e6a70673cc607dc0153135f1a9ee1b310d922d76441705450ea1564b4d20e8f4.json#sha256=e6a70673cc607dc0153135f1a9ee1b310d922d76441705450ea1564b4d20e8f4
// @resource     atelier_wmp12_png https://dukenashor.github.io/bili-atelier/resources/wmp12.57454d8ca40c7a350df667f4140fafb6790f846c65b5b630485bd06341e032c7.png#sha256=57454d8ca40c7a350df667f4140fafb6790f846c65b5b630485bd06341e032c7
// @resource     atelier_atelier_icon_png https://dukenashor.github.io/bili-atelier/resources/atelier-icon.ccd5f55ad48331ba0f53cdc3badba82c6b2b221127182f25bafa0a92e917e3ae.png#sha256=ccd5f55ad48331ba0f53cdc3badba82c6b2b221127182f25bafa0a92e917e3ae
// @resource     atelier_shell32_16_png https://dukenashor.github.io/bili-atelier/resources/shell32-16.0fc14f2323592711fd45f5e0e98cc446b48313c492a11900e78edca3b297156b.png#sha256=0fc14f2323592711fd45f5e0e98cc446b48313c492a11900e78edca3b297156b
// @resource     atelier_shell32_32_png https://dukenashor.github.io/bili-atelier/resources/shell32-32.c6045c34489aa85118f41bca46792a781fee04070c1308c3d3f8217e3268a92a.png#sha256=c6045c34489aa85118f41bca46792a781fee04070c1308c3d3f8217e3268a92a
// @resource     atelier_xpmenu_wav https://dukenashor.github.io/bili-atelier/resources/xpmenu.da4fc6f8917b97725e6de85bb45b574c7895ec46672e6eb439a462cfd9940ac7.wav#sha256=da4fc6f8917b97725e6de85bb45b574c7895ec46672e6eb439a462cfd9940ac7
// @resource     atelier_xpmin_wav https://dukenashor.github.io/bili-atelier/resources/xpmin.974da6baee4187c37e514186b99691132988140cca95402589c6fdc1417e5926.wav#sha256=974da6baee4187c37e514186b99691132988140cca95402589c6fdc1417e5926
// @resource     atelier_xprestor_wav https://dukenashor.github.io/bili-atelier/resources/xprestor.480dea5b1808dd67c5a5946e7a47e8e582d5cb1c7fdce4b037140157da0ecadf.wav#sha256=480dea5b1808dd67c5a5946e7a47e8e582d5cb1c7fdce4b037140157da0ecadf
// @resource     atelier_xpstart_wav https://dukenashor.github.io/bili-atelier/resources/xpstart.d5712a8963eb3e1e181b25649ecff3080ede89c96350eb07e7d7cad429e959ea.wav#sha256=d5712a8963eb3e1e181b25649ecff3080ede89c96350eb07e7d7cad429e959ea
// @resource     atelier_bliss_night_jpg https://dukenashor.github.io/bili-atelier/resources/bliss-night.14889633de9fbdeb5d8e638edc8e96d4e6657507a5173d85d5edfdf108a8cca7.jpg#sha256=14889633de9fbdeb5d8e638edc8e96d4e6657507a5173d85d5edfdf108a8cca7
// @resource     atelier_bliss_jpg https://dukenashor.github.io/bili-atelier/resources/bliss.aecf72dc2cb3efd15575f081af8907ff5138d5c342d76b23d3bdb5e4db567720.jpg#sha256=aecf72dc2cb3efd15575f081af8907ff5138d5c342d76b23d3bdb5e4db567720
// @resource     atelier_mod_atelier_window https://dukenashor.github.io/bili-atelier/modules/atelier-window.f5b277c1c0b647ee0309f7f3d4c78632e925552f0016f910d215320ef5e8137c.js#sha256=f5b277c1c0b647ee0309f7f3d4c78632e925552f0016f910d215320ef5e8137c
// @resource     atelier_mod_luna_header https://dukenashor.github.io/bili-atelier/modules/luna-header.cd9fa044a1471de459c117362802851c56eb77189a40ea07650b334ee07fdfc8.js#sha256=cd9fa044a1471de459c117362802851c56eb77189a40ea07650b334ee07fdfc8
// @resource     atelier_mod_luna_shared https://dukenashor.github.io/bili-atelier/modules/luna-shared.1c1dfe3a891254eb81b3ae5489b8f74ae857b00acaf721eb4925da129b24e5af.js#sha256=1c1dfe3a891254eb81b3ae5489b8f74ae857b00acaf721eb4925da129b24e5af
// @resource     atelier_mod_page_feed https://dukenashor.github.io/bili-atelier/modules/page-feed.e36c5df74c3ef5aadeac2f3ca6975d34166eeb6a29729dd2e790d58b80d8d7ab.js#sha256=e36c5df74c3ef5aadeac2f3ca6975d34166eeb6a29729dd2e790d58b80d8d7ab
// @resource     atelier_mod_page_history https://dukenashor.github.io/bili-atelier/modules/page-history.18a4c1a2eccb35beeff6adaca9b58032848d3708ae5ecc820b50820f74cd4623.js#sha256=18a4c1a2eccb35beeff6adaca9b58032848d3708ae5ecc820b50820f74cd4623
// @resource     atelier_mod_page_space https://dukenashor.github.io/bili-atelier/modules/page-space.2ccb91a8eb65a5a70b267718dbf5bbbc1d6c56d538a3f6cf8c088796ed9c4064.js#sha256=2ccb91a8eb65a5a70b267718dbf5bbbc1d6c56d538a3f6cf8c088796ed9c4064
// @resource     atelier_mod_page_video https://dukenashor.github.io/bili-atelier/modules/page-video.8cc651acffb79163002d2851a398fc77f1cc1f1fe8b5d8757d5015270f5221f4.js#sha256=8cc651acffb79163002d2851a398fc77f1cc1f1fe8b5d8757d5015270f5221f4
// @resource     atelier_mod_shared_cast https://dukenashor.github.io/bili-atelier/modules/shared-cast.9467fdb19f3a5a0d12299573e20109bf09fe6405d9b67681991e3371dc62d2e7.js#sha256=9467fdb19f3a5a0d12299573e20109bf09fe6405d9b67681991e3371dc62d2e7
// @resource     atelier_mod_shared_dynamic_list https://dukenashor.github.io/bili-atelier/modules/shared-dynamic-list.92291f4b5d94f9829db06e83b0973f066010ef8c02cb0c90b8401bc28b940ac9.js#sha256=92291f4b5d94f9829db06e83b0973f066010ef8c02cb0c90b8401bc28b940ac9
// @resource     atelier_mod_shared_groups https://dukenashor.github.io/bili-atelier/modules/shared-groups.4a1b3b7b1ba0a016f52487c3ab9d499a945aa765109ad1205732a332a9a268e4.js#sha256=4a1b3b7b1ba0a016f52487c3ab9d499a945aa765109ad1205732a332a9a268e4
// @resource     atelier_mod_shared_ip_location https://dukenashor.github.io/bili-atelier/modules/shared-ip-location.7c5ce87c4cf712361d32a3bca5c5ee0e28a91e1d9d9e544cb6587c684541c64e.js#sha256=7c5ce87c4cf712361d32a3bca5c5ee0e28a91e1d9d9e544cb6587c684541c64e
// @resource     atelier_mod_shared_layout https://dukenashor.github.io/bili-atelier/modules/shared-layout.6b5d73642ce72a925ebce4971c1017f254ac46b94cb7205f9e9d53ce0d44d729.js#sha256=6b5d73642ce72a925ebce4971c1017f254ac46b94cb7205f9e9d53ce0d44d729
// @resource     atelier_mod_shared_shell_icon https://dukenashor.github.io/bili-atelier/modules/shared-shell-icon.ba4d67e34dd515150c6ac2d789b4716853a932ab86b608324e6a4105792d3078.js#sha256=ba4d67e34dd515150c6ac2d789b4716853a932ab86b608324e6a4105792d3078
// @resource     atelier_mod_shared_ui_window_drag https://dukenashor.github.io/bili-atelier/modules/shared-ui-window-drag.e5659d6457c215564d2bfe8f420506314cc120c88cc83f888ec6791137820221.js#sha256=e5659d6457c215564d2bfe8f420506314cc120c88cc83f888ec6791137820221
// @downloadURL  https://dukenashor.github.io/bili-atelier/bili-toolkit.user.js
// @updateURL    https://dukenashor.github.io/bili-atelier/bili-toolkit.meta.js
// ==/UserScript==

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

(() => {
  const __atelierInline = {
  "./main.js"(require, module, exports) {
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var import_chunk_6MC7UJFK = require("./core-core-data-package.js");
var import_chunk_4EY5SBXT = require("./core-cast-protocol.js");
var import_chunk_HSBNQD56 = require("./core-local-following-concurrent.js");
var import_chunk_VIAU2V6H = require("./core-video-luna-prefs.js");
var import_chunk_L74S5WVH = require("./core-viewed-marker.js");
var import_chunk_4KZSGRNI = require("./core-watch-history-prefs.js");
var import_chunk_3UHBYUZL = require("./core-space-luna-prefs.js");
var import_chunk_NNERAM7E = require("./core-blocker-actions.js");
var import_chunk_GUINEFIU = require("./core-blocker-content-editor.js");
var import_chunk_ZFC6WNI5 = require("./core-core-config.js");
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
function runAfterVideoPageReady(callback) {
  if (location.hostname !== "www.bilibili.com" || !/^\/(?:video|list|bangumi\/play)\//i.test(location.pathname)) {
    callback();
    return;
  }
  const bangumi = /^\/bangumi\/play\//i.test(location.pathname);
  const isReady = () => {
    if (document.readyState === "loading") return false;
    if (bangumi) return !!document.querySelector("#bilibili-player .bpx-player-container");
    const app = document.getElementById("app");
    return app !== null && app.childElementCount > 0 && !app.hasAttribute("data-server-rendered");
  };
  if (isReady()) {
    callback();
    return;
  }
  let done = false;
  const observer = new MutationObserver(check);
  function check() {
    if (done || !isReady()) return;
    finish();
  }
  function finish() {
    done = true;
    observer.disconnect();
    document.removeEventListener("DOMContentLoaded", check);
    callback();
  }
  if (bangumi) window.setTimeout(() => {
    if (!done) finish();
  }, 2e4);
  observer.observe(document.documentElement || document, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["data-server-rendered"]
  });
  document.addEventListener("DOMContentLoaded", check);
}
var commentExpandFastScanInstalled = false;
var commentFastScanContainerSelectors = [
  "bili-comments",
  "#commentapp",
  ".comment-container",
  ".comment-list",
  ".reply-list"
];
var commentFastScanItemSelectors = [
  "bili-comment-thread-renderer",
  "bili-comment-reply-renderer",
  ".reply-item",
  ".sub-reply-item",
  ".comment-item",
  ".list-item"
];
var commentFastScanRootSelectors = [...commentFastScanContainerSelectors, ...commentFastScanItemSelectors];
var commentExpandTextPattern = /展开|点击查看|更多回复|查看(?:全部)?回复|加载更多|共\s*\d+\s*条?回复|还有\s*\d+/;
function isEditableTarget(target) {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tagName = target.tagName;
  return tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT" || target.isContentEditable || target.closest("[contenteditable=true]") !== null;
}
function eventPathElements(event) {
  const path = typeof event.composedPath === "function" ? event.composedPath() : [];
  const fallback = event.target ? [event.target] : [];
  return (path.length > 0 ? path : fallback).filter((node) => node instanceof Element);
}
function hasCommentContext(elements) {
  const selector = commentFastScanRootSelectors.join(",");
  return elements.some((element) => Boolean(element.closest(selector)));
}
var compactText = (value) => value.replace(/\s+/g, " ").trim();
function isCommentExpandClick(event) {
  if (isEditableTarget(event.target)) {
    return false;
  }
  const elements = eventPathElements(event);
  if (elements.some((element) => Boolean(element.closest("[data-bili-blocker-ui]")))) {
    return false;
  }
  if (!hasCommentContext(elements)) {
    return false;
  }
  return elements.some((element) => {
    const textValue = compactText([
      element.textContent,
      element.getAttribute("aria-label"),
      element.getAttribute("title")
    ].filter(Boolean).join(" "));
    return commentExpandTextPattern.test(textValue);
  });
}
function findCommentFastScanRoot(event) {
  const elements = eventPathElements(event);
  const containerSelector = commentFastScanContainerSelectors.join(",");
  for (const element of elements) {
    const root = element.closest(containerSelector);
    if (root) {
      return root;
    }
  }
  const itemSelector = commentFastScanItemSelectors.join(",");
  for (const element of elements) {
    const root = element.closest(itemSelector);
    if (root) {
      return root;
    }
  }
  return document;
}
function scheduleCommentFastScans(scanComments, root) {
  const run = () => scanComments(root);
  if (typeof window.requestAnimationFrame === "function") {
    window.requestAnimationFrame(run);
  } else {
    window.setTimeout(run, 0);
  }
  for (const delayMs of [80, 180, 420, 900, 1600]) {
    window.setTimeout(run, delayMs);
  }
}
function commentMutationRoots(records) {
  const roots = /* @__PURE__ */ new Set();
  const itemSelector = commentFastScanItemSelectors.join(",");
  const isOwnUi = (node) => node instanceof Element && Boolean(node.closest(".atelier-control,[data-bili-blocker-ui]"));
  for (const record of records) {
    const target = record.target instanceof Element ? record.target : record.target.parentElement;
    if (target && isOwnUi(target)) continue;
    const changed = [...record.addedNodes, ...record.removedNodes];
    if (changed.length && changed.every(isOwnUi)) continue;
    let node = record.target;
    let owner = null;
    while (node) {
      if (node instanceof HTMLElement) owner = node.closest(itemSelector);
      if (owner) break;
      node = node instanceof ShadowRoot ? node.host : node.parentNode;
    }
    if (owner?.isConnected) roots.add(owner);
    else for (const added of record.addedNodes) {
      if (added instanceof HTMLElement && added.isConnected && !isOwnUi(added)) roots.add(added);
    }
  }
  return roots;
}
function installCommentExpandFastScan(scanComments) {
  if (commentExpandFastScanInstalled) {
    return;
  }
  commentExpandFastScanInstalled = true;
  document.addEventListener("click", (event) => {
    if (!(event instanceof MouseEvent) || !isCommentExpandClick(event)) {
      return;
    }
    scheduleCommentFastScans(scanComments, findCommentFastScanRoot(event));
  }, true);
}
var videoCardSelectors = [
  ".bili-video-card",
  ".bili-feed-card",
  ".feed-card",
  ".video-card",
  ".bangumi-item",
  ".media-card",
  ".video-page-card-small",
  ".video-page-operator-card-small",
  ".small-item",
  ".history-record",
  ".rank-item",
  ".rank-list>li",
  ".video-list-item",
  ".card-box"
];
var discoveryVideoSelector = videoCardSelectors.join(",");
var commentSelectors = [
  "bili-comment-thread-renderer",
  "bili-comment-reply-renderer",
  ".reply-item",
  ".sub-reply-item",
  ".list-item",
  ".comment-item"
];
var liveCardSelectors = [
  ".bili-live-card",
  ".live-card",
  ".room-card",
  ".bili-feed-card",
  ".feed-card",
  ".bili-video-card",
  ".recommend-card",
  ".floor-single-card",
  ".video-list-item",
  ".index_item_JSGkw",
  "li",
  "div"
];
var ignoredTextTags = /* @__PURE__ */ new Set(["STYLE", "SCRIPT", "TEMPLATE", "NOSCRIPT"]);
function normalizeVisibleText(value) {
  return value.replace(/\s+/g, " ").trim();
}
function readVisibleText(node) {
  if (!node) {
    return "";
  }
  if (node.nodeType === 3) {
    return node.textContent || "";
  }
  const tagName = String(node.tagName || node.localName || "").toUpperCase();
  if (ignoredTextTags.has(tagName) || node.getAttribute?.("data-bili-blocker-ui") === "true") {
    return "";
  }
  if (tagName === "BR") {
    return "\n";
  }
  if (tagName === "IMG") {
    return node.getAttribute?.("alt") || node.getAttribute?.("title") || "";
  }
  const childNodes = node.childNodes && node.childNodes.length > 0 ? node.childNodes : node.children;
  const parts = Array.from(childNodes || []).map(readVisibleText);
  if (parts.length === 0 && typeof node.localText === "string") {
    parts.push(node.localText);
  }
  if (node.shadowRoot) {
    parts.push(readVisibleText(node.shadowRoot));
  }
  return parts.filter(Boolean).join(" ");
}
function text(el) {
  return normalizeVisibleText(readVisibleText(el));
}
function attr(el, name) {
  return el?.getAttribute(name)?.trim() || "";
}
function first(root, selectors) {
  for (const selector of selectors) {
    const found = root.querySelector(selector);
    if (found) {
      return found;
    }
  }
  return null;
}
function isHiddenNativeApp(node) {
  if (typeof document === "undefined" || !document?.documentElement) return false;
  const root = document.documentElement;
  if (root.getAttribute("data-atelier-history") !== "drawn" && root.getAttribute("data-atelier-space") !== "drawn") return false;
  const el = typeof Element !== "undefined" && node instanceof Element ? node : typeof ShadowRoot !== "undefined" && node instanceof ShadowRoot ? node.host : node?.parentElement;
  return Boolean(el?.closest?.("#app"));
}
function isSkippedDeepElement(node) {
  const ownUi = typeof node.hasAttribute === "function" ? node.hasAttribute("data-bili-blocker-ui") : node.getAttribute?.("data-bili-blocker-ui") != null;
  return ownUi || node.id === "danmukuBox" || isHiddenNativeApp(node);
}
function queryAllDeep(root, selector) {
  const results = [];
  const visit = (node) => {
    if (typeof Element !== "undefined" && node instanceof Element) {
      if (isSkippedDeepElement(node)) return;
      if (node.matches(selector)) {
        results.push(node);
      }
      if (node.shadowRoot) {
        visit(node.shadowRoot);
      }
    }
    if (typeof document !== "undefined" && typeof document.createTreeWalker === "function" && typeof Node !== "undefined" && node instanceof Node) {
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT, {
        acceptNode(candidate) {
          return isSkippedDeepElement(candidate) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
      });
      while (walker.nextNode()) {
        const el = walker.currentNode;
        if (el.matches(selector)) {
          results.push(el);
        }
        if (el.shadowRoot) {
          visit(el.shadowRoot);
        }
      }
      return;
    }
    results.push(...Array.from(node.querySelectorAll(selector)));
    for (const el of Array.from(node.querySelectorAll("*"))) {
      if (el.shadowRoot) {
        visit(el.shadowRoot);
      }
    }
  };
  visit(root);
  return results;
}
function queryOneDeep(root, selectors) {
  for (const selector of selectors) {
    const local = root.querySelector(selector);
    if (local) {
      return local;
    }
  }
  for (const el of Array.from(root.querySelectorAll("*"))) {
    const shadowRoot = el.shadowRoot;
    if (!shadowRoot) {
      continue;
    }
    const nested = queryOneDeep(shadowRoot, selectors);
    if (nested) {
      return nested;
    }
  }
  return null;
}
function parseBv(url) {
  return url?.match(/\/video\/(BV[^/?#]+)/i)?.[1] || null;
}
function parseRoomId(url) {
  return url?.match(/live\.bilibili\.com\/(?:blanc\/)?(\d+)/i)?.[1] || void 0;
}
function getSpaceOwner(root) {
  if (!(0, import_chunk_NNERAM7E.isSpacePageLocation)()) {
    return { uid: void 0, name: void 0 };
  }
  const uid = (0, import_chunk_NNERAM7E.parseSpaceProfileUid)();
  const name = text(first(root, [
    "#h-name",
    ".h-name",
    ".n-name",
    ".space-header .name",
    ".user-info .name",
    ".user-name",
    ".nickname"
  ])) || void 0;
  return { uid, name };
}
function fillOwnerFromSpacePage(owner, root) {
  if (owner.uid !== void 0 || owner.name) {
    return owner;
  }
  return getSpaceOwner(root);
}
function closestAny(el, selectors) {
  for (const selector of selectors) {
    const found = el.closest(selector);
    if (found instanceof HTMLElement) {
      return found;
    }
  }
  return el instanceof HTMLElement ? el : null;
}
function getOwner(root) {
  const ownerLink = first(root, [
    'a[href*="//space.bilibili.com/"]',
    'a[href*="space.bilibili.com/"]',
    ".bili-video-card__info--owner",
    ".bili-live-card__info--uname",
    ".bili-live-card__info--owner",
    ".live-card__info--uname",
    ".upname a",
    ".channel-name",
    ".anchor-name",
    ".room-anchor",
    ".up-name"
  ]);
  const href = attr(ownerLink, "href");
  const name = text(ownerLink?.querySelector?.(".bili-video-card__info--author")) || text(ownerLink?.querySelector?.(".bili-live-card__info--uname")) || text(ownerLink?.querySelector?.(".name")) || text(ownerLink);
  const uid = (0, import_chunk_NNERAM7E.parseUid)(href) ?? (0, import_chunk_NNERAM7E.parseUid)(attr(ownerLink, "data-usercard-mid")) ?? (0, import_chunk_NNERAM7E.parseUid)(attr(ownerLink, "data-user-id"));
  return { uid, name: name || void 0 };
}
function readCollectionVideoItem(row) {
  const insertionEl = row.querySelector(".video-pod__item") || row;
  const titleEl = row.querySelector(".video-episode-card__info-title,.title") || row;
  const titleCopy = titleEl.cloneNode(true);
  titleCopy.querySelectorAll(".btnView").forEach((node) => node.remove());
  const title = attr(titleEl, "title") || text(titleCopy);
  if (!title) return null;
  const owner = getOwner(row);
  return {
    kind: "video",
    el: row,
    insertionEl,
    collection: true,
    title,
    bv: parseBv(row.getAttribute("data-key") || row.querySelector('a[href*="/video/BV"]')?.href),
    uid: owner.uid,
    name: owner.name
  };
}
function collectVideoItems(root = document) {
  const anchors = Array.from(root.querySelectorAll(
    'a[href*="/video/BV"],a[href*="/video/av"],:is(.bili-video-card,.bangumi-item,.media-card) a[href*="/bangumi/play/"]'
  ));
  const seen = /* @__PURE__ */ new Set();
  const items = [];
  const collectionSelector = ".pod-item,.video-episode-card,.multip .video-pod__item,.multip.grid .page";
  for (const row of Array.from(root.querySelectorAll(collectionSelector))) {
    if (row.closest("[data-bili-blocker-ui]") || isHiddenNativeApp(row)) continue;
    if (row.parentElement?.closest(collectionSelector)) continue;
    const item = readCollectionVideoItem(row);
    if (!item) continue;
    items.push(item);
    seen.add(row);
  }
  for (const anchor of anchors) {
    if (anchor.closest(collectionSelector) || anchor.closest(".bili-dyn-item,.vl-window,.lh,[data-bili-blocker-ui]") || isHiddenNativeApp(anchor)) continue;
    const card = closestAny(anchor, [...videoCardSelectors, "li", "div"]);
    if (!card || seen.has(card)) {
      continue;
    }
    seen.add(card);
    const owner = fillOwnerFromSpacePage(getOwner(card), root);
    const title = attr(anchor, "title") || text(first(card, [".bili-video-card__info--tit", ".bili-video-card__title", ".media-card-content-head-title", ".title", "h3", ".video-name"])) || text(anchor);
    const bv = parseBv(anchor.href);
    const insertionEl = first(card, [
      ".bili-video-card__info--bottom",
      ".bili-video-card__info--owner",
      ".bili-video-card__info",
      ".video-card-info",
      ".info",
      ".meta",
      ".playinfo"
    ]) || card;
    items.push({
      kind: "video",
      el: card,
      insertionEl,
      title: title || void 0,
      content: text(first(card, [".bili-video-card__info--desc", ".media-card-content-head-desc", ".video-desc", ".desc", ".description"])) || void 0,
      url: anchor.href,
      bv: bv || void 0,
      uid: owner.uid,
      name: owner.name
    });
  }
  return items;
}
function collectDynamicItems(root = document) {
  const items = [];
  for (const card of root.querySelectorAll(".bili-dyn-item")) {
    if (card.parentElement?.closest(".bili-dyn-item,[data-bili-blocker-ui]") || isHiddenNativeApp(card)) continue;
    const parts = [];
    for (const link of card.querySelectorAll(".bili-dyn-card-video,.bili-dyn-card-pgc,.bili-dyn-card-ugc-season")) {
      parts.push({ video: true, title: text(link.querySelector('[class*="__title"]')), body: text(link.querySelector('[class*="__desc"]')) });
    }
    for (const field of card.querySelectorAll(".bili-rich-text,.dyn-card-opus__title,.dyn-card-opus__summary,.bili-dyn-card-opus__title,.bili-dyn-card-article__title,.bili-dyn-card-article__desc,.bili-dyn-content__title,.bili-dyn-card-link-common__detail__title,.bili-dyn-card-link-common__detail__desc")) {
      if (field.closest(".bili-dyn-item__footer,.bili-dyn-item__interaction,.bili-dyn-card-video")) continue;
      parts.push(field.matches('[class*="title"]') ? { title: text(field) } : { body: text(field) });
    }
    for (const link of card.querySelectorAll('.opus-text-rich-hl.video[href],.bili-dyn-content-link[href*="/video/"]')) {
      parts.push({ video: true, title: text(link) });
    }
    const owner = getOwner(card), author = card.querySelector(".bili-dyn-title__text,.bili-dyn-item__author a[href]");
    items.push({
      kind: "dynamic",
      el: card,
      insertionEl: card,
      name: text(author) || owner.name,
      uid: (0, import_chunk_NNERAM7E.parseUid)(author?.getAttribute("href")) ?? owner.uid,
      parts,
      title: parts.find((p) => p.title)?.title,
      content: parts.find((p) => p.body)?.body
    });
  }
  return items;
}
function collectCommentItems(root = document) {
  const selector = commentSelectors.join(",");
  const candidates = queryAllDeep(root, selector);
  const seen = /* @__PURE__ */ new Set();
  const items = [];
  for (const candidate of candidates) {
    if (!(candidate instanceof HTMLElement) || seen.has(candidate)) {
      continue;
    }
    seen.add(candidate);
    const searchRoot = candidate.shadowRoot || candidate;
    const userLink = queryOneDeep(searchRoot, [
      '#user-name a[href*="space.bilibili.com/"]',
      'a[href*="space.bilibili.com/"]',
      ".user-name",
      ".sub-user-name",
      ".name"
    ]);
    const contentEl = queryOneDeep(searchRoot, [
      "#contents",
      ".reply-content",
      ".text-con",
      ".text",
      "bili-rich-text"
    ]);
    const content = text(contentEl);
    const href = attr(userLink, "href") || attr(userLink, "data-usercard-mid") || attr(userLink, "data-user-id") || candidate.outerHTML.slice(0, 500);
    const uid = (0, import_chunk_NNERAM7E.parseUid)(href);
    const name = text(userLink) || void 0;
    if (!content && uid === void 0 && !name) {
      continue;
    }
    items.push({
      kind: "comment",
      el: candidate,
      insertionEl: userLink || candidate,
      name,
      uid,
      content: content || void 0
    });
  }
  return items;
}
function collectLiveItems(root = document) {
  const anchors = Array.from(root.querySelectorAll('a[href*="live.bilibili.com/"]'));
  const seen = /* @__PURE__ */ new Set();
  const items = [];
  for (const anchor of anchors) {
    if (anchor.closest("[data-bili-blocker-ui]") || isHiddenNativeApp(anchor)) {
      continue;
    }
    const roomId = parseRoomId(anchor.href);
    if (!roomId) {
      continue;
    }
    const card = closestAny(anchor, liveCardSelectors);
    if (!card || seen.has(card)) {
      continue;
    }
    seen.add(card);
    const owner = fillOwnerFromSpacePage(getOwner(card), root);
    const liveTitle = attr(anchor, "title") || text(first(card, [".room-title", ".bili-live-card__info--tit", "h3", ".title"])) || text(anchor);
    const partition = text(first(card, [".area-name", ".video-card-meta__chip", ".partition"]));
    items.push({
      kind: "live",
      el: card,
      insertionEl: first(card, [
        ".bili-live-card__info--bottom",
        ".bili-live-card__info",
        ".bili-video-card__info--bottom",
        ".bili-video-card__info--owner",
        ".live-card__info",
        ".room-card-info",
        ".video-card-info",
        ".info",
        ".meta"
      ]) || card,
      name: owner.name,
      uid: owner.uid,
      liveTitle: liveTitle || void 0,
      roomId,
      partition: partition || void 0
    });
  }
  return items;
}
var historyShortcutInstalled = false;
var homeFeedCardSelectors = [
  ".bili-feed-card",
  ".feed-card",
  ".bili-video-card",
  ".bili-video-card__wrap",
  ".floor-single-card",
  ".recommend-card",
  '[class*="feed-card"]',
  '[class*="bili-video-card"]'
];
function ensureRuntimeStyle() {
  if (document.getElementById("bili-atelier-blocker-style")) {
    return;
  }
  const style = document.createElement("style");
  style.id = "bili-atelier-blocker-style";
  style.textContent = `
${import_chunk_NNERAM7E.actionsCss}
${import_chunk_ZFC6WNI5.concealCss}
${import_chunk_NNERAM7E.foldCss}
`;
  document.head.appendChild(style);
}
function isAdBlockPlaceholderText(value) {
  const compactText2 = String(value || "").replace(/\s+/g, "");
  return /该内容被.*(?:AdGuard|AdBlock).*插件屏蔽/i.test(compactText2) || /插件屏蔽.*恢复正常内容展示/.test(compactText2);
}
function removeHomeAdBlockPlaceholders() {
  if (!(0, import_chunk_NNERAM7E.isHomePageLocation)()) {
    return;
  }
  const candidates = Array.from(document.querySelectorAll(homeFeedCardSelectors.join(",")));
  const cards = /* @__PURE__ */ new Set();
  for (const candidate of candidates) {
    const card = candidate.closest(
      ".bili-feed-card,.feed-card,.bili-video-card,.floor-single-card,.recommend-card"
    ) || candidate;
    if (!isAdBlockPlaceholderText(card.textContent)) {
      continue;
    }
    cards.add(card);
  }
  for (const card of cards) {
    (0, import_chunk_ZFC6WNI5.hideRawElement)(card, { type: "\u9996\u9875\u5E7F\u544A\u5C4F\u853D\u5360\u4F4D", matching: "AdGuard/AdBlock" });
  }
}
function installHistoryShortcut(rescan) {
  if (historyShortcutInstalled) {
    return;
  }
  historyShortcutInstalled = true;
  document.addEventListener("keydown", (event) => {
    if (event.key !== "`" && event.code !== "Backquote" || event.ctrlKey || event.altKey || event.metaKey) {
      return;
    }
    if (isEditableTarget(event.target)) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    (0, import_chunk_CMSEFQFQ.toggleAtelier)("history");
  }, true);
}
function debounce(callback, waitMs) {
  let timer;
  return () => {
    if (timer !== void 0) {
      window.clearTimeout(timer);
    }
    timer = window.setTimeout(callback, waitMs);
  };
}
function observeElementShadowRoot(el, observer, observed) {
  const shadowRoot = el.shadowRoot;
  if (!shadowRoot || observed.has(shadowRoot)) {
    return;
  }
  observed.add(shadowRoot);
  (0, import_chunk_ZFC6WNI5.ensurePageControls)(shadowRoot);
  observer.observe(shadowRoot, { childList: true, subtree: true });
  observeOpenShadowRoots(shadowRoot, observer, observed);
}
function isHiddenNativeApp2(node) {
  if (typeof document === "undefined" || !document?.documentElement) return false;
  const root = document.documentElement;
  if (root.getAttribute("data-atelier-history") !== "drawn" && root.getAttribute("data-atelier-space") !== "drawn") {
    return false;
  }
  const el = node instanceof Element ? node : node instanceof ShadowRoot ? node.host : node?.parentElement;
  return Boolean(el?.closest("#app"));
}
function isIgnoredBlockerNode(node) {
  const el = node instanceof Element ? node : node instanceof ShadowRoot ? node.host : node.parentElement;
  if (!el) return false;
  return Boolean(el.closest("#danmukuBox,[data-bili-blocker-ui],.atelier-control")) || isHiddenNativeApp2(el);
}
function observeOpenShadowRoots(root, observer, observed) {
  if (root instanceof HTMLElement) {
    if (root.hasAttribute("data-bili-blocker-ui") || root.id === "danmukuBox" || isHiddenNativeApp2(root)) {
      return;
    }
    observeElementShadowRoot(root, observer, observed);
  }
  if (typeof document !== "undefined" && typeof document.createTreeWalker === "function" && root instanceof Node) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
      acceptNode(candidate) {
        const el = candidate;
        if (el.hasAttribute("data-bili-blocker-ui") || el.id === "danmukuBox" || isHiddenNativeApp2(el)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (walker.nextNode()) {
      observeElementShadowRoot(walker.currentNode, observer, observed);
    }
    return;
  }
  for (const el of Array.from(root.querySelectorAll("*"))) {
    observeElementShadowRoot(el, observer, observed);
  }
}
function scheduleStartupScans(scan) {
  for (const delayMs of [250, 750, 1500, 3e3]) {
    window.setTimeout(scan, delayMs);
  }
}
function isDiscoveryCard(item) {
  if (item.kind === "video" && !item.el.matches(discoveryVideoSelector)) return false;
  if (item.collection || item.el.closest(".history-record,.action-list-container,.video-pod,.playlist-container--left")) return false;
  const { hostname, pathname } = location;
  if ((0, import_chunk_NNERAM7E.isSpacePageLocation)()) return !/\/(favlist|favorite|history|watchlater)(?:\/|$)/.test(pathname);
  if (hostname === "t.bilibili.com") return pathname === "/";
  if (hostname === "search.bilibili.com") return true;
  if (hostname !== "www.bilibili.com") return false;
  if (pathname.startsWith("/list/")) return !!item.el.closest(".recommend-list-container,.recommend-list-v1");
  return (0, import_chunk_NNERAM7E.isHomePageLocation)() || /^\/(?:video|v|bangumi\/play)\//.test(pathname);
}
function startBlocker() {
  let observer = null;
  const observedShadowRoots = /* @__PURE__ */ new WeakSet();
  const scanComments = (root = document, rules = (0, import_chunk_NNERAM7E.readRuleSnapshotWithHistoryAliases)(), observeShadows = true) => {
    if (observer && observeShadows) {
      observeOpenShadowRoots(root, observer, observedShadowRoots);
    }
    for (const item of collectCommentItems(root)) {
      const decision = (0, import_chunk_NNERAM7E.decideBlockableItem)(item, rules);
      if (decision) {
        (0, import_chunk_ZFC6WNI5.hideElement)(item, decision);
      } else {
        (0, import_chunk_ZFC6WNI5.restoreElement)(item);
        (0, import_chunk_NNERAM7E.ensureActionButton)(item, scan);
      }
    }
    (0, import_chunk_NNERAM7E.paintNativeHiddenNotes)();
  };
  const scan = () => {
    (0, import_chunk_ZFC6WNI5.forgetDetached)();
    if (observer) {
      observeOpenShadowRoots(document, observer, observedShadowRoots);
    }
    const rules = (0, import_chunk_NNERAM7E.readRuleSnapshotWithHistoryAliases)();
    removeHomeAdBlockPlaceholders();
    const items = [
      ...collectDynamicItems(document),
      ...collectVideoItems(document),
      ...collectLiveItems(document)
    ];
    for (const item of items) {
      if (item.el.closest("[data-bili-blocker-ui]") || isHiddenNativeApp2(item.el)) continue;
      const decision = (0, import_chunk_NNERAM7E.decideBlockableItem)(item, rules);
      if ((item.kind === "video" || item.kind === "dynamic") && isDiscoveryCard(item)) {
        const seed = item.kind === "dynamic" ? item.content || item.title : item.title || item.content;
        (0, import_chunk_NNERAM7E.cardRuleMenu)(item.el, item.kind, seed || "", item.url, item.uid);
        const identity = item.bv || item.el.getAttribute("data-did") || [item.uid, item.title, item.content].join("|");
        if (decision?.fold && !item.el.querySelector(":scope > .atelier-rule-toggle")) (0, import_chunk_AKDU5LI7.recordBlockHistory)(item, decision);
        (0, import_chunk_NNERAM7E.foldContent)(item.el, identity, !!decision?.fold);
      } else if (item.kind === "video") (0, import_chunk_NNERAM7E.foldContent)(item.el, "", false);
      if (decision && !decision.fold) {
        (0, import_chunk_ZFC6WNI5.hideElement)(item, decision);
      } else {
        (0, import_chunk_ZFC6WNI5.restoreElement)(item);
        if (item.kind !== "dynamic") (0, import_chunk_NNERAM7E.ensureActionButton)(item, scan);
      }
    }
    scanComments(document, rules, false);
    (0, import_chunk_NNERAM7E.ensureProfileBlockButtons)(scan);
    (0, import_chunk_NNERAM7E.ensureSpaceProfileBlockButton)(scan);
  };
  const scheduleScan = debounce(scan, 300);
  window.addEventListener(import_chunk_ZFC6WNI5.blockedVisibilityChangedEvent, scan);
  (0, import_chunk_NNERAM7E.onLocalHiddenNoteChange)(import_chunk_NNERAM7E.paintNativeHiddenNotes);
  window.addEventListener("atelier-sync-applied", scheduleScan);
  const start = () => {
    ensureRuntimeStyle();
    if (typeof GM_registerMenuCommand === "function") {
      GM_registerMenuCommand("Bili Atelier \u5C4F\u853D\u89C4\u5219", () => (0, import_chunk_CMSEFQFQ.openAtelier)("video"));
    }
    installHistoryShortcut(scan);
    installCommentExpandFastScan(scanComments);
    observer = new MutationObserver((records) => {
      const relevant = records.filter((record) => {
        if (isIgnoredBlockerNode(record.target)) return false;
        const changed = [...record.addedNodes, ...record.removedNodes];
        return !changed.length || changed.some((node) => !isIgnoredBlockerNode(node));
      });
      if (!relevant.length) return;
      for (const root of commentMutationRoots(relevant)) scanComments(root);
      scheduleScan();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    scan();
    scheduleStartupScans(scan);
    (0, import_chunk_ZFC6WNI5.debugLog)("blocker started");
  };
  if (document.body) {
    start();
    return;
  }
  const bodyObserver = new MutationObserver(() => {
    if (!document.body) {
      return;
    }
    bodyObserver.disconnect();
    start();
  });
  bodyObserver.observe(document, { childList: true, subtree: true });
  window.addEventListener("pagehide", () => observer?.disconnect(), { once: true });
}
var LIVE_BTN_ID = "bili-atelier-live-cast-btn";
var LIVE_STYLE_ID = "bili-atelier-live-cast-style";
function startLiveCastEntry(onOpenCast) {
  if (!(0, import_chunk_4EY5SBXT.extractLiveRoomIdFromLocation)(location)) return;
  const mount = () => {
    if (document.getElementById(LIVE_BTN_ID) || !document.body) return;
    (0, import_chunk_CMSEFQFQ.ensureLunaTheme)();
    if (!document.getElementById(LIVE_STYLE_ID)) {
      const style = document.createElement("style");
      style.id = LIVE_STYLE_ID;
      (0, import_chunk_CMSEFQFQ.setZoomedCss)(
        style,
        `${(0, import_chunk_CMSEFQFQ.xpButtonCss)(`#${LIVE_BTN_ID}`)}
#${LIVE_BTN_ID}{position:fixed;right:20px;bottom:84px;z-index:2147483580;padding:4px 10px!important}`
      );
      (document.head || document.documentElement).appendChild(style);
    }
    const btn = document.createElement("button");
    btn.id = LIVE_BTN_ID;
    btn.type = "button";
    btn.textContent = "\u6295\u5C4F\u5230\u7535\u89C6";
    btn.title = "\u5C06\u5F53\u524D B \u7AD9\u76F4\u64AD\u95F4\u6295\u5C4F\u5230\u5C40\u57DF\u7F51\u7535\u89C6\uFF08Bili Atelier\uFF09";
    btn.setAttribute("data-bili-blocker-ui", "true");
    btn.addEventListener("click", () => {
      (0, import_chunk_CMSEFQFQ.sound)("click");
      onOpenCast();
    });
    document.body.appendChild(btn);
  };
  if (document.body) {
    mount();
    return;
  }
  const observer = new MutationObserver(() => {
    if (document.body) {
      observer.disconnect();
      mount();
    }
  });
  observer.observe(document.documentElement || document, { childList: true, subtree: true });
}
var started = false;
async function openCastRemote(options) {
  try {
    const mod = await Promise.resolve().then(() => __toESM(require("./shared-cast.js")));
    mod.openCastWindow(options);
  } catch (error) {
    (0, import_chunk_ZFC6WNI5.warnLog)("\u6295\u5C4F\u6A21\u5757\u52A0\u8F7D\u5931\u8D25", error);
  }
}
function startCastModule() {
  if (started) return;
  started = true;
  (0, import_chunk_4EY5SBXT.startCastStorageRelay)();
  window.addEventListener("atelier-open-cast", (event) => {
    const detail = event.detail;
    void openCastRemote(detail);
  });
  if (typeof GM_registerMenuCommand === "function") {
    GM_registerMenuCommand("Bili Atelier \u6295\u5C4F\u5230\u7535\u89C6", () => {
      void openCastRemote();
    });
  }
  startLiveCastEntry(() => {
    void openCastRemote();
  });
}
var commentLocationPageWorldSource = '// Shows each comment\'s IP location, `reply_control.location` in Bilibili\'s\n// public reply API, after the comment\'s date. It runs in the page world, where\n// the comment components\' classes are reachable.\n(() => {\n  if (window.__BILI_TOOLKIT_COMMENT_LOCATION__) {\n    return;\n  }\n  window.__BILI_TOOLKIT_COMMENT_LOCATION__ = true;\n\n  const labelClass = "btk-comment-location";\n\n  function locationOf(reply) {\n    const text = reply && reply.reply_control && reply.reply_control.location;\n    return typeof text === "string" ? text.trim() : "";\n  }\n\n  function warn(error) {\n    console.warn("[BiliToolkit] \u8BC4\u8BBA\u533A\u5C5E\u5730\u663E\u793A\u5931\u8D25", error);\n  }\n\n  // Video, \u756A\u5267, \u52A8\u6001, \u4E13\u680F, \u8BFE\u7A0B and UP space pages use the lit <bili-comments>\n  // component. Every comment and reply has an action bar whose `data` is the\n  // reply. Its shadow root starts with the date, and its own stylesheet spaces\n  // each later child 20px apart in the date\'s colour.\n  const actionBarTag = "bili-comment-action-buttons-renderer";\n\n  function labelActionBar(bar) {\n    const root = bar.shadowRoot;\n    const date = root && root.getElementById("pubdate");\n    if (!date) {\n      return;\n    }\n    const text = locationOf(bar.data);\n    let label = root.querySelector(`.${labelClass}`);\n    if (!text) {\n      if (label) label.remove();\n      return;\n    }\n    if (!label) {\n      label = document.createElement("div");\n      label.className = labelClass;\n    }\n    if (label.textContent !== text) label.textContent = text;\n    if (date.nextElementSibling !== label) date.after(label);\n  }\n\n  function labelRenderedActionBars(root) {\n    for (const element of root.querySelectorAll("*")) {\n      if (element.localName === actionBarTag) labelActionBar(element);\n      if (element.shadowRoot) labelRenderedActionBars(element.shadowRoot);\n    }\n  }\n\n  customElements.whenDefined(actionBarTag).then(() => {\n    const proto = customElements.get(actionBarTag).prototype;\n    const updated = proto.updated;\n    // Lit calls updated() after every render, including when a recycled bar\n    // gets another reply.\n    proto.updated = function (...args) {\n      if (typeof updated === "function") updated.apply(this, args);\n      try {\n        labelActionBar(this);\n      } catch (error) {\n        warn(error);\n      }\n    };\n    // Bars rendered before this script ran are labelled now, not at their next update.\n    labelRenderedActionBars(document);\n  }).catch(warn);\n\n  // \u97F3\u9891 pages still use the old bbComment component. Its render methods take\n  // the reply first and return HTML, with the date in <span class="time">.\n  const legacyRenderers = ["_createListCon", "_createTopFoldedListCon", "_createSubFoldedListCon", "_createSubReplyItem"];\n  const legacyDate = new RegExp(`<span class="time">[^<]*</span>(?!<span class="${labelClass}")`);\n  const patchedLegacyComments = new WeakSet();\n\n  function escapeHtml(text) {\n    return text.replace(/[&<>"\']/g, char => `&#${char.charCodeAt(0)};`);\n  }\n\n  function patchLegacyComment(Comment) {\n    const proto = typeof Comment === "function" ? Comment.prototype : null;\n    if (!proto || patchedLegacyComments.has(proto)) {\n      return;\n    }\n    patchedLegacyComments.add(proto);\n    for (const name of legacyRenderers) {\n      const render = proto[name];\n      if (typeof render !== "function") continue;\n      proto[name] = function (reply, ...rest) {\n        const html = render.call(this, reply, ...rest);\n        const text = locationOf(reply);\n        if (!text || typeof html !== "string") {\n          return html;\n        }\n        return html.replace(legacyDate, date => `${date}<span class="${labelClass}">${escapeHtml(text)}</span>`);\n      };\n    }\n  }\n\n  // comment.min.js assigns window.bbComment once it loads.\n  let legacyComment = window.bbComment;\n  patchLegacyComment(legacyComment);\n  Object.defineProperty(window, "bbComment", {\n    configurable: true,\n    get: () => legacyComment,\n    set(value) {\n      legacyComment = value;\n      try {\n        patchLegacyComment(value);\n      } catch (error) {\n        warn(error);\n      }\n    },\n  });\n})();\n';
var videoHeaderReadySelector = "#biliMainHeader .bili-header, #biliMainHeader .mini-header, .bili-header";
var isBilibiliVideoPage = () => location.hostname === "www.bilibili.com" && /^\/video\//i.test(location.pathname);
var isVideoHeaderReady = () => Boolean(document.querySelector(videoHeaderReadySelector));
function waitForVideoHeader(callback) {
  if (!import_chunk_ZFC6WNI5.config.commentLocation.videoPageHeaderGate || !isBilibiliVideoPage() || isVideoHeaderReady()) {
    callback();
    return;
  }
  let done = false;
  let timeoutId = 0;
  const finish = (reason) => {
    if (done) return;
    done = true;
    observer.disconnect();
    if (timeoutId) window.clearTimeout(timeoutId);
    (0, import_chunk_ZFC6WNI5.debugLog)(`comment-location video header gate released: ${reason}`);
    callback();
  };
  const check = () => {
    if (isVideoHeaderReady()) finish("header-ready");
  };
  const observer = new MutationObserver(check);
  observer.observe(document.documentElement || document, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", check, { once: true });
  timeoutId = window.setTimeout(() => finish("timeout"), import_chunk_ZFC6WNI5.config.commentLocation.videoPageHeaderGateTimeoutMs);
}
var injected = false;
function startCommentLocation() {
  if (!(0, import_chunk_CMSEFQFQ.readInterfacePrefs)().ipLocation) return;
  waitForVideoHeader(() => {
    if (injected) return;
    injected = true;
    try {
      (0, import_chunk_AKDU5LI7.injectPageScript)(commentLocationPageWorldSource);
      (0, import_chunk_ZFC6WNI5.debugLog)("comment-location injected");
    } catch (error) {
      (0, import_chunk_ZFC6WNI5.warnLog)("\u8BC4\u8BBA\u533A\u5C5E\u5730\u6A21\u5757\u6CE8\u5165\u5931\u8D25", error);
    }
  });
}
var actionClass = "atelier-local-follow-action";
var cleanName = (value) => typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
function localProfileFromCard(container) {
  const root = container.shadowRoot || container;
  const data = container.__data?.card ?? root.querySelector(".user-card-m-exp.card-loaded")?.__vue__?.userData;
  const links = [...root.querySelectorAll('a[href*="space.bilibili.com/"]')];
  const link = links.find((link2) => (0, import_chunk_GUINEFIU.parseLocalFollowInput)(link2.href));
  const uid = (0, import_chunk_GUINEFIU.normalizeLocalUid)(data?.mid) || (0, import_chunk_GUINEFIU.parseLocalFollowInput)(link?.href ?? "") || (0, import_chunk_GUINEFIU.normalizeLocalUid)(container.getAttribute("data-user-id") || container.getAttribute("data-usercard-mid"));
  if (!uid) return null;
  const name = cleanName(data?.name) || cleanName(root.querySelector(".name,.nickname,.username,.user-name")?.textContent) || cleanName(link?.textContent);
  const face = (0, import_chunk_GUINEFIU.safeLocalFace)(data?.face || root.querySelector(".avatar img,.face img,img")?.src);
  return { uid, name, face };
}
function localProfileFromSpace() {
  if (location.hostname !== "space.bilibili.com") return null;
  const uid = (0, import_chunk_GUINEFIU.normalizeLocalUid)(location.pathname.match(/^\/(\d+)(?:\/|$)/)?.[1]);
  if (!uid) return null;
  const target = document.querySelector("#h-name,.h-name,.n-name,.space-header .name,.h-basic .name,.upinfo-detail__top .nickname,.upinfo-detail__top .name");
  if (!target || target.closest("[data-bili-blocker-ui]")) return null;
  const name = cleanName(target.textContent);
  const face = (0, import_chunk_GUINEFIU.safeLocalFace)(document.querySelector("#h-avatar,.h-avatar img,.h-avatar,.space-header .avatar img,.upinfo-avatar img,.upinfo-avatar")?.src);
  return { profile: { uid, name, face }, target };
}
function observePageDynamics(channel) {
  const observed = (value) => {
    try {
      const url = new URL(String(value), location.href);
      return url.hostname === "api.bilibili.com" && /^\/x\/polymer\/web-dynamic\/v1\/feed\/(?:space|all)$/.test(url.pathname);
    } catch {
      return false;
    }
  };
  const emit = (body) => {
    if (body?.code !== 0 || !Array.isArray(body?.data?.items)) return;
    const items = body.data.items.map((item) => ({ type: item?.type, modules: { module_author: { mid: item?.modules?.module_author?.mid, pub_ts: item?.modules?.module_author?.pub_ts } } }));
    window.postMessage({ channel, items }, location.origin);
  };
  const originalFetch = window.fetch;
  window.fetch = function(...args) {
    const response = originalFetch.apply(this, args);
    if (observed(args[0] instanceof Request ? args[0].url : args[0])) void response.then((value) => {
      if (value.ok) void value.clone().json().then(emit).catch(() => {
      });
    }).catch(() => {
    });
    return response;
  };
  const urls = /* @__PURE__ */ new WeakMap(), open = XMLHttpRequest.prototype.open, send = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function(...args) {
    urls.set(this, String(args[1]));
    return open.apply(this, args);
  };
  XMLHttpRequest.prototype.send = function(...args) {
    if (observed(urls.get(this))) this.addEventListener("load", () => {
      if (this.status < 200 || this.status >= 300) return;
      try {
        emit(this.responseType === "json" ? this.response : JSON.parse(this.responseText));
      } catch {
      }
    }, { once: true });
    return send.apply(this, args);
  };
}
var started2 = false;
function startLocalFollowing() {
  if (started2) return;
  started2 = true;
  (0, import_chunk_GUINEFIU.startLocalFollowingStore)();
  const channel = "atelier-local-dynamics-" + crypto.randomUUID();
  window.addEventListener("message", (event) => {
    if (event.origin !== location.origin || event.data?.channel !== channel) return;
    (0, import_chunk_HSBNQD56.observeLocalFollowDynamics)({ items: event.data.items });
  });
  try {
    (0, import_chunk_AKDU5LI7.injectPageScript)(`(${observePageDynamics.toString()})(${JSON.stringify(channel)});`);
  } catch {
  }
  if (location.hostname === "t.bilibili.com") {
    void Promise.resolve().then(() => __toESM(require("./page-feed.js"))).then((m) => m.startLocalFeed()).catch((error) => {
      (0, import_chunk_ZFC6WNI5.warnLog)("\u52A8\u6001\u9875\u6A21\u5757\u52A0\u8F7D\u5931\u8D25", error);
    });
  }
  if (typeof GM_registerMenuCommand === "function") GM_registerMenuCommand("Bili Atelier \u672C\u5730\u5173\u6CE8", () => (0, import_chunk_CMSEFQFQ.openAtelier)("following"));
  let queued = false, lastVisited = "";
  const roots = /* @__PURE__ */ new WeakSet();
  const isHiddenNativeApp3 = (el) => {
    if (typeof document === "undefined" || !document?.documentElement) return false;
    const doc = document.documentElement;
    return (doc.getAttribute("data-atelier-history") === "drawn" || doc.getAttribute("data-atelier-space") === "drawn") && !!el.closest("#app");
  };
  const isIgnoredNode = (node) => {
    const el = node instanceof Element ? node : node instanceof ShadowRoot ? node.host : node.parentElement;
    if (!el) return false;
    return !!el.closest("[data-atelier-local-ui],[data-bili-blocker-ui],#danmukuBox") || isHiddenNativeApp3(el);
  };
  const observer = new MutationObserver((records) => {
    if (records.every((record) => {
      if (isIgnoredNode(record.target)) return true;
      const changed = [...record.addedNodes, ...record.removedNodes];
      return changed.length > 0 && changed.every(isIgnoredNode);
    })) return;
    schedule();
  });
  function schedule() {
    if (!queued) {
      queued = true;
      window.setTimeout(() => {
        queued = false;
        scan();
      }, 100);
    }
  }
  function attach(target, getProfile, root) {
    const profile = getProfile();
    if (!profile) return;
    let node = root.querySelector(`.${actionClass}:not(.atelier-local-follow-launcher)`);
    if (!node) {
      node = document.createElement("button");
      node.type = "button";
      node.className = actionClass;
      node.setAttribute("data-atelier-local-ui", "");
      node.style.cssText = "display:inline-flex;align-items:center;margin:3px 6px";
      node.addEventListener("click", async (event) => {
        const feedback = (0, import_chunk_CMSEFQFQ.soundTask)(void 0, () => !!node?.isConnected);
        event.preventDefault();
        event.stopPropagation();
        const current = getProfile();
        if (!current) return;
        if ((0, import_chunk_GUINEFIU.localFollowSnapshot)().accounts.some((account) => account.uid === current.uid)) {
          (0, import_chunk_GUINEFIU.removeLocalFollow)(current.uid);
          scan();
          feedback.finish("delete");
          return;
        }
        node.disabled = true;
        try {
          const profile2 = current.name ? current : await new import_chunk_GUINEFIU.LocalFollowApi().profile(current.uid, new AbortController().signal);
          const before = JSON.stringify((0, import_chunk_GUINEFIU.localFollowSnapshot)());
          (0, import_chunk_GUINEFIU.addLocalFollow)(profile2);
          (0, import_chunk_GUINEFIU.writeLocalFollowCache)(profile2.uid, profile2);
          if (before !== JSON.stringify((0, import_chunk_GUINEFIU.localFollowSnapshot)())) feedback.finish("success");
        } catch (error) {
          node.title = error instanceof Error ? error.message : "\u6DFB\u52A0\u5931\u8D25";
          node.textContent = "\u91CD\u8BD5\u6DFB\u52A0\u672C\u5730\u5173\u6CE8";
          feedback.finish("error");
        } finally {
          node.disabled = false;
          schedule();
        }
      });
      if (target.matches("#action,.user") || target === root) target.appendChild(node);
      else target.insertAdjacentElement("afterend", node);
      (0, import_chunk_ZFC6WNI5.styleAtelierAction)(node);
    }
    (0, import_chunk_ZFC6WNI5.placeVideoUpAction)(root, node, "follow");
    const followed = (0, import_chunk_GUINEFIU.localFollowSnapshot)().accounts.some((account) => account.uid === profile.uid);
    const label = followed ? "\u79FB\u9664\u672C\u5730\u5173\u6CE8" : "\u6DFB\u52A0\u672C\u5730\u5173\u6CE8";
    if (node.textContent !== label) node.textContent = label;
    node.setAttribute("aria-pressed", String(followed));
    if (followed) {
      const cache = (0, import_chunk_GUINEFIU.readLocalFollowCache)(profile.uid);
      if (profile.name && profile.name !== cache.name || profile.face && profile.face !== cache.face) (0, import_chunk_GUINEFIU.writeLocalFollowCache)(profile.uid, { name: profile.name || cache.name, face: profile.face || cache.face });
    }
  }
  function scan() {
    if (!document.body) return;
    (0, import_chunk_CMSEFQFQ.ensureLunaTheme)();
    const space = localProfileFromSpace();
    if (space) {
      const parent = space.target.parentElement;
      if (parent) {
        const head = space.target.closest(".space-header");
        const actions = document.documentElement.hasAttribute("data-atelier-space") ? head?.querySelector(".interactions") : null;
        const existing = head?.querySelector(`.${actionClass}`);
        if (existing && existing.parentElement !== (actions ?? parent)) {
          if (actions) actions.prepend(existing);
          else space.target.after(existing);
        }
        attach(actions ?? space.target, () => localProfileFromSpace()?.profile ?? null, actions ?? parent);
      }
      const followed = (0, import_chunk_GUINEFIU.localFollowSnapshot)().accounts.some((account) => account.uid === space.profile.uid);
      if (followed && lastVisited !== space.profile.uid) {
        lastVisited = space.profile.uid;
        (0, import_chunk_GUINEFIU.recordLocalFollowVisit)(lastVisited);
      }
      if (!followed) lastVisited = "";
    } else lastVisited = "";
    for (const container of document.querySelectorAll(".up-panel-container")) {
      if (container.closest("[data-bili-blocker-ui]")) continue;
      const root = container.shadowRoot || container;
      if (container.shadowRoot && !roots.has(container.shadowRoot)) {
        roots.add(container.shadowRoot);
        observer.observe(container.shadowRoot, { childList: true, subtree: true });
      }
      const target = root.querySelector("#action,.user,.name,.nickname,.username,.user-name") || container;
      attach(target, () => localProfileFromCard(container), root);
    }
  }
  observer.observe(document.documentElement || document, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", schedule, { once: true });
  window.addEventListener(import_chunk_GUINEFIU.localFollowChangedEvent, schedule);
  window.addEventListener("popstate", schedule);
  window.addEventListener("pagehide", () => observer.disconnect(), { once: true });
  window.addEventListener("pageshow", () => {
    observer.observe(document.documentElement || document, { childList: true, subtree: true });
    schedule();
  });
  schedule();
}
function startAtelierLauncher() {
  if (document.getElementById("atelier-launcher")) return;
  if (!document.body) {
    const observer = new MutationObserver(() => {
      if (document.body) {
        observer.disconnect();
        startAtelierLauncher();
      }
    });
    observer.observe(document.documentElement || document, { childList: true, subtree: true });
    return;
  }
  (0, import_chunk_CMSEFQFQ.ensureLunaTheme)();
  (0, import_chunk_AKDU5LI7.startBiliThemeSync)();
  const host = document.createElement("div");
  host.id = "atelier-launcher";
  host.setAttribute("data-bili-blocker-ui", "");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "atelier-launcher-button xp-button";
  button.setAttribute("aria-label", "\u6253\u5F00 Atelier \u5FEB\u6377\u83DC\u5355");
  button.setAttribute("aria-haspopup", "menu");
  button.setAttribute("aria-expanded", "false");
  button.title = "Atelier \xB7 \u62D6\u52A8\u53EF\u8C03\u6574\u4F4D\u7F6E";
  const image = document.createElement("img");
  image.src = import_chunk_CMSEFQFQ.atelierIcons.tv;
  image.alt = "";
  image.draggable = false;
  button.append(image);
  const menu = document.createElement("nav");
  menu.className = "atelier-quick-menu xp-menu";
  menu.hidden = true;
  menu.id = "atelier-quick-menu";
  menu.setAttribute("role", "menu");
  menu.setAttribute("aria-label", "Atelier \u5FEB\u6377\u83DC\u5355");
  button.setAttribute("aria-controls", menu.id);
  const title = document.createElement("h2");
  title.textContent = "Bili Atelier";
  menu.append(title);
  const entries = [];
  const navigable = () => entries.filter((entry) => !entry.hidden && !entry.disabled);
  const toggle = (open, focus = false) => {
    menu.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    if (open) {
      const above = host.getBoundingClientRect().top + 44 >= menu.offsetHeight;
      menu.style.top = above ? "auto" : "0";
      menu.style.bottom = above ? "0" : "auto";
    }
    if (open) {
      updatePageItems();
      updateQuickSync();
    }
    if (focus) (open ? navigable()[0] : button)?.focus();
  };
  for (const area of import_chunk_CMSEFQFQ.atelierAreas) {
    const entry = document.createElement("button");
    entry.type = "button";
    entry.className = "xp-menu-item";
    entry.setAttribute("role", "menuitem");
    const icon = document.createElement("img");
    icon.src = import_chunk_CMSEFQFQ.atelierIcons[area.id];
    icon.alt = "";
    entry.append(icon, document.createTextNode(area.label));
    entry.addEventListener("click", () => {
      toggle(false);
      (0, import_chunk_CMSEFQFQ.openAtelier)(area.id);
    });
    menu.append(entry);
    entries.push(entry);
  }
  const checkItem = (label) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "xp-menu-item";
    item.setAttribute("role", "menuitemcheckbox");
    const mark = document.createElement("span");
    mark.className = "atelier-menu-check";
    mark.setAttribute("aria-hidden", "true");
    item.append(mark, document.createTextNode(label));
    return { item, mark };
  };
  const night = checkItem("\u591C\u95F4\u6A21\u5F0F");
  night.item.addEventListener("click", () => {
    toggle(false);
    void (0, import_chunk_AKDU5LI7.toggleBiliNight)();
  });
  const skinSwitch = document.createElement("button");
  skinSwitch.type = "button";
  skinSwitch.className = "xp-menu-item";
  skinSwitch.setAttribute("role", "menuitem");
  skinSwitch.dataset.atelierSkinSwitch = "true";
  const skinSwitchIcon = document.createElement("img");
  skinSwitchIcon.alt = "";
  const skinSwitchLabel = document.createElement("span");
  skinSwitch.append(skinSwitchIcon, skinSwitchLabel);
  skinSwitch.addEventListener("click", () => {
    const next = (0, import_chunk_CMSEFQFQ.readUiPreferences)().skin === "aero" ? "xp" : "aero";
    toggle(false);
    (0, import_chunk_CMSEFQFQ.saveUiPreferences)({ skin: next });
    (0, import_chunk_CMSEFQFQ.sound)("select");
  });
  const pageMode = document.createElement("button");
  pageMode.type = "button";
  pageMode.className = "xp-menu-item";
  pageMode.setAttribute("role", "menuitem");
  const pageModeIcon = (0, import_chunk_CMSEFQFQ.bindSkinIcon)(document.createElement("img"), import_chunk_CMSEFQFQ.atelierIcons.app);
  pageModeIcon.alt = "";
  const pageModeLabel = document.createElement("span");
  pageMode.append(pageModeIcon, pageModeLabel);
  pageMode.addEventListener("click", () => {
    const mode = (0, import_chunk_AKDU5LI7.currentPageMode)();
    toggle(false);
    if (!mode) return;
    if (mode.native()) {
      mode.setNative(false);
      return;
    }
    void (0, import_chunk_AKDU5LI7.atelierConfirm)("\u786E\u5B9A\u5207\u6362\u5230 B \u7AD9\u539F\u751F\u754C\u9762\u5417\uFF1F\u8FD9\u4F1A\u5237\u65B0\u5F53\u524D\u9875\u9762\uFF0C\u540E\u7EED\u53EF\u5728\u5FEB\u6377\u83DC\u5355\u4E2D\u968F\u65F6\u5207\u56DE\u3002", "\u5207\u6362\u81F3\u539F\u751F\u9875\u9762").then((ok) => {
      if (ok && (0, import_chunk_AKDU5LI7.currentPageMode)() === mode && !mode.native()) mode.setNative(true);
    });
  });
  const castItem = document.createElement("button");
  castItem.type = "button";
  castItem.className = "xp-menu-item";
  castItem.setAttribute("role", "menuitem");
  const castIcon = (0, import_chunk_CMSEFQFQ.bindSkinIcon)(document.createElement("img"), import_chunk_CMSEFQFQ.atelierIcons.tv);
  castIcon.alt = "";
  const castLabel = document.createElement("span");
  castLabel.textContent = "\u6295\u5C4F\u5230\u7535\u89C6";
  castItem.title = "\u901A\u8FC7\u5C40\u57DF\u7F51\u624B\u673A\u6865\u63A5\u5C06\u5F53\u524D\u89C6\u9891\u6216\u76F4\u64AD\u95F4\u6295\u5C4F\u5230\u7535\u89C6";
  castItem.append(castIcon, castLabel);
  castItem.addEventListener("click", () => {
    toggle(false);
    (0, import_chunk_CMSEFQFQ.sound)("click");
    window.dispatchEvent(new CustomEvent("atelier-open-cast"));
  });
  function updatePageItems() {
    const loggedIn = (0, import_chunk_AKDU5LI7.biliLoggedIn)(), dark = (0, import_chunk_AKDU5LI7.isNightMode)();
    night.item.disabled = false;
    night.item.title = loggedIn ? "" : import_chunk_AKDU5LI7.guestNightHint;
    night.item.setAttribute("aria-checked", String(dark));
    night.mark.classList.toggle("checked", dark);
    const skin = (0, import_chunk_CMSEFQFQ.readUiPreferences)().skin;
    const targetSkin = skin === "aero" ? "xp" : "aero";
    (0, import_chunk_CMSEFQFQ.bindFixedSkinIcon)(skinSwitchIcon, "data", targetSkin);
    skinSwitchLabel.textContent = targetSkin === "aero" ? "\u5207\u6362\u81F3 Win7 Aero" : "\u5207\u6362\u81F3 XP Luna";
    skinSwitch.title = targetSkin === "aero" ? "\u7ACB\u5373\u5207\u6362\u5230 Windows 7 (Aero) \u76AE\u80A4" : "\u7ACB\u5373\u5207\u6362\u5230 Windows XP (Luna) \u76AE\u80A4";
    const mode = (0, import_chunk_AKDU5LI7.currentPageMode)();
    const skinLabel = skin === "aero" ? "Aero" : "Luna";
    pageMode.hidden = !mode;
    pageModeLabel.textContent = mode?.native() ? `${skinLabel} \u9875\u9762` : "\u539F\u751F\u9875\u9762";
    pageMode.title = mode?.native() ? `\u6362\u56DE Atelier \u753B\u7684 ${skinLabel} \u9875\u9762` : "\u9000\u56DE B \u7AD9\u539F\u6765\u7684\u9875\u9762\uFF08\u4F1A\u5237\u65B0\u4E00\u6B21\uFF09";
  }
  const pageSeparator = document.createElement("div");
  pageSeparator.className = "xp-menu-separator";
  menu.append(pageSeparator, castItem, night.item, skinSwitch, pageMode);
  entries.push(castItem, night.item, skinSwitch, pageMode);
  window.addEventListener(import_chunk_AKDU5LI7.pageModeChanged, updatePageItems);
  document.addEventListener("biliThemeChange", updatePageItems);
  updatePageItems();
  const visibility = document.createElement("button");
  visibility.type = "button";
  visibility.className = "xp-menu-item";
  visibility.setAttribute("role", "menuitemcheckbox");
  const check = document.createElement("span");
  check.className = "atelier-menu-check";
  check.setAttribute("aria-hidden", "true");
  visibility.append(check, document.createTextNode("\u4E34\u65F6\u663E\u793A\u88AB\u5C4F\u853D\u9879"));
  const updateVisibility = () => {
    visibility.setAttribute("aria-checked", String((0, import_chunk_ZFC6WNI5.isShowingBlocked)()));
    check.classList.toggle("checked", (0, import_chunk_ZFC6WNI5.isShowingBlocked)());
  };
  visibility.addEventListener("click", () => {
    (0, import_chunk_ZFC6WNI5.toggleBlockedVisibility)();
    toggle(false);
  });
  window.addEventListener(import_chunk_ZFC6WNI5.blockedVisibilityChangedEvent, updateVisibility);
  updateVisibility();
  const quickSync = document.createElement("button");
  quickSync.type = "button";
  quickSync.className = "xp-menu-item";
  quickSync.setAttribute("role", "menuitem");
  quickSync.dataset.atelierQuickSync = "true";
  const quickSyncIcon = (0, import_chunk_CMSEFQFQ.bindSkinIcon)(document.createElement("img"), import_chunk_CMSEFQFQ.atelierIcons.data);
  quickSyncIcon.alt = "";
  const quickSyncLabel = document.createElement("span");
  quickSync.append(quickSyncIcon, quickSyncLabel);
  const updateQuickSync = () => {
    try {
      const s = (0, import_chunk_6MC7UJFK.status)();
      quickSync.hidden = !s.configured;
      if (!s.configured) return;
      quickSync.disabled = s.busy;
      if (s.paused) {
        quickSyncLabel.textContent = "\u4E91\u540C\u6B65\uFF08\u5DF2\u6682\u505C\uFF09";
        quickSync.title = "\u70B9\u51FB\u6253\u5F00\u4E91\u540C\u6B65\u8BBE\u7F6E";
        return;
      }
      if (s.busy) {
        quickSyncLabel.textContent = "\u6B63\u5728\u540C\u6B65\u2026";
      } else if (s.error || s.budgetExceeded) {
        quickSyncLabel.textContent = "\u7ACB\u5373\u540C\u6B65\uFF08\u5F02\u5E38\uFF09";
      } else if (s.pending > 0) {
        quickSyncLabel.textContent = `\u7ACB\u5373\u540C\u6B65\uFF08\u5F85\u4F20 ${s.pending}\uFF09`;
      } else {
        quickSyncLabel.textContent = "\u7ACB\u5373\u540C\u6B65";
      }
      const parts = [
        `\u6700\u8FD1\u62C9\u53D6\uFF1A${s.lastPullAt ? new Date(s.lastPullAt).toLocaleTimeString() : "\u5C1A\u672A"}`,
        `\u6700\u8FD1\u63A8\u9001\uFF1A${s.lastPushAt ? new Date(s.lastPushAt).toLocaleTimeString() : "\u5C1A\u672A"}`
      ];
      if (s.error) parts.push(`\u9519\u8BEF\uFF1A${s.error}`);
      else if (s.idlePaused) parts.push("\u7A7A\u95F2\u6682\u505C\u8F6E\u8BE2");
      quickSync.title = parts.join(" \xB7 ");
    } catch {
      quickSync.hidden = true;
    }
  };
  quickSync.addEventListener("click", () => {
    toggle(false);
    const s = (0, import_chunk_6MC7UJFK.status)();
    if (!s.configured || s.paused) {
      (0, import_chunk_CMSEFQFQ.openAtelier)("sync");
      return;
    }
    const feedback = (0, import_chunk_CMSEFQFQ.soundTask)("start", () => host.isConnected);
    void (0, import_chunk_6MC7UJFK.synchronize)(true).then((result) => {
      const next = (0, import_chunk_6MC7UJFK.status)();
      if (result === "success") {
        (0, import_chunk_CMSEFQFQ.showInfoLog)("\u4E91\u540C\u6B65\u5B8C\u6210", "success", 2800);
        feedback.finish("complete");
      } else if (result === "skipped") {
        (0, import_chunk_CMSEFQFQ.showInfoLog)(next.lastNote ? `\u4E91\u540C\u6B65\u5DF2\u8DF3\u8FC7\uFF1A${next.lastNote}` : "\u4E91\u540C\u6B65\u5DF2\u8DF3\u8FC7\uFF0C\u8BF7\u67E5\u770B\u540C\u6B65\u8BBE\u7F6E", "warning", 3600);
        feedback.finish("warning");
      } else if (result === "error") {
        (0, import_chunk_CMSEFQFQ.showInfoLog)(`\u4E91\u540C\u6B65\u5931\u8D25\uFF1A${next.error || "\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u914D\u7F6E"}`, "error", 4800);
        feedback.finish("error");
      } else {
        feedback.finish("cancel");
      }
      updateQuickSync();
    });
  });
  window.addEventListener("atelier-sync-status", updateQuickSync);
  window.addEventListener(import_chunk_6MC7UJFK.syncAlertEvent, (event) => {
    const detail = event.detail;
    if (detail?.message) (0, import_chunk_CMSEFQFQ.showInfoLog)(`\u4E91\u540C\u6B65\uFF1A${detail.message}`, detail.tone ?? "warning", 5e3);
  });
  updateQuickSync();
  const separator = document.createElement("div");
  separator.className = "xp-menu-separator";
  menu.append(separator, visibility, quickSync);
  entries.push(visibility, quickSync);
  let { edge, y } = (0, import_chunk_CMSEFQFQ.readLauncherPos)();
  const unit = () => (0, import_chunk_CMSEFQFQ.zoomOf)(host);
  const position = () => {
    const z = unit();
    host.dataset.edge = edge;
    host.style.left = edge === "left" ? "6px" : "auto";
    host.style.right = edge === "right" ? "6px" : "auto";
    (0, import_chunk_CMSEFQFQ.placeFixed)(host, { top: Math.max(6 * z, Math.min(innerHeight - 54 * z, y * (innerHeight - 48 * z))) });
  };
  const syncLauncherPos = () => {
    if (drag) return;
    ({ edge, y } = (0, import_chunk_CMSEFQFQ.readLauncherPos)());
    position();
  };
  let drag, suppressClick = false;
  button.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, top: host.getBoundingClientRect().top, moved: false };
    button.setPointerCapture(event.pointerId);
  });
  button.addEventListener("pointermove", (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 5) drag.moved = true;
    if (!drag.moved) return;
    const z = unit();
    toggle(false);
    host.style.right = "auto";
    (0, import_chunk_CMSEFQFQ.placeFixed)(host, { left: Math.max(0, Math.min(innerWidth - 48 * z, event.clientX - 24 * z)), top: Math.max(6 * z, Math.min(innerHeight - 54 * z, drag.top + event.clientY - drag.y)) });
  });
  const release = (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    suppressClick = drag.moved;
    if (drag.moved && event.type !== "pointercancel") {
      edge = event.clientX < innerWidth / 2 ? "left" : "right";
      y = Math.max(0, Math.min(1, (drag.top + event.clientY - drag.y) / Math.max(1, innerHeight - 48 * unit())));
      (0, import_chunk_CMSEFQFQ.saveLauncherPos)({ edge, y });
    }
    drag = void 0;
    position();
    window.setTimeout(() => {
      suppressClick = false;
    }, 0);
  };
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("click", () => {
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    (0, import_chunk_CMSEFQFQ.sound)("menu");
    toggle(menu.hidden, true);
  });
  host.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      toggle(false, true);
    }
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      if (menu.hidden) toggle(true);
      const items = navigable(), at = items.indexOf(document.activeElement);
      const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : (at + (event.key === "ArrowUp" ? -1 : 1) + items.length) % items.length;
      items[next]?.focus();
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (!event.composedPath().includes(host)) toggle(false);
  });
  document.addEventListener("focusin", (event) => {
    if (!host.contains(event.target)) toggle(false);
  });
  document.addEventListener("fullscreenchange", () => {
    host.hidden = !!document.fullscreenElement;
    toggle(false);
  });
  window.addEventListener("resize", position);
  window.addEventListener(import_chunk_CMSEFQFQ.appearanceChanged, () => {
    updatePageItems();
    syncLauncherPos();
  });
  window.addEventListener("atelier-reset-launcher", syncLauncherPos);
  host.append(menu, button);
  document.body.append(host);
  (0, import_chunk_CMSEFQFQ.observeCrispText)(menu);
  position();
}
var hasGmStorage = () => [typeof GM_getValue, typeof GM_setValue, typeof GM_deleteValue, typeof GM_listValues].every((type) => type === "function");
var atelierWindowLoader = null;
function loadAtelierWindow() {
  return atelierWindowLoader ??= Promise.resolve().then(() => __toESM(require("./atelier-window.js"))).then((m) => {
    m.startAtelierWindow();
  }).catch((error) => {
    atelierWindowLoader = null;
    (0, import_chunk_ZFC6WNI5.warnLog)("Atelier \u7BA1\u7406\u7A97\u53E3\u52A0\u8F7D\u5931\u8D25", error);
    throw error;
  });
}
function registerLazyAtelierWindow() {
  (0, import_chunk_CMSEFQFQ.registerAtelierNavigation)({
    open: (section) => {
      void loadAtelierWindow().then(() => (0, import_chunk_CMSEFQFQ.openAtelier)(section)).catch(() => {
      });
    },
    toggle: (section) => {
      void loadAtelierWindow().then(() => (0, import_chunk_CMSEFQFQ.toggleAtelier)(section)).catch(() => {
      });
    }
  });
}
function loadVideoLuna() {
  return Promise.resolve().then(() => __toESM(require("./page-video.js"))).then((m) => {
    m.mountVideoLuna();
  }).catch((error) => {
    try {
      (0, import_chunk_VIAU2V6H.showNativePage)();
    } catch {
    }
    (0, import_chunk_ZFC6WNI5.warnLog)("Luna \u89C6\u9891\u9875\u542F\u52A8\u5931\u8D25", error);
  });
}
function loadWatchHistory() {
  return Promise.resolve().then(() => __toESM(require("./page-history.js"))).then((m) => {
    m.mountWatchHistory();
  }).catch((error) => {
    try {
      (0, import_chunk_4KZSGRNI.showNativeHistory)();
    } catch {
    }
    (0, import_chunk_ZFC6WNI5.warnLog)("\u89C2\u770B\u5386\u53F2\u542F\u52A8\u5931\u8D25", error);
  });
}
function loadSpaceLuna() {
  return Promise.resolve().then(() => __toESM(require("./page-space.js"))).then((m) => {
    m.startSpaceLuna();
  }).catch((error) => {
    try {
      (0, import_chunk_3UHBYUZL.showNativeSpace)();
    } catch {
    }
    (0, import_chunk_ZFC6WNI5.warnLog)("Luna UP \u7A7A\u95F4\u542F\u52A8\u5931\u8D25", error);
  });
}
function whenHeadExists(name, callback) {
  const run = () => {
    try {
      callback();
    } catch (error) {
      (0, import_chunk_ZFC6WNI5.warnLog)(`${name}\u542F\u52A8\u5931\u8D25`, error);
    }
  };
  if (document.head) {
    run();
    return;
  }
  let started3 = false;
  const start = () => {
    if (started3) return;
    started3 = true;
    observer.disconnect();
    run();
  };
  const observer = new MutationObserver(() => {
    if (document.head) start();
  });
  observer.observe(document.documentElement || document, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", start, { once: true });
}
var modules = [
  // 设置 › 界面's opacities and switches, before anything draws.
  { name: "\u754C\u9762\u8BBE\u7F6E", phase: "start", gm: {}, start() {
    (0, import_chunk_CMSEFQFQ.startInterfacePrefs)();
    (0, import_chunk_CMSEFQFQ.relayUiPreferences)();
  } },
  // The Luna player page hides the blocks it replaces before Bilibili's page
  // renders, with a head stylesheet only; the windows come after hydration.
  { name: "Luna \u89C6\u9891\u9875\u9884\u5907", phase: "start", gm: {}, start: import_chunk_VIAU2V6H.prepareVideoLuna },
  // The same for 观看历史: Bilibili's page is hidden before it renders.
  { name: "\u89C2\u770B\u5386\u53F2\u9884\u5907", phase: "start", gm: {}, start: import_chunk_4KZSGRNI.prepareWatchHistory },
  // The same for UP 空间: Bilibili's page is hidden before it renders.
  { name: "Luna UP \u7A7A\u95F4\u9884\u5907", phase: "start", gm: {}, start: import_chunk_3UHBYUZL.prepareSpaceLuna },
  { name: "Atelier \u7A97\u53E3", phase: "start", gm: {}, start: registerLazyAtelierWindow },
  {
    name: "\u97F3\u6548",
    phase: "start",
    gm: {},
    start() {
      (0, import_chunk_CMSEFQFQ.startSounds)();
      const open = () => (0, import_chunk_CMSEFQFQ.openAtelier)("sounds");
      window.addEventListener("atelier-open-sounds", open);
      if (typeof GM_registerMenuCommand === "function") GM_registerMenuCommand("Bili Atelier \u97F3\u6548\u8BBE\u7F6E", open);
    }
  },
  { name: "\u672C\u5730\u5173\u6CE8\u5B58\u50A8", phase: "start", gm: {}, start: import_chunk_GUINEFIU.startLocalFollowingStore },
  {
    name: "\u4E91\u540C\u6B65",
    phase: "start",
    gm: {},
    start() {
      (0, import_chunk_6MC7UJFK.startSync)();
      if (typeof GM_registerMenuCommand === "function") GM_registerMenuCommand("Bili Atelier \u4E91\u540C\u6B65", () => (0, import_chunk_CMSEFQFQ.openAtelier)("sync"));
    }
  },
  { name: "\u8BC4\u8BBA\u533A\u5C5E\u5730\u6A21\u5757", phase: "start", enabled: import_chunk_ZFC6WNI5.config.commentLocation.enabled && location.hostname !== "live.bilibili.com", start: startCommentLocation },
  {
    name: "Luna \u89C6\u9891\u9875",
    phase: "page",
    gm: {},
    start() {
      (0, import_chunk_VIAU2V6H.registerVideoPageMode)(() => {
        void loadVideoLuna();
      });
      if ((0, import_chunk_VIAU2V6H.isLunaVideoLocation)() && (0, import_chunk_VIAU2V6H.videoLunaEnabled)()) void loadVideoLuna();
    },
    recover: import_chunk_VIAU2V6H.showNativePage
  },
  {
    name: "\u89C2\u770B\u5386\u53F2",
    phase: "page",
    gm: {},
    start() {
      (0, import_chunk_4KZSGRNI.registerWatchHistoryMode)();
      if ((0, import_chunk_4KZSGRNI.isHistoryLocation)() && (0, import_chunk_4KZSGRNI.historyLunaEnabled)()) void loadWatchHistory();
    },
    recover: import_chunk_4KZSGRNI.showNativeHistory
  },
  {
    name: "Luna UP \u7A7A\u95F4",
    phase: "page",
    gm: {},
    start() {
      (0, import_chunk_3UHBYUZL.registerSpacePageMode)();
      if ((0, import_chunk_3UHBYUZL.spaceRoute)() && (0, import_chunk_3UHBYUZL.spaceLunaEnabled)()) void loadSpaceLuna();
    },
    recover: import_chunk_3UHBYUZL.showNativeSpace
  },
  { name: "\u7535\u89C6\u5165\u53E3", phase: "page", gm: {}, start() {
    (0, import_chunk_AKDU5LI7.startBiliThemeSync)();
    startAtelierLauncher();
    startCastModule();
  } },
  { name: "\u672C\u5730\u5173\u6CE8", phase: "page", enabled: location.hostname !== "live.bilibili.com", gm: {}, start: () => whenHeadExists("\u672C\u5730\u5173\u6CE8", startLocalFollowing) },
  { name: "\u5DF2\u770B\u6A21\u5757", phase: "page", gm: { missing: "\u5DF2\u770B\u6A21\u5757\u9700\u8981 GM_* \u5B58\u50A8\u6743\u9650\uFF0C\u5F53\u524D\u73AF\u5883\u4E0D\u53EF\u7528\u3002" }, enabled: import_chunk_ZFC6WNI5.config.viewedMarker.enabled && location.hostname !== "live.bilibili.com", start: () => whenHeadExists("\u5DF2\u770B\u6A21\u5757", import_chunk_L74S5WVH.startViewedMarker) },
  { name: "\u5C4F\u853D\u6A21\u5757", phase: "page", gm: { missing: "\u5C4F\u853D\u6A21\u5757\u9700\u8981 GM_* \u5B58\u50A8\u6743\u9650\uFF0C\u5F53\u524D\u73AF\u5883\u4E0D\u53EF\u7528\u3002" }, enabled: import_chunk_ZFC6WNI5.config.blocker.enabled && location.hostname !== "live.bilibili.com", start: startBlocker }
];
function startAll(phase) {
  for (const module2 of modules) {
    if (module2.phase !== phase || module2.enabled === false) continue;
    if (module2.gm && !hasGmStorage()) {
      if (module2.gm.missing) (0, import_chunk_ZFC6WNI5.warnLog)(module2.gm.missing);
      continue;
    }
    try {
      module2.start();
      (0, import_chunk_ZFC6WNI5.debugLog)(`${module2.name} started`);
    } catch (error) {
      try {
        module2.recover?.();
      } catch {
      }
      (0, import_chunk_ZFC6WNI5.warnLog)(`${module2.name}\u542F\u52A8\u5931\u8D25`, error);
    }
  }
}
startAll("start");
runAfterVideoPageReady(() => startAll("page"));
  },
  "./core-core-bili-endpoints.js"(require, module, exports) {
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
  BiliActionError: () => BiliActionError,
  BiliReadError: () => BiliReadError,
  allowedRead: () => allowedRead,
  atelierAlert: () => atelierAlert,
  atelierConfirm: () => atelierConfirm,
  atelierDialog: () => atelierDialog,
  atelierPrompt: () => atelierPrompt,
  biliLoggedIn: () => biliLoggedIn,
  button: () => button,
  currentPageMode: () => currentPageMode,
  downloadJson: () => downloadJson,
  element: () => element,
  endpoints: () => endpoints,
  entryRuleReferences: () => entryRuleReferences,
  guestNightHint: () => guestNightHint,
  headerBottomCss: () => headerBottomCss,
  headerHeight: () => headerHeight,
  headerHeightVar: () => headerHeightVar,
  headerScreenHeight: () => headerScreenHeight,
  historyChangedEvent: () => historyChangedEvent,
  icon: () => icon,
  injectPageScript: () => injectPageScript,
  isBvid: () => isBvid,
  isLegacyViewedExport: () => isLegacyViewedExport,
  isNightMode: () => isNightMode,
  isViewedId: () => isViewedId,
  lunaHeaderAttribute: () => lunaHeaderAttribute,
  nameKey: () => nameKey,
  normalizeLegacyViewedExport: () => normalizeLegacyViewedExport,
  notifyBlockHistoryChanged: () => notifyBlockHistoryChanged,
  notifyPageModeChanged: () => notifyPageModeChanged,
  pageModeChanged: () => pageModeChanged,
  parseViewedId: () => parseViewedId,
  prepareLunaHeader: () => prepareLunaHeader,
  readBlockHistory: () => readBlockHistory,
  readViewedGroup: () => readViewedGroup,
  readViewedStorage: () => readViewedStorage,
  recordBlockHistory: () => recordBlockHistory,
  registerPageMode: () => registerPageMode,
  removeHistoryByRules: () => removeHistoryByRules,
  sameKeys: () => sameKeys,
  startBiliThemeSync: () => startBiliThemeSync,
  summarizeBlockedItem: () => summarizeBlockedItem,
  switchNightMode: () => switchNightMode,
  toggleBiliNight: () => toggleBiliNight,
  uidKey: () => uidKey,
  validKey: () => validKey,
  viewedGroup: () => viewedGroup,
  viewedIdFromBvid: () => viewedIdFromBvid,
  viewedIdFromHref: () => viewedIdFromHref,
  viewedSyncStore: () => viewedSyncStore,
  writeBlockHistory: () => writeBlockHistory,
  writeViewedGroup: () => writeViewedGroup,
  writeViewedStorage: () => writeViewedStorage
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
var pending = Promise.resolve();
function atelierDialog(options) {
  const run = () => new Promise((resolve) => {
    (0, import_chunk_CMSEFQFQ.ensureLunaTheme)();
    const before = document.activeElement;
    const dialog = document.createElement("dialog");
    dialog.className = "atelier-dialog xp-window";
    dialog.setAttribute("data-bili-blocker-ui", "");
    const caption = document.createElement("header");
    caption.className = "xp-caption";
    const heading = document.createElement("h2");
    heading.id = "atelier-dialog-title";
    heading.textContent = options.title;
    const dismiss = document.createElement("button");
    dismiss.type = "button";
    dismiss.className = "xp-caption-button";
    dismiss.dataset.kind = "close";
    dismiss.setAttribute("aria-label", "\u5173\u95ED");
    dismiss.title = "\u5173\u95ED";
    caption.append(heading, dismiss);
    dialog.setAttribute("aria-labelledby", heading.id);
    const message = document.createElement("p");
    message.textContent = options.message;
    const body = document.createElement("div");
    body.className = "atelier-dialog-body";
    body.append(message);
    let input;
    if (options.input !== void 0) {
      input = document.createElement(options.multiline ? "textarea" : "input");
      input.value = options.input;
      input.readOnly = !!options.readOnly;
      input.setAttribute("aria-label", options.title);
      body.append(input);
    }
    const actions = document.createElement("div");
    actions.className = "atelier-dialog-actions";
    let settled = false;
    const cleanupPixels = (0, import_chunk_CMSEFQFQ.observeCrispText)(dialog);
    dismiss.addEventListener("click", () => {
      (0, import_chunk_CMSEFQFQ.sound)("close");
      finish(null);
    });
    const finish = (result2) => {
      if (settled) return;
      settled = true;
      cleanupPixels();
      dialog.remove();
      if (before?.isConnected) before.focus();
      resolve(result2);
    };
    const add = (label, value, parent = actions) => {
      const button2 = document.createElement("button");
      button2.type = "button";
      button2.className = "atelier-control";
      button2.textContent = label;
      button2.addEventListener("click", () => {
        (0, import_chunk_CMSEFQFQ.sound)("click");
        finish(value());
      });
      parent.append(button2);
      return button2;
    };
    if (options.choices) {
      const choices = document.createElement("div");
      choices.className = "atelier-dialog-choices";
      for (const choice of options.choices) add(choice.label, () => choice.value, choices);
      body.append(choices);
    } else add(options.confirmLabel || (options.readOnly || options.alert ? "\u5173\u95ED" : "\u786E\u5B9A"), () => input?.value ?? "ok");
    if (!options.alert && !options.readOnly) add(options.cancelLabel || "\u53D6\u6D88", () => null);
    dialog.append(caption, body, actions);
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      (0, import_chunk_CMSEFQFQ.sound)("close");
      finish(null);
    });
    dialog.addEventListener("keydown", (event) => {
      event.stopPropagation();
      if (event.key === "Escape") {
        event.preventDefault();
        (0, import_chunk_CMSEFQFQ.sound)("close");
        finish(null);
      }
      if (event.key === "Enter" && event.target === input && !options.multiline) {
        event.preventDefault();
        (0, import_chunk_CMSEFQFQ.sound)("click");
        finish(input.value);
      }
    });
    document.body.append(dialog);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    (0, import_chunk_CMSEFQFQ.sound)("open");
    (input || dialog.querySelector("button"))?.focus();
    if (options.readOnly) input?.select();
  });
  const result = pending.then(run, run);
  pending = result;
  return result;
}
async function atelierConfirm(message, title = "\u786E\u8BA4\u64CD\u4F5C") {
  return await atelierDialog({ title, message }) !== null;
}
function atelierAlert(message, title = "\u64CD\u4F5C\u63D0\u793A") {
  return atelierDialog({ title, message, alert: true });
}
function atelierPrompt(message, value = "", readOnly = false) {
  return atelierDialog({ title: readOnly ? "\u5BFC\u51FA\u6570\u636E" : "\u5BFC\u5165\u6570\u636E", message, input: value, multiline: true, readOnly });
}
function openBlockingModal(options) {
  (0, import_chunk_CMSEFQFQ.ensureLunaTheme)();
  const before = document.activeElement;
  const dialog = document.createElement("dialog");
  dialog.className = "atelier-dialog atelier-blocking-dialog xp-window";
  dialog.setAttribute("data-bili-blocker-ui", "");
  dialog.setAttribute("role", "alertdialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-busy", "true");
  dialog.tabIndex = -1;
  const caption = document.createElement("header");
  caption.className = "xp-caption";
  const heading = document.createElement("h2");
  heading.id = `atelier-blocking-title-${Math.random().toString(36).slice(2, 8)}`;
  heading.textContent = options.title;
  caption.append(heading);
  dialog.setAttribute("aria-labelledby", heading.id);
  const body = document.createElement("div");
  body.className = "atelier-dialog-body";
  const message = document.createElement("p");
  message.textContent = options.message;
  const progress = document.createElement("div");
  progress.className = "xp-progress atelier-blocking-progress";
  progress.setAttribute("data-marquee", "");
  progress.setAttribute("role", "progressbar");
  progress.setAttribute("aria-label", options.title);
  progress.append(document.createElement("i"));
  body.append(message, progress);
  dialog.append(caption, body);
  const blockCancel = (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
  };
  const blockKey = (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
  };
  const blockPointer = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };
  dialog.addEventListener("cancel", blockCancel);
  dialog.addEventListener("keydown", blockKey);
  dialog.addEventListener("pointerdown", blockPointer);
  dialog.addEventListener("click", blockPointer);
  window.addEventListener("keydown", blockKey, true);
  const cleanupPixels = (0, import_chunk_CMSEFQFQ.observeCrispText)(dialog);
  (document.body || document.documentElement).append(dialog);
  if (typeof dialog.showModal === "function") {
    try {
      dialog.showModal();
    } catch {
      dialog.setAttribute("open", "");
    }
  } else {
    dialog.setAttribute("open", "");
  }
  dialog.focus?.();
  let closed = false;
  return {
    update(nextMessage) {
      if (!closed) message.textContent = nextMessage;
    },
    close() {
      if (closed) return;
      closed = true;
      window.removeEventListener("keydown", blockKey, true);
      dialog.removeEventListener("cancel", blockCancel);
      dialog.removeEventListener("keydown", blockKey);
      dialog.removeEventListener("pointerdown", blockPointer);
      dialog.removeEventListener("click", blockPointer);
      cleanupPixels();
      if (typeof dialog.close === "function" && dialog.open) {
        try {
          dialog.close();
        } catch {
        }
      }
      dialog.remove();
      if (before?.isConnected) before.focus();
    }
  };
}
function injectPageScript(source) {
  const script = document.createElement("script");
  script.textContent = source;
  script.setAttribute("data-bili-toolkit", "comment-location");
  (document.documentElement || document.head || document.body).appendChild(script);
  script.remove();
}
var BiliReadError = class extends Error {
  constructor(message, status = 0) {
    super(message);
    this.status = status;
  }
  get stopsBatch() {
    return this.status === 412 || this.status === 429;
  }
};
var BiliActionError = class extends Error {
  constructor(message, code = 0) {
    super(message);
    this.code = code;
  }
  /** Risk control wants a captcha or a human check: only the page can do that. */
  get needsVerification() {
    return [-352, -412, 412, 12015, 12016, 12025].includes(this.code) || /验证|风控|异常/.test(this.message);
  }
};
var api = "api.bilibili.com";
var nav = "/x/web-interface/nav";
var card = "/x/web-interface/card";
var replyReads = ["/x/v2/reply/main", "/x/v2/reply/reply", "/x/v2/reply/report/metadata", "/x/emote/user/panel/web"];
var followReads = [card, nav, "/x/polymer/web-dynamic/v1/portal", "/x/polymer/web-dynamic/v1/feed/space", "/x/polymer/web-dynamic/v1/feed/all", "/x/relation/followings", ...replyReads];
var replyWrites = {
  reply: ["/x/v2/reply/add", "form", "body", 0],
  "reply-like": ["/x/v2/reply/action", "form", "body", 0],
  "reply-hate": ["/x/v2/reply/hate", "form", "body", 0],
  "reply-delete": ["/x/v2/reply/del", "form", "body", 0],
  "reply-report": ["/x/v2/reply/report", "form", "body", 0],
  upload: ["/x/dynamic/feed/draw/upload_bfs", "file", "body", 0]
};
var feedWrites = {
  like: ["/x/dynamic/feed/dyn/thumb", "json", "query", 0],
  follow: ["/x/relation/modify", "form", "body", 0],
  "follow-tags": ["/x/relation/tags/addUsers", "form", "body", 0],
  "forward-check": ["/x/dynamic/feed/create/submit_check", "json", "query", 0],
  forward: ["/x/dynamic/feed/create/dyn", "json", "query", 0],
  ...replyWrites
};
var endpoints = {
  space: {
    reads: {
      [api]: [
        nav,
        card,
        ...replyReads,
        "/x/relation",
        "/x/relation/stat",
        "/x/relation/tags",
        "/x/relation/tag/user",
        "/x/relation/followings",
        "/x/relation/fans",
        "/x/space/wbi/acc/info",
        "/x/space/upstat",
        "/x/space/notice",
        "/x/space/masterpiece",
        "/x/space/top/arc",
        "/x/space/wbi/arc/search",
        "/x/polymer/web-space/seasons_series_list",
        "/x/polymer/web-dynamic/v1/feed/space",
        "/x/polymer/web-dynamic/v1/feed/space/search"
      ]
    },
    writes: {
      ...feedWrites,
      watchlater: ["/x/v2/history/toview/add", "form", "body", 0]
    }
  },
  /** Requests with the browser's cookies from any page: local follow checks. */
  gm: { reads: { [api]: followReads }, writes: {} },
  /** The drawn 动态 feed on t.bilibili.com. */
  feed: {
    // A commenter's card: whether, and how, the viewer follows them, and their groups.
    reads: {
      [api]: [...followReads, "/x/relation", "/x/relation/tags", "/x/relation/tag/user"],
      // 正在直播: whether local follows are live, a batch of UIDs at a time.
      "api.live.bilibili.com": ["/room/v1/Room/get_status_info_by_uids"]
    },
    writes: feedWrites
  },
  /** The Luna player pages: video, /list/ and 番剧. */
  video: {
    reads: {
      [api]: [
        nav,
        "/x/web-interface/archive/relation",
        card,
        "/x/v3/fav/folder/created/list-all",
        // 相关推荐's publish times, a batch of archives at a time.
        "/x/v3/fav/resource/infos",
        // 进度条缩略图雪碧图与时间戳索引。
        "/x/player/videoshot",
        "/x/relation",
        "/x/relation/relations",
        "/x/relation/tags",
        "/x/relation/tag/user",
        ...replyReads,
        // 番剧: a whole season with its sections and the viewer's 追番 and progress;
        // its episodes' counts; the 新番时间表 for the next episode.
        "/pgc/view/web/season",
        "/pgc/view/web/ep/list",
        "/pgc/web/timeline"
      ],
      // The 高能进度条's counts, read without cookies.
      "bvc.bilivideo.com": ["/pbp/data"]
    },
    writes: {
      like: ["/x/web-interface/archive/like", "form", "body", 1],
      coin: ["/x/web-interface/coin/add", "form", "body", 1],
      triple: ["/x/web-interface/archive/like/triple", "form", "body", 1],
      fav: ["/x/v3/fav/resource/deal", "form", "body", 0],
      "fav-folder": ["/x/v3/fav/folder/add", "form", "body", 0],
      follow: ["/x/relation/modify", "form", "body", 0],
      "follow-tags": ["/x/relation/tags/addUsers", "form", "body", 0],
      watchlater: ["/x/v2/history/toview/add", "form", "body", 0],
      "season-fav": ["/x/v3/fav/season/fav", "form", "body", 0],
      "season-unfav": ["/x/v3/fav/season/unfav", "form", "body", 0],
      ...replyWrites,
      // The 番剧 page sends these with every field in the query string.
      "pgc-follow-add": ["/pgc/web/follow/add", "form", "query", 0],
      "pgc-follow-del": ["/pgc/web/follow/del", "form", "query", 0],
      "pgc-follow-status": ["/pgc/web/follow/status/update", "form", "query", 0],
      "pgc-triple": ["/pgc/season/episode/like/triple", "form", "query", 0]
    }
  },
  /** The drawn 观看历史 page: what Bilibili's own history page reads and sends. */
  history: {
    reads: { [api]: ["/x/web-interface/history/cursor", "/x/web-interface/history/search", "/x/v2/history/shadow"] },
    writes: {
      "history-delete": ["/x/v2/history/delete", "form", "body", 0],
      "history-clear": ["/x/v2/history/clear", "form", "body", 0],
      "history-pause": ["/x/v2/history/shadow/set", "form", "body", 0],
      watchlater: ["/x/v2/history/toview/add", "form", "body", 0]
    }
  },
  /** The IE6 header: what Bilibili's own header reads. */
  header: {
    reads: {
      [api]: [
        nav,
        "/x/web-interface/dynamic/entrance",
        "/x/web-interface/suggest",
        "/x/web-interface/history/cursor",
        "/x/v2/history/toview/web",
        "/x/v3/fav/folder/list4navigate",
        "/x/v3/fav/resource/list4navigate"
      ],
      "api.vc.bilibili.com": ["/link_setting/v1/link_setting/get", "/x/im/web/msgfeed/unread", "/session_svr/v1/session_svr/single_unread"]
    },
    writes: {}
  }
};
function allowedRead(permissions, value, message = "\u65E0\u6548\u7684\u53EA\u8BFB\u63A5\u53E3") {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new BiliReadError(message);
  }
  const paths = Object.prototype.hasOwnProperty.call(permissions.reads, url.hostname) ? permissions.reads[url.hostname] : [];
  if (url.protocol !== "https:" || url.port || url.username || url.password || !paths.includes(url.pathname)) throw new BiliReadError(message);
  return url.href;
}
var headerHeightVar = "--atelier-header-h";
function headerHeight() {
  const raw = document.documentElement.style.getPropertyValue(headerHeightVar), value = parseFloat(raw);
  return raw && Number.isFinite(value) && value >= 0 ? value : 64;
}
function headerScreenHeight() {
  return headerHeight() * (0, import_chunk_CMSEFQFQ.zoomOf)(document.body);
}
var headerBottomCss = `var(${headerHeightVar}, 64px)`;
var guestNightHint = "\u672A\u767B\u5F55\u65F6 B \u7AD9\u539F\u751F\u754C\u9762\u5237\u65B0\u540E\u4E0D\u4FDD\u7559\u591C\u95F4\u6A21\u5F0F";
var themeCssPattern = /\/(?:light|dark)((?:_[^/?#]*)?\.css(?:\?[^#]*)?)$/;
var fallbackMapId = "atelier-bili-theme-map";
var defaultMinModalMs = 250;
var defaultTimeoutMs = 4e3;
var dispatchingThemeChange = 0;
var inFlight = null;
var syncStarted = false;
function biliTheme() {
  return document.cookie.match(/(?:^|;\s*)theme_style=(dark|light)(?:;|$)/)?.[1] === "dark" ? "dark" : "light";
}
var biliLoggedIn = () => /(?:^|;\s*)DedeUserID=\d+/.test(document.cookie);
var isNightMode = () => (0, import_chunk_CMSEFQFQ.appearanceState)().dark;
function delay(ms) {
  if (ms <= 0) return Promise.resolve();
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}
function withTimeout(work, ms) {
  if (ms <= 0) return work;
  return new Promise((resolve) => {
    let settled = false;
    const finish = (value) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve(value);
    };
    const timer = window.setTimeout(() => finish(), ms);
    work.then((value) => finish(value), () => finish());
  });
}
function nextPaint() {
  const raf = typeof requestAnimationFrame === "function" ? requestAnimationFrame : (fn) => window.setTimeout(fn, 0);
  return new Promise((resolve) => {
    raf(() => {
      raf(() => resolve());
    });
  });
}
function waitStylesheet(link, apply, timeoutMs) {
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      link.removeEventListener("load", finish);
      link.removeEventListener("error", finish);
      resolve();
    };
    link.addEventListener("load", finish, { once: true });
    link.addEventListener("error", finish, { once: true });
    const timer = window.setTimeout(finish, timeoutMs);
    apply();
  });
}
function syncStylesheet(theme, timeoutMs) {
  const fallbackHref = `//s1.hdslb.com/bfs/seed/jinkela/short/bili-theme/${theme}_all.css`;
  const head = document.head || document.documentElement;
  const existing = document.getElementById("__css-map__");
  if (existing && existing.tagName === "LINK") {
    const link = existing;
    const currentHref = link.getAttribute("href") || link.href || "";
    if (themeCssPattern.test(currentHref)) {
      document.getElementById(fallbackMapId)?.remove();
      const nextHref = currentHref.replace(themeCssPattern, (_, suffix) => `/${theme}${suffix}`);
      if (nextHref === currentHref) return Promise.resolve();
      return waitStylesheet(link, () => {
        link.href = nextHref;
      }, timeoutMs);
    }
    let extra = document.getElementById(fallbackMapId);
    if (extra && extra.tagName === "LINK") {
      const currentExtra = extra.getAttribute("href") || extra.href || "";
      if (currentExtra.endsWith(`/${theme}_all.css`)) return Promise.resolve();
      return waitStylesheet(extra, () => {
        extra.href = fallbackHref;
      }, timeoutMs);
    }
    extra = Object.assign(document.createElement("link"), { id: fallbackMapId, rel: "stylesheet" });
    return waitStylesheet(extra, () => {
      extra.href = fallbackHref;
      head.append(extra);
    }, timeoutMs);
  }
  if (existing) {
    let extra = document.getElementById(fallbackMapId);
    if (extra && extra.tagName === "LINK") {
      const currentExtra = extra.getAttribute("href") || extra.href || "";
      if (currentExtra.endsWith(`/${theme}_all.css`)) return Promise.resolve();
      return waitStylesheet(extra, () => {
        extra.href = fallbackHref;
      }, timeoutMs);
    }
    extra = Object.assign(document.createElement("link"), { id: fallbackMapId, rel: "stylesheet" });
    return waitStylesheet(extra, () => {
      extra.href = fallbackHref;
      head.append(extra);
    }, timeoutMs);
  }
  const map = Object.assign(document.createElement("link"), { id: "__css-map__", rel: "stylesheet" });
  return waitStylesheet(map, () => {
    map.href = fallbackHref;
    head.insertBefore(map, head.firstChild);
  }, timeoutMs);
}
function setBiliTheme(theme, timeoutMs = defaultTimeoutMs) {
  document.cookie = "theme_style=; path=/; max-age=0";
  if (typeof location !== "undefined" && location.pathname && location.pathname !== "/") {
    document.cookie = `theme_style=; path=${location.pathname}; max-age=0`;
  }
  document.cookie = `theme_style=${theme}; domain=.bilibili.com; path=/; max-age=${365 * 86400}`;
  const sheetReady = syncStylesheet(theme, timeoutMs);
  const filter = document.getElementById("__css-map-filter__");
  if (filter) {
    const text = (filter.textContent ?? "").trim(), bare = text.replace(/^[/*]+|[*/]+$/g, "");
    if (theme === "dark") filter.textContent = bare;
    else if (!text.startsWith("/*")) filter.textContent = `/*${bare}*/`;
  }
  try {
    injectPageScript(`(${pageThemeSwitch.toString()})(${JSON.stringify(theme)});`);
  } catch {
  }
  document.documentElement.classList.toggle("bili_dark", theme === "dark");
  if (document.documentElement.hasAttribute("data-theme")) document.documentElement.setAttribute("data-theme", theme);
  if (document.body?.hasAttribute("data-theme")) document.body.setAttribute("data-theme", theme);
  dispatchingThemeChange++;
  try {
    document.dispatchEvent(new CustomEvent("biliThemeChange", { detail: { theme }, bubbles: true, cancelable: true }));
  } finally {
    dispatchingThemeChange--;
  }
  return sheetReady;
}
function switchNightMode(theme, options = {}) {
  if (inFlight) return inFlight;
  const showModal = options.modal !== false;
  const minDurationMs = options.minDurationMs ?? defaultMinModalMs;
  const timeoutMs = options.timeoutMs ?? defaultTimeoutMs;
  const task = (async () => {
    const modal = showModal ? openBlockingModal({
      title: "\u6B63\u5728\u5207\u6362\u5916\u89C2",
      message: theme === "dark" ? "\u6B63\u5728\u5207\u6362\u81F3\u591C\u95F4\u6A21\u5F0F\uFF0C\u8BF7\u7A0D\u5019\u2026" : "\u6B63\u5728\u5207\u6362\u81F3\u6D45\u8272\u6A21\u5F0F\uFF0C\u8BF7\u7A0D\u5019\u2026"
    }) : null;
    try {
      (0, import_chunk_CMSEFQFQ.saveUiPreferences)({ theme });
      const sheetReady = setBiliTheme(theme, timeoutMs);
      if (modal) {
        await withTimeout(
          Promise.all([sheetReady, (0, import_chunk_CMSEFQFQ.waitForAppearanceReady)(), nextPaint(), delay(minDurationMs)]),
          timeoutMs
        );
      } else {
        await withTimeout(sheetReady, timeoutMs);
      }
    } finally {
      if (inFlight === task) inFlight = null;
      modal?.close();
    }
  })();
  inFlight = task;
  return task;
}
function toggleBiliNight(options = {}) {
  const next = (0, import_chunk_CMSEFQFQ.appearanceState)().dark ? "light" : "dark";
  return switchNightMode(next, { modal: true, ...options });
}
function nativeMatches(theme) {
  const dark = theme === "dark";
  if (document.documentElement.classList.contains("bili_dark") !== dark) return false;
  if (biliLoggedIn() && biliTheme() !== theme) return false;
  if (!biliLoggedIn() && !dark && biliTheme() === "dark") return false;
  const map = document.getElementById("__css-map__");
  const targetPattern = new RegExp(`/${theme}(?:_[^/?#]*)?\\.css(?:\\?[^#]*)?$`);
  if (map && map.tagName === "LINK") {
    const href = map.getAttribute("href") || map.href || "";
    if (themeCssPattern.test(href)) {
      if (!targetPattern.test(href)) return false;
    } else {
      const extra = document.getElementById(fallbackMapId);
      const extraHref = extra?.getAttribute("href") || extra?.href || "";
      if (dark && !targetPattern.test(extraHref)) return false;
      if (!dark && extra && !targetPattern.test(extraHref)) return false;
    }
  } else {
    const extra = document.getElementById(fallbackMapId);
    const extraHref = extra?.getAttribute("href") || extra?.href || "";
    if (dark && !targetPattern.test(extraHref)) return false;
    if (!dark && extra && !targetPattern.test(extraHref)) return false;
  }
  return true;
}
function syncExplicitNativeTheme() {
  if (inFlight) return;
  const pref = (0, import_chunk_CMSEFQFQ.readUiPreferences)().theme;
  if (pref !== "light" && pref !== "dark") return;
  if (!nativeMatches(pref)) void setBiliTheme(pref);
}
function startBiliThemeSync() {
  if (syncStarted || typeof document === "undefined" || typeof window === "undefined") return;
  syncStarted = true;
  syncExplicitNativeTheme();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncExplicitNativeTheme, { once: true });
  }
  window.addEventListener(import_chunk_CMSEFQFQ.appearanceChanged, (event) => {
    if (event?.detail?.remote) syncExplicitNativeTheme();
  });
  document.addEventListener("biliThemeChange", (event) => {
    if (dispatchingThemeChange > 0 || inFlight) return;
    const external = event?.detail?.theme;
    if (external !== "light" && external !== "dark") return;
    const pref = (0, import_chunk_CMSEFQFQ.readUiPreferences)().theme;
    if ((pref === "light" || pref === "dark") && pref !== external) {
      (0, import_chunk_CMSEFQFQ.saveUiPreferences)({ theme: external });
    }
  });
}
function pageThemeSwitch(theme) {
  const app = document.getElementById("app")?.__vue__;
  if (typeof app?.themeSwitchHandler === "function") app.themeSwitchHandler(theme);
}
var pageModeChanged = "atelier-page-mode-changed";
var mode = null;
function registerPageMode(next) {
  mode = next;
  window.dispatchEvent(new Event(pageModeChanged));
}
var currentPageMode = () => mode;
var notifyPageModeChanged = () => window.dispatchEvent(new Event(pageModeChanged));
var strict = /^(?:1[0-9A-Za-z]{9}(?:-[1-9][0-9]*)?|(?:ep|ss)[1-9][0-9]*)$/;
var isViewedId = (value) => typeof value === "string" && strict.test(value);
var withoutBv = (value) => value.trim().replace(/^BV/i, "");
function parseViewedId(value) {
  if (typeof value !== "string") return null;
  const id = withoutBv(value);
  return strict.test(id) ? id : null;
}
function viewedIdFromBvid(bvid, part) {
  const body = String(bvid ?? "");
  return parseViewedId(part && Number.isSafeInteger(part) && part > 0 ? `${body}-${part}` : body) ?? "";
}
function viewedGroup(value) {
  const id = String(value ?? "");
  if (/^(ep|ss)[1-9][0-9]*$/.test(id)) return `${id.slice(0, 2)}${id.slice(-1)}`;
  if (id.length < 5) return "";
  if (id.startsWith("ep") || id.startsWith("ss")) return `${id.slice(0, 2)}${id.slice(-1)}`;
  if (id.length === 10 || id.length > 10 && id.indexOf("-") === 10) return id.charAt(1);
  return "";
}
function parseStoredViewedId(value) {
  const id = withoutBv(String(value || ""));
  return id && viewedGroup(id) ? id : null;
}
var alphabet = "FcwAPNKTMug3GV5Lj7EJnHpWsx4tb8haYeviqBz6rkCy12mUSDQX9RdoZf";
function bvidFromAid(aid) {
  if (!Number.isSafeInteger(aid) || aid <= 0 || aid >= 2 ** 51) return "";
  let rest = (BigInt(aid) | 1n << 51n) ^ 23442827791579n;
  const digits = [];
  for (let i = 0; i < 9; i++) {
    digits.unshift(alphabet[Number(rest % 58n)]);
    rest /= 58n;
  }
  [digits[0], digits[6]] = [digits[6], digits[0]];
  [digits[1], digits[4]] = [digits[4], digits[1]];
  return "BV1" + digits.join("");
}
var bvidPattern = /^BV1[0-9A-Za-z]{9}$/i;
var isBvid = (value) => typeof value === "string" && bvidPattern.test(value);
function viewedIdFromHref(href) {
  if (!href) return "";
  let url;
  try {
    url = new URL(href, location.href);
  } catch {
    return "";
  }
  const host = url.hostname;
  if (host === "b23.tv") {
    const code = url.pathname.split("/")[1];
    return isBvid(code) ? viewedIdFromBvid(code) : "";
  }
  if (!/(^|\.)bilibili\.com$/.test(host)) return "";
  const [, section, value = ""] = url.pathname.split("/");
  if (section === "video") {
    if (isBvid(value)) return viewedIdFromBvid(value);
    const av = /^av(\d+)$/i.exec(value);
    return av ? viewedIdFromBvid(bvidFromAid(Number(av[1]))) : "";
  }
  if (section === "list") {
    const bvid = url.searchParams.get("bvid");
    return isBvid(bvid) ? viewedIdFromBvid(bvid) : "";
  }
  if (section === "bangumi") {
    const episode = /^\/bangumi\/play\/((?:ep|ss)[1-9]\d*)\/?$/.exec(url.pathname);
    return episode ? episode[1] : "";
  }
  return "";
}
var viewedKey = (id) => `v:${id}`;
var uidKey = (uid) => `u:${String(uid).trim()}`;
var nameKey = (name) => `n:${String(name).trim().toLowerCase()}`;
function validKey(key) {
  const value = key.slice(2);
  if (key.startsWith("v:")) return isViewedId(value);
  if (key.startsWith("u:")) return /^[1-9][0-9]*$/.test(value) && Number.isSafeInteger(Number(value));
  return key.startsWith("n:") && value.length > 0 && value === value.trim().toLowerCase();
}
var sameKeys = (a, b) => a.size === b.size && [...a].every((key) => b.has(key));
function groupViewedItems(values) {
  const groups = {};
  const seen = /* @__PURE__ */ new Set();
  for (const value of values) {
    const id = parseStoredViewedId(value);
    if (!id || seen.has(id)) {
      continue;
    }
    seen.add(id);
    const groupId = viewedGroup(id);
    if (!groups[groupId]) {
      groups[groupId] = [];
    }
    groups[groupId].push(id);
  }
  return groups;
}
function flattenViewedGroups(groups) {
  const items = [];
  const seen = /* @__PURE__ */ new Set();
  for (const value of Object.values(groups)) {
    if (!Array.isArray(value)) {
      continue;
    }
    for (const item of value) {
      const id = parseStoredViewedId(item);
      if (!id || seen.has(id)) {
        continue;
      }
      seen.add(id);
      items.push(id);
    }
  }
  return items;
}
function viewedGroupStorageKey(groupId) {
  return `BiliViewed_${groupId}`;
}
function listViewedGroupKeys() {
  if (typeof GM_listValues !== "function") {
    return [];
  }
  return GM_listValues().filter((key) => String(key).startsWith("BiliViewed_"));
}
function readViewedGroup(groupId, fallback = null) {
  return GM_getValue(viewedGroupStorageKey(groupId), fallback);
}
var journal;
var keysOf = (values) => new Set((Array.isArray(values) ? values : []).map(String).filter(isViewedId).map(viewedKey));
function writeViewedGroup(groupId, values) {
  journal?.(keysOf(readViewedGroup(groupId, [])), keysOf(values));
  GM_setValue(viewedGroupStorageKey(groupId), values);
}
function putGroups(groups, mode2) {
  if (mode2 === "overwrite") for (const key of listViewedGroupKeys()) GM_deleteValue(key);
  for (const [groupId, values] of Object.entries(groups)) GM_setValue(viewedGroupStorageKey(groupId), values);
}
function readViewedStorage() {
  const groups = {};
  for (const key of listViewedGroupKeys()) {
    const groupId = String(key).slice("BiliViewed_".length);
    groups[groupId] = flattenViewedGroups({ [groupId]: readViewedGroup(groupId, []) });
  }
  return { items: flattenViewedGroups(groups), groups };
}
function writeViewedStorage(snapshot, mode2) {
  const incomingItems = snapshot.items?.length ? snapshot.items : snapshot.groups ? flattenViewedGroups(snapshot.groups) : [];
  const currentItems = mode2 === "append" ? readViewedStorage().items : [];
  const groups = groupViewedItems(currentItems.concat(incomingItems));
  journal?.(keysOf(readViewedStorage().items), keysOf(flattenViewedGroups(groups)));
  putGroups(groups, mode2);
  return { items: flattenViewedGroups(groups), groups };
}
var viewedSyncStore = {
  keys: () => keysOf(readViewedStorage().items),
  applySync(desired) {
    const wanted = new Set([...desired].filter((key) => key.startsWith("v:")));
    if (sameKeys(wanted, viewedSyncStore.keys())) return false;
    const unsyncable = readViewedStorage().items.filter((id) => !isViewedId(id));
    putGroups(groupViewedItems([...unsyncable, ...[...wanted].map((key) => key.slice(2))]), "overwrite");
    return true;
  },
  setJournal(next) {
    journal = next;
  }
};
function isLegacyViewedExport(value) {
  return !!value && typeof value === "object" && Object.keys(value).some((key) => key.startsWith("BiliViewed_"));
}
function normalizeLegacyViewedExport(value) {
  const groups = {};
  for (const [key, items] of Object.entries(value)) {
    if (!key.startsWith("BiliViewed_") || !Array.isArray(items)) {
      continue;
    }
    const groupId = key.slice("BiliViewed_".length);
    groups[groupId] = flattenViewedGroups({ [groupId]: items });
  }
  return { items: flattenViewedGroups(groups), groups };
}
function element(tag, className = "", text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}
function icon(src, size = 28) {
  const image = element("img");
  image.alt = "";
  image.width = image.height = size;
  return (0, import_chunk_CMSEFQFQ.bindSkinIcon)(image, src);
}
function button(text, action, className = "luna-button") {
  const node = element("button", className, text);
  node.type = "button";
  node.addEventListener("click", () => {
    (0, import_chunk_CMSEFQFQ.sound)("click");
    action();
  });
  return node;
}
function downloadJson(value, fileName) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(value, null, 2)], { type: "application/json;charset=utf-8" }));
  const link = element("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
var historyChangedEvent = "bili-atelier-block-history-changed";
var historyStorageKey = "BiliAtelier_BlockHistory";
var historyLimit = 200;
function summarizeBlockedItem(item) {
  return item.title || item.content || item.liveTitle || item.name || item.bv || item.roomId || item.partition || "\u672A\u77E5\u5185\u5BB9";
}
function detailBlockedItem(item) {
  const parts = [];
  if (item.name) {
    parts.push(`\u7528\u6237\uFF1A${item.name}`);
  }
  if (item.uid !== void 0) {
    parts.push(`UID\uFF1A${item.uid}`);
  }
  if (item.bv) {
    parts.push(`BV\uFF1A${item.bv}`);
  }
  if (item.roomId) {
    parts.push(`\u76F4\u64AD\u95F4\uFF1A${item.roomId}`);
  }
  return parts.join(" / ");
}
function readBlockHistory() {
  const value = GM_getValue(historyStorageKey, []);
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((entry) => entry && typeof entry === "object" && typeof entry.id === "string").slice(0, historyLimit);
}
function writeBlockHistory(history) {
  GM_setValue(historyStorageKey, history.slice(0, historyLimit));
}
function notifyBlockHistoryChanged() {
  document.dispatchEvent(new CustomEvent(historyChangedEvent));
}
function decisionRuleReferences(decision) {
  if (decision.linkedRules?.length) {
    return decision.linkedRules;
  }
  if (decision.ruleKey && decision.ruleValue !== void 0) {
    return [{ key: decision.ruleKey, value: decision.ruleValue }];
  }
  return [];
}
function ruleIdentity(rules) {
  return rules.map((rule) => `${rule.key}=${String(rule.value)}`).sort().join("&");
}
function createHistoryId(item, decision) {
  const identity = ruleIdentity(decisionRuleReferences(decision));
  if (identity) {
    return [item.kind, identity].join("|");
  }
  return [
    item.kind,
    decision.ruleKey || decision.type,
    String(decision.ruleValue ?? decision.matching)
  ].join("|");
}
function entryRuleReferences(entry) {
  if (entry.linkedRules?.length) {
    return entry.linkedRules;
  }
  if (entry.ruleKey && entry.ruleValue !== void 0) {
    return [{ key: entry.ruleKey, value: entry.ruleValue }];
  }
  return [];
}
function entryMatchesRule(entry, ruleKey, normalizedValue) {
  return entryRuleReferences(entry).some((rule) => {
    return rule.key === ruleKey && String(rule.value) === normalizedValue;
  });
}
function isDuplicateHistoryEntry(entry, kind, id, rules) {
  if (entry.id === id) {
    return true;
  }
  if (entry.kind !== kind || rules.length === 0) {
    return false;
  }
  const existingRules = entryRuleReferences(entry);
  return existingRules.some((existingRule) => {
    return rules.some((rule) => existingRule.key === rule.key && String(existingRule.value) === String(rule.value));
  });
}
function recordBlockHistory(item, decision) {
  const id = createHistoryId(item, decision);
  const history = readBlockHistory();
  const rules = decisionRuleReferences(decision);
  if (history.some((entry2) => isDuplicateHistoryEntry(entry2, item.kind, id, rules))) {
    return;
  }
  const entry = {
    id,
    timestamp: Date.now(),
    kind: item.kind,
    type: decision.type,
    matching: decision.matching,
    ruleKey: decision.ruleKey,
    ruleValue: decision.ruleValue,
    linkedRules: decision.linkedRules,
    uid: item.uid,
    name: item.name,
    title: item.title?.slice(0, 160),
    content: item.content?.slice(0, 220),
    bv: item.bv,
    liveTitle: item.liveTitle?.slice(0, 160),
    roomId: item.roomId,
    partition: item.partition,
    summary: summarizeBlockedItem(item).slice(0, 140),
    detail: detailBlockedItem(item),
    url: location.href
  };
  writeBlockHistory([entry, ...history]);
  notifyBlockHistoryChanged();
}
function removeHistoryByRules(rules) {
  writeBlockHistory(readBlockHistory().filter((entry) => {
    return !rules.some((rule) => entryMatchesRule(entry, rule.key, String(rule.value)));
  }));
}
var lunaHeaderAttribute = "data-luna-header";
var on = `html[${lunaHeaderAttribute}]`;
var lunaHeaderHideCss = `
${on} :is(#biliMainHeader,#bili-header-container){height:var(${headerHeightVar},88px)!important;min-height:0!important}
${on} :is(#biliMainHeader,#bili-header-container) .bili-header{visibility:hidden!important}
`;
function prepareLunaHeader() {
  document.documentElement.setAttribute(lunaHeaderAttribute, "");
  if (document.getElementById("atelier-header-hide")) return;
  const style = document.createElement("style");
  style.id = "atelier-header-hide";
  style.textContent = lunaHeaderHideCss;
  (document.head || document.documentElement).append(style);
}
  },
  "./core-core-config.js"(require, module, exports) {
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
  blockedVisibilityChangedEvent: () => blockedVisibilityChangedEvent,
  closeMenu: () => closeMenu,
  concealCss: () => concealCss,
  concealedElements: () => concealedElements,
  config: () => config,
  debugLog: () => debugLog,
  ensurePageControls: () => ensurePageControls,
  forgetDetached: () => forgetDetached,
  hideElement: () => hideElement,
  hideRawElement: () => hideRawElement,
  isHiddenElement: () => isHiddenElement,
  isShowingBlocked: () => isShowingBlocked,
  isViewedVideo: () => isViewedVideo,
  openMenu: () => openMenu,
  placeVideoUpAction: () => placeVideoUpAction,
  restoreElement: () => restoreElement,
  setViewedVideo: () => setViewedVideo,
  setViewedVideos: () => setViewedVideos,
  styleAtelierAction: () => styleAtelierAction,
  toggleBlockedVisibility: () => toggleBlockedVisibility,
  toggleViewedVideo: () => toggleViewedVideo,
  viewedLookup: () => viewedLookup,
  viewedMarksChanged: () => viewedMarksChanged,
  warnLog: () => warnLog
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
var config = {
  viewedMarker: {
    enabled: true
  },
  commentLocation: {
    enabled: true,
    videoPageHeaderGate: true,
    videoPageHeaderGateTimeoutMs: 3e3
  },
  blocker: {
    enabled: true
  },
  debug: false
};
function debugLog(...args) {
  if (config.debug) {
    console.debug("[BiliToolkit]", ...args);
  }
}
function warnLog(...args) {
  console.warn("[BiliToolkit]", ...args);
}
var viewedMarksChanged = "atelier-viewed-marks-changed";
var groupOf = (id) => (0, import_chunk_AKDU5LI7.isViewedId)(id) ? (0, import_chunk_AKDU5LI7.viewedGroup)(id) : "";
function viewedLookup() {
  const groups = /* @__PURE__ */ new Map();
  return (id) => {
    const group = groupOf(id);
    if (!group) return false;
    let set = groups.get(group);
    if (!set) {
      const values = (0, import_chunk_AKDU5LI7.readViewedGroup)(group, []);
      set = new Set(Array.isArray(values) ? values.map(String) : []);
      groups.set(group, set);
    }
    return set.has(id);
  };
}
var isViewedVideo = (id) => viewedLookup()(id);
function setViewedVideos(ids, viewed) {
  const byGroup = /* @__PURE__ */ new Map();
  const seen = /* @__PURE__ */ new Set();
  for (const id of ids) {
    if (seen.has(id)) continue;
    const group = groupOf(id);
    if (!group) continue;
    seen.add(id);
    let list = byGroup.get(group);
    if (!list) {
      list = [];
      byGroup.set(group, list);
    }
    list.push(id);
  }
  const changedIds = [];
  for (const [group, groupIds] of byGroup) {
    const stored = (0, import_chunk_AKDU5LI7.readViewedGroup)(group, null), values = Array.isArray(stored) ? stored.map(String) : [];
    const present = new Set(values);
    if (viewed) {
      const added = groupIds.filter((id) => !present.has(id));
      if (!added.length) continue;
      (0, import_chunk_AKDU5LI7.writeViewedGroup)(group, [...added.slice().reverse(), ...values]);
      changedIds.push(...added);
    } else {
      const removed = groupIds.filter((id) => present.has(id));
      if (!removed.length) continue;
      const drop = new Set(removed);
      (0, import_chunk_AKDU5LI7.writeViewedGroup)(group, values.filter((value) => !drop.has(value)));
      changedIds.push(...removed);
    }
  }
  if (!changedIds.length) return 0;
  window.dispatchEvent(new CustomEvent(viewedMarksChanged, { detail: { ids: changedIds, viewed } }));
  return changedIds.length;
}
function setViewedVideo(id, viewed) {
  const group = groupOf(id);
  if (!group) return false;
  const stored = (0, import_chunk_AKDU5LI7.readViewedGroup)(group, null), values = Array.isArray(stored) ? stored.map(String) : [];
  const present = values.includes(id);
  if (present === viewed) return false;
  (0, import_chunk_AKDU5LI7.writeViewedGroup)(group, viewed ? [id, ...values] : values.filter((value) => value !== id));
  window.dispatchEvent(new CustomEvent(viewedMarksChanged, { detail: { id, viewed } }));
  return true;
}
function toggleViewedVideo(id) {
  const viewed = !isViewedVideo(id), changed = setViewedVideo(id, viewed);
  (0, import_chunk_CMSEFQFQ.showInfoLog)((viewed ? "\u5DF2\u6807\u8BB0\u5DF2\u770B\uFF1A" : "\u5DF2\u6807\u8BB0\u672A\u770B\uFF1A") + id, "success");
  (0, import_chunk_CMSEFQFQ.sound)("click");
  return viewed;
}
var clearMenuEvents;
var openMenuHost = null;
var openMenuAnchor = null;
function closeMenu() {
  clearMenuEvents?.();
  clearMenuEvents = void 0;
  openMenuHost?.remove();
  openMenuHost = null;
  openMenuAnchor?.removeAttribute("data-menu-open");
  openMenuAnchor?.setAttribute("aria-expanded", "false");
  openMenuAnchor = null;
}
function swallowClick(target) {
  const swallow = (event) => {
    event.stopImmediatePropagation();
    event.preventDefault();
    done();
  };
  const done = () => {
    target.removeEventListener("click", swallow, true);
    window.clearTimeout(timer);
  };
  target.addEventListener("click", swallow, true);
  const timer = window.setTimeout(done, 600);
}
function openMenu(items, at) {
  closeMenu();
  (0, import_chunk_CMSEFQFQ.ensureLunaTheme)();
  const anchor = at instanceof HTMLElement ? at : null;
  if (anchor) {
    openMenuAnchor = anchor;
    anchor.setAttribute("data-menu-open", "");
    anchor.setAttribute("aria-expanded", "true");
  }
  const host = (0, import_chunk_AKDU5LI7.element)("div", "vl-menu-host");
  host.setAttribute("data-bili-blocker-ui", "true");
  const menu = host.appendChild((0, import_chunk_AKDU5LI7.element)("div", "xp-menu vl-menu"));
  menu.setAttribute("role", "menu");
  const buttons = [];
  for (const item of items) {
    if (item === "separator") {
      menu.append((0, import_chunk_AKDU5LI7.element)("div", "xp-menu-separator"));
      continue;
    }
    const button = menu.appendChild((0, import_chunk_AKDU5LI7.element)("button", "xp-menu-item"));
    button.type = "button";
    button.setAttribute("role", item.checked === void 0 ? "menuitem" : item.radio ? "menuitemradio" : "menuitemcheckbox");
    if (item.checked !== void 0) button.setAttribute("aria-checked", String(item.checked));
    button.append((0, import_chunk_AKDU5LI7.element)("span", "vl-menu-check", item.checked ? item.radio ? "\u2022" : "\u2713" : ""), (0, import_chunk_AKDU5LI7.element)("span", item.bold ? "vl-menu-default" : "", item.label));
    button.disabled = !!item.disabled;
    if (item.title) button.title = item.title;
    button.addEventListener("click", () => {
      closeMenu();
      (0, import_chunk_CMSEFQFQ.sound)("click");
      item.action?.();
    });
    buttons.push(button);
  }
  (document.fullscreenElement ?? document.body).append(host);
  openMenuHost = host;
  const releasePixels = (0, import_chunk_CMSEFQFQ.observeCrispText)(menu);
  const rect = anchor?.getBoundingClientRect(), point = rect ? { x: rect.left, y: rect.bottom } : at;
  const width = (0, import_chunk_CMSEFQFQ.screenWidth)(menu), height = (0, import_chunk_CMSEFQFQ.screenHeight)(menu);
  const across = document.documentElement.clientWidth || innerWidth, down = document.documentElement.clientHeight || innerHeight;
  (0, import_chunk_CMSEFQFQ.placeFixed)(menu, { left: Math.max(2, Math.min(point.x, across - width - 2)), top: point.y + height > down - 2 ? Math.max(2, (rect ? rect.top : point.y) - height) : point.y });
  (0, import_chunk_CMSEFQFQ.sound)("menu");
  const close = (event) => {
    if (event.type === "pointerdown" && host.contains(event.target)) return;
    if (event.type === "pointerdown" && anchor?.contains(event.target)) swallowClick(anchor);
    closeMenu();
  };
  const key = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const live = buttons.filter((button) => !button.disabled), index = live.indexOf(document.activeElement);
      live[(index + (event.key === "ArrowUp" ? -1 : 1) + live.length) % live.length]?.focus();
    }
  };
  const stop = () => {
    releasePixels();
    document.removeEventListener("pointerdown", close, true);
    window.removeEventListener("scroll", close, true);
    window.removeEventListener("resize", close);
    document.removeEventListener("keydown", key, true);
  };
  clearMenuEvents = stop;
  window.setTimeout(() => {
    if (openMenuHost !== host) return;
    document.addEventListener("pointerdown", close, true);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    document.addEventListener("keydown", key, true);
  }, 0);
  buttons.find((button) => !button.disabled)?.focus({ preventScroll: true });
}
var roots = /* @__PURE__ */ new WeakSet();
var WeakRefCtor = globalThis.WeakRef;
var shadowStyles = /* @__PURE__ */ new Set();
var listening = false;
function syncShadowStyles() {
  const css = (0, import_chunk_CMSEFQFQ.currentControlCss)();
  for (const ref of shadowStyles) {
    const style = ref.deref();
    if (!style) {
      shadowStyles.delete(ref);
      continue;
    }
    if (style.textContent !== css) style.textContent = css;
  }
}
function ensurePageControls(root = document) {
  (0, import_chunk_CMSEFQFQ.ensureLunaTheme)();
  if (!listening) {
    listening = true;
    window.addEventListener(import_chunk_CMSEFQFQ.skinDriverChanged, syncShadowStyles);
  }
  if (root instanceof ShadowRoot && !root.querySelector("style[data-atelier-page-controls]")) {
    const style = document.createElement("style");
    style.setAttribute("data-atelier-page-controls", "");
    style.textContent = (0, import_chunk_CMSEFQFQ.currentControlCss)();
    root.append(style);
    shadowStyles.add(WeakRefCtor ? new WeakRefCtor(style) : { deref: () => style });
  }
  if (roots.has(root)) return;
  roots.add(root);
  (0, import_chunk_CMSEFQFQ.observeCrispText)(root instanceof Document ? root.documentElement : root, ".atelier-control");
}
function styleAtelierAction(button) {
  button.classList.add("atelier-control");
  const root = button.getRootNode();
  ensurePageControls(root instanceof ShadowRoot ? root : document);
}
function placeVideoUpAction(root, button, kind) {
  const container = root instanceof HTMLElement ? root : root instanceof ShadowRoot ? root.host : null;
  if (!container?.matches(".up-panel-container")) return false;
  const message = root.querySelector('.message,a[href*="message.bilibili.com"]');
  if (!message) return false;
  const block = root.querySelector(".bili-blocker-profile-action");
  const anchor = kind === "follow" && block?.parentElement === message.parentElement && message.nextElementSibling === block ? block : message;
  if (anchor.nextElementSibling !== button) anchor.insertAdjacentElement("afterend", button);
  button.style.margin = "0 0 0 8px";
  button.style.flex = "0 0 auto";
  if (kind === "block") {
    const follow = root.querySelector(".atelier-local-follow-action");
    if (follow && button.nextElementSibling !== follow) button.insertAdjacentElement("afterend", follow);
  }
  return true;
}
var showingBlocked = false;
var blockedVisibilityChangedEvent = "atelier-blocked-visibility-changed";
function isShowingBlocked() {
  return showingBlocked;
}
function toggleBlockedVisibility() {
  showingBlocked = !showingBlocked;
  document.documentElement.toggleAttribute("data-atelier-show-blocked", showingBlocked);
  for (const el of hiddenElements) {
    if (el.isConnected) applyBlockedVisibility(el);
    else hiddenElements.delete(el);
  }
  window.dispatchEvent(new Event(blockedVisibilityChangedEvent));
}
var hiddenAttribute = "data-bili-blocker-hidden";
var previousDisplayAttribute = "data-bili-blocker-previous-display";
var previousDisplayPriorityAttribute = "data-bili-blocker-previous-display-priority";
var hiddenElements = /* @__PURE__ */ new Set();
var concealCss = `[${hiddenAttribute}="true"]:not([data-bili-blocker-revealed]){display:none!important}
[data-bili-blocker-revealed]{outline:1px dashed #a33024;outline-offset:-1px}`;
var isHiddenElement = (el) => el.getAttribute(hiddenAttribute) === "true";
var concealedElements = () => hiddenElements;
function forgetDetached() {
  for (const el of hiddenElements) if (!el.isConnected) hiddenElements.delete(el);
}
function hideRawElement(el, decision) {
  const newlyHidden = el.getAttribute(hiddenAttribute) !== "true";
  if (newlyHidden) {
    el.setAttribute(previousDisplayAttribute, el.style.getPropertyValue("display") || "");
    el.setAttribute(previousDisplayPriorityAttribute, el.style.getPropertyPriority("display") || "");
  }
  el.setAttribute(hiddenAttribute, "true");
  hiddenElements.add(el);
  applyBlockedVisibility(el);
  el.title = `Bili Atelier \u5DF2\u5C4F\u853D\uFF1A${decision.type} ${decision.matching}`;
  return newlyHidden;
}
function applyBlockedVisibility(el) {
  el.toggleAttribute("data-bili-blocker-revealed", isShowingBlocked());
  if (isShowingBlocked()) {
    el.style.removeProperty("display");
    const previous = el.getAttribute(previousDisplayAttribute);
    if (previous) el.style.setProperty("display", previous, el.getAttribute(previousDisplayPriorityAttribute) || "");
  } else el.style.setProperty("display", "none", "important");
}
function hideElement(item, decision) {
  const newlyHidden = hideRawElement(item.el, decision);
  if (newlyHidden && decision.ruleKey) {
    (0, import_chunk_AKDU5LI7.recordBlockHistory)(item, decision);
  }
  debugLog("blocked", item.kind, decision, item);
}
function restoreElement(item) {
  const el = item.el;
  if (el.getAttribute(hiddenAttribute) !== "true") {
    return;
  }
  const previousDisplay = el.getAttribute(previousDisplayAttribute) || "";
  const previousDisplayPriority = el.getAttribute(previousDisplayPriorityAttribute) || "";
  el.removeAttribute(hiddenAttribute);
  hiddenElements.delete(el);
  el.removeAttribute("data-bili-blocker-revealed");
  el.removeAttribute(previousDisplayAttribute);
  el.removeAttribute(previousDisplayPriorityAttribute);
  el.style.removeProperty("display");
  if (previousDisplay) {
    el.style.setProperty("display", previousDisplay, previousDisplayPriority);
  }
}
  },
  "./core-core-data-package.js"(require, module, exports) {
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
  DEFAULT_PULL_INTERVAL_MINUTES: () => DEFAULT_PULL_INTERVAL_MINUTES,
  PULL_INTERVAL_OPTIONS: () => PULL_INTERVAL_OPTIONS,
  applyBackupSnapshotToPc: () => applyBackupSnapshotToPc,
  backupSchema: () => backupSchema,
  buildPcBackupSnapshot: () => buildPcBackupSnapshot,
  createCloudBackupNow: () => createCloudBackupNow,
  downloadBackup: () => downloadBackup,
  downloadCloudBackup: () => downloadCloudBackup,
  downloadFullLocalBackup: () => downloadFullLocalBackup,
  downloadLocalFollowBackup: () => downloadLocalFollowBackup,
  exportAtelierDataPackage: () => exportAtelierDataPackage,
  exportViewedDataPackage: () => exportViewedDataPackage,
  fetchCloudBackups: () => fetchCloudBackups,
  getConfig: () => getConfig,
  getPullIntervalMinutes: () => getPullIntervalMinutes,
  importAtelierDataInput: () => importAtelierDataInput,
  parseBackupSnapshot: () => parseBackupSnapshot,
  parseConfig: () => parseConfig,
  paused: () => paused,
  restoreFromCloudBackup: () => restoreFromCloudBackup,
  saveConfig: () => saveConfig,
  setPaused: () => setPaused,
  setPullIntervalMinutes: () => setPullIntervalMinutes,
  startSync: () => startSync,
  status: () => status,
  syncAlertEvent: () => syncAlertEvent,
  synchronize: () => synchronize,
  testConnection: () => testConnection
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_GUINEFIU = require("./core-blocker-content-editor.js");
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var backupSchema = "bili-atelier-backup";
var backupVersion = 1;
var DAILY_BACKUP_RETENTION = 30;
var MANUAL_BACKUP_RETENTION = 10;
var backupFilePattern = /^(pc|android)-(?:(\d{4}-\d{2}-\d{2})|(manual|pre-restore)-(\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}Z)-[0-9a-f]{8})\.json$/;
function parseBackupFilename(name) {
  const m = backupFilePattern.exec(name);
  if (!m) return null;
  const platform = m[1];
  if (m[2]) return { platform, kind: "daily", stamp: m[2] };
  return { platform, kind: m[3], stamp: m[4] };
}
function formatUtcDate(date = /* @__PURE__ */ new Date()) {
  return date.toISOString().slice(0, 10);
}
function formatBackupFilename(platform, kind, now = /* @__PURE__ */ new Date(), randomHex) {
  if (kind === "daily") return `${platform}-${formatUtcDate(now)}.json`;
  const stamp = now.toISOString().slice(0, 19).replace(/:/g, "-") + "Z";
  const suffix = (randomHex || crypto.randomUUID().replace(/-/g, "").slice(0, 8)).toLowerCase();
  return `${platform}-${kind}-${stamp}-${suffix}.json`;
}
function canonicalJson(value) {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  const keys = Object.keys(value).filter((k) => value[k] !== void 0).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(",")}}`;
}
async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function readPcPreferences() {
  if (typeof GM_getValue !== "function") return {};
  const prefs = {};
  const ui = GM_getValue("BiliAtelier_UI", null);
  if (ui && typeof ui === "object" && !Array.isArray(ui)) prefs.ui = ui;
  const iface = GM_getValue("BiliAtelier_Interface", null);
  if (iface && typeof iface === "object" && !Array.isArray(iface)) prefs.interface = iface;
  const sounds = GM_getValue("AtelierSounds_preferences", null);
  if (sounds && typeof sounds === "object" && !Array.isArray(sounds)) prefs.sounds = sounds;
  const videoLuna = GM_getValue("BiliAtelier_VideoLuna", null);
  if (videoLuna && typeof videoLuna === "object" && typeof videoLuna.enabled === "boolean") prefs.videoLuna = videoLuna.enabled;
  const videoCover = GM_getValue("BiliAtelier_VideoCover", null);
  if (videoCover && typeof videoCover === "object" && typeof videoCover.enabled === "boolean") prefs.videoCover = videoCover.enabled;
  const videoInfoRight = GM_getValue("BiliAtelier_VideoInfoRight", null);
  if (videoInfoRight && typeof videoInfoRight === "object" && typeof videoInfoRight.enabled === "boolean") prefs.videoInfoRight = videoInfoRight.enabled;
  const spaceLuna = GM_getValue("BiliAtelier_SpaceLuna", null);
  if (typeof spaceLuna === "boolean") prefs.spaceLuna = spaceLuna;
  const spaceView = GM_getValue("BiliAtelier_SpaceUploadView", null);
  if (spaceView === "grid" || spaceView === "list") prefs.spaceUploadView = spaceView;
  const spaceCols = GM_getValue("BiliAtelier_SpaceMaxCols", null);
  if (typeof spaceCols === "number" && Number.isInteger(spaceCols) && spaceCols >= 2 && spaceCols <= 8) prefs.spaceMaxCols = spaceCols;
  const historyLuna = GM_getValue("BiliAtelier_HistoryLuna", null);
  if (historyLuna && typeof historyLuna === "object" && typeof historyLuna.enabled === "boolean") prefs.historyLuna = historyLuna.enabled;
  const pixelScale = GM_getValue("BiliAtelier_PixelScale", null);
  if (pixelScale && typeof pixelScale === "object" && !Array.isArray(pixelScale)) prefs.pixelScale = pixelScale;
  const pullInterval = GM_getValue("AtelierSync_pullIntervalMinutes", null);
  if (typeof pullInterval === "number" && Number.isInteger(pullInterval) && pullInterval >= 1 && pullInterval <= 1440) {
    prefs.syncPullIntervalMinutes = pullInterval;
  }
  return prefs;
}
function applyPcPreferences(prefs) {
  if (!prefs || typeof GM_setValue !== "function") return;
  const emit = (name) => {
    try {
      window.dispatchEvent(new Event(name));
    } catch {
    }
  };
  if (prefs.ui && typeof prefs.ui === "object" && !Array.isArray(prefs.ui)) {
    GM_setValue("BiliAtelier_UI", prefs.ui);
    emit("atelier-appearance-changed");
  }
  if (prefs.interface && typeof prefs.interface === "object" && !Array.isArray(prefs.interface)) {
    GM_setValue("BiliAtelier_Interface", prefs.interface);
    emit("atelier-interface-changed");
  }
  if (prefs.sounds && typeof prefs.sounds === "object" && !Array.isArray(prefs.sounds)) {
    GM_setValue("AtelierSounds_preferences", prefs.sounds);
    emit("atelier-sound-preferences-changed");
  }
  if (typeof prefs.videoLuna === "boolean") GM_setValue("BiliAtelier_VideoLuna", { enabled: prefs.videoLuna });
  if (typeof prefs.videoCover === "boolean") {
    GM_setValue("BiliAtelier_VideoCover", { enabled: prefs.videoCover });
    emit("atelier-video-cover-changed");
  }
  if (typeof prefs.videoInfoRight === "boolean") {
    GM_setValue("BiliAtelier_VideoInfoRight", { enabled: prefs.videoInfoRight });
    emit("atelier-video-info-right-changed");
  }
  if (typeof prefs.spaceLuna === "boolean") GM_setValue("BiliAtelier_SpaceLuna", prefs.spaceLuna);
  if (prefs.spaceUploadView === "grid" || prefs.spaceUploadView === "list") GM_setValue("BiliAtelier_SpaceUploadView", prefs.spaceUploadView);
  if (typeof prefs.spaceMaxCols === "number" && Number.isInteger(prefs.spaceMaxCols) && prefs.spaceMaxCols >= 2 && prefs.spaceMaxCols <= 8) {
    GM_setValue("BiliAtelier_SpaceMaxCols", prefs.spaceMaxCols);
  }
  if (typeof prefs.historyLuna === "boolean") GM_setValue("BiliAtelier_HistoryLuna", { enabled: prefs.historyLuna });
  if (prefs.pixelScale && typeof prefs.pixelScale === "object" && !Array.isArray(prefs.pixelScale)) {
    GM_setValue("BiliAtelier_PixelScale", prefs.pixelScale);
    emit("atelier-pixel-scale-changed");
  }
  if (typeof prefs.syncPullIntervalMinutes === "number" && Number.isInteger(prefs.syncPullIntervalMinutes) && prefs.syncPullIntervalMinutes >= 1 && prefs.syncPullIntervalMinutes <= 1440) {
    GM_setValue("AtelierSync_pullIntervalMinutes", prefs.syncPullIntervalMinutes);
    emit("atelier-sync-status");
  }
}
async function buildPcBackupSnapshot(kind, now = /* @__PURE__ */ new Date()) {
  const lf = (0, import_chunk_GUINEFIU.localFollowSnapshot)();
  const data = {
    viewed: (0, import_chunk_AKDU5LI7.readViewedStorage)(),
    blocker: { rules: (0, import_chunk_GUINEFIU.exportNonEmptyRuleSnapshot)() },
    localFollowing: {
      accounts: lf.accounts.map(({ uid, name, face, addedAt, groupIds }) => ({ uid, name, face, addedAt, groupIds: [...groupIds] })),
      groups: lf.groups.map((g) => g.icon !== void 0 ? { id: g.id, name: g.name, icon: g.icon } : { id: g.id, name: g.name })
    },
    pcPreferences: readPcPreferences()
  };
  const contentHash = await sha256Hex(canonicalJson(data));
  return {
    schema: backupSchema,
    version: backupVersion,
    platform: "pc",
    kind,
    createdAt: now.toISOString(),
    contentHash,
    data
  };
}
function parseBackupSnapshot(input) {
  const raw = input;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("\u5907\u4EFD\u5185\u5BB9\u5FC5\u987B\u662F JSON \u5BF9\u8C61");
  if (raw.schema !== backupSchema || raw.version !== backupVersion) throw new Error("\u4E0D\u652F\u6301\u7684\u4E91\u7AEF\u5907\u4EFD\u683C\u5F0F\u6216\u7248\u672C");
  if (raw.platform !== "pc" && raw.platform !== "android") throw new Error("\u5907\u4EFD\u5E73\u53F0\u5B57\u6BB5\u65E0\u6548");
  if (raw.kind !== "daily" && raw.kind !== "manual" && raw.kind !== "pre-restore") throw new Error("\u5907\u4EFD\u7C7B\u578B\u5B57\u6BB5\u65E0\u6548");
  if (typeof raw.createdAt !== "string" || !raw.createdAt) throw new Error("\u5907\u4EFD\u65F6\u95F4\u5B57\u6BB5\u65E0\u6548");
  if (typeof raw.contentHash !== "string" || !/^[0-9a-f]{64}$/i.test(raw.contentHash)) throw new Error("\u5907\u4EFD\u6821\u9A8C\u54C8\u5E0C\u65E0\u6548");
  const data = raw.data;
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("\u5907\u4EFD\u7F3A\u5C11 data \u5B57\u6BB5");
  const viewedRaw = data.viewed && typeof data.viewed === "object" ? data.viewed : {};
  const items = Array.isArray(viewedRaw.items) ? viewedRaw.items.filter((v) => typeof v === "string") : [];
  const groups = viewedRaw.groups && typeof viewedRaw.groups === "object" && !Array.isArray(viewedRaw.groups) ? viewedRaw.groups : {};
  const blockerRaw = data.blocker && typeof data.blocker === "object" ? data.blocker : {};
  const rules = blockerRaw.rules && typeof blockerRaw.rules === "object" && !Array.isArray(blockerRaw.rules) ? blockerRaw.rules : {};
  const lfRaw = data.localFollowing && typeof data.localFollowing === "object" ? data.localFollowing : {};
  const accounts = Array.isArray(lfRaw.accounts) ? lfRaw.accounts.filter((a) => !!a && typeof a === "object").map((a) => ({
    uid: String(a.uid ?? "").trim(),
    name: String(a.name ?? ""),
    face: String(a.face ?? ""),
    addedAt: typeof a.addedAt === "number" && Number.isSafeInteger(a.addedAt) ? a.addedAt : 0,
    groupIds: Array.isArray(a.groupIds) ? a.groupIds.filter((g) => typeof g === "string") : []
  })) : [];
  const lfGroups = Array.isArray(lfRaw.groups) ? lfRaw.groups.filter((g) => !!g && typeof g === "object").map((g) => {
    const base = { id: String(g.id ?? ""), name: String(g.name ?? "") };
    return typeof g.icon === "number" && Number.isInteger(g.icon) ? { ...base, icon: g.icon } : base;
  }) : [];
  const pcPreferences = data.pcPreferences && typeof data.pcPreferences === "object" && !Array.isArray(data.pcPreferences) ? data.pcPreferences : void 0;
  return {
    schema: backupSchema,
    version: backupVersion,
    platform: raw.platform,
    kind: raw.kind,
    createdAt: raw.createdAt,
    contentHash: raw.contentHash.toLowerCase(),
    data: {
      viewed: { items, groups },
      blocker: { rules },
      localFollowing: { accounts, groups: lfGroups },
      ...pcPreferences ? { pcPreferences } : {}
    }
  };
}
function listRemoteBackups(entries, prefix3) {
  const base = `${prefix3}backups/`;
  const list = [];
  for (const entry of entries) {
    if (!entry.fileName.startsWith(base)) continue;
    const shortName = entry.fileName.slice(base.length);
    const parsed = parseBackupFilename(shortName);
    if (!parsed) continue;
    list.push({
      ...parsed,
      fileName: entry.fileName,
      fileId: entry.fileId,
      shortName,
      size: entry.contentLength ?? 0,
      uploadTimestamp: entry.uploadTimestamp ?? 0
    });
  }
  return list.sort((a, b) => b.stamp.localeCompare(a.stamp) || b.shortName.localeCompare(a.shortName));
}
function expiredBackupFileNames(backups, platform) {
  const daily = backups.filter((b) => b.platform === platform && b.kind === "daily").sort((a, b) => b.stamp.localeCompare(a.stamp));
  const manual = backups.filter((b) => b.platform === platform && b.kind !== "daily").sort((a, b) => b.stamp.localeCompare(a.stamp) || b.shortName.localeCompare(a.shortName));
  return [
    ...daily.slice(DAILY_BACKUP_RETENTION).map((b) => b.fileName),
    ...manual.slice(MANUAL_BACKUP_RETENTION).map((b) => b.fileName)
  ];
}
function applyBackupSnapshotToPc(snapshot) {
  (0, import_chunk_AKDU5LI7.writeViewedStorage)(snapshot.data.viewed, "overwrite");
  if (snapshot.platform === "pc") {
    (0, import_chunk_GUINEFIU.importRuleSnapshot)(snapshot.data.blocker.rules, "overwrite");
    applyPcPreferences(snapshot.data.pcPreferences);
  } else {
    const syncedOnly = {
      precise_uid: snapshot.data.blocker.rules.precise_uid ?? [],
      precise_name: snapshot.data.blocker.rules.precise_name ?? []
    };
    (0, import_chunk_GUINEFIU.importRuleSnapshot)(syncedOnly, "overwrite");
  }
  (0, import_chunk_GUINEFIU.restoreLocalFollowSnapshot)(snapshot.data.localFollowing);
}
var B2_AUTH_TTL_MS = 22 * 60 * 60 * 1e3;
var B2HttpError = class extends Error {
  constructor(status2, message, code) {
    super(message);
    this.status = status2;
    this.code = code;
    this.name = "B2HttpError";
  }
};
function parseConfig(input) {
  const c = input;
  if (!c || c.schema !== "bili-atelier-b2-config" || c.version !== 1 || ![c.keyId, c.applicationKey, c.bucketId].every((v) => typeof v === "string" && /^[A-Za-z0-9]+$/.test(v)) || typeof c.prefix !== "string" || !/^[A-Za-z0-9_-]+\/$/.test(c.prefix)) throw new Error("\u8BF7\u586B\u5199\u6709\u6548\u7684 Key ID\u3001\u5E94\u7528\u5BC6\u94A5\u3001Bucket ID \u548C\u76EE\u5F55\uFF08\u4F8B\u5982 atelier/\uFF09");
  return { schema: c.schema, version: c.version, keyId: c.keyId, applicationKey: c.applicationKey, bucketId: c.bucketId, prefix: c.prefix };
}
function b2Url(value) {
  const u = new URL(value);
  if (u.protocol !== "https:" || !["backblazeb2.com", "backblaze.com"].some((domain) => u.hostname.endsWith(`.${domain}`)) || u.port || u.username || u.password) throw new Error("B2 \u8FD4\u56DE\u4E86\u4E0D\u5B89\u5168\u7684\u670D\u52A1\u5730\u5740");
  return value;
}
var gmRequest = (url, method, headers, data) => new Promise((resolve, reject) => {
  GM_xmlhttpRequest({
    url: b2Url(url),
    method,
    headers,
    data,
    anonymous: true,
    timeout: 2e4,
    onload: (r) => {
      if (r.responseText?.length > 32 * 1024 * 1024) {
        reject(new Error("\u540C\u6B65\u6587\u4EF6\u8D85\u8FC7 32 MB\uFF0C\u672A\u5E94\u7528"));
        return;
      }
      if (r.finalUrl) {
        try {
          b2Url(r.finalUrl);
        } catch (e) {
          reject(e);
          return;
        }
      }
      if (r.status < 200 || r.status >= 300) {
        let code;
        try {
          const body = JSON.parse(r.responseText);
          if (typeof body?.code === "string") code = body.code;
        } catch {
        }
        reject(new B2HttpError(r.status, `B2 HTTP ${r.status}\uFF1A${r.status === 401 ? "\u5BC6\u94A5\u65E0\u6548\u6216\u5DF2\u8FC7\u671F" : r.status === 403 ? "\u6743\u9650\u4E0D\u8DB3\u6216\u8FBE\u5230\u7528\u91CF\u4E0A\u9650" : "\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"}`, code));
        return;
      }
      try {
        resolve(JSON.parse(r.responseText));
      } catch {
        reject(new Error("B2 \u8FD4\u56DE\u4E86\u65E0\u6548 JSON"));
      }
    },
    onerror: () => reject(new Error("B2 \u7F51\u7EDC\u8FDE\u63A5\u5931\u8D25")),
    ontimeout: () => reject(new Error("B2 \u8FDE\u63A5\u8D85\u65F6"))
  });
});
function validCachedAuth(cached, config, now) {
  if (!cached || cached.keyId !== config.keyId || cached.bucketId !== config.bucketId || cached.prefix !== config.prefix) return null;
  if (typeof cached.authorizationToken !== "string" || !cached.authorizationToken) return null;
  if (typeof cached.obtainedAt !== "number" || !Number.isFinite(cached.obtainedAt) || now - cached.obtainedAt >= B2_AUTH_TTL_MS || cached.obtainedAt > now + 6e4) return null;
  try {
    b2Url(cached.apiUrl);
    b2Url(cached.downloadUrl);
    return cached;
  } catch {
    return null;
  }
}
var B2 = class {
  constructor(config, request = gmRequest, options = {}) {
    this.config = config;
    this.request = request;
    this.options = options;
    this.auth = null;
    this.uploadTarget = null;
    this.now = options.now ?? (() => Date.now());
  }
  meter(cls) {
    this.options.onUsage?.(cls);
  }
  invalidateAuth() {
    this.auth = null;
    this.uploadTarget = null;
    this.options.authCache?.write(null);
  }
  async ensureAuthorized(force = false) {
    if (!force) {
      const current = validCachedAuth(this.auth, this.config, this.now());
      if (current) {
        this.auth = current;
        return;
      }
      const cached = validCachedAuth(this.options.authCache?.read(), this.config, this.now());
      if (cached) {
        this.auth = cached;
        return;
      }
    }
    await this.authorize();
  }
  async authorize() {
    this.meter("C");
    const raw = await this.request("https://api.backblazeb2.com/b2api/v4/b2_authorize_account", "GET", { Authorization: `Basic ${btoa(`${this.config.keyId}:${this.config.applicationKey}`)}` });
    const api = raw.apiInfo.storageApi;
    b2Url(api.apiUrl);
    b2Url(api.downloadUrl);
    const allowed = api.allowed;
    if (!["listFiles", "readFiles", "writeFiles"].every((p) => allowed.capabilities.includes(p)) || allowed.buckets && !allowed.buckets.some((b) => b.id === this.config.bucketId) || allowed.namePrefix && !this.config.prefix.startsWith(allowed.namePrefix)) throw new Error("\u5E94\u7528\u5BC6\u94A5\u9700\u8981\u76EE\u6807\u76EE\u5F55\u7684 listFiles\u3001readFiles\u3001writeFiles \u6743\u9650");
    this.auth = {
      keyId: this.config.keyId,
      bucketId: this.config.bucketId,
      prefix: this.config.prefix,
      authorizationToken: raw.authorizationToken,
      apiUrl: api.apiUrl,
      downloadUrl: api.downloadUrl,
      obtainedAt: this.now()
    };
    this.uploadTarget = null;
    this.options.authCache?.write(this.auth);
  }
  async withAuth(run) {
    await this.ensureAuthorized(false);
    try {
      return await run();
    } catch (error) {
      if (error instanceof B2HttpError && error.status === 401) {
        this.invalidateAuth();
        await this.ensureAuthorized(true);
        return await run();
      }
      throw error;
    }
  }
  call(name, body, cls) {
    return this.withAuth(() => {
      this.meter(cls);
      return this.request(`${this.auth.apiUrl}/b2api/v3/${name}`, "POST", { Authorization: this.auth.authorizationToken, "Content-Type": "application/json" }, JSON.stringify(body));
    });
  }
  /** Every active file under `<prefix><subPrefix>`, all pages (1 Class C per 1000 files). */
  async listPrefix(subPrefix = "") {
    const files = [];
    let startFileName;
    const prefix3 = `${this.config.prefix}${subPrefix}`;
    do {
      const r = await this.call("b2_list_file_names", { bucketId: this.config.bucketId, prefix: prefix3, maxFileCount: 1e3, startFileName }, "C");
      for (const file of r.files) {
        files.push({ fileName: file.fileName, fileId: file.fileId, contentLength: file.contentLength, uploadTimestamp: file.uploadTimestamp });
      }
      if (r.nextFileName && r.nextFileName === startFileName) throw new Error("B2 \u5206\u9875\u672A\u524D\u8FDB");
      startFileName = r.nextFileName || void 0;
    } while (startFileName);
    return files;
  }
  /** Every file under `<prefix><directory>/`, all pages. */
  async listDirectory(directory) {
    return this.listPrefix(`${directory}/`);
  }
  download(fileId) {
    return this.withAuth(() => {
      this.meter("B");
      return this.request(`${this.auth.downloadUrl}/b2api/v3/b2_download_file_by_id?fileId=${encodeURIComponent(fileId)}`, "GET", { Authorization: this.auth.authorizationToken });
    });
  }
  async getUploadTarget(force = false) {
    if (!force && this.uploadTarget) return this.uploadTarget;
    const upload = await this.call("b2_get_upload_url", { bucketId: this.config.bucketId }, "A");
    this.uploadTarget = { uploadUrl: b2Url(upload.uploadUrl), authorizationToken: upload.authorizationToken };
    return this.uploadTarget;
  }
  async upload(name, value) {
    const bytes = new TextEncoder().encode(JSON.stringify(value));
    const hash = [...new Uint8Array(await crypto.subtle.digest("SHA-1", bytes))].map((b) => b.toString(16).padStart(2, "0")).join("");
    const send = async (forceTarget) => {
      const target = await this.getUploadTarget(forceTarget);
      this.meter("A");
      return this.request(target.uploadUrl, "POST", {
        Authorization: target.authorizationToken,
        "X-Bz-File-Name": encodeURIComponent(name),
        "Content-Type": "application/json",
        "X-Bz-Content-Sha1": hash
      }, bytes.buffer);
    };
    try {
      return await send(false);
    } catch (error) {
      if (error instanceof B2HttpError && (error.status === 401 || error.status === 500 || error.status === 503)) {
        this.uploadTarget = null;
        return await send(true);
      }
      throw error;
    }
  }
  /** Hides an active file name (Class A, requires only writeFiles; prior versions stay in B2 history). */
  async hideFile(fileName2) {
    try {
      await this.call("b2_hide_file", { bucketId: this.config.bucketId, fileName: fileName2 }, "A");
    } catch (error) {
      if (error instanceof B2HttpError && error.status === 400 && error.code === "already_hidden") return;
      throw error;
    }
  }
};
var fileName = /^([0-9a-f-]{36})\.json$/;
var RemoteDirectory = class {
  constructor(b2, prefix3, directory, messages2, prelisted) {
    this.b2 = b2;
    this.directory = directory;
    this.messages = messages2;
    this.prelisted = prelisted;
    this.listedIds = [];
    this.base = `${prefix3}${directory}/`;
  }
  /** Active UUIDs seen during the latest `newFiles` call. */
  activeIds() {
    return [...this.listedIds];
  }
  /** The files whose IDs `known` lacks, parsed; null when `stopped`. */
  async newFiles(known2, parse, stopped) {
    const files = [];
    const entries = this.prelisted ?? await this.b2.listDirectory(this.directory);
    const seenIds = [];
    for (const file of entries) {
      if (stopped()) return null;
      if (!file.fileName.startsWith(this.base)) throw new Error(this.messages.mismatch);
      const match = file.fileName.slice(this.base.length).match(fileName);
      if (!match) throw new Error(this.messages.unknown);
      seenIds.push(match[1]);
      if (!known2.has(match[1])) files.push([match[1], parse(await this.b2.download(file.fileId))]);
    }
    this.listedIds = seenIds;
    return files;
  }
  upload(id, value) {
    return this.b2.upload(`${this.base}${id}.json`, value);
  }
  hide(id) {
    return this.b2.hideFile(`${this.base}${id}.json`);
  }
};
var dedupeFollowOps = (groups) => {
  const map = /* @__PURE__ */ new Map();
  for (const ops of groups) for (const op of ops) map.set(op.id, op);
  return [...map.values()];
};
var localFollowJournal = {
  directory: "local-following-ops",
  async pull(remote, stopped) {
    const files = await remote.newFiles(new Set((0, import_chunk_GUINEFIU.localFollowRecords)().map(([id]) => id)), import_chunk_GUINEFIU.parseLocalFollowBatch, stopped);
    if (files) (0, import_chunk_GUINEFIU.mergeLocalFollowOperations)((0, import_chunk_GUINEFIU.localFollowKnown)(), ...files.map(([, b]) => b.operations));
    return files;
  },
  apply(files) {
    (0, import_chunk_GUINEFIU.mergeRemoteLocalFollow)(files);
    const receivedIds = new Set(files.map(([id]) => id));
    const outbox = (0, import_chunk_GUINEFIU.readLocalFollowOutbox)();
    if (outbox.length && receivedIds.size) {
      const remaining = [];
      for (const entry of outbox) {
        if (receivedIds.has(entry.id)) {
          for (const source of entry.sources) (0, import_chunk_GUINEFIU.markLocalFollowSent)(source);
        } else remaining.push(entry);
      }
      if (remaining.length !== outbox.length) (0, import_chunk_GUINEFIU.writeLocalFollowOutbox)(remaining);
    }
  },
  async upload(remote, stopped) {
    const outbox = (0, import_chunk_GUINEFIU.readLocalFollowOutbox)();
    while (outbox.length) {
      if (stopped()) return;
      const entry = outbox[0];
      await remote.upload(entry.id, entry.batch);
      (0, import_chunk_GUINEFIU.storeConsolidatedLocalFollowBatch)(entry.id, entry.batch, entry.sources);
      outbox.shift();
      (0, import_chunk_GUINEFIU.writeLocalFollowOutbox)(outbox);
    }
    const unsent = (0, import_chunk_GUINEFIU.localFollowRecords)().filter(([id]) => !(0, import_chunk_GUINEFIU.localFollowIsSent)(id));
    if (!unsent.length) return;
    if (unsent.length === 1) {
      if (stopped()) return;
      const [id, b] = unsent[0];
      await remote.upload(id, b);
      (0, import_chunk_GUINEFIU.markLocalFollowSent)(id);
      return;
    }
    const merged = dedupeFollowOps(unsent.map(([, b]) => b.operations));
    const sources = unsent.map(([id]) => id);
    const staged = [];
    for (let i = 0; i < merged.length; i += 1e4) {
      staged.push({
        id: crypto.randomUUID(),
        batch: (0, import_chunk_GUINEFIU.localFollowBatch)(merged.slice(i, i + 1e4)),
        sources: i + 1e4 >= merged.length ? sources : []
      });
    }
    (0, import_chunk_GUINEFIU.writeLocalFollowOutbox)(staged);
    while (staged.length) {
      if (stopped()) return;
      const entry = staged[0];
      await remote.upload(entry.id, entry.batch);
      (0, import_chunk_GUINEFIU.storeConsolidatedLocalFollowBatch)(entry.id, entry.batch, entry.sources);
      staged.shift();
      (0, import_chunk_GUINEFIU.writeLocalFollowOutbox)(staged);
    }
  },
  async consolidate(remote, activeIds, stopped, options) {
    const threshold = Math.max(4, options.threshold);
    const maxBatchOps = Math.min(1e4, Math.max(100, options.maxBatchOps));
    const maxFiles = Math.max(2, options.maxFilesPerRound ?? 80);
    if (activeIds.length < threshold) return 0;
    const localMap = new Map((0, import_chunk_GUINEFIU.localFollowRecords)());
    const candidates = [];
    for (const id of activeIds) {
      const b = localMap.get(id);
      if (b && b.operations.length < maxBatchOps) {
        candidates.push([id, b]);
        if (candidates.length >= maxFiles) break;
      }
    }
    if (candidates.length < 2) return 0;
    const merged = dedupeFollowOps(candidates.map(([, b]) => b.operations));
    const packed = [];
    for (let i = 0; i < merged.length; i += maxBatchOps) {
      packed.push([crypto.randomUUID(), (0, import_chunk_GUINEFIU.localFollowBatch)(merged.slice(i, i + maxBatchOps))]);
    }
    if (packed.length >= candidates.length) return 0;
    for (const [id, b] of packed) {
      if (stopped()) return 0;
      await remote.upload(id, b);
      (0, import_chunk_GUINEFIU.storeConsolidatedLocalFollowBatch)(id, b);
    }
    const hidden = /* @__PURE__ */ new Set();
    let cursor = 0;
    const worker = async () => {
      while (!stopped()) {
        if (cursor >= candidates.length) return;
        const [oldId] = candidates[cursor++];
        try {
          await remote.hide(oldId);
          hidden.add(oldId);
        } catch {
        }
      }
    };
    await Promise.all(Array.from({ length: Math.min(4, candidates.length) }, worker));
    (0, import_chunk_GUINEFIU.pruneHiddenLocalFollowKeys)(hidden);
    return hidden.size;
  },
  pending: import_chunk_GUINEFIU.localFollowPending
};
var atelierDataSchema = "bili-atelier-data";
var atelierDataVersion = 1;
var ruleKeySet = new Set(import_chunk_GUINEFIU.ruleDefinitions.map((rule) => rule.key));
function splitLegacyBlockerExport(value) {
  const rules = {};
  const legacySettings = {};
  for (const [key, data] of Object.entries(value)) {
    if (ruleKeySet.has(key) && Array.isArray(data)) {
      rules[key] = data;
    } else if (!key.startsWith("BiliViewed_")) {
      legacySettings[key] = data;
    }
  }
  return { rules, legacySettings };
}
function createAtelierDataPackage(input = {}) {
  return {
    schema: atelierDataSchema,
    version: atelierDataVersion,
    exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
    viewed: input.viewed || (0, import_chunk_AKDU5LI7.readViewedStorage)(),
    blocker: {
      rules: input.blockerRules || (0, import_chunk_GUINEFIU.exportNonEmptyRuleSnapshot)(),
      legacySettings: input.legacySettings
    }
  };
}
function exportAtelierDataPackage() {
  return createAtelierDataPackage({
    viewed: (0, import_chunk_AKDU5LI7.readViewedStorage)(),
    blockerRules: (0, import_chunk_GUINEFIU.exportNonEmptyRuleSnapshot)()
  });
}
function exportViewedDataPackage() {
  return createAtelierDataPackage({
    viewed: (0, import_chunk_AKDU5LI7.readViewedStorage)(),
    blockerRules: {}
  });
}
function normalizeAtelierDataInput(value) {
  if (!value || typeof value !== "object") {
    throw new Error("\u5BFC\u5165\u5185\u5BB9\u5FC5\u987B\u662F JSON \u5BF9\u8C61");
  }
  const data = value;
  if (data.schema === atelierDataSchema) {
    return createAtelierDataPackage({
      viewed: data.viewed || { items: [], groups: {} },
      blockerRules: data.blocker?.rules || {},
      legacySettings: data.blocker?.legacySettings
    });
  }
  if ((0, import_chunk_AKDU5LI7.isLegacyViewedExport)(data)) {
    return createAtelierDataPackage({
      viewed: (0, import_chunk_AKDU5LI7.normalizeLegacyViewedExport)(data),
      blockerRules: {},
      legacySettings: {}
    });
  }
  const blocker = splitLegacyBlockerExport(data);
  return createAtelierDataPackage({
    viewed: { items: [], groups: {} },
    blockerRules: blocker.rules,
    legacySettings: blocker.legacySettings
  });
}
function importAtelierDataInput(value, mode) {
  const normalized = normalizeAtelierDataInput(value);
  const viewed = (0, import_chunk_AKDU5LI7.writeViewedStorage)(normalized.viewed, mode);
  const rulesResult = (0, import_chunk_GUINEFIU.importRuleSnapshot)(normalized.blocker.rules, mode);
  return {
    status: true,
    res: `\u5BFC\u5165\u5B8C\u6210\uFF1A\u5DF2\u770B ${viewed.items.length} \u6761\uFF1B${rulesResult.res}`,
    viewed,
    rules: (0, import_chunk_GUINEFIU.readRuleSnapshot)()
  };
}
var seedId = (key) => `seed:${key}`;
function batch(operations) {
  return { schema: "bili-atelier-sync", version: 1, operations };
}
function parseBatch(value) {
  const b = value;
  if (!b || b.schema !== "bili-atelier-sync" || b.version !== 1 || !Array.isArray(b.operations) || b.operations.length > 1e4) throw new Error("\u4E0D\u652F\u6301\u7684\u540C\u6B65\u6570\u636E\u683C\u5F0F\u6216\u7248\u672C");
  const ids = /* @__PURE__ */ new Set();
  for (const o of b.operations) {
    if (!o || typeof o.key !== "string" || !(0, import_chunk_AKDU5LI7.validKey)(o.key) || typeof o.id !== "string" || !(o.id === seedId(o.key) || /^[0-9a-f-]{36}$/.test(o.id)) || typeof o.present !== "boolean" || !Array.isArray(o.parents) || o.parents.some((p) => typeof p !== "string" || p === o.id) || ids.has(o.id) || o.id === seedId(o.key) && (!o.present || o.parents.length !== 0)) throw new Error("\u540C\u6B65\u8BB0\u5F55\u635F\u574F\uFF0C\u672A\u5E94\u7528");
    ids.add(o.id);
  }
  return b;
}
function mergeOperations(...groups) {
  const map = /* @__PURE__ */ new Map();
  for (const o of groups.flat()) {
    const previous = map.get(o.id);
    if (previous && (previous.key !== o.key || previous.present !== o.present || [...previous.parents].sort().join() !== [...o.parents].sort().join())) throw new Error("\u540C\u6B65\u64CD\u4F5C ID \u51B2\u7A81");
    map.set(o.id, o);
  }
  const degrees = /* @__PURE__ */ new Map(), children = /* @__PURE__ */ new Map();
  for (const o of map.values()) {
    degrees.set(o.id, 0);
    for (const p of o.parents) {
      if (!map.has(p)) {
        if (p !== seedId(o.key)) throw new Error("\u540C\u6B65\u5386\u53F2\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u6062\u590D\u88AB\u5220\u9664\u7684\u4E91\u7AEF\u6587\u4EF6");
        continue;
      }
      if (map.get(p).key !== o.key) throw new Error("\u540C\u6B65\u64CD\u4F5C\u5F15\u7528\u4E86\u5176\u4ED6\u6761\u76EE");
      degrees.set(o.id, degrees.get(o.id) + 1);
      children.set(p, [...children.get(p) || [], o.id]);
    }
  }
  const queue = [...degrees].filter(([, n]) => n === 0).map(([id]) => id);
  for (let i = 0; i < queue.length; i++) for (const id of children.get(queue[i]) || []) {
    degrees.set(id, degrees.get(id) - 1);
    if (degrees.get(id) === 0) queue.push(id);
  }
  if (queue.length !== map.size) throw new Error("\u540C\u6B65\u5386\u53F2\u5B58\u5728\u5FAA\u73AF\u5F15\u7528\uFF0C\u672A\u5E94\u7528");
  return [...map.values()];
}
function frontier(operations) {
  const removed = new Set(operations.flatMap((o) => o.parents));
  const result = /* @__PURE__ */ new Map();
  for (const o of operations) if (!removed.has(o.id)) result.set(o.key, [...result.get(o.key) || [], o]);
  return result;
}
function materialize(operations) {
  return new Set([...frontier(operations)].filter(([, ops]) => ops.every((o) => o.present)).map(([key]) => key));
}
function changes(before, after, known2, uuid) {
  const heads = frontier(known2);
  return [.../* @__PURE__ */ new Set([...before, ...after])].filter((k) => (0, import_chunk_AKDU5LI7.validKey)(k) && before.has(k) !== after.has(k)).map((key) => ({
    id: uuid(),
    key,
    present: after.has(key),
    parents: [.../* @__PURE__ */ new Set([seedId(key), ...(heads.get(key) || []).map((o) => o.id)])]
  }));
}
var prefix = "AtelierSync_";
var recordsPrefix = `${prefix}record_`;
var outboxKey = `${prefix}outbox`;
var stores = [import_chunk_AKDU5LI7.viewedSyncStore, import_chunk_GUINEFIU.blockedUserSyncStore];
function readOutbox() {
  const raw = GM_getValue(outboxKey, null);
  if (!Array.isArray(raw)) return [];
  return raw.filter((e) => e && typeof e.id === "string" && e.batch && Array.isArray(e.sources)).map((e) => ({ id: e.id, batch: parseBatch(e.batch), sources: e.sources.filter((s) => typeof s === "string") }));
}
function writeOutbox(entries) {
  if (entries.length) GM_setValue(outboxKey, entries);
  else if (typeof GM_deleteValue === "function") GM_deleteValue(outboxKey);
  else GM_setValue(outboxKey, []);
}
var recordKeys = () => GM_listValues().filter((k) => k.startsWith(recordsPrefix) || k.startsWith(prefix + "pull_")).sort();
var memo;
var memoVersion = 0;
function invalidateMemo() {
  memoVersion++;
  memo = void 0;
}
function records() {
  const keys = recordKeys();
  const signature = `${memoVersion}
${keys.join("\n")}`;
  if (memo?.signature === signature) return memo.entries;
  const local = keys.filter((k) => k.startsWith(recordsPrefix)).map((k) => [k.slice(recordsPrefix.length), parseBatch(GM_getValue(k))]);
  const pulls = keys.filter((k) => k.startsWith(prefix + "pull_")).flatMap((k) => Object.entries(GM_getValue(k)).map(([id, b]) => [id, parseBatch(b)]));
  const entries = [...new Map([...local, ...pulls]).entries()];
  memo = { signature, entries };
  return entries;
}
var known = () => {
  const entries = records();
  return memo.known ??= mergeOperations(...entries.map(([, b]) => b.operations));
};
var dedupeOps = (groups) => {
  const map = /* @__PURE__ */ new Map();
  for (const ops of groups) for (const op of ops) map.set(op.id, op);
  return [...map.values()];
};
var isSent = (id) => GM_getValue(`${prefix}sent_${id}`, false) === true;
function saveOperations(ops) {
  if (!ops.length) return;
  for (let i = 0; i < ops.length; i += 1e3) GM_setValue(recordsPrefix + crypto.randomUUID(), batch(ops.slice(i, i + 1e3)));
  invalidateMemo();
}
function pruneCoalescedSources(sources) {
  if (!sources.length) return;
  for (const source of sources) {
    if (typeof GM_deleteValue === "function") {
      GM_deleteValue(`${recordsPrefix}${source}`);
      GM_deleteValue(`${prefix}sent_${source}`);
    } else {
      GM_setValue(`${prefix}sent_${source}`, true);
    }
  }
  invalidateMemo();
}
var viewedJournalPulseKey = `${prefix}pulse`;
var lastSeenPulse = "";
function pulseViewedJournal() {
  const id = crypto.randomUUID();
  lastSeenPulse = id;
  GM_setValue(viewedJournalPulseKey, id);
  return id;
}
var viewedJournalMerged = () => GM_getValue(prefix + "merged", false) === true;
var viewedJournalBackup = () => GM_getValue(`${prefix}backup`, null);
function applyViewedJournal(forceNotify = false) {
  const desired = materialize(known());
  let changed = false;
  for (const store of stores) changed = store.applySync(desired) || changed;
  if (changed || forceNotify) window.dispatchEvent(new Event("atelier-sync-applied"));
  return changed;
}
function syncViewedJournalFromRemote(force = false) {
  const current = String(GM_getValue(viewedJournalPulseKey, "") || "");
  if (!force && (!current || current === lastSeenPulse)) return false;
  lastSeenPulse = current;
  invalidateMemo();
  applyViewedJournal(true);
  return true;
}
function startViewedJournal(onChange) {
  if (!GM_getValue(`${prefix}initialized`, false)) {
    if (!viewedJournalBackup()) GM_setValue(`${prefix}backup`, exportAtelierDataPackage());
    const keys = new Set(stores.flatMap((store) => [...store.keys()]));
    saveOperations([...keys].map((key) => ({ id: seedId(key), key, present: true, parents: [] })));
    GM_setValue(`${prefix}initialized`, true);
  }
  applyViewedJournal();
  lastSeenPulse = String(GM_getValue(viewedJournalPulseKey, "") || "");
  for (const store of stores) store.setJournal((before, after) => {
    saveOperations(changes(before, after, known(), () => crypto.randomUUID()));
    pulseViewedJournal();
    onChange();
  });
}
function pruneHiddenLocalKeys(hiddenIds) {
  if (!hiddenIds.size || typeof GM_deleteValue !== "function") return;
  const keys = GM_listValues();
  for (const key of keys) {
    if (key.startsWith(recordsPrefix)) {
      const id = key.slice(recordsPrefix.length);
      if (hiddenIds.has(id) && isSent(id)) {
        GM_deleteValue(key);
        GM_deleteValue(`${prefix}sent_${id}`);
      }
    } else if (key.startsWith(prefix + "pull_")) {
      const value = GM_getValue(key);
      if (!value || typeof value !== "object") continue;
      const entries = Object.entries(value);
      if (!entries.some(([id]) => hiddenIds.has(id))) continue;
      const remaining = entries.filter(([id]) => !hiddenIds.has(id));
      if (remaining.length) GM_setValue(key, Object.fromEntries(remaining));
      else GM_deleteValue(key);
      for (const [id] of entries) if (hiddenIds.has(id)) GM_deleteValue(`${prefix}sent_${id}`);
    }
  }
  invalidateMemo();
}
var viewedJournal = {
  directory: "ops",
  async pull(remote, stopped) {
    const files = await remote.newFiles(new Set(records().map(([id]) => id)), parseBatch, stopped);
    if (files) mergeOperations(known(), ...files.map(([, b]) => b.operations));
    return files;
  },
  apply(files) {
    if (!viewedJournalMerged()) {
      GM_setValue(prefix + "backup", exportAtelierDataPackage());
      GM_setValue(prefix + "merged", true);
    }
    if (files.length) {
      GM_setValue(prefix + "pull_" + crypto.randomUUID(), Object.fromEntries(files));
      invalidateMemo();
    }
    const receivedIds = new Set(files.map(([id]) => id));
    for (const [id] of files) GM_setValue(prefix + "sent_" + id, true);
    const outbox = readOutbox();
    if (outbox.length && receivedIds.size) {
      const remaining = [];
      for (const entry of outbox) {
        if (receivedIds.has(entry.id)) {
          pruneCoalescedSources(entry.sources);
        } else remaining.push(entry);
      }
      if (remaining.length !== outbox.length) writeOutbox(remaining);
    }
    const changed = applyViewedJournal();
    if (changed || files.length) pulseViewedJournal();
  },
  async upload(remote, stopped) {
    const outbox = readOutbox();
    while (outbox.length) {
      if (stopped()) return;
      const entry = outbox[0];
      await remote.upload(entry.id, entry.batch);
      GM_setValue(prefix + "pull_" + crypto.randomUUID(), { [entry.id]: entry.batch });
      GM_setValue(`${prefix}sent_${entry.id}`, true);
      pruneCoalescedSources(entry.sources);
      outbox.shift();
      writeOutbox(outbox);
    }
    const unsent = records().filter(([id]) => !isSent(id));
    if (!unsent.length) return;
    if (unsent.length === 1) {
      if (stopped()) return;
      const [id, b] = unsent[0];
      await remote.upload(id, b);
      GM_setValue(`${prefix}sent_${id}`, true);
      return;
    }
    const merged = dedupeOps(unsent.map(([, b]) => b.operations));
    const sources = unsent.map(([id]) => id);
    const staged = [];
    for (let i = 0; i < merged.length; i += 1e4) {
      staged.push({
        id: crypto.randomUUID(),
        batch: batch(merged.slice(i, i + 1e4)),
        sources: i + 1e4 >= merged.length ? sources : []
      });
    }
    writeOutbox(staged);
    while (staged.length) {
      if (stopped()) return;
      const entry = staged[0];
      await remote.upload(entry.id, entry.batch);
      GM_setValue(prefix + "pull_" + crypto.randomUUID(), { [entry.id]: entry.batch });
      GM_setValue(`${prefix}sent_${entry.id}`, true);
      pruneCoalescedSources(entry.sources);
      staged.shift();
      writeOutbox(staged);
    }
  },
  async consolidate(remote, activeIds, stopped, options) {
    const threshold = Math.max(4, options.threshold);
    const maxBatchOps = Math.min(1e4, Math.max(100, options.maxBatchOps));
    const maxFiles = Math.max(2, options.maxFilesPerRound ?? 80);
    if (activeIds.length < threshold) return 0;
    const localMap = new Map(records());
    const candidates = [];
    for (const id of activeIds) {
      const b = localMap.get(id);
      if (b && b.operations.length < maxBatchOps) {
        candidates.push([id, b]);
        if (candidates.length >= maxFiles) break;
      }
    }
    if (candidates.length < 2) return 0;
    const merged = dedupeOps(candidates.map(([, b]) => b.operations));
    const packed = [];
    for (let i = 0; i < merged.length; i += maxBatchOps) {
      packed.push([crypto.randomUUID(), batch(merged.slice(i, i + maxBatchOps))]);
    }
    if (packed.length >= candidates.length) return 0;
    for (const [id, b] of packed) {
      if (stopped()) return 0;
      await remote.upload(id, b);
      GM_setValue(prefix + "pull_" + crypto.randomUUID(), { [id]: b });
      GM_setValue(`${prefix}sent_${id}`, true);
    }
    invalidateMemo();
    const hidden = /* @__PURE__ */ new Set();
    let cursor = 0;
    const worker = async () => {
      while (!stopped()) {
        if (cursor >= candidates.length) return;
        const [oldId] = candidates[cursor++];
        try {
          await remote.hide(oldId);
          hidden.add(oldId);
        } catch {
        }
      }
    };
    await Promise.all(Array.from({ length: Math.min(4, candidates.length) }, worker));
    pruneHiddenLocalKeys(hidden);
    return hidden.size;
  },
  pending: () => records().filter(([id]) => !isSent(id)).reduce((n, [, b]) => n + b.operations.length, 0)
};
var journals = [viewedJournal, localFollowJournal];
var messages = {
  ops: { mismatch: "\u540C\u6B65\u6587\u4EF6\u76EE\u5F55\u4E0D\u5339\u914D", unknown: "\u540C\u6B65\u76EE\u5F55\u542B\u672A\u77E5\u6587\u4EF6\uFF0C\u8BF7\u4F7F\u7528\u72EC\u7ACB\u7684 atelier/ \u76EE\u5F55" },
  "local-following-ops": { mismatch: "\u672C\u5730\u5173\u6CE8\u540C\u6B65\u6587\u4EF6\u76EE\u5F55\u4E0D\u5339\u914D", unknown: "\u672C\u5730\u5173\u6CE8\u540C\u6B65\u76EE\u5F55\u542B\u672A\u77E5\u6587\u4EF6\uFF0C\u672A\u5E94\u7528" }
};
var prefix2 = "AtelierSync_";
var DEFAULT_PULL_INTERVAL_MINUTES = 5;
var PULL_INTERVAL_OPTIONS = [1, 2, 5, 10, 15, 30, 60];
var SYNC_POLICY = {
  pushDebounceMs: 5e3,
  pushMaxWaitMs: 15e3,
  wakePullCooldownMs: 2e4,
  wakeDelayMs: 500,
  idlePauseMs: 5 * 6e4,
  pullCooldownMs: DEFAULT_PULL_INTERVAL_MINUTES * 6e4,
  leaseMs: 15e3,
  leaseHeartbeatMs: 5e3,
  manualLeaseWaitMs: 6e3,
  errorNoticeDedupeMs: 30 * 6e4,
  dailyAutoClassCLimit: 600,
  compactThreshold: 120,
  compactMaxBatchOps: 8e3,
  compactMaxFilesPerRound: 80,
  compactCooldownMs: 6 * 60 * 6e4
};
var tabId = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `tab-${Date.now()}-${Math.random().toString(36).slice(2)}`;
var authCacheKey = `${prefix2}authCache`;
var usageKey = `${prefix2}usage`;
var lastPullAtKey = `${prefix2}lastPullAt`;
var lastPushAtKey = `${prefix2}lastPushAt`;
var pullIntervalKey = `${prefix2}pullIntervalMinutes`;
var leaseKey = `${prefix2}lease`;
var lastCompactAtKey = `${prefix2}lastCompactAt`;
var lastBackupHashKey = `${prefix2}lastBackupHash`;
var lastBackupDateKey = `${prefix2}lastBackupDate`;
var cachedBackupsKey = `${prefix2}cachedBackups`;
var lastErrorNoticeKey = `${prefix2}lastErrorNotice`;
function normalizePullIntervalMinutes(value, fallback = DEFAULT_PULL_INTERVAL_MINUTES) {
  const num = typeof value === "number" ? value : typeof value === "string" && value.trim() ? Number(value) : NaN;
  if (!Number.isFinite(num) || num < 1) return Math.min(1440, Math.max(1, Math.round(fallback)));
  return Math.min(1440, Math.max(1, Math.round(num)));
}
function getPullIntervalMinutes() {
  const raw = GM_getValue(pullIntervalKey, null);
  if (raw == null) return DEFAULT_PULL_INTERVAL_MINUTES;
  return normalizePullIntervalMinutes(raw, DEFAULT_PULL_INTERVAL_MINUTES);
}
function setPullIntervalMinutes(minutes) {
  const normalized = Number.isFinite(minutes) ? Math.min(1440, Math.max(1, Math.round(minutes))) : DEFAULT_PULL_INTERVAL_MINUTES;
  GM_setValue(pullIntervalKey, normalized);
  notify();
  if (!paused() && getConfig()) scheduleNextCheck();
  return normalized;
}
var authCache = {
  read: () => GM_getValue(authCacheKey, null),
  write: (auth) => {
    if (auth) GM_setValue(authCacheKey, auth);
    else if (typeof GM_deleteValue === "function") GM_deleteValue(authCacheKey);
    else GM_setValue(authCacheKey, null);
  }
};
function getUsage(now = /* @__PURE__ */ new Date()) {
  const today = formatUtcDate(now);
  const raw = GM_getValue(usageKey, null);
  if (!raw || raw.date !== today) return { date: today, classA: 0, classB: 0, classC: 0 };
  return {
    date: today,
    classA: typeof raw.classA === "number" ? raw.classA : 0,
    classB: typeof raw.classB === "number" ? raw.classB : 0,
    classC: typeof raw.classC === "number" ? raw.classC : 0
  };
}
function recordUsage(cls) {
  const current = getUsage();
  if (cls === "A") current.classA++;
  else if (cls === "B") current.classB++;
  else current.classC++;
  GM_setValue(usageKey, current);
}
function autoSyncBudgetExceeded(now = /* @__PURE__ */ new Date()) {
  return getUsage(now).classC >= SYNC_POLICY.dailyAutoClassCLimit;
}
function createB2(config) {
  return new B2(parseConfig(config), void 0, { authCache, onUsage: recordUsage });
}
var pushTimer = 0;
var wakeTimer = 0;
var pullTimer = 0;
var leaseTimer = 0;
var pushFirstQueuedAt = 0;
var busy = false;
var failures = 0;
var retryAfter = 0;
var lastInteractionAt = Date.now();
var idlePaused = false;
var lastNote = "";
function clearErrorNotice() {
  if (typeof GM_deleteValue === "function") GM_deleteValue(lastErrorNoticeKey);
  else GM_setValue(lastErrorNoticeKey, null);
}
var syncAlertEvent = "atelier-sync-alert";
function notifySyncAlert(message, tone = "warning") {
  if (!message) return;
  if (typeof document !== "undefined" && document.hidden) return;
  const now = Date.now();
  const prev = GM_getValue(lastErrorNoticeKey, null);
  if (prev?.message === message && typeof prev.at === "number" && now - prev.at < SYNC_POLICY.errorNoticeDedupeMs) return;
  GM_setValue(lastErrorNoticeKey, { message, at: now });
  if (typeof CustomEvent === "function") {
    window.dispatchEvent(new CustomEvent(syncAlertEvent, { detail: { message, tone } }));
  }
}
function stopLeaseHeartbeat() {
  window.clearTimeout(leaseTimer);
  leaseTimer = 0;
}
function startLeaseHeartbeat() {
  stopLeaseHeartbeat();
  const beat = () => {
    leaseTimer = 0;
    if (!busy) return;
    const current = GM_getValue(leaseKey, null);
    if (current?.owner && current.owner !== tabId) return;
    GM_setValue(leaseKey, { owner: tabId, until: Date.now() + SYNC_POLICY.leaseMs });
    leaseTimer = window.setTimeout(beat, SYNC_POLICY.leaseHeartbeatMs);
  };
  leaseTimer = window.setTimeout(beat, SYNC_POLICY.leaseHeartbeatMs);
}
function acquireLease(now = Date.now()) {
  const current = GM_getValue(leaseKey, null);
  if (current && current.owner && current.owner !== tabId && typeof current.until === "number" && current.until > now) {
    return false;
  }
  GM_setValue(leaseKey, { owner: tabId, until: now + SYNC_POLICY.leaseMs });
  return true;
}
async function acquireLeaseForManual() {
  if (acquireLease()) return true;
  const deadline = Date.now() + SYNC_POLICY.manualLeaseWaitMs;
  while (Date.now() < deadline) {
    if (paused()) return false;
    await new Promise((resolve) => window.setTimeout(resolve, 250));
    if (acquireLease()) return true;
  }
  return false;
}
function releaseLease() {
  stopLeaseHeartbeat();
  const current = GM_getValue(leaseKey, null);
  if (current?.owner === tabId) {
    if (typeof GM_deleteValue === "function") GM_deleteValue(leaseKey);
    else GM_setValue(leaseKey, null);
  }
}
var getConfig = () => GM_getValue(`${prefix2}config`, null);
var paused = () => GM_getValue(`${prefix2}paused`, true);
function setPaused(value) {
  GM_setValue(`${prefix2}paused`, value);
  if (value) {
    window.clearTimeout(pushTimer);
    pushTimer = 0;
    pushFirstQueuedAt = 0;
    window.clearTimeout(wakeTimer);
    wakeTimer = 0;
    window.clearTimeout(pullTimer);
    pullTimer = 0;
  } else {
    failures = 0;
    retryAfter = 0;
    lastNote = "";
    lastInteractionAt = Date.now();
    idlePaused = false;
  }
  notify();
  if (!value) triggerWake(SYNC_POLICY.wakeDelayMs);
}
function saveConfig(value) {
  if (busy) throw new Error("\u540C\u6B65\u6B63\u5728\u8FDB\u884C\uFF0C\u8BF7\u5B8C\u6210\u540E\u518D\u4FEE\u6539\u8FDE\u63A5\u914D\u7F6E");
  const c = parseConfig(value), old = getConfig();
  if (old && viewedJournalMerged() && (old.bucketId !== c.bucketId || old.prefix !== c.prefix)) throw new Error("\u5DF2\u6709\u540C\u6B65\u5386\u53F2\uFF0C\u4E0D\u80FD\u76F4\u63A5\u5207\u6362\u5B58\u50A8\u6876\u6216\u76EE\u5F55\uFF1B\u8BF7\u7EE7\u7EED\u4F7F\u7528\u539F\u540C\u6B65\u7A7A\u95F4");
  GM_setValue(`${prefix2}config`, c);
  authCache.write(null);
  failures = 0;
  retryAfter = 0;
  lastNote = "";
  clearErrorNotice();
  notify();
}
function notify() {
  window.dispatchEvent(new Event("atelier-sync-status"));
}
function status() {
  const followingPending = localFollowJournal.pending();
  const usage = getUsage();
  const lastPullAt = Number(GM_getValue(lastPullAtKey, 0)) || 0;
  const lastPushAt = Number(GM_getValue(lastPushAtKey, 0)) || 0;
  return {
    configured: !!getConfig(),
    paused: paused(),
    pending: viewedJournal.pending() + followingPending,
    followingPending,
    busy,
    lastSuccess: GM_getValue(`${prefix2}success`, ""),
    lastPullAt,
    lastPushAt,
    lastBackupDate: GM_getValue(lastBackupDateKey, ""),
    error: GM_getValue(`${prefix2}error`, ""),
    usage,
    pullIntervalMinutes: getPullIntervalMinutes(),
    wakePullCooldownSeconds: Math.round(SYNC_POLICY.wakePullCooldownMs / 1e3),
    dailyAutoClassCLimit: SYNC_POLICY.dailyAutoClassCLimit,
    budgetExceeded: usage.classC >= SYNC_POLICY.dailyAutoClassCLimit,
    retryAfter,
    idlePaused,
    lastNote
  };
}
function totalPending() {
  return viewedJournal.pending() + localFollowJournal.pending();
}
function pullDue(now = Date.now(), reason = "periodic") {
  if (!viewedJournalMerged()) return true;
  const lastPullAt = Number(GM_getValue(lastPullAtKey, 0)) || 0;
  const periodicMs = getPullIntervalMinutes() * 6e4;
  const cooldownMs = reason === "wake" ? Math.min(SYNC_POLICY.wakePullCooldownMs, periodicMs) : periodicMs;
  return now - lastPullAt >= cooldownMs;
}
function schedulePush() {
  const now = Date.now();
  if (!pushFirstQueuedAt) pushFirstQueuedAt = now;
  const remainingMax = Math.max(0, SYNC_POLICY.pushMaxWaitMs - (now - pushFirstQueuedAt));
  const delayMs = Math.min(SYNC_POLICY.pushDebounceMs, remainingMax);
  window.clearTimeout(pushTimer);
  pushTimer = window.setTimeout(() => {
    pushTimer = 0;
    pushFirstQueuedAt = 0;
    if (paused() || !getConfig()) return;
    if (!viewedJournalMerged()) void synchronize(false);
    else void pushPending();
  }, delayMs);
}
function scheduleNextCheck() {
  window.clearTimeout(pullTimer);
  pullTimer = 0;
  if (document.hidden || paused() || !getConfig()) return;
  const now = Date.now();
  if (now - lastInteractionAt >= SYNC_POLICY.idlePauseMs) {
    if (!idlePaused) {
      idlePaused = true;
      lastNote = "\u7A7A\u95F2\u5DF2\u6682\u505C\u5B9A\u671F\u8F6E\u8BE2";
      notify();
    }
    return;
  }
  const lastPullAt = Number(GM_getValue(lastPullAtKey, 0)) || 0;
  const periodicMs = getPullIntervalMinutes() * 6e4;
  const pullAt = !viewedJournalMerged() ? now + SYNC_POLICY.wakeDelayMs : lastPullAt + periodicMs;
  const pendingAt = totalPending() > 0 && viewedJournalMerged() && !pushTimer ? now + SYNC_POLICY.wakeDelayMs : Infinity;
  const idleCheckAt = lastInteractionAt + SYNC_POLICY.idlePauseMs;
  const nextWorkAt = Math.max(Math.min(pullAt, pendingAt), retryAfter);
  const nextAt = Math.min(nextWorkAt, idleCheckAt);
  const delayMs = Math.max(500, nextAt - now);
  pullTimer = window.setTimeout(() => {
    pullTimer = 0;
    if (document.hidden || paused() || !getConfig()) return;
    const current = Date.now();
    if (current - lastInteractionAt >= SYNC_POLICY.idlePauseMs) {
      idlePaused = true;
      lastNote = "\u7A7A\u95F2\u5DF2\u6682\u505C\u5B9A\u671F\u8F6E\u8BE2";
      notify();
      return;
    }
    if (pullDue(current, "periodic")) void synchronize(false);
    else if (totalPending() > 0 && viewedJournalMerged()) void pushPending();
    else scheduleNextCheck();
  }, delayMs);
}
function triggerWake(delayMs = SYNC_POLICY.wakeDelayMs) {
  window.clearTimeout(wakeTimer);
  wakeTimer = window.setTimeout(() => {
    wakeTimer = 0;
    if (document.hidden || paused() || !getConfig()) return;
    if (pullDue(Date.now(), "wake")) void synchronize(false, { wake: true });
    else if (totalPending() > 0 && viewedJournalMerged()) void pushPending();
    else scheduleNextCheck();
  }, delayMs);
}
function recordInteraction(fromWakeEvent = false) {
  const now = Date.now();
  const wasIdle = idlePaused || now - lastInteractionAt >= SYNC_POLICY.idlePauseMs;
  if (!fromWakeEvent && !wasIdle && now - lastInteractionAt < 2e3) return;
  lastInteractionAt = now;
  if (wasIdle) {
    idlePaused = false;
    if (lastNote === "\u7A7A\u95F2\u5DF2\u6682\u505C\u5B9A\u671F\u8F6E\u8BE2") lastNote = "";
    notify();
    if (!fromWakeEvent && !document.hidden && !paused() && getConfig()) {
      triggerWake(SYNC_POLICY.wakeDelayMs);
    }
  }
}
async function testConnection(config) {
  const b2 = createB2(config);
  await b2.authorize();
  await b2.listPrefix();
}
function partitionPrefixEntries(entries, basePrefix) {
  const byDir = /* @__PURE__ */ new Map([["ops", []], ["local-following-ops", []]]);
  for (const entry of entries) {
    if (!entry.fileName.startsWith(basePrefix)) continue;
    const rest = entry.fileName.slice(basePrefix.length);
    if (rest.startsWith("ops/")) byDir.get("ops").push(entry);
    else if (rest.startsWith("local-following-ops/")) byDir.get("local-following-ops").push(entry);
  }
  return { byDir, backups: listRemoteBackups(entries, basePrefix) };
}
async function runDailyBackupIfNeeded(b2, config, existingBackups, force = false, kind = "daily") {
  const now = /* @__PURE__ */ new Date();
  const today = formatUtcDate(now);
  const snapshot = await buildPcBackupSnapshot(kind, now);
  const lastHash = GM_getValue(lastBackupHashKey, "");
  const lastDate = GM_getValue(lastBackupDateKey, "");
  if (!force && kind === "daily") {
    if (lastHash === snapshot.contentHash && lastDate === today) return null;
    if (lastHash === snapshot.contentHash && existingBackups.some((b) => b.platform === "pc" && b.kind === "daily")) return null;
  }
  const shortName = formatBackupFilename("pc", kind, now);
  const fullName = `${config.prefix}backups/${shortName}`;
  await b2.upload(fullName, snapshot);
  if (kind === "daily") {
    GM_setValue(lastBackupHashKey, snapshot.contentHash);
    GM_setValue(lastBackupDateKey, today);
  }
  const updatedList = [
    { platform: "pc", kind, stamp: kind === "daily" ? today : shortName.slice(shortName.indexOf(kind) + kind.length + 1, shortName.lastIndexOf("-")), fileName: fullName, fileId: "", shortName, size: 0, uploadTimestamp: now.getTime() },
    ...existingBackups.filter((b) => b.fileName !== fullName)
  ];
  for (const expired of expiredBackupFileNames(updatedList, "pc")) {
    if (paused()) break;
    await b2.hideFile(expired);
  }
  GM_setValue(cachedBackupsKey, updatedList.filter((b) => !expiredBackupFileNames(updatedList, "pc").includes(b.fileName)));
  return fullName;
}
async function pushPending() {
  const config = getConfig();
  if (!config || paused() || busy || !viewedJournalMerged() || totalPending() === 0) return "skipped";
  if (Date.now() < retryAfter) {
    lastNote = "\u9000\u907F\u91CD\u8BD5\u4E2D";
    notify();
    scheduleNextCheck();
    return "skipped";
  }
  if (!acquireLease()) {
    lastNote = "\u5176\u4ED6\u6807\u7B7E\u9875\u540C\u6B65\u4E2D";
    notify();
    scheduleNextCheck();
    return "skipped";
  }
  window.clearTimeout(pushTimer);
  pushTimer = 0;
  pushFirstQueuedAt = 0;
  busy = true;
  lastNote = "";
  startLeaseHeartbeat();
  notify();
  try {
    const b2 = createB2(config);
    await b2.ensureAuthorized(false);
    for (const journal of journals) {
      if (paused()) return "cancelled";
      const remote = new RemoteDirectory(b2, config.prefix, journal.directory, messages[journal.directory]);
      await journal.upload(remote, paused);
    }
    if (paused()) return "cancelled";
    const now = Date.now();
    GM_setValue(lastPushAtKey, now);
    GM_setValue(`${prefix2}success`, new Date(now).toISOString());
    GM_setValue(`${prefix2}error`, "");
    clearErrorNotice();
    failures = 0;
    retryAfter = 0;
    lastNote = "";
    return "success";
  } catch (e) {
    const message = e instanceof Error ? e.message : "\u4E0A\u4F20\u540C\u6B65\u5931\u8D25";
    GM_setValue(`${prefix2}error`, message);
    retryAfter = Date.now() + Math.min(15 * 6e4, 3e4 * 2 ** Math.min(failures++, 5));
    lastNote = "\u4E0A\u4F20\u5931\u8D25\uFF0C\u9000\u907F\u91CD\u8BD5\u4E2D";
    notifySyncAlert(message, "warning");
    return "error";
  } finally {
    busy = false;
    releaseLease();
    notify();
    scheduleNextCheck();
  }
}
async function synchronize(manual = false, options) {
  const config = getConfig();
  if (!config || paused() || busy) return "skipped";
  if (!manual && Date.now() < retryAfter) {
    lastNote = "\u9000\u907F\u91CD\u8BD5\u4E2D";
    notify();
    scheduleNextCheck();
    return "skipped";
  }
  if (!manual && autoSyncBudgetExceeded()) {
    const message = `\u4ECA\u65E5\u81EA\u52A8\u540C\u6B65\u5DF2\u6682\u505C\uFF1A\u672C\u673A B2 Class C \u8C03\u7528\u5DF2\u8FBE ${SYNC_POLICY.dailyAutoClassCLimit} \u6B21\u5B89\u5168\u4E0A\u9650\uFF0CUTC \u660E\u65E5\u81EA\u52A8\u6062\u590D\uFF08\u4ECD\u53EF\u624B\u52A8\u540C\u6B65\uFF09`;
    GM_setValue(`${prefix2}error`, message);
    lastNote = "\u5DF2\u89E6\u8FBE\u4ECA\u65E5\u81EA\u52A8\u62C9\u53D6\u4E0A\u9650";
    notify();
    notifySyncAlert(`\u4ECA\u65E5\u81EA\u52A8\u62C9\u53D6\u5DF2\u8FBE ${SYNC_POLICY.dailyAutoClassCLimit} \u6B21\u4E0A\u9650\uFF0C\u4ECD\u53EF\u624B\u52A8\u540C\u6B65`, "warning");
    return "skipped";
  }
  const pullReason = options?.wake ? "wake" : "periodic";
  if (!manual && !pullDue(Date.now(), pullReason)) {
    if (totalPending() > 0 && viewedJournalMerged()) return pushPending();
    lastNote = "\u51B7\u5374\u4E2D";
    scheduleNextCheck();
    return "skipped";
  }
  const leased = manual ? await acquireLeaseForManual() : acquireLease();
  if (!leased) {
    lastNote = "\u5176\u4ED6\u6807\u7B7E\u9875\u540C\u6B65\u4E2D";
    notify();
    scheduleNextCheck();
    return "skipped";
  }
  window.clearTimeout(pushTimer);
  pushTimer = 0;
  pushFirstQueuedAt = 0;
  busy = true;
  lastNote = "";
  startLeaseHeartbeat();
  notify();
  try {
    const b2 = createB2(config);
    await b2.ensureAuthorized(false);
    const allEntries = await b2.listPrefix();
    const { byDir, backups } = partitionPrefixEntries(allEntries, config.prefix);
    GM_setValue(cachedBackupsKey, backups);
    const remotes = journals.map((journal) => new RemoteDirectory(b2, config.prefix, journal.directory, messages[journal.directory], byDir.get(journal.directory) ?? []));
    const pulled = [];
    for (let i = 0; i < journals.length; i++) {
      const result = await journals[i].pull(remotes[i], paused);
      if (result === null) return "cancelled";
      pulled.push(result);
    }
    if (paused()) return "cancelled";
    journals.forEach((journal, index) => journal.apply(pulled[index]));
    GM_setValue(lastPullAtKey, Date.now());
    const hadPending = totalPending() > 0;
    for (let i = 0; i < journals.length; i++) {
      if (paused()) break;
      await journals[i].upload(remotes[i], paused);
    }
    if (paused()) return "cancelled";
    if (hadPending) GM_setValue(lastPushAtKey, Date.now());
    const lastCompactAt = Number(GM_getValue(lastCompactAtKey, 0)) || 0;
    if (Date.now() - lastCompactAt >= SYNC_POLICY.compactCooldownMs) {
      try {
        const compactOptions = {
          threshold: SYNC_POLICY.compactThreshold,
          maxBatchOps: SYNC_POLICY.compactMaxBatchOps,
          maxFilesPerRound: SYNC_POLICY.compactMaxFilesPerRound
        };
        let hiddenTotal = 0;
        let allBelowThreshold = true;
        for (let i = 0; i < journals.length; i++) {
          if (paused()) break;
          const j = journals[i];
          const active = remotes[i].activeIds();
          const hidden = j.consolidate ? await j.consolidate(remotes[i], active, paused, compactOptions) : 0;
          hiddenTotal += hidden;
          if (active.length - hidden >= SYNC_POLICY.compactThreshold) allBelowThreshold = false;
        }
        if (hiddenTotal > 0 && allBelowThreshold) GM_setValue(lastCompactAtKey, Date.now());
      } catch {
      }
    }
    if (!paused()) {
      try {
        await runDailyBackupIfNeeded(b2, config, backups, false, "daily");
      } catch {
      }
    }
    if (paused()) return "cancelled";
    GM_setValue(`${prefix2}success`, (/* @__PURE__ */ new Date()).toISOString());
    GM_setValue(`${prefix2}error`, "");
    clearErrorNotice();
    failures = 0;
    retryAfter = 0;
    lastNote = "";
    return "success";
  } catch (e) {
    const message = e instanceof Error ? e.message : "\u540C\u6B65\u5931\u8D25";
    GM_setValue(`${prefix2}error`, message);
    retryAfter = Date.now() + Math.min(15 * 6e4, 3e4 * 2 ** Math.min(failures++, 5));
    lastNote = "\u540C\u6B65\u5931\u8D25\uFF0C\u9000\u907F\u91CD\u8BD5\u4E2D";
    if (!manual) notifySyncAlert(message, "warning");
    return "error";
  } finally {
    busy = false;
    releaseLease();
    notify();
    scheduleNextCheck();
  }
}
async function createCloudBackupNow() {
  const config = getConfig();
  if (!config) throw new Error("\u8BF7\u5148\u4FDD\u5B58 Backblaze B2 \u8FDE\u63A5\u8BBE\u7F6E");
  if (busy) throw new Error("\u540C\u6B65\u6B63\u5728\u8FDB\u884C\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5");
  busy = true;
  notify();
  try {
    const b2 = createB2(config);
    await b2.ensureAuthorized(false);
    const existing = listRemoteBackups(await b2.listPrefix("backups/"), config.prefix);
    const uploaded = await runDailyBackupIfNeeded(b2, config, existing, true, "manual");
    if (!uploaded) throw new Error("\u521B\u5EFA\u4E91\u7AEF\u5907\u4EFD\u5931\u8D25");
    return uploaded;
  } finally {
    busy = false;
    notify();
  }
}
async function fetchCloudBackups(refresh = true) {
  if (!refresh) {
    const cached = GM_getValue(cachedBackupsKey, null);
    if (Array.isArray(cached) && cached.length) return cached;
  }
  const config = getConfig();
  if (!config) throw new Error("\u8BF7\u5148\u4FDD\u5B58 Backblaze B2 \u8FDE\u63A5\u8BBE\u7F6E");
  const b2 = createB2(config);
  const entries = await b2.listPrefix("backups/");
  const backups = listRemoteBackups(entries, config.prefix);
  GM_setValue(cachedBackupsKey, backups);
  notify();
  return backups;
}
async function downloadCloudBackup(fileId) {
  const config = getConfig();
  if (!config) throw new Error("\u8BF7\u5148\u4FDD\u5B58 Backblaze B2 \u8FDE\u63A5\u8BBE\u7F6E");
  const b2 = createB2(config);
  const raw = await b2.download(fileId);
  return parseBackupSnapshot(raw);
}
async function restoreFromCloudBackup(fileId, mode = "sync-all") {
  const config = getConfig();
  if (!config) throw new Error("\u8BF7\u5148\u4FDD\u5B58 Backblaze B2 \u8FDE\u63A5\u8BBE\u7F6E");
  if (busy) throw new Error("\u540C\u6B65\u6B63\u5728\u8FDB\u884C\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5");
  busy = true;
  notify();
  try {
    const b2 = createB2(config);
    await b2.ensureAuthorized(false);
    const target = parseBackupSnapshot(await b2.download(fileId));
    const preRestore = await buildPcBackupSnapshot("pre-restore");
    GM_setValue(`${prefix2}preRestoreBackup`, preRestore);
    try {
      const existing = listRemoteBackups(GM_getValue(cachedBackupsKey, []) ?? [], config.prefix);
      await runDailyBackupIfNeeded(b2, config, existing, true, "pre-restore");
    } catch {
    }
    if (mode === "local-pause") {
      GM_setValue(`${prefix2}paused`, true);
    }
    applyBackupSnapshotToPc(target);
    pulseViewedJournal();
    if (mode === "sync-all" && !paused()) {
      for (const journal of journals) {
        if (paused()) break;
        const remote = new RemoteDirectory(b2, config.prefix, journal.directory, messages[journal.directory]);
        await journal.upload(remote, paused);
      }
      const now = Date.now();
      GM_setValue(lastPushAtKey, now);
      GM_setValue(`${prefix2}success`, new Date(now).toISOString());
      GM_setValue(`${prefix2}error`, "");
      clearErrorNotice();
    }
    return target;
  } finally {
    busy = false;
    notify();
  }
}
function saveJson(value, name) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(value, null, 2)], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function downloadBackup() {
  saveJson(viewedJournalBackup(), "atelier-before-sync.json");
}
function downloadLocalFollowBackup() {
  const value = (0, import_chunk_GUINEFIU.localFollowBackup)();
  if (value == null) throw new Error("\u672C\u5730\u5173\u6CE8\u5C1A\u672A\u9996\u6B21\u5408\u5E76\uFF0C\u5907\u4EFD\u5C06\u5728\u9996\u6B21\u5408\u5E76\u524D\u4FDD\u5B58");
  saveJson(value, "atelier-local-following-before-sync.json");
}
async function downloadFullLocalBackup() {
  const snapshot = await buildPcBackupSnapshot("manual");
  saveJson(snapshot, `bili-atelier-backup-${formatUtcDate()}.json`);
}
function startSync() {
  startViewedJournal(() => {
    notify();
    schedulePush();
  });
  (0, import_chunk_GUINEFIU.onLocalFollowMutation)(() => {
    notify();
    schedulePush();
  });
  if (typeof GM_addValueChangeListener === "function") {
    GM_addValueChangeListener(viewedJournalPulseKey, (_, __, ___, remote) => {
      if (remote) {
        syncViewedJournalFromRemote(true);
        notify();
      }
    });
    for (const key of [pullIntervalKey, lastPullAtKey, `${prefix2}paused`]) {
      GM_addValueChangeListener(key, (_, __, ___, remote) => {
        if (remote) {
          notify();
          scheduleNextCheck();
        }
      });
    }
    for (const key of [lastPushAtKey, `${prefix2}success`, `${prefix2}error`, usageKey]) {
      GM_addValueChangeListener(key, (_, __, ___, remote) => {
        if (remote) notify();
      });
    }
  }
  const onActivity = () => recordInteraction(false);
  if (typeof document.addEventListener === "function") {
    for (const type of ["pointerdown", "keydown", "wheel", "scroll", "mousemove"]) {
      document.addEventListener(type, onActivity, { passive: true, capture: true });
    }
  }
  window.addEventListener("online", () => {
    failures = 0;
    retryAfter = 0;
    if (lastNote === "\u9000\u907F\u91CD\u8BD5\u4E2D" || lastNote === "\u540C\u6B65\u5931\u8D25\uFF0C\u9000\u907F\u91CD\u8BD5\u4E2D" || lastNote === "\u4E0A\u4F20\u5931\u8D25\uFF0C\u9000\u907F\u91CD\u8BD5\u4E2D") lastNote = "";
    notify();
    triggerWake(SYNC_POLICY.wakeDelayMs);
  });
  window.addEventListener("pagehide", () => {
    window.clearTimeout(pushTimer);
    pushTimer = 0;
    window.clearTimeout(wakeTimer);
    wakeTimer = 0;
    window.clearTimeout(pullTimer);
    pullTimer = 0;
    releaseLease();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.clearTimeout(wakeTimer);
      wakeTimer = 0;
      window.clearTimeout(pullTimer);
      pullTimer = 0;
      if (!paused() && totalPending() > 0 && viewedJournalMerged()) {
        window.clearTimeout(pushTimer);
        pushTimer = 0;
        pushFirstQueuedAt = 0;
        void pushPending();
      }
    } else {
      syncViewedJournalFromRemote();
      recordInteraction(true);
      triggerWake(SYNC_POLICY.wakeDelayMs);
    }
  });
  window.addEventListener("focus", () => {
    if (document.hidden) return;
    syncViewedJournalFromRemote();
    recordInteraction(true);
    triggerWake(SYNC_POLICY.wakeDelayMs);
  });
  triggerWake(SYNC_POLICY.wakeDelayMs);
}
  },
  "./core-core-info-log.js"(require, module, exports) {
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
    for (let key4 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key4) && key4 !== except)
        __defProp(to, key4, { get: () => from[key4], enumerable: !(desc = __getOwnPropDesc(from, key4)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  __commonJS: () => __commonJS,
  __toESM: () => __toESM,
  activeSkinDriver: () => activeSkinDriver,
  aeroControlScale: () => aeroControlScale,
  aeroGlyphClose: () => aeroGlyphClose,
  aeroGlyphMin: () => aeroGlyphMin,
  aeroGlyphRestore: () => aeroGlyphRestore,
  aeroSchemeNames: () => aeroSchemeNames,
  aeroSoundClips: () => aeroSoundClips,
  appearanceChanged: () => appearanceChanged,
  appearanceState: () => appearanceState,
  areaFor: () => areaFor,
  arrow_curve_default: () => arrow_curve_default,
  atelierAreas: () => atelierAreas,
  atelierIcons: () => atelierIcons,
  atelierPanelId: () => atelierPanelId,
  atelierTabs: () => atelierTabs,
  balloon_ellipsis_default: () => balloon_ellipsis_default,
  balloons_default: () => balloons_default,
  bindFixedSkinIcon: () => bindFixedSkinIcon,
  bindSkinIcon: () => bindSkinIcon,
  catalog_default: () => catalog_default,
  currentControlCss: () => currentControlCss,
  currentPixelScale: () => currentPixelScale,
  currentSkinId: () => currentSkinId,
  defaultLauncherPos: () => defaultLauncherPos,
  ensureAppearance: () => ensureAppearance,
  ensureLunaTheme: () => ensureLunaTheme,
  folder_default: () => folder_default,
  heart_default: () => heart_default,
  ie_back_default: () => ie_back_default,
  ie_favorites_16_default: () => ie_favorites_16_default,
  ie_forward_default: () => ie_forward_default,
  ie_go_16_default: () => ie_go_16_default,
  ie_history_16_default: () => ie_history_16_default,
  ie_history_default: () => ie_history_default,
  ie_home_default: () => ie_home_default,
  ie_mail_default: () => ie_mail_default,
  ie_media_16_default: () => ie_media_16_default,
  ie_media_default: () => ie_media_default,
  ie_new_window_default: () => ie_new_window_default,
  ie_notes_16_default: () => ie_notes_16_default,
  ie_notes_default: () => ie_notes_default,
  image: () => image,
  interfaceChanged: () => interfaceChanged,
  lunaSchemeNames: () => lunaSchemeNames,
  lunaTokens: () => lunaTokens,
  money_coin_default: () => money_coin_default,
  notifyAtelierDataChanged: () => notifyAtelierDataChanged,
  observeCrispText: () => observeCrispText,
  openAtelier: () => openAtelier,
  pageZoomAttribute: () => pageZoomAttribute,
  pixelScaleLabel: () => pixelScaleLabel,
  pixelScales: () => pixelScales,
  placeFixed: () => placeFixed,
  previewSound: () => previewSound,
  ratioKey: () => ratioKey,
  readCachedResourceUrl: () => readCachedResourceUrl,
  readInterfacePrefs: () => readInterfacePrefs,
  readLauncherPos: () => readLauncherPos,
  readPixelScale: () => readPixelScale,
  readSoundPreferences: () => readSoundPreferences,
  readUiPreferences: () => readUiPreferences,
  registerAtelierNavigation: () => registerAtelierNavigation,
  relayRemoteChanges: () => relayRemoteChanges,
  relayUiPreferences: () => relayUiPreferences,
  saveInterfacePrefs: () => saveInterfacePrefs,
  saveLauncherPos: () => saveLauncherPos,
  savePixelScale: () => savePixelScale,
  saveUiPreferences: () => saveUiPreferences,
  screenHeight: () => screenHeight,
  screenRatio: () => screenRatio,
  screenWidth: () => screenWidth,
  setZoomedCss: () => setZoomedCss,
  sharedControlCss: () => sharedControlCss,
  showInfoLog: () => showInfoLog,
  skinDriverChanged: () => skinDriverChanged,
  skinStorageKey: () => skinStorageKey,
  sound: () => sound,
  soundPlaybackStatus: () => soundPlaybackStatus,
  soundPreferencesChanged: () => soundPreferencesChanged,
  soundTask: () => soundTask,
  star_default: () => star_default,
  startInterfacePrefs: () => startInterfacePrefs,
  startSounds: () => startSounds,
  stopSoundPreview: () => stopSoundPreview,
  television_default: () => television_default,
  thumb_up_default: () => thumb_up_default,
  toggleAtelier: () => toggleAtelier,
  trackContentVisibility: () => trackContentVisibility,
  vh: () => vh,
  views_default: () => views_default,
  waitForAppearanceReady: () => waitForAppearanceReady,
  writeSoundPreferences: () => writeSoundPreferences,
  xpButtonCss: () => xpButtonCss,
  xpCheckCss: () => xpCheckCss,
  xpFieldCss: () => xpFieldCss,
  xpFont: () => xpFont,
  xpScrollbarCss: () => xpScrollbarCss,
  xpSelectCss: () => xpSelectCss,
  zoomChanged: () => zoomChanged,
  zoomOf: () => zoomOf,
  zoomWholePage: () => zoomWholePage
});
module.exports = __toCommonJS(stdin_exports);
var __create = Object.create;
var __defProp2 = Object.defineProperty;
var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
var __getOwnPropNames2 = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp2 = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames2(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps2 = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key4 of __getOwnPropNames2(from))
      if (!__hasOwnProp2.call(to, key4) && key4 !== except)
        __defProp2(to, key4, { get: () => from[key4], enumerable: !(desc = __getOwnPropDesc2(from, key4)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps2(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp2(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var key = "BiliAtelier_Interface";
var interfaceChanged = "atelier-interface-changed";
var share = (value2, fallback2) => typeof value2 === "number" && Number.isFinite(value2) ? Math.round(Math.min(1, Math.max(0.1, value2)) * 20) / 20 : fallback2;
function readInterfacePrefs() {
  const stored = (typeof GM_getValue === "function" ? GM_getValue(key, {}) : {}) ?? {};
  return {
    danmakuFont: stored.danmakuFont === "native" ? "native" : "pixel",
    pbpOpacity: share(stored.pbpOpacity, 1),
    viewedDim: stored.viewedDim !== false,
    viewedOpacity: share(stored.viewedOpacity, 0.45),
    userCard: stored.userCard !== false,
    pictureWindow: stored.pictureWindow !== false,
    ipLocation: stored.ipLocation !== false,
    compactBar: stored.compactBar !== false
  };
}
function saveInterfacePrefs(change) {
  if (typeof GM_setValue === "function") GM_setValue(key, { ...readInterfacePrefs(), ...change });
  window.dispatchEvent(new Event(interfaceChanged));
}
var relayed = /* @__PURE__ */ new Set();
function relayRemoteChanges(name, event) {
  if (relayed.has(name) || typeof GM_addValueChangeListener !== "function") return;
  relayed.add(name);
  GM_addValueChangeListener(name, (_name, _old, _value, remote) => {
    if (!remote) return;
    window.dispatchEvent(typeof CustomEvent === "function" ? new CustomEvent(event, { detail: { remote: true } }) : new Event(event));
  });
}
function interfaceCss(prefs = readInterfacePrefs()) {
  return `:root{--atelier-pbp-opacity:${prefs.pbpOpacity};--atelier-viewed-opacity:${prefs.viewedDim ? prefs.viewedOpacity : 1}}` + (prefs.ipLocation ? "" : "\n.acm-where{display:none!important}\n.atelier-ip-location{display:none!important}");
}
var started = false;
function startInterfacePrefs() {
  if (started) return;
  started = true;
  const style = document.createElement("style");
  style.id = "atelier-interface";
  const paint = () => {
    style.textContent = interfaceCss();
    if (!style.isConnected) (document.head || document.documentElement).append(style);
  };
  paint();
  window.addEventListener(interfaceChanged, paint);
  relayRemoteChanges(key, interfaceChanged);
}
var image = (part, state2, fill = true) => `border-image-source:var(--xp-${part}-${state2});border-image-slice:var(--xp-${part}-slice)${fill ? " fill" : ""};border-image-width:var(--xp-${part}-edge);border-image-repeat:stretch`;
var xpFont = "font:var(--xp-font-size)/var(--xp-line) var(--xp-font)";
var groupSelector = (selector) => {
  const s = selector.trim();
  return s.includes(",") && !/^:is\(.*\)$/.test(s) ? `:is(${s})` : s;
};
function xpButtonCss(selector, important = false) {
  const s = groupSelector(selector), i = important ? "!important" : "";
  return `${s}{${xpFont}${i};color:var(--xp-ink)${i};box-sizing:border-box${i};display:inline-flex;align-items:center;justify-content:center;gap:4px;cursor:default;min-height:23px;padding:2px 9px${i};margin:0;border:0 solid transparent${i};border-radius:0${i};box-shadow:none${i};text-decoration:none${i};text-shadow:none${i};white-space:nowrap;background:var(--xp-fallback,var(--xp-face))${i};${image("button", 0).split(";").map((rule) => rule + i).join(";")};image-rendering:pixelated;outline:none}
${s}:hover{border-image-source:var(--xp-button-1)${i}}
${s}:active{border-image-source:var(--xp-button-2)${i}}
${s}[aria-pressed=true]:not(.btnIsView){border-image-source:var(--xp-button-pressed,var(--xp-button-2))${i};background:var(--xp-fallback,var(--xp-pressed-bg))${i};color:var(--xp-pressed-ink)${i}}
${s}.acm-hate[aria-pressed=true]{border-image-source:var(--xp-button-danger,var(--xp-button-2))${i};background:var(--xp-fallback,var(--xp-pressed-danger-bg))${i};color:var(--xp-pressed-danger-ink)${i}}
${s}.btnIsView{border-image-source:var(--xp-button-2)${i};background:var(--xp-fallback,var(--xp-viewed-bg))${i};color:var(--xp-viewed-ink)${i}}
${s}:focus-visible{border-image-source:var(--xp-button-4)${i};outline:1px dotted var(--xp-ink)${i};outline-offset:-4px${i}}
${s}:disabled{border-image-source:var(--xp-button-3)${i};color:var(--xp-graytext)${i}}
${s}.xp-default{border-image-source:var(--xp-button-4)${i}}`;
}
function xpFieldCss(selector) {
  const s = groupSelector(selector);
  return `${s}{${xpFont};color:var(--xp-ink);background:var(--xp-window);border:1px solid var(--xp-edge);border-radius:0;box-shadow:none;outline:none;padding:2px 3px;margin:0;box-sizing:border-box;filter:var(--xp-crisp)}
${s}:is(:disabled,[readonly]){background:var(--xp-face)}${s}:disabled{color:var(--xp-graytext)}
${s}::placeholder{color:var(--xp-graytext);opacity:1}`;
}
function xpSelectCss(selector) {
  const s = groupSelector(selector);
  return `${s}{appearance:none;-webkit-appearance:none;padding-right:calc(var(--xp-combo-w,15px) + 4px);background:var(--xp-combo-0) right 1px center/var(--xp-combo-w,15px) calc(100% - 2px) no-repeat,var(--xp-window);image-rendering:pixelated}
${s}:hover{background-image:var(--xp-combo-1)}${s}:active{background-image:var(--xp-combo-2)}${s}:disabled{background-image:var(--xp-combo-3)}`;
}
function xpCheckCss(selector, part) {
  const s = groupSelector(selector), checked = part === "checkbox" ? 4 : 4;
  return `${s}{appearance:none;-webkit-appearance:none;flex:none;width:var(--xp-${part}-w,13px);height:var(--xp-${part}-h,13px);margin:0 4px 0 0;padding:0;border:0;border-radius:0;vertical-align:middle;background:var(--xp-${part}-0) center/100% 100% no-repeat;image-rendering:pixelated;outline-offset:1px}
${s}:hover{background-image:var(--xp-${part}-1)}${s}:active{background-image:var(--xp-${part}-2)}${s}:disabled{background-image:var(--xp-${part}-3)}
${s}:checked{background-image:var(--xp-${part}-${checked})}${s}:checked:hover{background-image:var(--xp-${part}-${checked + 1})}${s}:checked:active{background-image:var(--xp-${part}-${checked + 2})}${s}:checked:disabled{background-image:var(--xp-${part}-${checked + 3})}
${part === "checkbox" ? `${s}:indeterminate{background-image:var(--xp-checkbox-8)}` : ""}`;
}
function xpScrollbarCss(scope) {
  const s = scope.split(",").flatMap((part) => [`${part.trim()}::-webkit-scrollbar`, `${part.trim()} ::-webkit-scrollbar`]);
  const pseudo = (name) => scope.split(",").flatMap((part) => [`${part.trim()}::-webkit-scrollbar-${name}`, `${part.trim()} ::-webkit-scrollbar-${name}`]).join(",");
  const button = (axis2, edge, direction, from) => {
    const sel = pseudo(`button:${axis2}:${edge}:${direction}`);
    return `${sel}{display:block;width:var(--xp-arrow-w,17px);height:var(--xp-arrow-h,17px);background:var(--xp-arrow-${from}) center/100% 100% no-repeat}
${pseudo(`button:${axis2}:${edge}:${direction}:hover`)}{background-image:var(--xp-arrow-${from + 1})}${pseudo(`button:${axis2}:${edge}:${direction}:active`)}{background-image:var(--xp-arrow-${from + 2})}`;
  };
  return `${s.join(",")}{width:var(--xp-arrow-w,17px);height:var(--xp-arrow-h,17px);image-rendering:pixelated}
${pseudo("button")}{display:none}
${button("vertical", "start", "decrement", 0)}${button("vertical", "end", "increment", 4)}${button("horizontal", "start", "decrement", 8)}${button("horizontal", "end", "increment", 12)}
${pseudo("track:vertical")}{${image("shaft-v", 0)}}${pseudo("track:horizontal")}{${image("shaft-h", 0)}}
${pseudo("thumb:vertical")}{min-height:30px;${image("thumb-v", 0)};background:var(--xp-gripper-v-0) center/var(--xp-gripper-v-w) var(--xp-gripper-v-h) no-repeat}
${pseudo("thumb:vertical:hover")}{border-image-source:var(--xp-thumb-v-1);background-image:var(--xp-gripper-v-1)}${pseudo("thumb:vertical:active")}{border-image-source:var(--xp-thumb-v-2);background-image:var(--xp-gripper-v-2)}
${pseudo("thumb:horizontal")}{min-width:30px;${image("thumb-h", 0)};background:var(--xp-gripper-h-0) center/var(--xp-gripper-h-w) var(--xp-gripper-h-h) no-repeat}
${pseudo("thumb:horizontal:hover")}{border-image-source:var(--xp-thumb-h-1);background-image:var(--xp-gripper-h-1)}${pseudo("thumb:horizontal:active")}{border-image-source:var(--xp-thumb-h-2);background-image:var(--xp-gripper-h-2)}
${pseudo("corner")}{background:var(--xp-face)}`;
}
var ui = "[data-bili-blocker-ui]";
var xpComponentCss = `
.xp-text{position:relative;filter:var(--xp-crisp)}
${ui},${ui} *,${ui} *::before,${ui} *::after{transition:none!important;animation-duration:0s!important;scroll-behavior:auto!important}
${ui} ::selection{background:var(--xp-highlight);color:var(--xp-highlight-ink)}
${ui} :focus-visible{outline:1px dotted var(--xp-ink);outline-offset:-3px}
${ui} img{image-rendering:pixelated}
${xpButtonCss(":is(.xp-button,.luna-button,.lf-button,.luna-history button)")}
${xpFieldCss(`.xp-field,${ui} :is(input:not([type]),input[type=text],input[type=search],input[type=number],input[type=url],input[type=password],textarea,select)`)}
${xpSelectCss(`select.xp-field,${ui} :is(select,select.xp-field)`)}
${xpCheckCss(`.xp-check,${ui} input[type=checkbox]`, "checkbox")}
${xpCheckCss(`.xp-radio,${ui} input[type=radio]`, "radio")}
${xpScrollbarCss(ui)}
/* Only the caption has rounded corners, and they are see-through. Nothing
   may paint behind them: the face starts below the caption, and the side
   frames start there too (an empty top slice the height of the caption). */
.xp-window{box-sizing:border-box;display:flex;flex-direction:column;min-width:0;color:var(--xp-ink);background:linear-gradient(var(--xp-face),var(--xp-face)) 0 var(--xp-caption-h,29px)/100% 100% no-repeat;border:0 solid var(--xp-caption);border-width:var(--xp-frame-edge,0 4px 4px 4px);${image("frame", 0, false)};border-image-width:var(--xp-caption-h,29px) var(--xp-frame-r,4px) var(--xp-frame-b,4px) var(--xp-frame-l,4px);image-rendering:pixelated}
.xp-window[data-inactive]{border-image-source:var(--xp-frame-1)}
.xp-caption{position:relative;box-sizing:border-box;flex:none;display:flex;align-items:center;gap:3px;min-height:var(--xp-caption-h,29px);margin:0 calc(-1 * var(--xp-frame-r,4px)) 0 calc(-1 * var(--xp-frame-l,4px));padding:3px 5px 2px 6px;color:var(--xp-caption-ink);background:var(--xp-fallback-caption,var(--xp-caption));${image("caption", 0)};image-rendering:pixelated;user-select:none}
.xp-window[data-inactive]>.xp-caption{border-image-source:var(--xp-caption-1);color:var(--xp-inactive-caption-text,var(--xp-inactive-caption-ink));background:var(--xp-fallback-caption,var(--xp-inactive-caption))}
.xp-caption :is(h1,h2,.xp-caption-title){flex:1;min-width:0;margin:0;padding:0;font:bold var(--xp-caption-size)/var(--xp-line) var(--xp-caption-font);color:inherit;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:var(--xp-dot) var(--xp-dot) var(--xp-caption-shadow)}
.xp-window[data-inactive]>.xp-caption :is(h1,h2,.xp-caption-title){text-shadow:none}
.xp-caption img{flex:none;width:16px;height:16px;object-fit:contain}
.xp-caption-button{--n:var(--xp-close-0);--h:var(--xp-close-1);--p:var(--xp-close-2);flex:none;width:var(--xp-close-w,21px);height:var(--xp-close-h,21px);padding:0;margin:0;border:0;border-radius:0;background:var(--n) center/100% 100% no-repeat;image-rendering:pixelated;cursor:default}
.xp-caption-button:hover{background-image:var(--h)}.xp-caption-button:active{background-image:var(--p)}
${["minimize", "maximize", "restore", "close"].map((kind) => `.xp-caption-button[data-kind=${kind}]{--n:var(--xp-${kind}-0);--h:var(--xp-${kind}-1);--p:var(--xp-${kind}-2)}.xp-window[data-inactive] .xp-caption-button[data-kind=${kind}]{--n:var(--xp-${kind}-4);--h:var(--xp-${kind}-5);--p:var(--xp-${kind}-6)}`).join("")}
.xp-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:1px;padding:2px;background:var(--xp-face);border-bottom:1px solid var(--xp-line);box-shadow:0 1px var(--xp-light3d)}
.xp-tool{${xpFont};color:var(--xp-ink);display:inline-flex;align-items:center;gap:4px;min-height:22px;padding:2px 7px;margin:0;border:0 solid transparent;border-radius:0;background:transparent;box-shadow:none;cursor:default;white-space:nowrap;image-rendering:pixelated}
.xp-tool:hover{${image("tool", 1)}}.xp-tool:active{${image("tool", 2)}}
.xp-tool[aria-pressed=true]{${image("tool", 4)};background:var(--xp-fallback,var(--xp-pressed-bg));color:var(--xp-pressed-ink)}.xp-tool[aria-pressed=true]:hover{border-image-source:var(--xp-tool-5);color:var(--xp-pressed-ink)}
.xp-tool:disabled{color:var(--xp-graytext);border-image:none}
.xp-tool-separator{flex:none;align-self:stretch;width:0;margin:2px 3px;border-left:1px solid var(--xp-shadow3d);border-right:1px solid var(--xp-light3d)}
.xp-tabs{display:flex;align-items:flex-end;flex-wrap:wrap;padding:2px 2px 0;position:relative;z-index:1;margin-bottom:-1px}
.xp-tab{${xpFont};color:var(--xp-ink);position:relative;top:0;display:inline-flex;align-items:center;gap:4px;min-height:21px;padding:2px 7px 3px;margin:0;border:0 solid transparent;border-radius:0;background:var(--xp-fallback,var(--xp-face));${image("tab", 0)};image-rendering:pixelated;cursor:default;white-space:nowrap}
.xp-tab:first-child{border-image-source:var(--xp-tab-left-0)}
.xp-tab:hover{border-image-source:var(--xp-tab-1)}.xp-tab:first-child:hover{border-image-source:var(--xp-tab-left-1)}
.xp-tab:is([aria-selected=true],[aria-current=page]){top:-1px;z-index:2;border-image-source:var(--xp-tab-2);background:var(--xp-fallback,var(--xp-tab-active-bg));color:var(--xp-pressed-ink);box-shadow:0 1px 0 var(--xp-tab-active-bg,var(--xp-window))}
.xp-tab:first-child:is([aria-selected=true],[aria-current=page]){border-image-source:var(--xp-tab-left-2)}
.xp-tab:focus-visible{outline-offset:-4px}
.xp-tabpanel{position:relative;background:var(--xp-tab-body-0) left top/100% var(--xp-tab-body-h) no-repeat,var(--xp-window);border:0 solid var(--xp-edge);${image("tab-pane", 0, false)};border-width:1px;image-rendering:pixelated}
.xp-status{display:flex;align-items:stretch;gap:2px;flex:none;min-height:22px;padding:2px 3px 1px;background:var(--xp-face);border-top:1px solid var(--xp-light3d);color:var(--xp-ink)}
.xp-status-pane{flex:1;min-width:0;display:flex;align-items:center;padding:0 4px;border:1px solid;border-color:var(--xp-shadow3d) var(--xp-light3d) var(--xp-light3d) var(--xp-shadow3d);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.xp-status-pane:empty{visibility:hidden}
.xp-progress{position:relative;box-sizing:border-box;overflow:hidden;flex:none;width:120px;height:var(--xp-progress-track-h,19px);background:var(--xp-fallback,var(--xp-window));border:0 solid var(--xp-edge);${image("progress-track", 0)};image-rendering:pixelated}
.xp-progress>i{position:absolute;top:3px;bottom:3px;left:3px;width:calc((100% - 6px) * var(--value,0));background:var(--xp-progress-chunk-0) left top/var(--xp-progress-chunk-w) 100% repeat-x;image-rendering:pixelated}
.xp-progress[data-marquee]>i{width:calc(var(--xp-progress-chunk-w,8px) * 5);animation:xp-marquee 2.4s steps(24,end) infinite!important;animation-duration:2.4s!important}
@keyframes xp-marquee{from{left:calc(var(--xp-progress-chunk-w,8px) * -5)}to{left:100%}}
.xp-groupbox{position:relative;margin:10px 0 0;padding:12px 9px 9px;border:0 solid var(--xp-line);border-width:var(--xp-group-box-edge,1px);${image("group-box", 0, false)};image-rendering:pixelated}
.xp-groupbox>:is(legend,h3,.xp-groupbox-title):first-child{position:absolute;top:calc(var(--xp-line) / -2);left:6px;margin:0;padding:0 2px;background:var(--xp-face);color:var(--xp-group-text);font-weight:normal}
.xp-taskpane{box-sizing:border-box;display:flex;flex-direction:column;gap:15px;padding:12px;overflow:auto;background:linear-gradient(var(--xp-gradient1),var(--xp-gradient2))}
.xp-task-head{${xpFont};font-weight:bold;box-sizing:border-box;width:100%;display:flex;align-items:center;justify-content:space-between;gap:4px;min-height:var(--xp-task-head-h,25px);padding:0 1px 0 11px;margin:0;color:var(--xp-task-text);border:0 solid transparent;border-radius:0;background:var(--xp-fallback,var(--xp-window));${image("task-head", 0)};image-rendering:pixelated;cursor:default;text-align:left}
.xp-task-head::after{content:"";flex:none;width:var(--xp-task-collapse-w,19px);height:var(--xp-task-collapse-h,19px);background:var(--xp-task-collapse-0) center/100% 100% no-repeat}
.xp-task-head:hover{color:var(--xp-task-link)}.xp-task-head:hover::after{background-image:var(--xp-task-collapse-1)}
.xp-task-group[data-collapsed] .xp-task-head::after{background-image:var(--xp-task-expand-0)}.xp-task-group[data-collapsed] .xp-task-head:hover::after{background-image:var(--xp-task-expand-1)}
.xp-task-group[data-special] .xp-task-head{color:var(--xp-special-text);border-image-source:var(--xp-special-head-0)}
.xp-task-group[data-special] .xp-task-head::after{background-image:var(--xp-special-collapse-0)}.xp-task-group[data-special] .xp-task-head:hover::after{background-image:var(--xp-special-collapse-1)}
.xp-task-body{display:flex;flex-direction:column;gap:2px;padding:9px 10px 10px;color:var(--xp-task-link);background:var(--xp-fallback,var(--xp-task-fill));border:0 solid transparent;${image("task-body", 0)};image-rendering:pixelated}
.xp-task-group[data-special] .xp-task-body{border-image-source:var(--xp-special-body-0)}
.xp-task-group[data-collapsed] .xp-task-body{display:none}
.xp-task-link{${xpFont};display:flex;align-items:center;gap:6px;width:100%;padding:2px 0;margin:0;border:0;background:none;color:var(--xp-task-link);text-align:left;cursor:pointer;text-decoration:none}
.xp-task-link:hover{text-decoration:underline;color:var(--xp-link-hover,var(--xp-task-link))}.xp-task-link[aria-current=page]{background:var(--xp-pressed-bg);color:var(--xp-pressed-ink);box-shadow:inset 2px 0 0 var(--xp-pressed-border)}
.xp-task-link img{width:16px;height:16px;flex:none}
.xp-menu{box-sizing:border-box;padding:2px;background:var(--xp-window);color:var(--xp-ink);border:1px solid var(--xp-shadow3d);box-shadow:2px 2px 2px #0006}
.xp-menu-item{${xpFont};display:flex;align-items:center;gap:6px;width:100%;min-height:22px;padding:2px 18px 2px 4px;margin:0;border:0;border-radius:0;background:transparent;color:inherit;text-align:left;cursor:default}
.xp-menu-item:is(:hover,:focus){background:var(--xp-highlight);color:var(--xp-highlight-ink);outline:none}
.xp-menu-separator{height:0;margin:3px 1px;border-top:1px solid var(--xp-shadow3d);border-bottom:1px solid var(--xp-light3d)}
.xp-tooltip{position:fixed;z-index:2147483647;box-sizing:border-box;max-width:min(420px,calc(100vw - 16px));padding:1px 4px 2px;${xpFont};color:var(--xp-info-ink);background:var(--xp-info);border:1px solid var(--xp-ink);box-shadow:2px 2px 2px #0005;white-space:pre-wrap;overflow-wrap:anywhere;pointer-events:none}
`;
var xpControlCss = `.xp-text{position:relative;filter:var(--xp-crisp)}
${xpButtonCss(".atelier-control", true)}
.atelier-control:hover,.atelier-control:active{transition:none!important}
.atelier-control[data-confirm-block=true]{color:var(--xp-danger)!important}
.btnView.atelier-control,.bili-blocker-inline-action.atelier-control{width:auto!important;min-width:40px;height:auto!important;min-height:21px;padding:1px 6px!important;line-height:var(--xp-line)!important}
.bili-blocker-inline-action.atelier-control{min-width:52px}
.bili-blocker-home-video-action.atelier-control,.bili-blocker-home-live-action.atelier-control,.bili-blocker-space-profile-action.atelier-control,.vl-up-block.atelier-control{min-width:58px}`;
var warned = false;
function unavailable() {
  if (warned) return;
  warned = true;
  console.warn("[Bili Atelier] \u90E8\u5206\u754C\u9762\u8D44\u6E90\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5 Tampermonkey \u7684\u811A\u672C\u66F4\u65B0\u3002\u6587\u5B57\u63A7\u4EF6\u548C\u6570\u636E\u529F\u80FD\u4ECD\u53EF\u4F7F\u7528\u3002");
}
function readCachedResourceUrl(name) {
  try {
    const url = GM_getResourceURL(name);
    if (typeof url === "string" && /^(?:data:|blob:)/.test(url)) return url;
  } catch {
  }
  unavailable();
  return "";
}
function readCachedResourceJson(name) {
  try {
    return JSON.parse(GM_getResourceText(name));
  } catch {
    unavailable();
    return null;
  }
}
var atelier_icon_default = readCachedResourceUrl("atelier_atelier_icon_png");
var nav_users_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAh1SURBVFhH7VZbbFxXFV3zHs94ZjwTOx6/YydOnTRxE2Pixk3btG6TWi2QRwnQqOXRSKiqwhcfCImPUoR4fEBVQPCBCg0qEWoa0ZQ0jxKalLyITZImsRPjOI7tmfGMPe/XvXPv3Ms617Fxqn4ghAQf3dKaM3Nn77vX3mfvfQ4+kf+1mO6s/xX5+R68XB1csa2h/f41ZTmLXGIqe/Pm8HtnrhV+tP8MPqRKkdAN5TvycQT8xPNLly7dVltba1FV1TQxMTGVz+dP8/lrRI5QibvkF3vw+rqeJ59tXdsPi9OHspSGko8hN3MD1y7/tbDveOiFtwfwDlVThGYYUSx31nl5tKGh4eyuXbs+s2PHjuYNGzY0tre3N65cuXK13+/fmkgkviBJ0m3qTRGChBGNiLzjns699Y3t4id0pQCbawngqEI+E6OTkm2pK91/6VbpQrqAaarIhiJlMYGvtba2Hujr63PSGaxWq4G6ujo0NzfD6XTCbDb7w+HwFkVRBqg/Q8g//Qr8FXbr74N1zQ6TrpBWAWabExaHByaTBbHoFCRVg5ybtapyrurybfyddgmiTCwQaG1qajrY1dXl1DSNhib4fD4EAgE4HA4MDAzg4sWLiEQi8Hq9FcXMTGupjPO0iz/ZhS+2NdV/fjoaoZ2Z4WsITQwhdeMEpNETqMiMwyonUTTZIRUSnpNDuEA7kUFRD7CKD5vN9tvly5f7SqUSmGLY7XZw33H+/HmMXvkQXflpbPXb4a+04kK5jLdslu6cXO6kaZhF9MiW3l6U+DwcjXEtoWNVEzxObgcDAZ+DQbWlM0gl4wEg2UQ7HxEXvgWBVhbbg7quQxAQEYto1xZuYXuLG90bHHAHGuEJuuGpdmK3qmDjudv2Vz9I9F0IYXBZXV0bDWG32bCsvm7OqRC+bwEkEahwoqHKaeM/JIEKQ4fCnOF5phWyLBvIZrNYVzGNX7+4Ars/V4+1jwfRdn8tahqdcNrKsNhNCLptaHJhFW2DqqpZobIemTlB5C7wfVBYFwL8PRrmXsz5XBAz090loi8Wi0b6Q6EQvrTWg2yhzHQyK5IKNS9BLpSQySisA24RbGAiRDRLipJs/ljn844FiZIgoGB0OpOnTYagwpyYWel+4VigUCgYGWissCCdVhCLyYbDcLjIVcbsbAm5nIpUqgRNNWaIfSiUughZOBXOuAqHC7hDht8j8TiGp1TRgqIDjAIUYqbj7DwBkYUacxH5vGoQEEilFCSTc9+TybksJLgmqEb7ciqPq+OxGB3RochEcRGM6ElAKeHKRFg9M4IR2kQJMcwMMbPtjiwmMJ7V7jguGatwmMvd/TsUySOcB72i8Oq7OHhpMhyd2wbhcBHkORKhRAK/ORu/zSEkhtiksBPOhYg5EGH1P8Ped4sHoh6cagn1ds6vksZt1PhuzfheLGpIksjViZz05zROUn2QGAsG5FzAo/dXsn0VVnyJRSlQZA2Mp1LYNzCe/NlR/Th1zxGXCVEHhggCBTod48x/jNkw2uPqrAwHe9dnNqFMx5JUvgMN18fSOJXUhiJiED2AvHe795vl3u4XhtMOhy9+C2XaZRh1nNkc4b6/NTODV/6mXSnNQpwlHxBiCBlTUIggIA6GEEkMkkQVx6xH0VE5wX3ucJphYxuL6AWBick8Ligd0mlJOYWHJGfPcz0/3PnUzs7ezl7HTL4Fn9ryK8TyWST5gnjVemRWfx1/sEpoe6KlIWKOWNUh9RB9iVZcIDB/Gore9Jq8nZ2mpt3fbqy/d+v60V+iYfJPqGBHaJoOyeSFbfM3cKZ6p5i2iJgP4Yk90wgGPBwyAdw8O4XvbfsJW5cRCdJc9+5/Bu3dQeh2HeORcRx+/fDp0hulPfR1i2CR/Oss0C3db1QsXfH0m/0PPdW7/r4OXLbdi84XvwtPTz9cjz6H6q9+HzV9/bg9kcSn71mFemsPjh1won0jZ71NQ2J2Fk/f91l47YDHAbzy3kswNSjw+r3IlXLQrTo0j9YcjUbNCOEqfWYJbWEqVbpq3n94de8ar8MLi27FIz1rcPjcOIKPbUawbzMCbX5U8qZg5fjhEOIMt6G7fiNOHqxFXsljJDlilLZ465nJSzgSOoLq2mrDuVyWUeARXdVYBd8m37NUWUt4iLmxaNnw5str6lZ3mlROOLatcGChg1XNbTh69AZcLiwgNqUYOmxtOOCCnmhBWk7DwdCPjbxvEPjO4W9h0wObkCwmDQIGlBw7RIG7xe1BKx6nWq3wbxBwOzxftvLsVmTdcF7kW6SsjprKAMKjOsbGZuecx9I8Eb2QOEZkjiGlLFqtaDiqaajBoUt/xA/eeQnuBjtSUordkDHIJSUex9TLyTTk9jB9DfysIWwGgQq7qynNO1yWEDoKy6PATi2kgc5lK7F/303OBwWnTk3C71hiEFBLOjISbQpZxJIxFLQCBqN/wbv/+B1sPhsnZcJAvBA30p/mFU1kIjXLGxn50C2rBRajC7wPHtfrfLWotLuxxB1gEXm41ybwYgMzyzRFNhWtU7hxqYT2ynVQOGRmc3Fcj1xW46Efj+rVJyRr0Oq1Vlk9lTWVbm+T11XW5jpNY8vIqoz8VF6SIlKmfLU8hmEc419vE1cMAvaeA8M+V3WH31UFl90FHwm4HW7YrXZYzcadBYMsLJvFBgt3LRQdzOViZyN67MiQXhi/zr9FW4moKglRXGIVQ22+y4QIRqJOxVVumBC35Jn5OdBiqtu+1+RqfpjHnNil+ecLosvRPORoWs9ei6CUEMNklpggRgkx3URfi7QKe7GK43rxezgdjGNYkODmGoeZOq8g2DYSy4hqQrzgoyIiEFGKQhdX63mI3zx17r7v/7uymKFIlyDy0dTNixjZ4iouIhUQhP4jp5/I/5EA/wThuHXkPk14XgAAAABJRU5ErkJggg==";
var nav_control_panel_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAkaSURBVFhHpVd5bBzVGf/N7M6uvWt7fV+J48THmhBMCCFtAiFRoVJbCOWQSNUDQQDRVkVtpVatekD5g6ZFCIEa0SZqVVWioUqVFqEUmtDSAOEIR0oiwDg+EuNr78s7u3PP9Pve2g6l2GnaT/o8OzPvvd/vO97vjSX8byatHYg2eK7XaVtWc6i2pr2+qSFaG6mNFgvFuZHh0Ufi8fg0jTPJPTFjCVuOgHi3eetVbaVstl8JKP2Au6ZlxYrepvbOjrqW1uaGto7Otu7uRtMfQc4OI6lXY+aVp71TB/fcH0skn6DpM+Q2r7OULRK4dPCSaLi+sd+xzL7a+shgbV2ku6mteV3ziq6aUGtXUIm0BULNK+EP12E66yE+5+Fs0sZM1kW+aELTbWiWjPaJ/bbx2i8PZnL5PbTs2+SaAFjCBIHLN1y+c/MNN+9bt3lzfXVDO+YomrIvgqwewHRSQyxTRjytIZHVkc8ZgOMCMk3l2Xxl8yjTsoL2xF887809zydSmZ/T0+PkJfF+CROzb7ntzmNfenDv1n1H0nh/NAvVtFEumzA1KqE5D+ZjlwE/OZtBmdX5PV1lFyGfA8NXjTrrPYRef/DVmVhiN416ibwoxi9hvJokSZ7/ndNZ/O2Fs5iezSGfUSvgTC9IQxRyxwHmVKpqEkgk0KOouH5Awde21eHhnZ3Y/81BbFhVDY2IeZ7H6wbJfeTLmp//6CXNUlVKrZ8QObKyJaj5FQ9hyUG94mLDmjDW97ZgfV8jVreFUV8XRH0khFBYFjxVHfjVS1nYNhG9ABMEXBeTtk3L6AaitRY2rQujv6MKG6NN6O2qw9o1DWLwgnFbc+YNKnu+TPMJ07Rc2NQb0rKb7j+NUwU1l5aCvKxm4dpoGL+/70r85O7LsWNb9yK4RSD0GpyoIvV1me7V+D+hpU7AoQYkfCLCBC4sA4KAZRpGgKtFC5nOv4fAdwxuEwA3v00POAOWqSH3xj3Iv343zaEn1KABSqLrBeD3+7n+vDZXZ1kTBFx4MU4htSMk7vR5Y/AFYAE+7y5XK/4qzOQJKL33wpIUVBFkYy3nMQKfX66iqQHyc4t9yO6uNKcgxwM8xzJMo6xCCQcxlaSi8p4mE+AcPd0yP6pAhYTpoTS2F3LNKvhW7YI9Lw1iFpfAFb8WdoEA6tnxPf9tu27f9kC0/zefag4M/UyWHuwE2gRDvZj1bMdCbUhBJqfRfO8cOAPOk+B7rpBZmoXxwdPw930bjiyLMUzQoW7mjpY8LtJ8+r94JIw73vxqU+eqv2+LDry4sUW+6zN3dUXXr6394aXAXYIA4U2b82B+xV8BZGACE1cas1gGmlEe/zUNDEBq3VF5xuOYIEduFDBXd7GEru2t+PJfv39RX8fIj7/Qv/f6Af/2nXfuQmNHL6ZPpXnb8En1CbENSYnscj6FqkATUpQBi8MkIAFOcdjEQJCisbZhwpo6ALn5ari1veIdDRPpD7NoVXfAWrmz67NXffq+HRubQ5t66qHRGseSA3jmhaMoRzcgvu+4edKrmn7Fb83OE5AdXc0iXNWK6XS5oq70xqINzsLiyoFKlLS+mXoDjjoGafW9RE6GQ4vz1nzytRhGdD/uuH07bvlkR7itzi+26stnLZw4m8fx0XbXfveYGpk8MjFbVEczpjlO0KfmhchN2K6kO45bRWQEGMt/YegX0GafQ82WJ+EqDZVaJ4+KOrvtt4heDdp5PHzwBJrbe/HoV6IIVfswUwCOjho4NpzFW+9P2YmhlxOYeGESo4feI7gPyE+TM4GFDEglU81bBErbx4NBJSD1hRTugTFzGM5LNyG49Vk4CMONH4LXcg3ccAdikzGcffobkO2LsGbLtUiQQL01rOHou2nvneFRQz11aBLjh0eRGR6bBxwlP0OeIudT0loogWyWMnIw4qOjwMOZ6SIGehqgdN2I8NVPofTyrfCO74S8djfczJtwNu6HogB/+PMh2G+cwOdu8PDYU8/Aroli/MwUakaeyKlv/+kYzCJHylGPkPPHSZ6c9jnFMm9iF1CdY7bjqRbnmDpZoyOYt5zJB+LKm6Bs+SPcxLOwX7sRHvWJE9kKg5bpu24X9NtfRP3gd/Gt6/uxvkmGPz6JxtQrOoEP0dKHyA+TnyTnTzQ+mhfB2QQBD27R1vImCWHF6IcQHnKbSGDFzcDah4j/B3AjG2AFOogksLFVwXjVajwjX4XOniguWVFDGkDkfVU0Exlyrjenm87Kik591AQBn88vuXpeaIBHG3syroruZl0RYkQSaPV+B0437fuay6hwiiBHVcCmCDCWBZ6n+NIaDZZ8kJSaKjoP+PXHgn7YBIFkOp1zPLlsilPHQXbOEB0uup6uIhOuD/rFv4XevgsORc/POGHriEAriS5PTVGcjiPD9VUrsiyF6DWfBwt5/VgTBNLprO1oc4bNSkbSKrYicxHArHDkpA2W0gIzNACLfgtZpuf0bYLuOqpSDdDAQsQxV+JmcM7C+QmweVrO5xEwC0C+aIhO4ehZFBfJMChzpCMmWE0loqs2p8PLkND8YwyHnxui7GhQJFNy+UD5L2yRAIuRxSFReLFUpQf4VhxsNIpKy/IvSAzTh+tTz57Go3tfxU8feR6P7T6AI/t/B/X9A+hWD2ql9Ni4bds5mskH6LJEhA6wea6TsA3WBom+rn0IEliQapstuMhRlMMkp6+fnMXQ6SRymRTUuSwUYwYt8hm7z5ktm6VkqpBLT+Z1I2YYJgvOO+S875clsFAfaf2mLQemL/7BrZnRAj6/vRvXXdOHt95N4eRQEu+NZaDlkiSTaYSkJGqtcc2nT+aMciFdKBQn1VKJtxt9Lou9PkU+Sx4nJ1EWZ9iStkhg8IrNj09c9KOvFydKCDh0ulD2zFwGNUoMjb4pJ2jPlPRCLFFSczOaZsY1XZ+kQTFyVjh2JjBHzmnkBbiNztsHiwQuueyK+6fX3POAnSggpI2g2jhTUqypolYqJnP5/ES5rHF0HNVChAzIYsOALK8sWQx4XtAP2+IWGRgYuNKranjIKKSqi4V0sazpcV03OLUMuhBlgpzllAE5Sk7vBQF+1BYJkPGHZJR8kJx3B4OxczfTv0QiUo6S7f8CPWfAvwBilK5kL6r0dQAAAABJRU5ErkJggg==";
var nav_recent_documents_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAheSURBVFhHnVdrbJPXGX5sJyGJ48S52k4ISXMnJpQBK0mBlraMAV2nCE2bWm2TOoFgG5M6mDZtUke6aWItQ9v404kfYyxqQWXqOhLBOokmgw5KgyGYy4gbmlsTx4kdcnFsx7dvz3uSMFgJCXulx+fz53Pe++VY9+aFsGZN0xCPRhGPRBAjopEwYmGu4bB6J9/jkShi0Qi0WBz3UqrRiB3f+EIZHweJSfXyEUgpsKs2EfF4/C5isdh9z7PQNO3ub7NrvyeAtm5/cM+LtRvJr50IKM4LJVHgUSgW17RwVNNCEU3z86jT5dXOTmrankMXgmRXS6QqxgskvXyQr/oyH8W5TSIga/Se5xEfeSyrTf72/rMt3LacWLASC1ZgLuExPoyOAX20f7B6ffLzr555JCX0GuM4nwJzCpeVD829QMtABOc776DFUJH85HeOLVgJvTaTXHPRQ4VzNaanon7iQ/wq6SM0ZNzCT2yDWJ+bl8yjawmrYvIQ0ksmz6XAfMIjXNPNaVi78Qls2LwGz219Ak+tXw2rtVKOFxBp8vAw0kv9P0iBhQjngqis+iToDElISTLAmAAsWqRY6GbwUNL97n2vtvMpI5KTk3HYMfN2ITTajai3E3lJAeRmZSDMpiW9wePxwOuN4cyZ5jan8+Of9/f3Sz6ECdH3c6Q7eGpQ+94zGUoB98T0LrFSWccPRogemrZaMOFzY8DlwNLKchQXFyPCTul2uxEMBjE1NYXMzEyEQiEMDAzA4XAEnU7nH44fP/5rsrtDRIj7SHfgb/3a97+UiZSUlPk94HOhxuRDXV0dent7cf3WJ+geDkGflkPro9CxqKfGvTAEvbBmmmCz2dDZ2YmWlpZ/NjY27iAH1gumFK8Z0r3+bo+2+8s5SE5JRf/4gy2figGOay6sXQJl9fnz5+Hym1CxtAaVliRkpwBJjc8gvHIHOsteQh+bcc9lB7zOc6ipLMXo6CiamprOnzhxYjvZf0rcVcLw3LbdDatLjTAkJOEs9Rv0Ax5iiGPFQwzw+XaPG/YUN6qrq4URgqYy1D9N4bkGmJLIRNoZE9FgXYlEcw6CLMJ0Sz7SipfDee4DZKUbJTSF0Wi0qKur6yJ3M9igWTNVwPauLLUYgTy2jlyuObISiWRuGr2GVatW4dKlS9xQgxeerFCC76PlLyGYV4VuPornLv29GWca34R923ZcZajS09Nht9s3Wa3WrdySTagK0asxS3eL25X1YvmMB/qpp9fjxsqlRRgcHMT1kUXYtKYCrLa7xKNq/H1G9BFi1sVTzTj+egNGhv1ITEiFfevXVS6UlZUnFRUVfZNbSghpVtDLjI9rHK/kdK/lEtdECop6bqhkcrlcKub3Ws6UUZcAziKlhAi/0NyMo681oKLuBdS/sg/V7IWW0moEND3MZgtzqKSK2yoIMyEe4CUkNh0CSTxZ+VWtAVZvXmoMer0eXcz24uz/Sp+1XNaQvCC1UvifGqaFb/vhPqTSiCDTLYOGFK9ag/FxP0pKqo1ms/lxbs8kdMwB8YCmOtowOXoJHyebIBjljrCfB8cRS81F+ogDwQm3EjZKyAVAlGhrbcX+l1/GsTfeQHZhBb64+SvwdHKvfwK8WOGxgXaUj/awT8RhMmVKzynkMfFAol6uYLxkqMTJosaZjIx5BkKSPF6vV9W56cpBpHQ0qffcrrqKrF0Mz5YtW5CdnQ1fnwtv7duJIz/biY52l9qQe/Q15L/zW/IZQk5OobR+cSUDjYSEGJNQRqr0drFaFBGSEAiNjY2p2tfpJ/DxpreRwWOiusRfFJC42zdswLGDh2GuWIf6X+yllTxPflMMYVoi8+SXf8VN5xXYLt5iT/Dyt7hUgKSyfjoHZsqwhJwfY2SWZEzDSD3HQxp0Oh2mvD0IMyTSQTyEuD/CM9Qf2YsrsH3/b1D/g72sd/qVQiWpmToo4DyUDun+tANZWTb4/QEEAoHZPhCf7gOULjnQNsCOR7QztZ2UMkkLhkMJKgdMjPbYSIhxZBfhcYGf5coRoN4xlVRDoq4I8J14oJrVnsJ3Iq3XeRNFRcs4H1pDk5OTw3wl6RNVSTibAytYMsstwDKiOpfap3O0WirB7gWLxYLetnPUXvSeFhrk8ySVCFEgByFoCyb5ToQvYRhqqADzDm1OB8yGLCo9gZs3L0vljhCSx5G7HlCXC85xk4CuTyOkM5oWV8PV52MNm2HwdcHT/ZkSYJQIUmlxtYRBrA6yHhPogSqGoc5Ghfjb1bEJfPTOe9i48Vs4ffrP0tBu8KQMJZmOGhXgnX8mB2brX3VGQp7zqERKxbMyWrHYZsGNdw9jsLsXfnqglDljz6K13LP0/d/j6UA7vsq/KI/Te36G5DKFH/rRXjxb9yJHdjdOnvzjbY7tDgr+hBAPyCxgH6CkBwmX5yyWY87iMoSstejr64O9qhK3Th7F1X/8BR3Dk+hjy5bYVx5vwKL2VnQzBC4KP9nuwOGfvoqvPf8KkzEBBw7sGuYI/5Ay5c/LbUL1L92u3Ue01StWMENpygLI6TyCgoIC+Hw+uIe8SLbmw5Sdw2jIP6kYAuNjGHL1wF6+BuvWbcP16xdw6NCeAafzygc8foGQVUay3JKg++6Pm2jro5Hf/R5baiFKS5fBYEjEyMg4rUxkV1mE/PxyZGRY0N3twqlTR6Lnzp3u5LXsXzzWRogHOgmpZkXSEEqJzYT8wVwwVVVV1dhs+eWFhcW2goKSxISEZFZCHMPDbnR0XLtz+/a/B4aGhq7zyibudhKXic/fiAimkLq/z3uF/h9i40Y+wXsSmHbqu/ATEvfKkOwhRIHZrJfmeR/NHvh/iBdwpTR7pjJCvs/yky4nHYN/2sBOMdetGPgPuh2r2SQDvJ0AAAAASUVORK5CYII=";
var nav_computer_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAj3SURBVFhHxVdrbFPnGX7O8bGPj+0Q2yF2uOQGgYJoRMaEgGmlA61oUtVNqnbRNGnqj/2vpv3aj02T9oOpEl3FpDI0taBNE1WZNgGdtEspKYw4I0sgBJyg3BPHcXy/28c+l73fFx/XKe3Gfu2V3pzjc77zvc/7vLcv+H+L0Lg+s7zxxntDWk3fa8A2FAx2vqgort5EItfzeDL81dDldz5+jMdaY+kzyecCOH/+8lBNNfZCEIeCgeBhWXb2ORXXoNvtgcvlRrVaRzZbQrFYxcpKEtMPHt29+adrr/u1/OT/AkK4ePGiV9eFU4ZuHlFcrsMd/s4+T1vb4LZtPjidCmRZQS5XwsZGCul0EaVSlQyXYZoC7H4fRJ8XarYKbT1VkiSsmKbxFwL2pFqpPrh14dz4fwMjXLlyJXPs2HGvz+dHJlNAPJ5GPl9CMplFLJYiQyIMQ4C70w9Pp4+uXjg6vJCCnSjWgAJpYnQWtrkohoa6G9uCg65UVOia9jiRyC7HYsmpXDo/rOv6/Lu//eMCMKyzdcK1azfM48eP4+rVG9wrwxAhtneQd364t/vRHvQh2BeATeT7QjeAch0okpbIONP07AbsE3M4dWpgc9HnSK2mcSeTyRySiUzo56//9GUxnyuNCIKEyvZeFI9+DcY3vg/5zMtoO3ECnkPPQe4KoEIkVhvK7lXCXifVCAxTw26njVUEAu7/qG63QjmjYHnZg/C0fEKSpB+K8Y3sHVG0Ebw6qr4u1GlDtjkzojYMMo+Zp4zyEt1XSNk7tqZG6xHwU1IaWFpKYX09T3miQiTGtm93QVWB27cTuHRpERcuzOHWrQ1EoyXYbCYjZVCsVvThjY00ujxu1NiGpFXLOBnidFvGG8qecSYayr5hoUskysREGfPzKYyPr+Httx/irbceIRTaoNxiRg0CVqdQp+jKATjE1HpuIhqNw+ewgULUpLrMtMU4izlXBoKuHAQpX08ATGKhXuebNoUZkSSDq2GkoeurVMIx0gIHw9e8eaGWyKQLYY9nG4RkfDPOjc2ZIabMaIGoZNpkgp5bTFBLgCbZiXpC0iIMgKZl6G4VXV0SDh7sRV9fHwFwWSEARepnZjKZv+N2uyHksnzDVuMW7U0mmDaeWyywb2rb2p4C4PFQbkEl40F0dHRQPqhIpVL8nSg2GGB/konsA4AWl8pN42Uy0GqY1TtT67cF0AKh2iQCsLmpJZIkcBZqtRqmp6cRiUTIcxuxorUyAGTTpeF0Og+/oTU3tbxvGm8JAQfAtLGOr/d4ngIgCCYBINfIaCAQgMPhoEpZ4oC2AHjz/B9ms9liocPUnjJuAWDPmbJ76x27Mqb4c4dMFG8dLQL9ZAzE43FOfVtbG3XLIZ4DW0LA2mIqVbjrsUswCuUtxi1Drb+tZ1wbgHN2mWbFZzFgYseOHdi/fz/PA0u2MMAklSxOKoqTdqs0N7bKjqmVA58FLljM4djqPO3yNAOyzBLxEykUCjQjSpQfnwJQyJWHWUd0Z9KbxhsGmFF+bckB9kyq1/ElNY5XVqcxcH8OQZqQp0+3NXbblFYALATLy/MU/yza25182DFpAnj/3G8+yuWq8Oha0zjTVo916tODYgnfqa/h68sz0O4uUelWKcGA3btNGt9Ph4DyjoxFoChVUpEmbAarqwnY7ZtsNfnJYkk/c+a1b5VMe+CBI8CnHhs0bDZ0yzq+21nGi/kohHAUT/6ZwOxsjuKr4tVXu+Hz2SkBDfKyyodSnT4SyH1Jou5ay1MHNOnQkqExX+Xzob/fT8BsCN0cmW0ywCSbKT/sqRd57NmLb+7S8Ms9WbxWmEf0gzDu3oxhbq5GdSyRBwr1dBf/TlEkajYK9u1rRzCoUNs1aS5UyHMVk5PrVP85dHYqOHy4E93dHkg/+Csl4SZbWwDoOgxZlvCLfQX8vieKvY+mMXYtTNMrQxksUvnQ9HDoRLVJ9xIBsPMh0yput51ComDXLjZ+7di5U8GRIx3o6XFTPrDsN2C//mViidonCQ/EuXPDQwMDvsv9/b7Dw8MxSpYSBgf9OHCAzXEbRkYS9KFMxqoUvxKffEzZaenYMReVX4kSy0Hl5iXqRWLI4LSzay43ww1ZkstpGB95Ehn5MDSVT2cSwtmzf/MeONCxePJkn1cmiJFIhdMoCBrv3dVqlWjP0plQ5zFllLIj2iYAAUePdtI6HU/CC/mHY+MrJ8+80D+wv8dtp57CABSLYW5YVU1Mjq+lPrp+52Eiuj4nmOYEfT5mO336e2dfeqn/K06ng+Jqp1hRjKiH09mNK+vbLGNnZlIYGNhODKwTGwyMzun0+13ca9npklcXl+feu/jur5aXNko1zexoa2/3GEYGU/djqauXbk6M/P1OqFwshKg4rtt08faa4ViWfD7pi8yAZcw0Ta6GwWjU+b0kiZwRRnMwyDpeoclAjU5SduqCTERRbCPP1qbu/evHj0fHevd9YfDbDqfz4NTovQWqirBgCCHDbjzx1wsp67QsUnnky2VWOnVOuaVsYDBAmkaZSVnt8zmJzgrPdlmukaoEjE69HCSVKyUVraWyFuxy3R41dfXOzKPJn0yG7v3IEI13qCX/zqE7RmPV0Y3Wo7qYTaZ+ff9+lBtkhiuVCo/7Jog6bWqSEQZAodLKweu1ccOspgsFgSrCyQGsR2P18MQEHbfpAEASxbjKjCm6/MCoKWMRNRRdwjC1s61iS04Ul6j5SIrH80JXl6fhtUYesZBsZjK7yrIdCwspTE2tEzAPldku7NnTzZvOdHiu/ucr74+kYjE6Vwi3IoYtBizxZs8aXBlLTY8/LTa2ID2dHVtYTMZXIuVBxe3a5nKxmLJyYgA+Ua+XGQ5QHvjovUCHzyhuf/iPyPD1D0bTG/EJUxRuiHV1qoAQtbJnk+b42o0TbYYNz/t3dr2ys6/31MDB/u7u3h0+X0e7i+UA5STPhcW5tXw6mS5HFlcTkfmF5Xw6HaWsvq8LQsimqTOM+saWzyRNAEwO4ZCUVTxerW7bRdn0PNXDczDRQ6v89NqaG4xOothcpwPXLJ0CHxlafSUBd976d+vZBfg3Vhy0DMDv+cAAAAAASUVORK5CYII=";
var app_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAADMUlEQVR4nLWVS0hUURjHf+c+us2jx2gWGZGz0FWFsylMTEqj2vQk2lUEEUWvXUQUFQRSmww3ta2IQKJd0CYopHRRiW0KJXupWKHNTcfJmXPjzD13vJhBqf2Hc8/c75zzPf7f950rmBnqgDmTZD+BpzPUSw3QBHh/GE16TxEngQb9PzpJmQ04QAI4DWwBBpQiC7yEnrHwSOjZN6L2pIyQojxwBrig3yuBJHAL2AH067VFwJIUcBvoBmqDmNTLHaW2cH4JsDjsaSnQB2wATgEPgcvam4NAB3BER+C1gefpsUntacAr/p4Vo2goRCDhRA+swx+Pgc3AOeBrBC6WwRPgAJADFqozYyHPCkrCXIQWA7FIwncJ2yRcAbZK6H8Kj0agshFWAm3A9eDgfM2Z8uYL+vFYC9XiZEgoldAnYYOEYxIeSrikKEhNQdE+8NZMVUEpPPZPUCS0/hPL4d0H6BLQq5RriuoysGA13O7x613l0wXu+scsYF5BZFk55sXBHfZ51GgsUvQRvgvYBlwxYKsB/XXwKAaVPVNQ5JfKRB3V1EB3D9y5Bym/in6DYu4DsB44BDwAzurE7gtR1OiH3xYUkQcbvfp6PM/zx/PnExRZOgPHly799LWsrGFPZ+fbl/F4/GpJScll13UVJdeSyeQr27YP9Pb21gkhVqTTaeBHqFxsHCdCLmcxPj7GyMh40WudA3m4peXz+Z07R/PptIxlMploIpH4NjQ0VBqLxVzTNPOGYcjBwcFyx3Ey2Ww24nOvmlzBxbbHyeVGaG4+yt69b9i+3c+BjsC4UVvbvru8fM0mwxggkVC3AssikYia5wbeVFRUqKkgBOWl1CtxhLBpb++ko8NlLNQH2gCHXrx4vbaqahVdXV0IERTX38NxHFx3gNFRg/v3fzegNBb02rY9LQOWZWEYJqYpMsBHoEpd5UGZ3qyurn7GLMAwjCFgF3AReBNEQD6fN2fDgJRSXffvg1s5fEXNFrzwV64YgYJpmirEaeXA+MO5ooFoNFpoQ7VJbf5XCCEKBaKcnNJAa2vrQtWhw8PD0zYghCCbzaomKoYSjmm//kTOFKrNmgFVrv8fvwAWxReLASdSmAAAAABJRU5ErkJggg==";
var history_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAF1ElEQVR4nL2XSWwb1xnHfzMckuIuiVpiS7ZiS96yWA5TG3FUJ2jRoqce21MPbYCeW/sW9JRTgDZBcjAQIAngJHZgGHFQtwmaVEiZuo6VmIogu7ZiLZQXiVqozaSGmzgznOBxnmJZiB3Kgf0BH0gOOfP7f8v73qPCj7QjR47HKhX7sGEYz5umtSUabWTTps1omoauZxJLS3OfJhKfvBOPvz8FGIC99n7lfsEvvniqQVW1dz1B36/bntpOuK2ZQHMjpgmVClhli+JcFn0yzcLItXwqNfrGm28e+StwCzB/lICXXvpnTFFc8a5nOiOxQ7tQbah4oKyAZYOqOCJKBUjNQXZeJ31hgBvfXDz71luHXwBSQPm+BLz88qdV+E9/tSfSs6+tem3JgrkyWCoMzzjwQABCIQjVwXwark8YzJ7vY2zw/JcnTvzlD8B1IULdqACvt+7Y1p7dkf0SXo3CglQGZpbAJQptwPIyzMzA9DyEm+CJXW62/OxZtu7ed7Cn57d/AjYB2oYEvPba2RdCmxr3tu9tr4JWTXRV2YDFHDQ0gN/vuM8HlgULi6AFoW2zm46ep9mz59DvgG4guCEBLpfrz83dWwl6YN6CK1lI6jA4D8Uy1PnEjxxwMOiUQXhdHeTy0NIErV2tPNLVFTp48DeiFzZrtcKPHu3b5g7WPelvjuDyQNaEaR30kpMBjw/CYVAUiESEWHDJ8KwK1dVRtiEagrbuTlq/2h4DdtQswDTLnYFAPW4FiiYkp6AlBL4gFAzwB8DtBrcGmgLamg63VTA9ztrz1kF0SxSfT8jl0ZoFqKrr556mMH4PWEC+CDdXnHSLetu2A/cq4BHdJe6R91bkBBLrTghp6WgkHG6OANFaBSiWZbjsChgmqF4n1Zp224UQkR0v4Ja+VoAqM2IrTk9Ii9TchEtL6fOlhWXyJSfFXq9TZwEXqRf1FlARkciAEFIn3SuvueT3y7NLZLPpXDWzNfLtYjGXLGfy3MqDR3XSLrKgqrLh5MPUNSL80lfhtnzNpBYpFLIFIFtzBl555Y/JYk4fLS9mWViA+noHvNZWm05dJyYANMjPQsTYhXEmJ4fE5rS4kTlgzM9Pvq2PTlSnm18uN9F8wkWdKxJgSheN55LukSJmkmmSl4ZLg4OfXAZubESAPT7+ccLKzLF8LUXyJjQGnOar7oC2szpW4aLji+v23pWSQd8/BkgkzgwJuEhGTQIyr++rZrCzs7Pc1aWRuzrE3NgUo9ch4IJwwBEgIha+IuHLwLx8v1gyOH28j6+/iE8PDZ0dBAaA6R9chvk39sd8LdH48Gd/Gx7J74wUCgvo+gjmRROrkENx7aIhBOEg1QkpdkQRvXDx8IwINa3T9/cB+uL/nj5z5tU40A9cAnL33I7zxw7FfA3huBJtjIjOu2g+x0dXDVpbWw2Xy1MaHMwaTZt3NrY8uZ3oo83VAVOdB4JctshOZZkdSTN6YcQ8d+7DZDx+4itA+H9Xt2OlVnhuKsPlmwESxQ6+mM0mT58+/aVI4Y4d+6Pd3b98LhxubXe7ff61R7Jr167c6u/vnRgY6B3R9SVRc5H6xNoDibYR+FR5C9HobtrKy6Kp/y8iGRvr18fG+k8Cu4B2ICQbHwmZBZLAODC1/kimbQReqn+MlWg3o4mTc7K8k8CCfL0q5876KSx6MCseLcF3HEq1e8H1VIYrE7fhpaan+eCjY1d6e49fkNGUxG4LFCTobnYH9HsF5NfBb01kGU59L/w88D/gsozqByH3MvXucP/d4GIZ9cnaflfL+zWlfPz5p7RQ8PO18G8m/cwYDx5ezcCZG00/KYZuw4cmAkw/hMhXTRsyn4gmP5vh9y15xlMBZox2VhoeDrwqoFKpqGpkO0eTBo+rUGl8eHBhyoEDB7bGYrFTtm13VCyrqavjF+Z/zv1rrLf3PQH9/EHCqwLkVr0NeBYQf3eCcnmJSfc1kH5Q8FUBwsWxrV4e4cQkE0Ax6fQHCRcCvgUHNL+vRHiGZAAAAABJRU5ErkJggg==";
var folder_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAHcElEQVR4nLWXe2xbVx3HP37FeTlx6mRp0pe7du2qLl0oYq06sQ0YYpOK1nYwsQIqQwhRYBLsDx4DihADpoFgLYyNIbWjoAEb6xBZ10VTu7B23dJnsjRNm6RJHMdxYsfx4/p57XsPOtd26qTpOlj5Sb97fK7vPb/v7/t7nHtM/A/ydGd2t65pH9Z1zVK8Fw6MvbBr2+p9QBzI8f+Sp95KPXIhqIufv62LL7ULQw9d0kW3XxdfePQPjwFNwAyw6yq7j0S2XZjUhJSxmC4+8qIuvv3v/FxK+7lY+s77d34LaADM19X4r171rz/cl4zMWBNCBBVNpLO6mEoIQ6W80DmVXrKqdQtQC5iui/FfHBiqe/542JPThZirSVWIfWeFODYqRCAuRCKji9+/0jdx4y0b7wYqrwXC/H4ANDirOu5trV2qalCqcRUODkBjFXgiMBSGrDBx/x03NW5/+PE9wGrA/kEAmPa0efZ/7Ja6dSazaZZxqSd8YDVDRoNaO4xGoTcAZouFh7ZuWvOd3QefAZa/Fwhr6eT471iu5liRzeGy22jtqXii7ra19V90VNkMg6VyaRom4+Ash4QKwgIWM3hjoOlwc4ON++6547aBr/7suy8/+4OfAN75ytNaOqlesPKN5vXfX1bmcOOL2FmYWEttbaXhYalIw31BWFwDY7H8GEpBhQ10AT4FyqywtKmand/4+o5cJjXV9qfHfi1fBbR5Q9D5NI+4P/rbZa5Va3E0x3GvHGbUN8lRD8TSl2mfTkL3BCypheFIfpReF5mQIZFMNFTln1+x1Mlntn/5mxvv3v4AsGBu2M3y0vEkdc5Fd+5yNLaAqRuYoLwsyYO3d5LwDdE1AclsXs8FoLE6H+9FNZfHcQVqyyGWgeV1s3Nl0U3L7fc99OjjzcvW3C6JLq0Ms7yUWdnW1PJwLeZ3Z1HdWBfns+teZ+ziMN3+PPU2C0RSUFcBU8n86IvBwmqYiOfnkqGi8UAchoIa3sHz8XFP3xqgvhSAVV6CUfwImR+JORliZaErwSeXvUGHrwrb0htYUAGBBKSzUG7N0y7v+ePgkqMCN9eDmoqgR7tIjHdxQ9jLp2oP27buvedrU8OvrXjwp3wPiMikNACYTQh0FVQTmDNXgPjQ8glE+iU6RrZici80Sk4mnWz4VbEOytQRFqc9VOZGcDvdOJUR7A43Fa5bsTS04miS3ZkaTY3UtD1R93FgA/AOMG0AsJgRWmYaVBme9NxKAZuN9YtHGT9zkCH/NhY111FniVB/fiurWncgq6bStQVhc5IQkJEqE9sL66pVHKSMZcZP/4i24wSApcCZWWWYmu7F6VoHIv/wFVJezua1vfzjrJWYvorVmWe59RO/IWhvZTAMY/2wZAlYCvtgIAAN5gxNjqQx19Qo/Sf+nN57iItGlmOgEgaAU/10t27SQJO1Mz5jU8umScYDxMOjZFJR7DXr2ODuwl4dxun+MUGbm5N+iESguRlyubwmEmAOe9nUKnNczwPq2cOBjuhwoSH1F74bMADs2kvwKzuyMnMgmUesRMcIpaw4b/wcrpWtBs0QBZKQ83J6soqhDNjt4HKBroOq5gEo4QxbnX+lzLJtxhlvz4u5vx/hPBg6UeyK1qKz6Bpk05DJJ2EoEsF976vAOeCCjOjlcJgytFR2MjL9APFsowFCviYEhMOwuekAjlig6CSh/jbaj475QjE8hcWU4lLm4o9kdBChqeg5lXRyGouzBRgBzgK+wmIFtWQpc1j5dP1+ssk0qVTe+2gUNjraaaoNFCpdOpMh0PMX9rcbnkvjfiB7BQAtq6BjIptNEIl4cK3aAfolmT3zqwnKqkxsdvwRLZUyIrfCepqWmhNgL8vTQRzF/xavHekfH/QxVKBf1r+4AkAmV3FCTrPZFGndTOWCNaAOQDZ7dS0rw+VU2Fz+FI0MsqniFXA48v8ZAJL4Tz/H84cNz2X2e+bWuXUmrCZdCC1DJqNgqd8AuYE8r9cSCcIRZXP4SagtlIIUXUdVRjn5Tk/41EUuAb2y8ZR6PwuApipCaGkUxYerZRdkPJcXu5ZUVRkdE7P58jtCMH76b7z0JoNg0D8yX5ezFn/EoxKkRjqr4mi6CwK/BDGTK9cWaVxSX3TIauLiyWPpl48acZfeh2aawnwAsjm8NmvFxvKFd0GqDzIx/ltJKpPEp0dRQiOEgpO5Z/5l1LBsPgNX7nRzAKg5vJGpHpzuz0P83DXp13Jpkkq+SyphL719nvjIJNHuQSaP9+IdGDN6viy5t0sbz1UBWMzoiuJniXsLDPwQY3csETUdM7pjMh4kHvFy5nwgfG6YqYExgh1deEMxg2Kp0vB4wWiwoDON56oAzCaEVr4Y0j5QFZKJIPGoDyXmIxQK5rr7Y9PvDhG86CXw+imjnGKFbzx/YQwUajxZULnZqHOz/qoApGhahpE3d3K2s20+OqMFr4oGg4V7qYKmS2h+T6PzApgMc6z9uX+KfYdwBCLGAnPplDUsE6noneyzxax+3wbnSumxSR6j5CFCHixlzApb3yw6P5Cx+eQ/bh39EDg8PIAAAAAASUVORK5CYII=";
var up_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAADgElEQVR42s2VXWhbZRjHfzlvmo/TpjlLGjeDLf3akM4O1wbGxEpx80YEOwoOQViH2gqCbOiloOCVeCF6IdQL227CLmRU8EJhzma2m462EF2r27SsrsE0sSWn+TznJCfxol9rk7ULKvjCe/M87/v/P/8/7/O88B8vUfGNfnro5Ac6iTJNaLfjlgrBFQR33Iftij5voi3lg8BpPmX+31HQyQWlzfG4y2PnkSY3ex5yNGbiub5ce0Fnmh//mYJ+ehx11tG6dhmPLGMXAq/TiWTCHzcTzM7EQmtqQpUr6EeRrJYx3+Fqh7emegPcLgQ+Vw2NDQp+f+0+VdVfSz9qWJgmuH5VesD6h5T9DqWutpqiVqRW2LALgUeWqZIkIpEks7N/YbdbAd6hn6H7WjQ1iOL1Pxm/N9b01QTCKalmthACaGh2dx97upkqScJisXD16iIzb4TL2m3dHnB7D8VdB15GaexC2GTgT9JHTea+6R0+9FL4LID0Zqq4FM3g97uQZXlH6SUEkrDhbekAcXkjJntaqD/y/pm50Q/PAHzvbmVkcRJZlhFCVEZgkapAurEtOIfSoqC0vgpAMzByYRIhBLJzVcHcaKC4fjwemzoRGODLsgTFQg4KiTK1LANgGlkWxs5hGAVk56YC35EPAHA93E3oM+coaJayBKapw4qA4nIJRWZlkdjNK9Qfv4TtYhdCCJyycw34CQCSkcs7W1QwNUgnwUyhLv2OGru1JV9//BLCNo4FcMpOhBCYqg1YWrXq6+cw89qe+xKYeQ0yKTLqHZIFP43PfgJEgAyQBcY3u1QIQqEFTrY+BixjJCMABAZQdyDIgJFlOTLD3mPvAhdLrBoeG9sYBNeCt/j4xdeBFL988TxmXmva8ipLLdIxchq5Kg+2ahNyuZL93sR3vHCyi/Pnx3n7qWdQHFZM4y6STR4ODGydrNZyBLqRpqahB/TbYOpbq5+cZG+9wuDgt/T49tPX0QHxFW583oeZ1z7atQ8KhRzpZBhP21uQLrVn5Pp1fo1EGOrtpaetDTQNIxFd9z60KwFAOhtnn9WEeLokd+rgQc51d2LN3OV2cIJMIoqZ1+aB0w/UyQA231FI/Ay6jpnXSaphkithUuoC7ckosQghIAj8BAS3+74rgffAKeavvUIy/huGlmAN7AqsAt/7DCv+k6cGWZ8pZ4FQYGDz8/hfrr8BOS1Vngza8EsAAAAASUVORK5CYII=";
var up_16_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACQ0lEQVR42o2TT0gUURzHP5O7zs7k6tQoKVSuqWgLitTWoT9gRVAQlOcudigL79EhqA4hdMkORnQIPHayJOrQwS0TpVxckXJTJ9eUTTZHZ3dnt3HdcbvolrpJv9N7vN/38z7vB09gu7rGQ6AJuMJTwvlaCrYJN4tKwZMy707PSsxutRuzywQY2twm/COs7HAKIxVH3J5ytQjFITIbijMxrgfXbILbGxymY3eNfG7vvmLKZJldskR9dSkul7M8Gk1et5tWBQL4ARzrGa3Hl11fV78ZxlrIoC0tUnJIRKl04XQ6GRj4HlbKXB4Jxx0D624OoPX4siXeqyieoyQyOhq3cjLntWkO1uxBkiSAsHHfqvpbNmeg1jaC8BGlEJRLDwAVSLJ0+yySJCFLMooDxdj02hyA9DQI6bXNZwC+ve6majWLLMkkkyucrG1u6uwxswDVLcPCRkB8CTs9Tyo2j6mHWbYsSrztyNozRFFkYlLndMNFDpxpZ+LVBf9Wg5hJRBvEXXeDCu8JIA7ozCS/Isn7CQRm6LhcT+JHL4nI+0dbAPZyGoobUTwC0AtAWNdxqy5GR+c47irFU5Rm6kNX2NfGiy2AxYUxVG87JD7lpLr9fiwrw+jbSfpaW0npI8RmB+/lHWImk0aWRTB/5Q47+/tprqzkccsx7MgY8z+nDPhz+8YZuOshHoJUgoQxh2nM8rxBRLVDRIZCYcAPvPS1YeQFFCp1jPfdJGVGAYKAX4V3QNDXlv8nbgDEvnSRMqOn1gIG/1m/AexC1pfIkDVeAAAAAElFTkSuQmCC";
var atelierIcons = { tv: atelier_icon_default || app_default, app: app_default, folder: folder_default, following: nav_users_default, settings: nav_control_panel_default, viewed: nav_recent_documents_default, data: nav_computer_default, video: history_default, up: up_default, up16: up_16_default };
var ie_history_16_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACtElEQVR42q2TW2gTCRiFv8mMSTtTx0mr46WNnYLQYtk6RHfdIgrig0i7iggi+lKLKL55eelLUakv4oOL6ELqZfGKRCRRkC3u0ktcswhV25dIxV4UbWJtbLrTRjuTTnxYKl765p7Hw38O/zn8P3wnhNnIUChk6Lo++DXf19fnb2pqynzOiV8PRSKRvKIoBwLLA1i5KYrnV4DzHr/fj+u6O0zT7Oro6EjNukFbW9vvvW5vw9XEBSaltzgT0zjZQtZV7afe2IbndQLnQzYzMDCwvqWlpQdAmhGHw+GGC4PnG2LTf7CwtIjKzCq2/7QTo8SgP5shnRnGXx7ETsQ0VVUjQMUXEeQf5cif3NF+riljsHeM7kMJqgImcomBVynl2tHjZCfzBMwg0+lhrbq6+kU8Hu/xzJT2l9Vm1JplPPk7yem6S4wCb4ARy+Lkvn0U6ZXUNexl2YoggiSjaQu2fIpg27bxeReyrGEB/3R28uTePVKvkvwWCvH4aZK68YckhDy6XqEBCKXNC/MzwvqtS8m7c7h7u59li2qolTby6n4PvoCJPHcuAMdX61x/msInl3Y2Nm5eL62tWEdWTzBf91KkKKiqyi9bC8i9XEP9xsOMbvrPPJeDJYWQLQF1PMZw/zMAPDcabwryyHJGR2wURUEUvTzuEtlWe4TMGIgiODlwc/BDMQyl03inC0ml+m8DeABuNN4U2tufRx1H4PLFRxzZHkZwYcqGySxoEmwogwkBetsf4LpkLOtd9JMBwMTE1O5zZx4M7Zq3h7GXSdQCWFmYYfPl3Zg6JJ0s0VtRyotr6O6+c6y1tXXom0tsbm42VVWN+Hw+A3keRYsXgwckV0K0RJSCErq6rvx66tSJg7P+QiwWSwWDwUu2bU9JedHwOpJW4PiYHP0XazwdjcfD+8+ePR3i/8RHHNYIneXTQyAAAAAASUVORK5CYII=";
var ie_go_16_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACdklEQVR42qWTy0tUcRTHP/fecZrRzCERe5hMQVhBNVa73i16QVB/QDUrMYpULGpRSESLdrVqFbWLgihbhLVpwkXRc0ijh1I6KflAZ7x65869v8dtMTQ0hBB0lge+n+/hnPOF/yzjr04PcSCJZicFIADDI42kOzhGan5ADzGg60Dtvvb9NdupMyNMut+YLoyQmfvOR3uC/smplCtkR3CCdDmgh1gsVPOsfXlrYn10ZVHojjDlDlFQcyWPWeHzZGA4Nznn7tZnihATgICuzmUtibhVxbD9jr7JHkbn+tnTcLRs3OqKMIeaVsUiwnpgXiJWBNwnvm1Bc/viQJGx02Ts9wC0rLvGwcZWzm+6VwYJWyZb4vVxwyX5e4Lk2kgtw/ZbxvODCO0B8Hj4Bq6cpaGqqQQRgSanCiytj1IZDh0HMA2XnVGVxRHZMqcR5wuPMzcAaKhq4lzzXSoME1dLpqVH2LASACEkqECwumYLbRtuznvvFQvX0Nl8h5YXe8lrSWSRRRHg/vvTfLb7yCkPESicCVEEGD7pWc/fNTDzhlO9Gxn0pgFYbEXZseQIrWuvAvBo9A6X+06T14JZJSjk1FBxiYLuL+PZ0pJqQ1EAti45XCa++OEkU9LFVj7OqMDP6BSAqc+Q6s9MpcYcB1sVcLVEB7C/4XhJfDbdSlZ6uFoyIz3slyKHzyUAC0Bv1s/Hp/PJmroFEc9Q5LXkZ2GMdPY1Vz5doBBIHCVwlMB/GqC/ckKnirkoZcE6SaIibN5a1lSZqG6sIK8lrpb4WuFogfwRoF6R0xk6dC+3502jlSRpBkZbqNJIaAHK1wRZhoIcD4HrupehPwW/AFKOOnUF2JcnAAAAAElFTkSuQmCC";
var ie_favorites_16_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAB+ElEQVR42q2RW0jTcRTHP2sby60NpwmxFs0L5S0cSUQiYQ+9JfgiFETs6R8+hEYvEUF7jJIW0YVfL92gRj1oYReIaFkjMVfipTKnjiJnIf3H1NFydXqpcJGLpPN4vt/z4Zzzhb/UwAVEaeQvpi/LNRw8XNZmr2rHusIUWBJgTbEj4ClbicttaVgSAICZexQ55zxKw/NPAKXhBSBxB5fbAvDHLQwAnUe3BGxOt9dqGssy1e08Da/rwV7BlXOjodLq6iw9bajqNACEVdlEXeNuD44qsBVDxgGZWfh4FvQgODfBqkNgLodUL8xFQb4RunkLE8BQJLrta8p/pLISX2H5Vli+GmZeQXIY8txgWwumEZh/Bp8eEB98wuNH6f5Egv2/393Qc4YX6admkcFCkecWkVi9yOxBEVGSHN8j908U6EqjLefjuy826/K2TWTYJfJhl0jmpMiX49J3tUJ+PXexFJRGk3fHsXySt8HqgbwNYKyB1DvWrQegKSegpLa51U4IJEFs/DM32lUo/gYwb8duek9JqbGVHNl7JkceirzcKAPXikRp+H/0fWN913XRO2QyVCNKw7cYwJ8cOyXdAXSlZa+qNLzh4L4JmY/J5QPWjp9940JTYy39Q+G76elpWvaep2eh1hVhanNB76V4tD+tx0dVV4Qp/kd9B558zOMZgZROAAAAAElFTkSuQmCC";
var aero_icons_default = readCachedResourceUrl("atelier_aero_icons_png");
var aeroIconRects = { "app": [277, 65, 32, 32], "app_2x": [0, 0, 64, 64], "bg_coin": [25, 224, 16, 16], "bg_coin_2x": [310, 65, 32, 32], "bg_comments": [42, 224, 16, 16], "bg_comments_2x": [343, 65, 32, 32], "bg_danmaku": [59, 224, 16, 16], "bg_danmaku_2x": [0, 130, 32, 32], "bg_heart": [76, 224, 16, 16], "bg_heart_2x": [33, 130, 32, 32], "bg_share": [93, 224, 16, 16], "bg_share_2x": [66, 130, 32, 32], "bg_star": [110, 224, 16, 16], "bg_star_2x": [99, 130, 32, 32], "bg_television": [127, 224, 16, 16], "bg_television_2x": [132, 130, 32, 32], "bg_thumb": [144, 224, 16, 16], "bg_thumb_2x": [165, 130, 32, 32], "data": [198, 130, 32, 32], "data_2x": [65, 0, 64, 64], "folder": [231, 130, 32, 32], "folder_2x": [130, 0, 64, 64], "following": [264, 130, 32, 32], "following_2x": [195, 0, 64, 64], "history": [297, 130, 32, 32], "history_2x": [260, 0, 64, 64], "ie_back": [56, 196, 24, 24], "ie_back_2x": [0, 196, 27, 27], "ie_favorites_16": [161, 224, 16, 16], "ie_favorites_16_2x": [330, 130, 32, 32], "ie_forward": [81, 196, 24, 24], "ie_forward_2x": [28, 196, 27, 27], "ie_go_16": [178, 224, 16, 16], "ie_history": [106, 196, 24, 24], "ie_history_16": [195, 224, 16, 16], "ie_history_16_2x": [0, 163, 32, 32], "ie_history_2x": [130, 65, 48, 48], "ie_home": [131, 196, 24, 24], "ie_home_16": [212, 224, 16, 16], "ie_home_16_2x": [156, 196, 24, 24], "ie_mail": [181, 196, 24, 24], "ie_mail_16": [229, 224, 16, 16], "ie_mail_16_2x": [33, 163, 32, 32], "ie_mail_2x": [179, 65, 48, 48], "ie_media": [206, 196, 24, 24], "ie_media_16": [246, 224, 16, 16], "ie_media_16_2x": [66, 163, 32, 32], "ie_media_2x": [228, 65, 48, 48], "ie_new_window": [231, 196, 24, 24], "ie_notes": [256, 196, 24, 24], "ie_notes_16": [263, 224, 16, 16], "ie_notes_16_2x": [281, 196, 24, 24], "nav_back": [165, 163, 108, 27], "nav_forward": [274, 163, 108, 27], "settings": [99, 163, 32, 32], "settings_2x": [0, 65, 64, 64], "up": [306, 196, 24, 24], "up_16": [280, 224, 16, 16], "up_16_2x": [331, 196, 24, 24], "viewed": [132, 163, 32, 32], "viewed_2x": [65, 65, 64, 64], "views": [356, 196, 24, 24], "views_16": [297, 224, 16, 16], "views_16_2x": [0, 224, 24, 24] };
var aeroIconAssets = { sheet: aero_icons_default, rects: aeroIconRects };
var isIntegerDpr = (dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1) => Math.abs(dpr - Math.round(dpr)) < 1e-3;
var dpiModeFor = (dpr) => isIntegerDpr(dpr) ? "integer" : "fractional";
var dpiModeChanged = "atelier-dpi-mode-changed";
var aeroSchemeNames = {
  sky: "\u5929\u84DD\uFF08\u9ED8\u8BA4\uFF09",
  obsidian: "Vista \u9ED1\u66DC\u77F3",
  graphite: "\u77F3\u58A8\u7070",
  frost: "\u971C\u767D",
  emerald: "\u7FE1\u7FE0\u7EFF"
};
var isSkinId = (value2) => value2 === "xp" || value2 === "aero";
var isAeroScheme = (value2) => typeof value2 === "string" && Object.prototype.hasOwnProperty.call(aeroSchemeNames, value2);
var skinDriverChanged = "atelier-skin-driver-changed";
var drivers = /* @__PURE__ */ new Map();
var active = null;
function registerSkinDriver(driver2) {
  drivers.set(driver2.id, driver2);
}
function resolveSkinDriver(id) {
  const driver2 = drivers.get(id) ?? drivers.get("xp");
  if (!driver2) throw new Error(`No skin driver registered for "${id}"`);
  return driver2;
}
function activeSkinDriver() {
  return active;
}
function setActiveSkinDriver(driver2) {
  const changed = active !== driver2;
  active = driver2;
  if (changed && typeof window !== "undefined") window.dispatchEvent(new Event(skinDriverChanged));
  return changed;
}
var isCrispTextActive = () => active?.usesCrispText ?? true;
var isPixelScaleActive = () => active?.supportsPixelScale ?? true;
function currentSkinId() {
  if (active) return active.id;
  if (typeof document !== "undefined" && isSkinId(document.documentElement?.dataset?.atelierSkin)) {
    return document.documentElement.dataset.atelierSkin;
  }
  if (typeof GM_getValue === "function") {
    const stored = GM_getValue("BiliAtelier_UI", null);
    if (isSkinId(stored?.skin)) return stored.skin;
  }
  return "xp";
}
var skinStorageKey = (baseKey, skin = currentSkinId()) => skin === "xp" ? baseKey : `${baseKey}_${skin}`;
var ie_back_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAEWklEQVR42rWWXWjVZRzHP+fstM3N7ZyW5uYEZ6XuomyRSEUYQlcVpCFSSbjoBcpgIAR5EdpVGF006DamUCDShXaREljJQiWGzjdyuvSsvbiXs5fz9n95/s/z+3Vx5tG1aRr0u/v/nj/fz/M8v+/veR74nyN219FjtADtOF7A0gakYhZw9OJIYzkCHNa3mLk/QEl4T11FXfvG+udprV5FKlHLkopqJoJhBgrXuJYf4GJ2lEzRn0Hp1HfZe2+AY2wGut5Y9npqR+N2xBbIR+PkzDjZcJS8mSBnxjHOA2DEL/Lb8AgZ3++NhWySXXNXE/uHeHtdvK7ri9Wf81jlcgrRJFlzg5yZIBuOUogmKZjMgov+OT1IX2a6l5BNsvsWpKL8x4+04Tj69ZovaU4kmQ6HmAoHmQwGmQmGieF4ZeWHrFjcytVszzzAqlSSvGcaJ4vBM3qcA/MB2zj6XvP2xidqWpgOh5gM/2LaH2LKHyBZ+RC7njxAS/06VifXczXbw1Q4Mh/SkCQ9lmvxn7Pn9FcuA8QBOEL70kRD28b6xxnz+hktXmG82M+E/ydLqpvpWPcNixJ1ZaGFxAEidTz96FIwdMV3kyoDYoaOlx98ljGvn3Gvnwn/GjkzzvKa1fPEv73yKZPBXICg+GoJ1JGsryJZU5mKGTYDxGOHSCG0NSXiTPjXyfhpjPNYUbt2QfHTYz+UvxUw6vAkIhSL7yJCtTQvqwXhVYAEEW1LH6ilGI7gNAJYUHyo2EdDdTMvrfygnLPqEEBUODd9irNTJzHiWFSbAENLCSBQqbG7it/Mr6hde8em98RyKtONUYdUK0BbCRDO8dJ/DqeCLxaHEMUdBKV8AgdEzNmKzvPvzFvFmcxxBgp/YFVQwKogKKKKRTgzdZJALZE4CjMRRKVmS2BJD+cKc2azEKQ1tYGD17+iP3+JUBxWhUgFow6rSqgWp4rRWYBHL0Bcd5KORaQznj8HMlC8zL5zO/BsHoCaRB17nvqOppo1s84p2TIQhy8RRhxFMYRq8W5YsJy41WgRh88PZ8rWC9TiS8TV/EX2nH2Tos0BUJuoZ9/6QySrmjDqyrb01OKrJVSh6Fv8PoeG7L8FEDr7RqZnxvIenhiMOHyxBOK4nL3Axz3bKMxCFifqebFpK4FYArV4s7P3xBKKo9hj0YD9cpR0GSC7SWPp/OXCEAUTlRvHm53hpdx5Pvr9NfJRlnyU5fRkN0WJbtsiixFHYdAQ9MgMRT5b8LiOf0JXqqayff36hyFBuYhOleC2IpYKK4TiEJRAHHZcMN8DIVukm8PzT1MgvoEToe9aM2N+a1UyAVUQiiNUS6SCrxEWIRBXhodiic4q0U9AyNvSzcF/vTIrdrIX6GhorEqlHqlEk6VGMipEMmvLwBL1K+40aI40sEW6S9a8p0u/4n1aMHRg2RzXWEsiFUPCks2sJ+gIIPQCndJdcsz9vypuwrbSpgEp3Gyi1Je90n3n18TN+BtKItHNDFrr8wAAAABJRU5ErkJggg==";
var ie_forward_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAETklEQVR42rWWz2+URRjHP7tddlu30kWo4lpaorTFiy6EqokXNGIQBarRRE0IVA82QWlI4MDBUK6e9A8w1ES9iBE0KokHNHigUKWUYCwt7UoJdHcL7ru/3l8z83jY7nbXtkZinGTyJjPzfD/PzDzPMy/8zy3wj7OniQG9CLvxWY+QQENAkUUYxeMUcFL2kLx7wGkGgYGuxq7Y87FniIdXEw0AxuWKNcZsKcVEfobpXA7X10Nojsk7i0GBZbw+03VPV+LgugNsCMfJ+WnyXpqcl8FyZyn4tyl4cwC4RnMhk2IsPZdF0ycHOLk84DQxhDMvrXkxcXjde+S8eWE/jeWmKHhzWO4sWvxFfk1bOc5MzeD6us8cYmhpwLdc3L7qucTBjn7yXhrLu0XOy5B3M1juLZ5t28PqSJwTUx9gq/wiyFzR5ovRiSywyRwpH1ewOnuKwYdXtCf6H3qD2dI4qdIkqeI10sVJMvY11jVvZEd7P08+sIuBxz6mKXTvIsCaaBNPd8RjuByvjAXnxWMIA6/fv52MPUWmNEW6NEnGniLnpTFi6jxui3YvCTEIG+ItNIdWbA0eobcKCHj0doc7YmtDEWaLV8nY08zZSTxdqhrfKI7z6dX3l4QI4IqmZHw80WzsWEVAsXdhB8LuzsbVZEpl7ysR8vd2LvX1kpBAsBFPFI4p9/vWRECVdxACwCPRZBzuODMAdLZsoTPWs2yK3CiO0xbtrkIOPz7E0V/fxDMWtih0g9AYasDZr7eWAZr1LaGFgOqM9bCjvf9fl4OO5kc5uukzDo28hudncUUTbmrAKen5I/IhEmz4TzWntamNlZEHcUTjisZ4AsXKESmyN4vFWDwaBWAie4HvaoxFBIVBACWG9uhGnmjdVp0vqBzvnn+F33OXcUWhRTBKQC8ARl2lt1YMJqwRJqyR8pQYPNFoDK7RtEW7eWHz3jrx/edf5oo1hi8aJQZHFKXrCgzJSpj+NP2nVbdlQXBE4YjCFUVJ+7RFuzm2+XOioZVV8f7hXi5lL5bXiMIWRf66D4qkPjEPQDOUTOVwlS5fSSWmTfnrGE082s1gjXjet3j73E4uW6MLOWA0Ja0oTCjE5pNqHpjDJF1X/3hpJlMWFI1jao18elq30VwrPryLK7kxijXrbaNw5jTuuMkCH9bXIkXfL5Pp7I07BWzt44rCNuXuiGb49lkKKkfet3hreCdj1mg1c0u6/LUdReEHBSWOme/JLqqmwSPsCweCx5/aspZIcxCF4BqNRvCMrrtEg+AYjRbBE41na7wvQdIMmbP0VTTrgl9+ZlR65I+bM8VeCUA4FsQXg2N8fAy26LKYGByjUSI4RuGnDf43IJl68WWfzIb9JICvwpGG9a2PNNIYD6JCBiW1O1J4aYO+CPo3ssBH5iyDd/XoN+xjH4YBXBLhliCmHHEYY9C3gCJJ4OS8ePLu/yoqoFeJoUmIMz9gA5rkcqK17S864MIGMpaUkwAAAABJRU5ErkJggg==";
var ie_home_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAEMklEQVR42p2WTWgUdxjGf7uzM7O7EzebxDTFWhu7aqUeuq0BBWlZLb0UW7cIvVRo2ktOevFUEHvwJoUighjBKq1VKIJCqRT6kY0XSxUbaaW0IbBJqZov3LizXzP/jx5mnWS7SbUOvKf/8Hve55l35p0IT3gdhFwZckAJKJyCseXui/0XRA9vTZNIDGJZJRynEHnr6+LDs00B/OPtb2To7usonDp3a+f/EtDDW9NY1i9YVj+JBMTj6Kv7iiSTl5Fy9MvdFzors9VHOo2sCE8mRzDNLI4D8TgkEmDboDVUKlCrMf/bXeQdD29OFZ59XAf69LYstn0G286SSPCwe2wbpAzhVKv09MXQKcHMhLGig+gy8BHi8SzJJGHZNvg+uG4gUC4H5ayj0p/HTSVyNz7aNbicQCitz+eyxGIjJJNp4vFFuGlCoxGAKxWoVoNKrUfvHkau30Vpeo57E1P5/EubJ7+6OT7WJqDP57JEIgE8kQjAjgOGAfV6GAmVCrguIrUBdg9TjyYRUmFltlGamcedncvvfTU3efHa9VDEaIMnEgE8Elnsdkn3jVWbiL19MoQ3fIVQmo7NA5TnSlTdRj7/+p7JS6PfjQXPIBbL4ThpkknC7rUOwLVaSyw15wWs/El8w0EqjSc0Umt8qZBKs/bNd7HWbETaPWc+++TiYDimX1y5rveljgfTolRr1tUqulanrLpw3vsckejDCztXeCJw4EmFJzWNus/4yA2qjTjK7NgZBfCjqzn3YD91z1iclGbJaoMF1UVy74lHwoXSSCPK2tdeoVRTJSAdjumq/gwXjMNMVtYGIq6LqHksyC469p5AdmUeCfeaUQlgfHx8bGho4HIooDX0PdfN92sOczWyh0ZNMl1P89OWo9CzAV8qfKGamWvu3b3P77enuDbyK1e/vYmvgjNPKqRe5k1WWuN5iu4ek6L1IT9P70MDmV6Lui/xhMJXutm54vTxb0LI0+t6AwdLXLUJSKGJKPA8hRGL0PuUhZQaIxppg3tCtX5eoAXuK72MgyZcKhC+RkqNEBrPUGF3ckmXLQJah/EEIrr1W+RPzr9TnSmjNPi+CuHC1yj5MNfFfJcCQgdLzqT+l8DQ0MBl9887HyzcmkSKAC5lUL7QLfk2hEI0AdFoFNu2sew4QhGetTkAOHBgx9nqXzMvL9z4oyQaAuE34bId7kuF4zh0dnaSSqVIOg4NoXDvu/x9e4qJH8dortL2hXP06A9ZEbfOWBszWWXadMUj7Hg+Rl2olpxHzl3DNE1M08SwYriuW6yWKwXf90allIVjx94vrrjRjhy5kva1HrFe3JLtWb2K7RkDqTSzMw94MF/Br2imi7NFwzAKpmmOxmKxwtDQQPGxVybAoUOX0r7vf9qx7pnBuHSZmrhTNA2r0N3dPdrb27si8P//nhw8n9u//2z/kwL+AfLt8lEOBF6DAAAAAElFTkSuQmCC";
var ie_home_16_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAChklEQVR42o2TzUtUURjGf3OnZrKZexsZwjArqRBxUSPVqsLpY9NAUbhp4UJo0dZlm9L+gqI2UQsxwkWLPugDWjnSBxGpE2URaZbal9F458u55557z2lxTZqM6N28cM75Pe9zDs8J8x/VB80t0LMDmkcg9/te6G+AvrrnHLFYCssapr7+1uWdlxPAUKZrOxuuvQj9U0AP7O4nHu/GNME0wTBwP//g85P31JXCrLs0VsMYNfBguh/T7MaywLKCxfl5IrLMppZVhDdHed3bkVrmQA+mE0A/sdhRTBPicfA8KBTAtvFLFfSeMxSqYUYHztul6op9nVfu5QDCejCdIBQaIh5PY1kBLATYNhQKeIUK/t5ejNYMbmIjKtawam7q0/FjB488uPEw+zWk7x7RQHDfujpwnKXJoiSg4wzh1gxFx0VIRdX1+fLqFe8fjdje6nX7QgCjty+MtTe+TFEuB3CxiFMUkO4j0nYIu+ri+ZqK8BCeZkEqZsc/8m2qlDUAnrodqZu6B8d2YX6esu3itHYRbctQcuQyWPgKa+t6nufGh1f8es1I0xauc5GmynXy5ho693cHtj3F49FpJscmyOfL7DqQon59kgWpAFgScKUmkljDzLYTSKkpOi7S1ywIn8mxCd69mQVAKkXVU7i+qs2BEAohFFLqoC/alkrVBM31NcILRJYEwnnZXpmcs6W7CEsVwL6m7C4eNAyi0Sg+xnIHJ0/uzNnjH9rLb2dyUiqEo/CUpiKDDpBMJmloaKBaEsy+mOLN/WdZIFuT676+OwnDNIdCW1tTh3fU4fqKL7M2c5N5it9L2UgkMmzbdvb06Uz2n7/x1Nl7/WuTK5snxqeHGxsba4A/6ydoemL8GnAskQAAAABJRU5ErkJggg==";
var ie_media_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAEjklEQVR42u2VS2xUZRTHfzP3zsxt59FpS6klPCaGhISHlPgKIYYmRmJikApi4kKdMS6AxEAXGt1Y3UEkQqIQ6aZlYUIaFrAiIJEqaCxpw9AGCI8OxdLXtDNz7537nHtnrouhFFAwxIUbT/LlW3zfOb/zPznfd+B/+wfzPe5gwPOSU9rwlv7xSmtT7bXEjyNvEBIGRj2vKR0QVx89tsF3Yu7uoUOGd/nyacbG/lh36tTu9BMBA57XNjx9q3vWOJ6AILFQEdmeIqtnuF0YI1MocHu0i4XRjelyJJbKvONLzwGGhn6WRTHUceHCvp65eP5Hsz5+5YdzmcLnibjk0BReS1xaT1PNy0SDjcRCIQKCgGYt5ubNXOv0jYlLHPGSc/6CEIxHIi3d27f3HvgLYMDz2noud3RP6fvx+QQCfolnwi7N4RAxaSVB4VkAypWl+CUbRBFdOQuzH3fPxYhGFxGNthCJtOxJpX7pfgjQN9rbfeHOMfRSCcvVmNZN8laMGe06DYEK0eALOJUdaM4epNozVafwXtC/Yx7QQiSyCPDQ9Wxy8+Yj7eJcabbsG0qElixnRrpLfU0W0X+JUr6E4J8i47tKqXwQywXZhKLZD/XboTgO5fkSh8PNafBaNW0Sw5hBUcYPiADnhtQt49NBguUviETeZ6SQw3RswsFJACpeklIZxlTIGR7oCyBwDSoquPOAYDDSIcujbYYx06kodzHNfEIEuHit2EqpRNmUmC0KuOUiqm0T8PuBjwgKO8iZMJKHsm6AmwZHhVIMSpX7gGJxgt7et7/csOHTtZYltwNpEaBimAlsm7LexPTtb7CWJQn41yH4G4EAsgWGXQHDAP0q0FnN3FbBmVegaVXFliV3AO1AhwgwK5dkFCWOIFDmOfL2aag/ihCaQgycwTEVUPeA60K5D4QrYAA2SJX4AwomH+z61OBgV58IEFsQSVMstuHzgeeBWw/GJ5TD5yjHdoLTB+4t0HeC9TqUNTBGCEgnSND2UIkABge7RoEeABGgZeXSk2Klv81VFHAciEZBksC5l10Fgu4ZEvYaVgW3EvVvxQk4yMVXMJh44l8kAmQK9Cxes6xztP96HNcF24ZAAEJNYL5FY/gK70YOs2vXeiSplrExyOVAll9kePh3RFHEsqy/BfgBzr7mk0OrVnwVjNZCsQiqWl25HJRusFU4zHtvvsrChbUIQpXt91dXXV0Ds7MT6Hrh8QoArn8YP1j/vbm24adfk9r4OJqqgiDwkvcBK5c8z+QkVO51pKpWK6nrJo5j4zg2plnE7xcfDwAo7KhJ1X5r31meyXQ25nJolkWipgHX9dC0ahMJQnXXdVCUHLpeIJ+fwLb1p5gHe/OJulyus0nT2ld4bnx1XYjm5sWEwxEEIYBlaShKDkWZQZanyOXGyGYznD+/3/dEBffts4ZRBVIKpG4lf2tdYE7vdpxiUpLC968YhoJhqMjyFKqaxTDUg0810R61bdt6LkUi4dZQSLr3WjVUNYuqZtG0Qs/Fi4dT/woAsGnT10nXtTaCk3DdErqeTwMnBwe7+v6zqf8nWqE9uupXsisAAAAASUVORK5CYII=";
var ie_media_16_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACj0lEQVR42sWTO2gTcRzHP5fc9dIr1rT2LcVCq25SaAfBwYqDXZS6KSLVxcknooMWoouTQkWqWAQzqJtEEB+4VBxErdWItNCHmtqmNrnY/u8uuUcuDwcJCOom+J2+y+/Dly+/L/xvSRXztlzunv1+P+IU9IGk+Y2EEMyt2mL+65Wr61pqh7vuxAaqqszB6enxq2/ejDyo3AUAnmRnDz2aHXqfzU8N1Ic0GjWVNepHsvnH4cRSLjL5Pjn2pSi2b9zY3Fdb2x7bv//hyQog+LZc7hsZPxCrUdK01HTRoHVQp3YyJ+IsmDIr2Ubc3K0WyXrdvbW1H9NUCYXq+ru6dhlTU/dfydeeTp+IGzZKMIumzCE8h6pAK7n8dfRcK/mq8xCKEgr2o6qNVFd7wjAS4UxmJgIMy/NJbeBr+jha9VGE+5yQLFMsRUnlWlkySpTcd2CDpjVSKkkYxvyOTGZmzLb1MIC8lLLJiw0k9DZ0u0BAWovlNWNZHkXjKeRfggeSL5HNrhKLDcZ7eo6cAgYB5OL3VUpCQkzeRdS/gLVnwNsH1hVwLMCELJTtEqapV7pLAHsBZIlyglS6A88DuxfMHlDGaMsfY1voHqr9gVTgGTkrhd9QAGBiYvR5hSSr65svBuOJ20XHAUWBmp3s7NjK5YNDNDVpxOOg61t4WXiC6+Z+e6TA5OnOaP3mTdG2YBDFsmgqOOzZcBbL0kgmwffB90uoqsri4qffADKAfqP3cPulzHz38nKk3d2E4xT4/PlnINeFdHoBIb7huqb4IwBg4VzDhYULyeFxvdgXnnkXMYzmbkVRcRyDlZUlhFjG973oX7fwq3bvvhlWVTUmSYU+37exrAyelxt2HOvixMSo+Kdz/AEJzzxOgI4ZHAAAAABJRU5ErkJggg==";
var ie_history_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAFjUlEQVR42sWVW2wU5xXHf55d787OenfGewHba8eLHYMTCgwYpMZt1E1bKbeWGkWK+pDWpg+18kDBrlBAAmH60PBQVVQtsXZUCQdVSpTSikhEKFHBjotqcjFZIAZfCuza2Lv4wq4ve9+Z6YNJRVqkoFZVz/PR73++c75z/vA/jrJHTTxx4kQQUA3DUE3TxDCMqGEYke7u7sh/JRAOhztkWd5bVVWl1tbWks/nMQyDXC5HMpkkkUik4vH4bwzDOH7w4MHUIwuEw2FVUZSTqqqqDQ0NJBIJZmZmyGQyFItFSqUSLpcLl8tFMpnkxo0bqYWFhd2HDx8+85UC4XBYDQQC/U3bmpTev/ZyYfQCk4VxLGUCetZBg/9p1DWtfKP+BXLT1/GL4PF4mJqaIhaL7e7p6en7gmV5CDzo8/mGblfcVtrf+jE3hE/wbDSoC7ixW60U8jmiiRE+jX3A9eTf+O5z3ehWP3euX8bn9WCxWNpUVY0NDg5GHvqCU6dO9Z/Lngu9O30a73qJNbKT2dEVGsu20d7aTmh9iKCRR/dv4PWhPpSKIOsqW0in0kTff4tA1RomJydTS0tLW48dOxYV/qX60NDKUOjd6dP4n1yFT19donvrUfp/3k/HUx0EvUFW/BuYAJ5/qgO/WcOxV3YyeWua+m+3EY/HkWVZMU3zCMCXBO5k7uzVRsN41jvwSBKibqXZvp1939lHAVgE4sAMUASmxsc5sbeTuk0hmja2UFm7DjGwDkGw4HZXdnR1dSlfErg4f7FNXmfH45LwOBws3c3R3tpOAZgH0kD2fu7t8XF+3dlJ7ddCvPDqEXyVsFYET0Mz+byBLPsAQsIDi6ROrExQ2yDjlyQ8oogNK0FvkCxgAnkgHo/z8cAAv+rsxKFUs3PPERQFkhmoc4K3cSPp9AqVlQFM01T/KWCaprIozaHY7cg2G7IoUla2Ck4Bmftt6evpYT4SIbO8TG1zC5FzGpf/cpZ0FsS7UbYe3YXbXo4kyei6jpWfchIIvjbymmL3Cvgcq/2322w0Nq7lJ327qfYG0YHvt7aztLzM+Pg4Lm8Nc7Fx5mLgrVumYcf3EABHNoVVdCCKMqZpYgU+dHpsHdtCPrz34VaLBYfDwYb1XtQtjczNr3D2jwm+uaWN5iPPcmVojJd/1EJNrQtBgHQGqp0gVAe5+dt+Zl7/JU3NDgzDwMIwkeKTulJuCl9vbvRjs1pxOp04JSd2ux0TAa33Er9oP42nIoijwsVjTUEqXHYAMlkwTdjgAZ8drs4tkIstUF4ucevWZ2+uzkCj6+ZociB6cxFJkhBFEbvdjugQ6e09z892hqn3qRTykElDLge6vgo3DPBL0OiG2SLELg/R1LSDqakRdF0fePCb7rp0aSqytFjCIToQHSLvvPMxP1APo9a3kb4PLulQKKy25Qv40zVQMiCazZAam0GWq0kkogOapj2wyRqpbLa4+09//ixlYmFo6CaO5e20te5jrRNsZasVp9OQL4Bih+1V8Ezt6r0ZKcKFN/vYuvl5rl0bIJmcOfrvx26YRG5jcezq1akf3psweUl6EVd1I7rNRcAFm/yw5fMzbNZeJfhKBx47LBfh80yGwbf/wKbHnkEQrJw///vjmqaFH3pNGWa0YrMc29O0p63eV0ds+CKL8zOU+Wq4qztIp3MY9+5ye9tz/H05Q+TapwyfPkvLEy8iCFbee+945I03frfrKw3n0KFDHS6X66Tb7cYwTHK5EkWhDKskUSjkkWxOsvdWePzxHQQCTzA29hFXrrzfl8ksdmmalnokyzxw4EBQEISTbndlyOutQlECWK0ioihjsZRTKsHsbJSRkcHo4uJsl6ZpZ/4j09+/f3+wVCq1mab5LUmSFadTYXp6AtM0P9R1/YymaRH+X/EP/opL/0KNX2gAAAAASUVORK5CYII=";
var ie_mail_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAADwElEQVR42p2W30/bVhTHP4ndBFKSeXgDEjUiBZp1U9kosG5tNQlt0vYypEn7B7qnvHZ/wv4C9spT/4I90fel3TSkqZVYKZvGoJgFwWAJxCRxbOdeew92Mn4EGLvSkY+v7/187znn+toRLtHm559NAFp4u1QoTFcvmhO5BPgRMHHi0bfAN+cJRf4j/PtMuqbdnSyhpyywfVZf6fy0MowrFAP4qlCYLl5aoA3P36hoMx9sgACaXnj1cW2F4m8jGAf9Z0YTuRA+WtFmPtwA1wfHB5fwGpoPRjlFsfQWrlRPRRM5Fz4Swh3/CDQUED54PrgueB61hsqT3VtsN4NoCoXprwHULvAHb8eX5saGmtqAto741ceP93GlLxOkxvbAA6SElmCnlsKxoeKkiPlOG/MQOC0wP//sAfBIG9JJf/ZFp9/d+hnbPsSprhNVeymXa2zvNjDMNI4yiFAHycTK4HmnsqEegT8E5vTXLXL9e8cGxa7dAaBn7BPAIYnkOoL7uNR2VmhZG9jGCk/X3keNK8TiSmdu9AhnDqBykMCM3OhSmRbQJMxTaC2S6WH6hsZY/PtjrHiGO7N5epLx0xF0VntFUhcQVDMGyND3QpG27wASt2Gy8LiOaSd5bzaPqieQ3VIE8NGno/xpVHn6osJa+TlTk9dIZ/pDEQecV+zseJT3DnFdheRVl+XVJGYzyfhsnriewAnluwpE4gq3Z3IMjw/wcnGLhcd75Ee3mJrweblc5/eNFG4rRl8yQyIZp7pm4bqSd77MEw3hZxaZMMNNoEdPcPvzPLtGlbXFEqvfucRiCSbvZ8nmNJSYggQqFYsfFlbZXd4jcy+HlCAEiBZdi9wpYzPMcCqnMXRrEICpmRyZvI4TU6gDdUDVE4zdy1JZrbD5Y4lDE8wqCHlGBK0Q7IVmVSxKz7e5Pj7AazmNeliNo5bM6+QAo2jgKAkib+hIcY6AIHhfhIDN4ia9yTjDd7M0QqBowyWdlKiDOv3vSvZfGNAQx0I4JuDY4B+CFFD5pYRTc7g5m6d2AthqBWOkBLcV9PkDA6iDFmJrC6LR7gKNBtgq2H9VMf8ICuf1JjDN00ApA6G2LyV46SzYAkyzu0CtDrgu7rLB1ayO8qbOwX4QcVdgSwanaaMBtRo0m4GdtU2dhoS1daI9cdSRLPsH/wI9LwTadgCzrMCczu5fAorAk9DvclSUSgHtZp7DehRfiABSrwerbDaDMILWhhXP+wE4LuC6oGl4e+UAZlntI7h6dHVnfX8vFgCoVgGME8Al/mf7BzZkFAP6qHjgAAAAAElFTkSuQmCC";
var ie_mail_16_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACNklEQVR42oWTy04TcRSHPzq9CKQITMS0AVttbUIMxjDdWDeNuO3KBxAXpq+hT+C6q/oKxJ0LKYm3RUmIRqFIBEOhVDq9zXSmc3fBJUBBz+oszvfl/P75nyGuqEKhnAWeAXFgCXiTz6fbF+eGroAXRVErZuZ3EUc1KpVJPq/H1oDn+Xx67Z+CQqG8KE5qxdyTCkHbBt2DnofcHKb0K4Gsjb7K59MvLxUUCuVFcUIr5hYqBC3rCNY8MDxwPUzVZvXgFt868dLxNjv+s7AkbhalTAq3MY6Ni63WweizXfdTN++imtcwbAEgSyCwDQz5Tx4sFHReR+/FICLhi0j4gCO7wSw607WvBOwO79/JiNEM8mEfAB8AgcCyYQrjrmGeCeQCCqABOuGbN/jyI4yTyBKTIqdTpxEWcik+fqqSsMrMzSUI+rvI9Qb7NRVTN5FbAlr4DslsnHZNGRSMRMI8ejrL+mqNpbcVrodUfOEkU9E4w6LA3tYOycwUugt9i0FBD7CBiBTBAgTT5v7DGUzAAh7kUnz/UGUynUA/8518J41yLGnKGq2dNtNSlAbQBFqAPTHCRFJkf2WTVsO6ZAMd+j2HveXfJB/H6PoFHAssC0wTTAPsMZHQDOhb1UHBnzqoG/uMxUX6wgjdw2PQAsMAy/Rwuj3cjgmOA4JwXiBvNREUHSc1w8HBEWArOm5HAUUBVQXHKQErQCn/Yr50TuDtVnFvx2lu1E+A9jngwhENRMCy2u7mz/8CF+svLp4XvdlCNHgAAAAASUVORK5CYII=";
var ie_new_window_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAB3UlEQVR42u2Vu0scURTGf3d3UuwSksEijQg+AmEDWdYqbfQP0EJsfYCkCAlYJI2IeZCUYat0Ae1F2MLCQtRCRSTBkCbBJgupfIyMMejO7Ny5KWZnZzY77si6NuKF4XLmzHzfOec791y4WTFLAPD0y9itZCJ/J63prQAtS8Wf03IR6PMJ1BUlMKcBoGmg3209/KEx5hEIgfrQ2UQpwHHBdit7xRYVf8crg4T3ZbmpABMiWlRbBrbW6qrYEqQLUlyCwCiZ9C/28f3oW8373SGvV2w3lGUzBOmkztbgTn30YT3ciAzmNg3G5/cbgs8O36P/UZLsQledz6mAWg4ILYLg7YoJ6VRDgpllk88HExzbZp3PcrxdqkDoGoLOlOTXdE9kZMcWnJVhqPCSjb21qm/0/iTPHuQZWe9FqkBocdEuCoMXigW2Sx8ByOg5prJ5cm1PkAo+PV6t/iPVORo0Av9pFpn6Og7Ai4dveJ557bWk8kqT1vSqbYc0SFwE/MSGpd8Fum/n6N5brgP3a+6D+6f6XIL/wf9aMNA+ybvsKik64sGdoKNqCMwzGXsGTkoyFty3IzXoff+jIUFbKh7ckiCiRsXOdIZdI2bOqKDfAZTynpqBJzyS8I12VRfONVj/AN4eEie/VWhyAAAAAElFTkSuQmCC";
var ie_notes_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAABHElEQVR42r2VrU4DQRSFv+liKmqbNFiCw60iCOp5CdQqNM8CQfAM1IEBD0kTREMlEAIV0M1mfzo7O4PYbDdZRSZ7uXLE/eaec24uCJcCeJkdu74bJx/3hBFqp3nYP7kDTG+Ap8shADXAWXApKN27RC3AZhDkQgAskAKx9ASFFKACmwKJ4AQuEwTg6hTx0ztg0EqkRTa5lchsQGvBmBoNxkhN4MAasFYwpmYDZSkpUSHogbNQSXqAg8pA4OfB2+KWPPn6gweq8gLk8ScMdxlNDjE6ZvV8BbDu7EFRp8mnnGU02WN8cMRydt40n3Y8KEENPAFgsleWN2dk3+9rYBpGzDselEDgCXCsFg/bnzfNt0f/8YK+jv5pGHHNf9YvrHePiIYee0EAAAAASUVORK5CYII=";
var ie_notes_16_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAt0lEQVR42q2SOwrCQBRFzxg3oCtQrA0ILsI9mEIrl6QL0N7CJbgCAxZWgoWFMKbJkN8kFmJQAkZ9XhiY9+AezsCAMApgt2wXv5RdT6vmY+iPT4D9uOyvOgCUAAoNKvva4glwBZVIABfACAD5GZxQALApOLkAkESQRwJAbO4WMgMrNMjef0h/u6jsGuUtMmBqDtAbzbGZDVxPq1eDNAalapUPm2kwmJhW5QmH/bq2nIT6OJzR5Z+5AbhrTYfB1LaWAAAAAElFTkSuQmCC";
var views_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAABuElEQVR42u2VsUscQRjFf7fZFTQW9smBjY2FCLGKWBxcIWEDpgtoYTXWKWzSSBqLNOmvskwVSdjY2QTS5Zr8B3JF4NCgeMux485NitmdmT2S3F64dD5Y+PaxfO+b973dhXtMQAPxbR04BZZn2PcaeEVn4yQAjmbcHGAJeAcQEkU7LMxDFM1W4vJqyQgA+u3KP/XIcshHkClQ2tyXaB5eARD87yWH40Sn07W1EE9s/fCoZ+vBmyZgpl88aVi+91JPFqgDWViRqSqvRsxGIC8aqbGBpaoh4NviIy1s+TmsTt7fMyr9FGSdEyRJYus4jm398VNCOfBmO7ZWfT1P0Bo0sLoZTxbwm/pxbG/HNo7lDoZ3sLYVI5WxrZZFvPYEjt3Ui087lr44F2YXGtIPLkX5sylTpAsb8tHvUzQ+sZw2RdJ7Uysp0tU0TRfTY7PkVALeZ6D/xdjy49ZNLhVQ2HKTAarWm+y8frEn7Ek+v3f8xnNh6+9njn/UEn8X0MDuviBTJiGl17fSNZXKnUBpeNwSSAXaS5ePYHyhJeZC1yRswEIEYQBzDxw/kO75kTZceVVO0Djo3v/b/4hfZb7EzJo6c74AAAAASUVORK5CYII=";
var views_16_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABQUlEQVR42sWSv07CUBTGf63gnyAR0rpoTNwd1LiQ6IKLS5+D+ABOLCQaH8IORjc2SXTxHWyIo3FkcJAO2NDKvb2tQ6EiAkocPMu5X3K+c873nQt/DA2AysOOkZ9vzkp2PVHOAKDrTddXs4/X9ZukQRSBaczeoO0WMoN3fL75Y30MdAWEMfgC1k9c9NEi23awbSfFuVqLXK0FgFSQv9IoXmuEUV/Fb7cVCoLwE3dFkjOjhSvmyxd8uf0IQBBuIBXUzVsgkTF8xji+2Bs7OQih3YXFLLzLPvZhToPSmTNdwvDKA3IqKZoggaqVkE/vEAoK+zYAT/cVhIJeQ2MBeD2Mp5soFHi+mGjiwINvGzRKxwCUJHTePOrVtVSOVPBcTExcGneFnoLykUUgIYwgu2ywdWClZF/C6q6FL0j/QXoF/is+ANIkhLsM1FQLAAAAAElFTkSuQmCC";
var arrow_curve_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACDElEQVR4AaXBzUuTcQDA8e/v9zzP1oSVItorDirBBXl5kG5Ch8BTQRCI5+4eJdhxdOsP6FpEkGD0JqsOdSgKmiBkvhGUEdjmUtyc2+95fi9toER28LDPRzjn6ISkQ+L8rXe0Sc8jSCYJkkmElOxL9/TQJoS4CzzWcVyIlSJqNlGNBj6H2K3VSKZStIRAiHO0FNgjOYTRmma9TqwUE2OnwjiK8jg3xh6fA5xzI1g7DmSBPkAYazFaUy5H3LgyED54tpp3ztFS8Pmry1o7eTQlJoYvHD/Ze6wrHfhewlqHMQ5jHNVqRKlkuHb5bPho9kveOYcfK4WQEmnt5LmB7pvhcCajFF65otis1ant7BJFMUZr2jzP4/uvgNFLmfD1m6W8HymFkHKkvy89cTF7JlPZsd7PSLMdaUgksT1JjHMYC/XYsRtbTncneD5bnBNC5PxYKVrGs4ODJ9Yq1frqt9LW9mat0ag1It1U2hnr2Hf9anjEg5Xpp3NCiFwilSr4qtGgJfvxw+KPyu/aWynlK2ANKAE1Lwi0sxYdx8VASrbvPZwTQuTE1tdCdX4a4fUPEYxOFe3Gygybq7ejzzMc5PUPEYxOFWmxGys5s/ykYEpLtPmmvNzL+sKSeX/nJRDyLwNoU16OWV9YpF5+YebvfwLSQARoAXQBacDjfxawgAU0YAADGMAAVjjn6ISkQ38AFzEIJXFMjYwAAAAASUVORK5CYII=";
var balloon_ellipsis_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACYElEQVR4AaXBy0sVUQDA4d+ZmTsqlzumdjMqSU2x0Epc9ICkEtqUkhAuyiJXZtAi20abcB0FFUmbILJIMkMlMMhEkAwRtSgrLQwTX6OZj/TOnXM6FxX/AL9PKKXYCIMNstCarpgYBghIFIICIBNIBixWRIFp4IdS9CiYlRJK7vpYrNtjO6mlGccuFW7LL9kbHwpvEYZlg0LJaGRpdmJitK/p48/2hx3Lf8cbgS9oFpqC7fHJ6WcPXX5aEUzckoYfgegiawTYCUFnx67Cizu25p7Ie197IWHB/VUL/DbQfEVR3pma4mBoUxrePMgISA+kB9ID6YGMgLdIMHFzWt7pG8W+ogjNQvMlGZt35ucQWeDZ/RpiyqquUv/gNjFF5QW8fdJDTFF5AYFwOMeXZKBZaFGJqaQnUBLXdYmZnuvAdV1WSFzXZYXE81wRlZhoFpovGRn71jWUmpWZd/5aGVJ5xJyrLmXNuepSYoQQjA99HvIlI2gGmu/T2vX8ZtvM+PexQGATtulgmw626WCbDrbpYJsOtunwb2purL/5ZZvv04pmoUnF8OzU6KM39677OUdOHkjffzgrmJSSZJpmABQKEED/mxedXztbPyzPzz42BMNoFtqrXkV2qujZFf4z3N1Sd7S7pS4XSAUCrKq801zZ/br+k4CaoUncpj5FBWChNfYqQKG5p/aJBqCBVUoJIz1FHLxVVRICEaptl+7ghGKNxQoBWECgpV/ZgA3EAXGgAsDC8d1G85FsUT44ofYBM4ALLFqsk4AHSMADlgETMAGjbUBOtg3wDvCBJcBDE0opNuI/Mp/2Agseso4AAAAASUVORK5CYII=";
var balloons_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACz0lEQVR4AU3BX2iVZRzA8e+z5znv2s7GeZu0kS0QpTmGwsb+iMFSaCqdjTbYLqqr3UZ1od164UU33URqSRBE/wZFYhrTQqwjRBrsxE4MMfYPLSPy6NnZmu/5877P8+t1rs4+HyUiTL+h2UopmuoU+4FdwOPUrABLTrguwvrIaYshJkKNIqW95GTHkWOH2/sn+uqbtrUiDlBU1u/dvTNzNjt/+d2uqPLgY2DVELNCjfD83tETYzv2jR8kLEG5yH/qE17rrucm09praMx9dfwP4JwhFlphi8727vQApSKRLRKUF6lEeaxdR6kECZ2irat3ILTSScwQM3WKcihs0rhQlcoLBJVlhAgFGN3IQ04CwmpeRRZNrI6YZyDVoEjWK6qWpflrU7NOVUnoZjzt42kfT/t42sczLdzKfj9btSwRM9Q0JTT7WxqV/8vXp34K1ibCvUNjB8SFgIAID1bvF5ZnMnM3MtMZa/mWmCEmkNL1yclnjhw73N430Yco/enR3qmeQ68c+PBo+hQ1BWCuTnFFKdaIGWLWMbTnxRNjO/aNHyQsgQip7bsbzrz+wpnhV08O7uwf6bn185dXfz17/L17/8g56/ifIRY5Ott70gOUikS2SFBepPnJpqd2Pju+Pfn0Snch/w1tXb0DkaPTTyoeKlXZYIhFFoMNVam8QFBZRojoHx1Os8lJQFjNq8hi2JTQbKgjFlkWF65N5ZyqktDNeNrH0z6e9vG0j2da+D17JRdZFiMLkYW5P9lgiIWOS9nzpzuCtYloz9DooLgQEBAhWL1fWM5mbty8ejFjHZcU8PZ3ws2/hLcAQ+z8rKx0tJXfKV/8vLX70MuDH705/AE1eWBu4S6X5/+W1Qs5YStD7EJONIg++ZJueP+1kU+yt5n+7LqbARxgAQtY4DHAARZwgBge0UBLIWDbj/PyxQ+/uTvAE0AEhEAVqAJVIOQRAeRfqGZAQ2N2J/wAAAAASUVORK5CYII=";
var heart_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACsUlEQVR4AaXB3YtUZRzA8e9znjNndubs7KRTui+uroIvhCjdddNN9BdIYREJCumdF/4VC0WQVOCNRIu4F9F9EHYRJEoEWxu6RuvmODv7Mu28nnNmznme5+fZzdD7Ph8lIvwfapnXyXkKdQV4FygBXeA7QW6SU6hLwDmgCiTAt4LcAJxvERTqwtjs5JXDVy8cLx46WE7WGlHjxuJMstYYJ1eam744c/n9Y6W5mXDU2IyfXP+mNqw3E0G+1pd5VQny6dFrF8/4cRpm9x+gWt2g+tYb+1p3f63hqdNHPz5/Wj3eKJlHT9BjQSE8e7LS+un+fgcLvkMKytdVv1AI+7/8Ds6xq+AT1N5+cxZxZBs7QfZPmz3dLuWzx0OnVVWsK/gG55R1drTZkrjbVYiwS0URher4pIjQW6sj1rFHKdxqXYwzVsD5FmecsDXsdOMsSUKey7KMuNHwkiQhS1OstezSvk8t6cepuC0PjJ9iyd1r/fHgTPXAZBg1Nhm02yRRhIiwSwOafwXFgEG93jLYe+Q8i8PgFteXflu3niTD1jYMBpREKANloAyUgVBrir6X9Le31g1u0eLQHzKBQNs4a3vN9RNTc0dquhd5BRECIAACoKgUwVjRNJtPVzJrvlTwowD6PUIMDocsjdJRZdDrzM4cOLgvGKZeIEIABErh+9r8tdN8FGXDBYd8ZXAYHPoDKvzHIXfjbDjRiXrTR8ar+4vWeYFSKMQsdTZWetnwlkJ94qGE57RCsUzKMikCMoH83LLRK9uj/vTJoFLTiNzpP11pmui2h5pfwbov6PE5HRYZ4N+mz8tO4bt30POzWTI5keiQ3J+mfaeON/8DsXuI4WWKFzxgHCgD3jGY+gg+I7cA11ahCQiQAH3AkvN5wQMqwGuAXgX+hu/JrbJnCnDADhADltwzrGFbLpF9vc8AAAAASUVORK5CYII=";
var money_coin_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACh0lEQVR4AaXBQYhUdRzA8e////6j49q+cZ/jSms2uWHCZuyhiMCSAUFXsG4hrER6EjzoJbpKROc61SEKFBQ2yAVJFMzNgwfRRGvDjcBZmje2b2eXldmdN/nm//u9aT3sIYLA+nxMr9fj/zCn3335bWCI/+YPp3nvuY/OXP9cc8/TCGyB0+9XTzjV3HrJuDhxjqfxzuEjqObWieZWRRgeHmZgcJA1C/Pz1GdnCcOQF3ftwgYBax41m6gIorm1ohqICqpKGEWEUUQYRVyfmsJ7T19fH1evXCGMIsIoIowiVBVRQVQDK6KBeI+I0EwSLl+YpJkkWGOpVCpYa2mvtGkmCZcvTNJMEkQE8R4RDZyoOlHBe09/qUT14BhPBAVHp9OhXq/TTtv0l0pUD47xxEKjgaggqs550UDEo6oszM2xZm+1SjJ9np1bi4y8EPFwegJkmXVmmWzRIDKKFw2cF3UiQq1WY+PMNzy7vYyaDXTSjO5yzJuHT9JNU5J4hkKvS7n8DBe//RkRwYs61+5kRWsN+w4donGrwZ6xA3TTlCSeIV3Kmb59myzr0pyLWe9gczlkx+49WGtod7KieXVb4YNS0VRYNfJ8PvreqQ/fUs1pt5bYWh5g9+uv0E1TkniGQm+Jctnx6cdn7129Y2+0Hvd+d3ce+i+A7cC6nUPmk9feGKGbpiTxY+LZOj/eDFDNabc6BKZAo1lgsZV/P/VAvgLiAPDA4lCJ+aJhS56llV/v/1aLa/FPP3x36ebRU8dHBzdvZH3QYnBTynClx7VLdx9s22S+vJ/gDX9XBAYAw6r9L3FsfPzAeODcipF0UbsrG/I82zIx+cvXCymfscrw7/qBfv7pEfAnq/4CxPxLmLUlYwIAAAAASUVORK5CYII=";
var star_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACoElEQVR4AW3BTWgUVwDA8f+bebs7291kNx8kNFmyCoU2NEqCEsghPdZD7SWHQg9RPJRe9Sb0KqIHLa0H0YuotDc9aJsWJUaLZqGgHmoMVKNpTGuicZPN7uzMzrw3z80XpKu/n2DTnl2Cc8dpdIANl9j07R8W9ysWnA05MCIQNy8L1sQkpNM0+p4NR9jmzqxgd9awRrIpVBCGICVbepLpnZ9Q51We9wBz1CkFu7OGLZJtKi6kUqwTgqFM52c5MJRLz4eMYY461+V/LBr4PigFSjHc2jmYa+0YzCnFsFLg+7zDooHWoBX5uJPrlZbJSivKxp3uXq3Ia807pDGM0SBU0Nze3+W7s2AMTa19XaXlf8/yHuLGZTsHHG3p2DX08cA3vVJaSR0UwUSE1XnWSKcDTISwEwQ115t5fHV65c2zAnDCHh2xVoHffffV8st/Jtrj8XTCcVLNXnUONyhR8oosr77A9css/Tc1P/P4ygPPfXMGOAWU7NERizoDTJlITRRf/ZVPZDryZTWXDHSZSPhgh+jQKy7M3B0zJjoMFABDnWST6xrC0MyHoSl3+wsimXbZrlLV4vVrXY7FxHwsJkilBGvk56OaCyfYErdtq7+tJciAhxAJMBpjFE6LyGgt+oPAxMEEKytw6ChY1J08D1qD1vRlsqm2hKxYOoiCyfEnU5O3nk7pwAucWM1qzjhtWtOnNZw8zzqbuqVliAx8lGd/z46mfVW3Vrs78WK6XA5+dF01+ezpas5x7ISUllxc9J9cu8WDyYesswELSP49S2bfMAe9qmp79Gj1z9/umO9OX+DeLxNMa20KhNUPg5pu8ryIHy5SYIOWgAA+ANotwcDtQvjTz9cZqwVUgWbA/Hqb4niBY19/GX6x91O+AtqBJaD2FrvgN4nw27dEAAAAAElFTkSuQmCC";
var television_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAB1klEQVR4AZ3BsWoUURiG4XfO//0z2R2yZNAiENQ7EIKxyH2IYCmkSpNKES9AxC5FCNhYCuJ9pPIi1GZBYRLiZnLWOXPcEBaWFELyPAXwEXjC3XwT8PTll5+PVY0Dt9DHi+HT8wdBQEhYSDFyOxaAIMC6ruOOTIB1XcdNKSVijMznc9IwcMUkVJaUZYm7s2ACFGNkaRgGLmMk9T2FGSZRVhVyR+6YOypL5M6CBCjnzJU+Jf72PUHCRyPkjtyRO3LH3JE7csckFiRALAxAcGdc18gduSN35I65Iwlzx8wIEqEoWJCAMpPy2qQpVJbIHUmYO3LHJMyMYEYRAkt99ycDZQFchhCquq6ZTCY0TcPGxgaTyYTRaEQIgfl8zmw24/T0lLZtOTs74/z8nLhQ7OzsvDo6OvoQQsDMMDPMDDMjhMCVnDPDMJBSou979tIex8Mx+/v7r4vt7e0XOeeH3HBwcPCeFYeHh2+4oSiKH8o5f845szQMA33fv11fX2dVjNEkvQshsErT6ZTpdMpSVVU0TVNtbW0xHo+RRNd1tG1btW1LjJGlzc1NCq4JuAfcB9bqun62u7v7iBUnJyffZ7PZV2AO/AJ+A33BtQCMgTEg/i8BM+ACGP4B1/Sld+bY9soAAAAASUVORK5CYII=";
var thumb_up_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACpElEQVR4AYXBTWhcVRiA4ffcezJzk9474yTRCaFGaqtYR1rblIh1JbgQFESERvuDdqF0IQHRnXSjrSC4caNgUHBhaRdd1IWaSJU0C5UBabFqKW1TLKlCsNMxmXa855zvc6YmGqri8xhu8tajMZuqhlVGRRkPShREj4hSZ9kTH3nsnvsjugywa1NElyor+hXGH37l3X2LC5cXZ99/raBKnVXs7s0RBogMGAOxgbZnxe61o49s1WCy3tKg8Z5YlBvSoqHL8t8m4iStrXvw8TE6ztePn/49cFIUqqmhaLnB8u8m4iStbX/h4DMGm3nXXjrz1fEzedCpO/sjVrP8076slK3fuvfg0yYqZM2fTn//6aEPzmWm5cqJ2Q9c5U+fA9OWvw0DT0ZJtnHLcwf2qMYlDYGBu7fVnn1je42bfHFgZwxMW2CbwnicpFl149j628ceeyB4MvB0XW82WVOp0Go0WPHb5XPzXgh0WBd01+iOl3ekQ+uG83aba602wXtCCEgIFJOEJMsI3nP4zZeOsszAx3RYH8jW3Doy3Go28c7h8hyX57g8x+U5WblMxTl605S9r08+tXRlYWl28tUPF3Nm6bC50BOcQ5xDvEe8R0JARUAVCYHgHBd//K4xdeidOh0GjrIsckELwTm89wTvkRBQEVQVBVQEcY6RDfdUxl/c/9BtqZnvLZgv+wqGLtt26MKl87+WBocHvAgigoigIqCKiBCcY+azY/OnvpmZN3B47irMNeB5wLacTk4deS8dGrlrbXmwWioU+4rpLYNpT7GvlyjqiTrEe+7bMjZw4eSJb9/+WqfnGvzFTnyiJzYPcan8w9laT3x2wx1l+qsplcTSH0eUDVgDqcL1mYscm2twL7AAXAGCBfTUL/wMNIE6/88B1wCl4w+NjzeCvotzggAAAABJRU5ErkJggg==";
var xpPairs = [
  ["following", atelierIcons.following],
  ["settings", atelierIcons.settings],
  ["viewed", atelierIcons.viewed],
  ["data", atelierIcons.data],
  ["folder", atelierIcons.folder],
  ["history", atelierIcons.video],
  ["app", atelierIcons.app],
  ["up", atelierIcons.up],
  ["up_16", atelierIcons.up16],
  ["ie_back", ie_back_default],
  ["ie_forward", ie_forward_default],
  ["ie_home", ie_home_default],
  ["ie_home_16", ie_home_16_default],
  ["ie_media", ie_media_default],
  ["ie_media_16", ie_media_16_default],
  ["ie_history", ie_history_default],
  ["ie_history_16", ie_history_16_default],
  ["ie_mail", ie_mail_default],
  ["ie_mail_16", ie_mail_16_default],
  ["ie_new_window", ie_new_window_default],
  ["ie_notes", ie_notes_default],
  ["ie_notes_16", ie_notes_16_default],
  ["ie_go_16", ie_go_16_default],
  ["ie_favorites_16", ie_favorites_16_default],
  ["views", views_default],
  ["views_16", views_16_default],
  ["bg_television", television_default],
  ["bg_heart", heart_default],
  ["bg_danmaku", balloon_ellipsis_default],
  ["bg_thumb", thumb_up_default],
  ["bg_coin", money_coin_default],
  ["bg_star", star_default],
  ["bg_comments", balloons_default],
  ["bg_share", arrow_curve_default]
];
var xpToAero = /* @__PURE__ */ new Map();
var aeroToXp = /* @__PURE__ */ new Map();
for (const [name, url] of xpPairs) {
  if (url) {
    if (!xpToAero.has(url)) xpToAero.set(url, name);
    aeroToXp.set(name, url);
  }
}
var decodedUrls = null;
var decoding = null;
var listening = false;
var isAero = () => activeSkinDriver()?.id === "aero";
function resolveAeroUrl(name) {
  if (!decodedUrls) return aeroToXp.get(name);
  if (!isIntegerDpr()) {
    const hi = decodedUrls[`${name}_2x`];
    if (hi) return hi;
  }
  return decodedUrls[name] ?? aeroToXp.get(name);
}
function syncDomIcons() {
  if (typeof document === "undefined") return;
  const aero = isAero();
  for (const img of document.querySelectorAll("img[data-atelier-icon]")) {
    const name = img.dataset.atelierIcon;
    const target = aero ? resolveAeroUrl(name) : aeroToXp.get(name);
    if (target && img.src !== target) img.src = target;
  }
  for (const img of document.querySelectorAll("img[data-atelier-fixed-icon][data-atelier-fixed-skin=aero]")) {
    const name = img.dataset.atelierFixedIcon;
    const target = resolveAeroUrl(name);
    if (target && img.src !== target) img.src = target;
  }
}
function paintOrbVars() {
  if (typeof document === "undefined" || !decodedUrls?.nav_back || !decodedUrls?.nav_forward) return;
  let style = document.getElementById("atelier-aero-icons");
  if (!style) {
    style = document.createElement("style");
    style.id = "atelier-aero-icons";
    (document.head || document.documentElement).append(style);
  }
  style.textContent = `html[data-atelier-skin=aero]{--aero-nav-back:url("${decodedUrls.nav_back}");--aero-nav-forward:url("${decodedUrls.nav_forward}")}`;
}
function ensureListening() {
  if (listening || typeof window === "undefined") return;
  listening = true;
  const sync = () => {
    if (isAero()) ensureDecoded();
    syncDomIcons();
  };
  window.addEventListener(skinDriverChanged, sync);
  window.addEventListener(dpiModeChanged, sync);
}
function ensureDecoded() {
  ensureListening();
  if (decodedUrls || decoding) return;
  if (!aeroIconAssets.sheet || typeof document === "undefined" || /jsdom/i.test(navigator.userAgent)) return;
  if (!document.createElement("canvas").getContext?.("2d")) return;
  decoding = new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const out = {};
      for (const [name, rect] of Object.entries(aeroIconAssets.rects)) {
        const c = document.createElement("canvas");
        c.width = rect[2];
        c.height = rect[3];
        c.getContext("2d").drawImage(img, rect[0], rect[1], rect[2], rect[3], 0, 0, rect[2], rect[3]);
        out[name] = c.toDataURL("image/png");
      }
      decodedUrls = out;
      paintOrbVars();
      syncDomIcons();
      resolve();
    };
    img.onerror = () => {
      decoding = null;
      resolve();
    };
    img.src = aeroIconAssets.sheet;
  });
}
function primeAeroIcons() {
  if (isAero()) ensureDecoded();
  else ensureListening();
}
function bindSkinIcon(img, xpUrl = img.src) {
  const name = xpToAero.get(xpUrl);
  if (!name) {
    if (xpUrl && img.src !== xpUrl) img.src = xpUrl;
    return img;
  }
  img.dataset.atelierIcon = name;
  primeAeroIcons();
  img.src = isAero() ? resolveAeroUrl(name) ?? xpUrl : xpUrl;
  return img;
}
function bindFixedSkinIcon(img, name, skin) {
  img.dataset.atelierFixedIcon = name;
  img.dataset.atelierFixedSkin = skin;
  const xpUrl = aeroToXp.get(name) ?? "";
  if (skin === "xp") {
    if (xpUrl && img.src !== xpUrl) img.src = xpUrl;
    return img;
  }
  ensureDecoded();
  const target = resolveAeroUrl(name) ?? xpUrl;
  if (target && img.src !== target) img.src = target;
  return img;
}
var key2 = "BiliAtelier_PixelScale";
var pixelScaleChanged = "atelier-pixel-scale-changed";
var screenRatio = () => window.devicePixelRatio || 1;
var ratioKey = (dpr) => String(+dpr.toFixed(3));
function pixelScales(dpr) {
  const scales = [];
  for (let scale = 1; scale <= 8; scale++) {
    const zoom = scale / dpr;
    if (zoom >= 0.5 - 1e-6 && zoom <= 2 + 1e-6) scales.push(scale);
  }
  return scales;
}
function readAll() {
  const value2 = typeof GM_getValue === "function" ? GM_getValue(key2, {}) : {};
  return value2 && typeof value2 === "object" ? { ...value2 } : {};
}
function readPixelScale(dpr = screenRatio()) {
  const scale = readAll()[ratioKey(dpr)];
  return pixelScales(dpr).includes(scale) ? scale : null;
}
function savePixelScale(scale, dpr = screenRatio()) {
  const all = readAll();
  if (scale && pixelScales(dpr).includes(scale)) all[ratioKey(dpr)] = scale;
  else delete all[ratioKey(dpr)];
  if (typeof GM_setValue === "function") GM_setValue(key2, all);
  window.dispatchEvent(new Event(pixelScaleChanged));
}
var pixelZoom = (scale, dpr) => scale ? scale / dpr : 1;
var drawnRatio = (scale, dpr) => scale ?? dpr;
function currentPixelScale() {
  const dpr = screenRatio(), scale = readPixelScale(dpr);
  return { dpr, scale, zoom: pixelZoom(scale, dpr), drawn: drawnRatio(scale, dpr) };
}
var percent = (value2) => `${Math.round(value2 * 100)}%`;
function pixelScaleLabel(scale, dpr) {
  return scale ? `${scale} \u500D\uFF08\u9875\u9762 ${percent(pixelZoom(scale, dpr))}\uFF09` : `\u8DDF\u968F\u5C4F\u5E55\u7F29\u653E\uFF08${percent(dpr)}\uFF09`;
}
var pageZoomAttribute = "data-atelier-page-zoom";
var zoomChanged = "atelier-zoom-changed";
var zoomedParts = [
  "#bili-atelier-blocker-panel",
  ".atelier-dialog",
  "#atelier-launcher",
  ".xp-tooltip",
  "#bili-atelier-info-log",
  ".vl-menu-host",
  ".vl-dialog",
  ".atelier-groups-window",
  ".lh-pop",
  ".lh-autocomplete",
  ".vl-image-window",
  ".vl-wmp-tip",
  ".acm-emotes",
  ".acm-card",
  ".alf-quick"
].join(",");
var whole = `html[${pageZoomAttribute}]`;
var notWhole = `html:not([${pageZoomAttribute}])`;
var fullScreen = "[data-atelier-screen=web],[data-atelier-screen=full]";
var pageZoomed = `${whole}:not(${fullScreen})`;
var partRoots = [notWhole, `${whole}[data-atelier-screen=web]`, `${whole}[data-atelier-screen=full]`];
var zoomedScope = [pageZoomed, ...partRoots.map((root) => `${root} :is(${zoomedParts})`)].join(",");
var unzoomedScope = `${pageZoomed}[data-atelier-video=luna] #bilibili-player .bpx-player-video-area`;
var fullScreenPlayerScope = `${whole}:is(${fullScreen}) #bilibili-player`;
function zoomCss(zoom) {
  if (zoom === 1) return "";
  const z = +zoom.toFixed(8), back = +(1 / zoom).toFixed(8);
  const parts2 = partRoots.map((root) => `${root} :is(${zoomedParts}):not(:is(${zoomedParts}) *)`).join(",");
  return `${pageZoomed}>body{zoom:${z}}
${parts2}{zoom:${z}}
${unzoomedScope}{zoom:${back}}`;
}
var wholePage = false;
var applied = 1;
function zoomWholePage(on = true) {
  if (wholePage === on) return;
  wholePage = on;
  syncZoom(true);
}
function syncZoom(force = false) {
  const zoom = isPixelScaleActive() ? currentPixelScale().zoom : 1, root = document.documentElement;
  const value2 = wholePage && zoom !== 1 ? String(+zoom.toFixed(6)) : null;
  const changed = root.getAttribute(pageZoomAttribute) !== value2;
  if (value2 === null) root.removeAttribute(pageZoomAttribute);
  else root.setAttribute(pageZoomAttribute, value2);
  if (zoom === applied && !changed && !force) return;
  applied = zoom;
  for (const [style, css] of zoomedStyles) style.textContent = zoomMedia(css);
  window.dispatchEvent(new Event(zoomChanged));
  window.dispatchEvent(new Event("resize"));
}
var vh = (n) => `calc(${n}vh / var(--atelier-zoom, 1))`;
var zoomMedia = (css, zoom = applied) => zoom === 1 ? css : css.replace(/(@media[^{]*?\(\s*(?:max|min)-width\s*:\s*)(\d+(?:\.\d+)?)px/g, (_, head, width) => `${head}${+(Number(width) * zoom).toFixed(2)}px`);
var zoomViewportUnits = (css) => css.replace(/(?<=[\s,(:])(\d+(?:\.\d+)?)v([wh])\b/g, (_, n, axis2) => `calc(${n}v${axis2} / var(--atelier-zoom, 1))`);
var zoomedStyles = /* @__PURE__ */ new Map();
function setZoomedCss(style, css) {
  const converted = zoomViewportUnits(css);
  zoomedStyles.set(style, converted);
  style.textContent = zoomMedia(converted);
}
function zoomOf(element) {
  const zoom = element?.currentCSSZoom;
  return typeof zoom === "number" && zoom > 0 ? zoom : 1;
}
var screenWidth = (element) => element.offsetWidth * zoomOf(element);
var screenHeight = (element) => element.offsetHeight * zoomOf(element);
function placeFixed(element, box) {
  const zoom = zoomOf(element);
  for (const [name, value2] of Object.entries(box)) if (value2 !== void 0) element.style.setProperty(name, `${+(value2 / zoom).toFixed(3)}px`);
}
var xp_simsun_12_default = readCachedResourceUrl("atelier_xp_simsun_12_woff");
var xp_simsun_12_bold_default = readCachedResourceUrl("atelier_xp_simsun_12_bold_woff");
var xp_simsun_15_default = readCachedResourceUrl("atelier_xp_simsun_15_woff");
var xp_simsun_15_bold_default = readCachedResourceUrl("atelier_xp_simsun_15_bold_woff");
var xp_simsun_18_default = readCachedResourceUrl("atelier_xp_simsun_18_woff");
var xp_simsun_18_bold_default = readCachedResourceUrl("atelier_xp_simsun_18_bold_woff");
var strikes = { 12: [xp_simsun_12_default, xp_simsun_12_bold_default], 15: [xp_simsun_15_default, xp_simsun_15_bold_default], 18: [xp_simsun_18_default, xp_simsun_18_bold_default] };
function xpTextFor(points, dpr, available = Object.keys(strikes).map(Number)) {
  const base = Math.round(points * 96 / 72), target = points * 96 / 72 * dpr;
  let best = { strike: available.includes(base) ? base : available[0], factor: Math.max(1, Math.round(dpr)) };
  if (Math.abs(dpr - Math.round(dpr)) > 1e-6 || !available.includes(base)) {
    let error = Infinity;
    for (const strike of available) for (let factor = 1; factor <= 8; factor++) {
      const miss = Math.abs(strike * factor - target);
      if (miss < error - 1e-6 || Math.abs(miss - error) <= 1e-6 && factor < best.factor) {
        error = miss;
        best = { strike, factor };
      }
    }
  }
  const device = best.strike * best.factor;
  return { ...best, size: device / dpr, line: Math.round(best.strike * 4 / 3) * best.factor / dpr };
}
var crispId = "atelier-xp-crisp";
var crispThreshold = "0 0 1";
var xpCrispFilter = `url(#${crispId})`;
function ensureCrispFilter(scope) {
  if (scope.getElementById(crispId)) return;
  const svg = "http://www.w3.org/2000/svg", make = (tag, attributes) => {
    const element = document.createElementNS(svg, tag);
    for (const [name, value2] of Object.entries(attributes)) element.setAttribute(name, value2);
    return element;
  };
  const host = make("svg", { width: "0", height: "0", "aria-hidden": "true", style: "position:absolute;width:0;height:0;overflow:hidden" });
  const filter = host.appendChild(make("filter", { id: crispId, x: "0", y: "0", width: "100%", height: "100%", "color-interpolation-filters": "sRGB" }));
  filter.appendChild(make("feComponentTransfer", {})).appendChild(make("feFuncA", { type: "discrete", tableValues: crispThreshold }));
  (scope instanceof Document ? scope.body ?? scope.documentElement : scope).append(host);
}
function xpFontCss(dpr) {
  const faces = Object.entries(strikes).flatMap(([strike, [regular, bold]]) => [[regular, 400], [bold, 700]].filter(([url]) => url).map(([url, weight]) => `@font-face{font-family:"Atelier XP ${strike}";src:url("${url}") format("woff");font-weight:${weight};font-display:block}`));
  const body = xpTextFor(9, dpr), caption = xpTextFor(10, dpr), title = xpTextFor(12, dpr);
  const family = (text) => `"Atelier XP ${text.strike}",SimSun,"NSimSun",monospace`;
  return { faces: faces.join("\n"), vars: `--xp-font:${family(body)};--xp-font-size:${body.size}px;--xp-line:${body.line}px;--xp-caption-font:${family(caption)};--xp-caption-size:${caption.size}px;--xp-title-font:${family(title)};--xp-title-size:${title.size}px;--xp-dot:${body.factor / dpr}px;--xp-crisp:${xpCrispFilter}` };
}
var fallback = /[^\u0000-\u007e\u00a0-\u024f\u2000-\u206f\u2e80-\u9fff\uff00-\uffef]/u;
var graphemes;
function crispPieces(text) {
  if (!fallback.test(text)) return [text];
  const Segmenter = Intl.Segmenter;
  graphemes ??= typeof Segmenter === "function" ? new Segmenter(void 0, { granularity: "grapheme" }) : null;
  const pieces = [];
  let run = "";
  for (const piece of graphemes ? Array.from(graphemes.segment(text), (part) => part.segment) : Array.from(text)) {
    if (!fallback.test(piece)) {
      run += piece;
      continue;
    }
    if (run) pieces.push(run);
    pieces.push(piece);
    run = "";
  }
  if (run) pieces.push(run);
  return pieces;
}
function gridOffset(element, left, top, dpr, zoom = 1) {
  const x = (left - Number(element.dataset.snapX || 0) * zoom) * dpr, y = (top - Number(element.dataset.snapY || 0) * zoom) * dpr;
  return [(Math.round(x) - x) / dpr / zoom, (Math.round(y) - y) / dpr / zoom];
}
var moved = (element, x, y) => {
  if (Math.abs(x - Number(element.dataset.snapX || 0)) < 1e-3 && Math.abs(y - Number(element.dataset.snapY || 0)) < 1e-3) return false;
  element.dataset.snapX = String(x);
  element.dataset.snapY = String(y);
  return true;
};
var skip = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "svg", "CANVAS"]);
var crispSkippedAttribute = "data-atelier-cv-skipped";
var crispVisibleEvent = "atelier-crisp-visible";
function trackContentVisibility(element) {
  element.addEventListener("contentvisibilityautostatechange", (event) => {
    const skipped = Boolean(event.skipped);
    if (skipped) element.setAttribute(crispSkippedAttribute, "");
    else if (element.hasAttribute(crispSkippedAttribute)) {
      element.removeAttribute(crispSkippedAttribute);
      element.dispatchEvent(new CustomEvent(crispVisibleEvent, { bubbles: true }));
    }
  });
}
function collectVisibleSpans(container, out) {
  if (container instanceof Element) {
    if (container.closest(`[${crispSkippedAttribute}]`)) return;
    if (container.classList.contains("xp-text")) out.add(container);
  }
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_ELEMENT, {
    acceptNode(node) {
      const el = node;
      if (el.hasAttribute(crispSkippedAttribute)) return NodeFilter.FILTER_REJECT;
      return el.classList.contains("xp-text") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  while (walker.nextNode()) out.add(walker.currentNode);
}
function observeCrispText(root, selector, preserveNativeText = false) {
  let queued = false, snapping = 0, disposed = false, active2 = false;
  let fullScan = false, fullSnap = false;
  const dirtyRoots = /* @__PURE__ */ new Set(), dirtySpans = /* @__PURE__ */ new Set(), dirtySnapNodes = /* @__PURE__ */ new Set();
  const tree = root instanceof ShadowRoot ? root : root.getRootNode();
  const nativeRuns = preserveNativeText ? /* @__PURE__ */ new WeakSet() : null;
  const wrap = (node) => {
    const parent = node.parentElement;
    if (!parent || !node.data.trim() || skip.has(parent.tagName) || parent.classList.contains("xp-text")) return;
    if (parent.closest("[data-atelier-plain]") || selector && !parent.closest(selector)) return;
    if (nativeRuns && parent.closest("svg,[contenteditable]:not([contenteditable=false])")) return;
    const pieces = nativeRuns ? [node.data] : crispPieces(node.data);
    const spans = pieces.map((piece) => Object.assign(document.createElement("span"), { className: fallback.test(piece) ? "xp-text xp-fallback" : "xp-text" }));
    if (spans.length === 1) {
      nativeRuns?.add(spans[0]);
      node.replaceWith(spans[0]);
      spans[0].appendChild(node);
      dirtySpans.add(spans[0]);
      return;
    }
    spans.forEach((span, index) => {
      span.textContent = pieces[index];
      dirtySpans.add(span);
    });
    node.replaceWith(...spans);
  };
  const host = root instanceof ShadowRoot ? root.host : root;
  const sizes = typeof ResizeObserver === "function" ? new ResizeObserver(() => resnap(true)) : null;
  const watched = /* @__PURE__ */ new Set();
  const watchAncestors = () => {
    if (!sizes) return;
    const chain = /* @__PURE__ */ new Set();
    for (let element = host; element; element = element.parentElement ?? (element.getRootNode().host || null)) chain.add(element);
    for (const element of watched) if (!chain.has(element)) {
      sizes.unobserve(element);
      watched.delete(element);
    }
    for (const element of chain) if (!watched.has(element)) {
      sizes.observe(element);
      watched.add(element);
    }
  };
  const targets = () => !selector ? [root] : [...root instanceof Element && root.matches(selector) ? [root] : [], ...root.querySelectorAll(selector)];
  const fullScreenVisibleHost = "#bilibili-player,#bili-atelier-blocker-panel,.atelier-dialog,.vl-menu-host,.vl-dialog,.vl-image-window,.vl-wmp-tip,.xp-tooltip,#bili-atelier-info-log";
  const snap = () => {
    snapping = 0;
    const doFull = fullSnap;
    const pendingSpans = [...dirtySpans], pendingNodes = [...dirtySnapNodes];
    fullSnap = false;
    dirtySpans.clear();
    dirtySnapNodes.clear();
    if (disposed || !active2 || !document?.documentElement || document.hidden) {
      if (active2 && !disposed && document?.hidden) {
        if (doFull) fullSnap = true;
        else {
          for (const span of pendingSpans) dirtySpans.add(span);
          for (const node of pendingNodes) dirtySnapNodes.add(node);
        }
      }
      return;
    }
    const screen = document.documentElement.getAttribute("data-atelier-screen");
    if ((screen === "web" || screen === "full") && host instanceof Element && !host.closest(fullScreenVisibleHost)) return;
    watchAncestors();
    const dpr = window.devicePixelRatio || 1;
    const spans = /* @__PURE__ */ new Set();
    if (doFull) {
      for (const target of targets()) collectVisibleSpans(target, spans);
    } else {
      for (const span of pendingSpans) if (span.isConnected && !span.closest(`[${crispSkippedAttribute}]`)) spans.add(span);
      for (const node of pendingNodes) if (node.isConnected) collectVisibleSpans(node, spans);
    }
    if (!spans.size) return;
    const moves = [...spans].map((span) => {
      const rects = span.getClientRects();
      if (!rects.length) return null;
      return [span, ...gridOffset(span, rects[rects.length - 1].left, rects[0].top, dpr, zoomOf(span))];
    });
    for (const move of moves) {
      if (!move || !moved(...move)) continue;
      const [span, x, y] = move;
      span.style.left = `${x}px`;
      span.style.top = `${y}px`;
    }
  };
  const resnap = (all = false) => {
    if (all) fullSnap = true;
    if (!snapping && !disposed && active2) snapping = window.requestAnimationFrame(snap);
  };
  const relevant = (node) => {
    const element = node instanceof Element ? node : node.parentElement;
    if (!element) return false;
    return !selector || !!element.closest(selector) || node instanceof Element && !!node.querySelector(selector);
  };
  const ingestRecords = (records) => {
    let changed = false;
    for (const record of records) {
      if (record.type === "characterData") {
        if (!relevant(record.target)) continue;
        const parent = record.target.parentElement;
        if (parent?.classList.contains("xp-text")) dirtySpans.add(parent);
        else dirtyRoots.add(record.target);
        changed = true;
        continue;
      }
      const targetEl = record.target instanceof Element ? record.target : record.target.parentElement;
      for (const node of record.addedNodes) {
        if (node.nodeType === Node.TEXT_NODE) {
          if (!relevant(record.target)) continue;
          if (targetEl?.classList.contains("xp-text")) dirtySpans.add(targetEl);
          else dirtyRoots.add(node);
          changed = true;
        } else if (node instanceof Element) {
          if (node.classList.contains("xp-text")) {
            if (!selector || node.closest(selector)) {
              dirtySpans.add(node);
              changed = true;
            }
          } else if (relevant(node) || relevant(record.target)) {
            dirtyRoots.add(node);
            changed = true;
          }
        }
      }
      if (record.removedNodes.length > 0 && targetEl && relevant(targetEl)) {
        dirtySnapNodes.add(targetEl);
        changed = true;
      }
    }
    return changed;
  };
  const collectTextUnder = (node, nodes) => {
    if (!node.isConnected) return;
    if (node.nodeType === Node.TEXT_NODE) {
      nodes.push(node);
      return;
    }
    if (!(node instanceof Element) && !(node instanceof ShadowRoot)) return;
    if (selector && node instanceof Element && !node.closest(selector)) {
      for (const match of node.querySelectorAll(selector)) collectTextUnder(match, nodes);
      return;
    }
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) nodes.push(walker.currentNode);
  };
  const scan = () => {
    queued = false;
    if (disposed || !active2) return;
    ingestRecords(observer.takeRecords());
    const nodes = [];
    if (fullScan) {
      fullScan = false;
      dirtyRoots.clear();
      for (const target of targets()) collectTextUnder(target, nodes);
    } else if (dirtyRoots.size) {
      const pending = [...dirtyRoots];
      dirtyRoots.clear();
      for (const node of pending) collectTextUnder(node, nodes);
    }
    if (nodes.length) {
      nodes.forEach(wrap);
      observer.takeRecords();
    }
    if (fullSnap || dirtySpans.size || dirtySnapNodes.size) resnap();
  };
  const schedule = () => {
    if (!queued && !disposed && active2) {
      queued = true;
      queueMicrotask(scan);
    }
  };
  const observer = new MutationObserver((records) => {
    if (ingestRecords(records)) schedule();
  });
  const clearSnap = () => {
    for (const target of targets()) for (const span of target.querySelectorAll(".xp-text")) {
      span.style.left = "";
      span.style.top = "";
      delete span.dataset.snapX;
      delete span.dataset.snapY;
    }
  };
  const onFullResnap = () => resnap(true);
  const onVisible = () => {
    if (document && !document.hidden) resnap(true);
  };
  const onVisibleSubtree = (event) => {
    const target = event.target;
    if (!(target instanceof Element) || target.hasAttribute(crispSkippedAttribute)) return;
    dirtySnapNodes.add(target);
    resnap();
  };
  const activate = () => {
    if (active2 || disposed) return;
    active2 = true;
    ensureCrispFilter(tree instanceof ShadowRoot ? tree : document);
    observer.observe(root, { childList: true, subtree: true, characterData: true });
    watchAncestors();
    window.addEventListener("resize", onFullResnap);
    window.addEventListener("atelier-screen-changed", onFullResnap);
    document.addEventListener("visibilitychange", onVisible);
    document.fonts?.addEventListener?.("loadingdone", onFullResnap);
    root.addEventListener(crispVisibleEvent, onVisibleSubtree);
    fullScan = true;
    fullSnap = true;
    scan();
  };
  const deactivate = () => {
    if (!active2) return;
    active2 = false;
    queued = false;
    fullScan = false;
    fullSnap = false;
    dirtyRoots.clear();
    dirtySpans.clear();
    dirtySnapNodes.clear();
    if (snapping) {
      window.cancelAnimationFrame?.(snapping);
      snapping = 0;
    }
    observer.disconnect();
    sizes?.disconnect();
    watched.clear();
    window.removeEventListener("resize", onFullResnap);
    window.removeEventListener("atelier-screen-changed", onFullResnap);
    document.removeEventListener("visibilitychange", onVisible);
    document.fonts?.removeEventListener?.("loadingdone", onFullResnap);
    root.removeEventListener(crispVisibleEvent, onVisibleSubtree);
    clearSnap();
  };
  const syncMode = () => {
    if (!disposed) {
      if (isCrispTextActive()) activate();
      else deactivate();
    }
  };
  window.addEventListener(skinDriverChanged, syncMode);
  syncMode();
  return () => {
    disposed = true;
    window.removeEventListener(skinDriverChanged, syncMode);
    deactivate();
    if (nativeRuns) for (const span of root.querySelectorAll("span.xp-text")) {
      if (nativeRuns.has(span)) span.replaceWith(...span.childNodes);
    }
  };
}
var blue_default = readCachedResourceUrl("atelier_blue_png");
var theme_default = readCachedResourceJson("atelier_luna_blue_theme_json");
var olive_default = readCachedResourceUrl("atelier_olive_png");
var theme_default2 = readCachedResourceJson("atelier_luna_olive_theme_json");
var silver_default = readCachedResourceUrl("atelier_silver_png");
var theme_default3 = readCachedResourceJson("atelier_luna_silver_theme_json");
var lunaRects = { "button": [45, 601, 20, 115], "checkbox_96": [0, 601, 13, 156], "close_caption_button_144": [29, 0, 32, 256], "close_caption_button_96": [161, 0, 21, 168], "combo_button": [227, 601, 15, 64], "combo_glyph": [237, 758, 10, 28], "frame_bottom": [117, 841, 49, 10], "frame_caption": [23, 758, 66, 58], "frame_left": [243, 601, 5, 62], "frame_right": [249, 601, 5, 62], "group_box": [224, 819, 22, 20], "header_item": [80, 601, 18, 90], "maximize_caption_button_144": [62, 0, 32, 256], "maximize_caption_button_96": [183, 0, 21, 168], "minimize_caption_button_144": [95, 0, 32, 256], "minimize_caption_button_96": [205, 0, 21, 168], "progress_chunk": [106, 841, 10, 12], "progress_track": [247, 819, 9, 19], "radio_button_96": [66, 601, 13, 104], "restore_caption_button_144": [128, 0, 32, 256], "restore_caption_button_96": [227, 0, 21, 168], "scroll_arrow_glyphs": [14, 601, 9, 144], "scroll_arrows": [11, 0, 17, 272], "scroll_gripper_horizontal": [219, 758, 8, 32], "scroll_gripper_vertical": [228, 758, 8, 32], "scroll_shaft_horizontal": [191, 601, 17, 68], "scroll_shaft_vertical": [209, 601, 17, 68], "scroll_thumb_horizontal": [0, 758, 22, 60], "scroll_thumb_vertical": [175, 601, 15, 88], "status_background": [33, 841, 68, 15], "status_gripper": [0, 841, 32, 17], "status_pane": [102, 841, 3, 15], "tab_body": [0, 0, 10, 600], "tab_item": [99, 601, 18, 90], "tab_item_both": [118, 601, 18, 90], "tab_item_left": [137, 601, 18, 90], "tab_item_right": [156, 601, 18, 90], "tab_pane": [170, 758, 48, 48], "task_background": [0, 859, 111, 10], "task_collapse": [90, 758, 19, 57], "task_expand": [110, 758, 19, 57], "task_head": [0, 819, 111, 21], "task_special_background": [112, 859, 111, 10], "task_special_collapse": [130, 758, 19, 57], "task_special_expand": [150, 758, 19, 57], "task_special_head": [112, 819, 111, 21], "toolbar_button": [24, 601, 20, 138], "toolbar_separator": [224, 859, 8, 5] };
var lunaSchemes = {
  blue: { theme: theme_default, sheet: blue_default, rects: lunaRects },
  olive: { theme: theme_default2, sheet: olive_default, rects: lunaRects },
  silver: { theme: theme_default3, sheet: silver_default, rects: lunaRects }
};
var lunaSchemeNames = { blue: "\u9ED8\u8BA4\uFF08\u84DD\uFF09", olive: "\u6A44\u6984\u7EFF", silver: "\u94F6\u8272" };
var isLunaScheme = (value2) => typeof value2 === "string" && Object.prototype.hasOwnProperty.call(lunaSchemes, value2);
var theme = (scheme) => lunaSchemes[scheme].theme ?? {};
var value = (scheme, section, key4, fallback2) => theme(scheme)?.[section]?.[key4] || fallback2;
var darkPalettes = {
  blue: { face: "#23272f", window: "#191c22", ink: "#e8eaee", muted: "#a3a9b5", edge: "#56678a", line: "#3a3f4a", light3d: "#3b414d", shadow3d: "#14171c", dark3d: "#0b0d10", lift: "#b7c3d9", gradient1: "#26355a", gradient2: "#1c2744", taskFill: "#2a3550", taskText: "#c7d6f5", taskLink: "#a9c1f2", groupText: "#9cb8ff" },
  olive: { face: "#2a2d22", window: "#1c1e16", ink: "#ecebdf", muted: "#b3b8a2", edge: "#76845a", line: "#3d4132", light3d: "#42473a", shadow3d: "#15170f", dark3d: "#0c0d08", lift: "#c8cfb0", gradient1: "#353c27", gradient2: "#282d1d", taskFill: "#343a28", taskText: "#d6dcbf", taskLink: "#c9d69f", groupText: "#c0d091" },
  silver: { face: "#2a2a2f", window: "#1d1d21", ink: "#e9e9ee", muted: "#aeb0ba", edge: "#666b7a", line: "#3c3c44", light3d: "#44444c", shadow3d: "#151519", dark3d: "#0b0b0e", lift: "#c9ccd8", gradient1: "#33343e", gradient2: "#27272f", taskFill: "#34343d", taskText: "#d9dae3", taskLink: "#c0c4d8", groupText: "#c6cadb" }
};
var dim = (hex2, factor = 0.7) => "#" + [1, 3, 5].map((at) => Math.round(parseInt(hex2.slice(at, at + 2), 16) * factor).toString(16).padStart(2, "0")).join("");
var lunaStateTokens = {
  blue: {
    light: {
      "link-hover": "#0044b3",
      "pressed-bg": "#d6e5fb",
      "pressed-border": "#316ac5",
      "pressed-ink": "#003999",
      "pressed-danger-bg": "#f7dedb",
      "pressed-danger-border": "#c05248",
      "pressed-danger-ink": "#8c1d13",
      "viewed-bg": "#dedbd0",
      "viewed-border": "#969285",
      "viewed-ink": "#59574e",
      "tab-active-bg": "#fcfbf7",
      "tab-active-bar": "#e68b2c"
    },
    dark: {
      graytext: "#8e95a3",
      "link-hover": "#d6e6ff",
      "pressed-bg": "#274372",
      "pressed-border": "#6da2f0",
      "pressed-ink": "#e2eeff",
      "pressed-danger-bg": "#4d2629",
      "pressed-danger-border": "#d67770",
      "pressed-danger-ink": "#ffd8d4",
      "viewed-bg": "#1b1f27",
      "viewed-border": "#4a5160",
      "viewed-ink": "#a3a9b5",
      "tab-active-bg": "#1b2029",
      "tab-active-bar": "#f0a442"
    }
  },
  olive: {
    light: {
      "link-hover": "#465c19",
      "pressed-bg": "#e0ebc9",
      "pressed-border": "#6b7e3c",
      "pressed-ink": "#394d12",
      "pressed-danger-bg": "#f7dedb",
      "pressed-danger-border": "#c05248",
      "pressed-danger-ink": "#8c1d13",
      "viewed-bg": "#dedbd0",
      "viewed-border": "#969285",
      "viewed-ink": "#59574e",
      "tab-active-bg": "#fcfbf5",
      "tab-active-bar": "#df8428"
    },
    dark: {
      graytext: "#989d88",
      "link-hover": "#e5f0be",
      "pressed-bg": "#3c4c26",
      "pressed-border": "#9fc066",
      "pressed-ink": "#edf7d0",
      "pressed-danger-bg": "#4e2824",
      "pressed-danger-border": "#d87c72",
      "pressed-danger-ink": "#ffd8d4",
      "viewed-bg": "#1f2219",
      "viewed-border": "#505642",
      "viewed-ink": "#b3b8a2",
      "tab-active-bg": "#20231a",
      "tab-active-bar": "#e8a038"
    }
  },
  silver: {
    light: {
      "link-hover": "#2b4a8c",
      "pressed-bg": "#d9def0",
      "pressed-border": "#5a6b99",
      "pressed-ink": "#20346b",
      "pressed-danger-bg": "#f6dde0",
      "pressed-danger-border": "#bd535c",
      "pressed-danger-ink": "#8a1c26",
      "viewed-bg": "#d1d0d6",
      "viewed-border": "#8d8d94",
      "viewed-ink": "#55555c",
      "tab-active-bg": "#fafaff",
      "tab-active-bar": "#e2882a"
    },
    dark: {
      graytext: "#9698a4",
      "link-hover": "#dde1f7",
      "pressed-bg": "#3c425f",
      "pressed-border": "#96a2d4",
      "pressed-ink": "#eaedff",
      "pressed-danger-bg": "#4d272c",
      "pressed-danger-border": "#d4797c",
      "pressed-danger-ink": "#ffd8da",
      "viewed-bg": "#202026",
      "viewed-border": "#525360",
      "viewed-ink": "#aeb0ba",
      "tab-active-bg": "#212127",
      "tab-active-bar": "#e69c3c"
    }
  }
};
function lunaTokens(scheme, dark) {
  const sys = (key4, fallback2) => value(scheme, "SysMetrics", key4, fallback2);
  const light = {
    face: sys("btnface", "#ece9d8"),
    window: sys("window", "#ffffff"),
    ink: "#000000",
    muted: sys("dkshadow3d", "#716f64"),
    edge: value(scheme, "Edit", "bordercolor", "#7f9db9"),
    line: sys("btnshadow", "#aca899"),
    light3d: sys("btnhighlight", "#ffffff"),
    shadow3d: sys("btnshadow", "#aca899"),
    dark3d: sys("dkshadow3d", "#716f64"),
    gradient1: value(scheme, "ExplorerBar", "gradientcolor1", "#8caae6"),
    gradient2: value(scheme, "ExplorerBar", "gradientcolor2", "#6487dc"),
    taskFill: value(scheme, "ExplorerBar.NormalGroupBackground", "fillcolor", "#d6dff7"),
    taskText: value(scheme, "ExplorerBar.NormalGroupHead", "textcolor", "#215dc6"),
    taskLink: value(scheme, "ExplorerBar.NormalGroupBackground", "textcolor", "#265cc0"),
    groupText: value(scheme, "Button.GroupBox", "textcolor", "#0046d5")
  };
  const base = dark ? darkPalettes[scheme] : light;
  const caption = sys("activecaption", "#0054e3"), inactive = sys("inactivecaption", "#7a96df");
  const extras = dark ? lunaStateTokens[scheme].dark : lunaStateTokens[scheme].light;
  return {
    ...Object.fromEntries(Object.entries(base).filter(([key4]) => key4 !== "lift")),
    graytext: extras.graytext ?? sys("graytext", "#aca899"),
    highlight: sys("highlight", "#316ac5"),
    "highlight-ink": sys("highlighttext", "#ffffff"),
    // DrawFocusRect inverts the pixels under its dots.
    "highlight-xor": "#" + (16777215 ^ parseInt(sys("highlight", "#316ac5").slice(1), 16)).toString(16).padStart(6, "0"),
    caption: dark ? dim(caption) : caption,
    "caption-ink": sys("captiontext", "#ffffff"),
    "inactive-caption": dark ? dim(inactive) : inactive,
    "inactive-caption-ink": sys("inactivecaptiontext", "#d8e4f8"),
    "inactive-caption-text": dark && scheme === "silver" ? "#26262c" : sys("inactivecaptiontext", "#d8e4f8"),
    "caption-shadow": value(scheme, "Window", "textshadowcolor", "#0a1883"),
    "special-text": value(scheme, "ExplorerBar.SpecialGroupHead", "textcolor", "#ffffff"),
    info: dark ? "#3a3826" : "#ffffe1",
    "info-ink": dark ? "#f2efd8" : "#000000",
    // Silver's InactiveCaptionText; on the dimmed dark caption it needs to be dark.
    "grey-caption-ink": dark ? "#36363c" : "#a2a1a1",
    danger: dark ? "#ff9e94" : "#a33024",
    "live-bg": dark ? "#b82e24" : "#c42b1c",
    ...Object.fromEntries(Object.entries(extras).filter(([key4]) => key4 !== "graytext"))
  };
}
var margins = (scheme, section, fallback2) => {
  const parsed = value(scheme, section, "sizingmargins", "").split(",").map(Number);
  return parsed.length === 4 && parsed.every(Number.isFinite) ? parsed : fallback2;
};
function crop(image2, x, y, width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d").drawImage(image2, x, y, width, height, 0, 0, width, height);
  return canvas;
}
var state = (image2, index, count, horizontal = false) => horizontal ? crop(image2, index * image2.width / count, 0, image2.width / count, image2.height) : crop(image2, 0, index * image2.height / count, image2.width, image2.height / count);
function overlay(background, glyph) {
  background.getContext("2d").drawImage(glyph, Math.floor((background.width - glyph.width) / 2), Math.floor((background.height - glyph.height) / 2));
  return background;
}
function parts(scheme, dpr) {
  const hiDpi = dpr >= 1.5 && Math.abs(dpr - Math.round(dpr)) > 1e-6;
  const caption = (name) => ({ source: `${name}_caption_button_${hiDpi ? 144 : 96}`, states: 8, kind: "chrome", sourceScale: hiDpi ? 1.5 : 1 });
  return {
    caption: { source: "frame_caption", states: 2, margins: margins(scheme, "Window.Caption", [28, 35, 9, 17]), kind: "chrome" },
    // Left, right and bottom edges in one image, for one border-image.
    frame: { source: (load, index) => {
      const left = state(load("frame_left"), index, 2), right = state(load("frame_right"), index, 2), bottom = state(load("frame_bottom"), index, 2);
      const canvas = document.createElement("canvas");
      canvas.width = bottom.width;
      canvas.height = left.height + bottom.height;
      const context = canvas.getContext("2d");
      context.drawImage(left, 0, 0);
      context.drawImage(right, bottom.width - right.width, 0);
      context.drawImage(bottom, 0, left.height);
      return canvas;
    }, states: 2, margins: [5, 5, 0, 5], kind: "chrome" },
    minimize: caption("minimize"),
    maximize: caption("maximize"),
    restore: caption("restore"),
    close: caption("close"),
    button: { source: "button", states: 5, margins: margins(scheme, "Button.Pushbutton", [8, 8, 9, 9]), kind: "face" },
    checkbox: { source: "checkbox_96", states: 12, kind: "face" },
    radio: { source: "radio_button_96", states: 8, kind: "face" },
    arrow: { source: (load, index) => overlay(state(load("scroll_arrows"), index, 16), state(load("scroll_arrow_glyphs"), index, 16)), states: 16, kind: "face" },
    "thumb-v": { source: "scroll_thumb_vertical", states: 4, margins: margins(scheme, "Scrollbar.ThumbBtnVert", [5, 5, 5, 5]), kind: "face" },
    "thumb-h": { source: "scroll_thumb_horizontal", states: 4, margins: margins(scheme, "Scrollbar.ThumbBtnHorz", [5, 5, 5, 5]), kind: "face" },
    "gripper-v": { source: "scroll_gripper_vertical", states: 4, kind: "face" },
    "gripper-h": { source: "scroll_gripper_horizontal", states: 4, kind: "face" },
    "shaft-v": { source: "scroll_shaft_vertical", states: 4, margins: margins(scheme, "Scrollbar.LowerTrackVert", [1, 1, 0, 0]), kind: "face" },
    "shaft-h": { source: "scroll_shaft_horizontal", states: 4, margins: margins(scheme, "Scrollbar.LowerTrackHorz", [0, 0, 1, 1]), kind: "face" },
    combo: { source: (load, index) => overlay(state(load("combo_button"), index, 4), state(load("combo_glyph"), index, 4)), states: 4, kind: "face" },
    "group-box": { source: "group_box", states: 1, margins: margins(scheme, "Button.GroupBox", [4, 4, 4, 4]), kind: "face" },
    tool: { source: "toolbar_button", states: 6, margins: margins(scheme, "Toolbar.Button", [4, 4, 4, 4]), kind: "face" },
    status: { source: "status_background", states: 1, margins: margins(scheme, "Status", [50, 17, 5, 9]), kind: "face" },
    "status-pane": { source: "status_pane", states: 1, margins: margins(scheme, "Status.Pane", [0, 2, 2, 2]), kind: "face" },
    gripper: { source: "status_gripper", states: 2, horizontal: true, kind: "face" },
    "progress-track": { source: "progress_track", states: 1, margins: margins(scheme, "Progress.Bar", [4, 4, 3, 3]), kind: "face" },
    // ProgressChunkSize 6 + ProgressSpaceSize 2: one repeating 8 px tile.
    "progress-chunk": { source: (load) => {
      const chunk = load("progress_chunk"), canvas = document.createElement("canvas");
      const size = Number(value(scheme, "Progress", "progresschunksize", "6")), space = Number(value(scheme, "Progress", "progressspacesize", "2"));
      canvas.width = size + space;
      canvas.height = chunk.height;
      canvas.getContext("2d").drawImage(chunk, Math.floor((chunk.width - size) / 2), 0, size, chunk.height, 0, 0, size, chunk.height);
      return canvas;
    }, states: 1, kind: "chrome" },
    tab: { source: "tab_item", states: 5, margins: margins(scheme, "Tab.TabItem", [6, 6, 6, 6]), kind: "face" },
    "tab-left": { source: "tab_item_left", states: 5, margins: margins(scheme, "Tab.TabItemLeftEdge", [6, 6, 6, 6]), kind: "face" },
    "tab-pane": { source: "tab_pane", states: 1, margins: margins(scheme, "Tab.Pane", [2, 4, 2, 4]), kind: "face" },
    "tab-body": { source: "tab_body", states: 1, kind: "face" },
    header: { source: "header_item", states: 5, margins: margins(scheme, "Header.HeaderItem", [8, 8, 3, 4]), kind: "face" },
    "task-head": { source: "task_head", states: 1, margins: margins(scheme, "ExplorerBar.NormalGroupHead", [3, 106, 3, 1]), kind: "face" },
    "task-body": { source: "task_background", states: 1, margins: margins(scheme, "ExplorerBar.NormalGroupBackground", [3, 3, 3, 3]), kind: "face" },
    "task-collapse": { source: "task_collapse", states: 3, kind: "face" },
    "task-expand": { source: "task_expand", states: 3, kind: "face" },
    "special-head": { source: "task_special_head", states: 1, margins: margins(scheme, "ExplorerBar.SpecialGroupHead", [3, 106, 3, 1]), kind: "chrome" },
    "special-body": { source: "task_special_background", states: 1, margins: margins(scheme, "ExplorerBar.SpecialGroupBackground", [3, 3, 3, 3]), kind: "face" },
    "special-collapse": { source: "task_special_collapse", states: 3, kind: "chrome" },
    "special-expand": { source: "task_special_expand", states: 3, kind: "chrome" }
  };
}
function axis(size, first, last, scale) {
  const center = Math.max(0, size - first - last);
  const a = first ? Math.max(1, Math.round(first * scale)) : 0, b = last ? Math.max(1, Math.round(last * scale)) : 0;
  const middle = center ? Math.max(1, Math.round(center * scale)) : 0, map = [];
  for (let p = 0; p < a; p++) map.push(Math.floor(p * first / a));
  for (let p = 0; p < middle; p++) map.push(first + Math.floor(p * center / middle));
  for (let p = 0; p < b; p++) map.push(size - last + Math.floor(p * last / b));
  return { map, a, b };
}
var clampByte = (value2) => Math.max(0, Math.min(255, Math.round(value2)));
function render(source, part, scale, dark, tint) {
  const [left, right, top, bottom] = part.margins ?? [0, 0, 0, 0];
  const x = axis(source.width, left, right, scale), y = axis(source.height, top, bottom, scale);
  const input = source.getContext("2d").getImageData(0, 0, source.width, source.height).data;
  const canvas = document.createElement("canvas");
  canvas.width = x.map.length;
  canvas.height = y.map.length;
  const context = canvas.getContext("2d"), output = context.createImageData(canvas.width, canvas.height);
  const rgb = (hex2) => [1, 3, 5].map((at) => parseInt(hex2.slice(at, at + 2), 16));
  const [face, lift] = dark ? [rgb(dark.face), rgb(dark.lift)] : [[0, 0, 0], [0, 0, 0]];
  const fillRgb = tint && "fill" in tint ? rgb(tint.fill) : [0, 0, 0];
  const rimRgb = tint && "rim" in tint ? rgb(tint.rim) : [0, 0, 0];
  const barRgb = tint?.kind === "tab-active" ? rgb(tint.bar) : [0, 0, 0];
  for (let row = 0; row < y.map.length; row++) for (let column = 0; column < x.map.length; column++) {
    const sx = x.map[column], sy = y.map[row];
    const from = (sy * source.width + sx) * 4, to = (row * canvas.width + column) * 4;
    const alpha = input[from + 3];
    let r = input[from], g = input[from + 1], b = input[from + 2];
    if (alpha > 0 && tint?.kind === "recessed") {
      const luma = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      const onEdge = sx <= 1 || sx >= source.width - 2 || sy <= 1 || sy >= source.height - 2;
      const innerShadow = !onEdge && (sx === 2 || sy === 2);
      const bump = tint.hoverLift ?? 0;
      if (onEdge || luma < 0.72) {
        const shade = dark ? 0.85 + luma * 0.25 : 0.78 + luma * 0.28;
        [r, g, b] = [0, 1, 2].map((i) => clampByte(rimRgb[i] * shade + bump));
      } else {
        const grad = (luma - 0.88) * (dark ? 45 : 55) + (innerShadow ? dark ? -10 : -14 : 0) + bump;
        [r, g, b] = [0, 1, 2].map((i) => clampByte(fillRgb[i] + grad));
      }
    } else if (alpha > 0 && tint?.kind === "tab-active") {
      const luma = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      if (sy < 3 && sx > 0 && sx < source.width - 1) {
        const cap = sy === 1 ? 1.06 : 0.86;
        [r, g, b] = [0, 1, 2].map((i) => clampByte(barRgb[i] * cap));
      } else if (sx === 0 || sx === source.width - 1 || sy === 0) {
        [r, g, b] = rimRgb;
      } else {
        const grad = (luma - 0.94) * 30;
        [r, g, b] = [0, 1, 2].map((i) => clampByte(fillRgb[i] + grad));
      }
    } else if (dark && part.kind === "chrome") {
      r *= 0.7;
      g *= 0.7;
      b *= 0.7;
    } else if (dark) {
      const luma = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255, mix2 = (index, channel) => face[index] + (1 - luma) * (lift[index] - face[index]) + (channel - luma * 255) * 0.6;
      const boost = tint?.kind === "tab-idle" ? tint.boost : 0;
      [r, g, b] = [clampByte(mix2(0, r) + boost), clampByte(mix2(1, g) + boost), clampByte(mix2(2, b) + boost)];
    }
    output.data[to] = r;
    output.data[to + 1] = g;
    output.data[to + 2] = b;
    output.data[to + 3] = alpha;
  }
  context.putImageData(output, 0, 0);
  return { url: canvas.toDataURL("image/png"), width: canvas.width, height: canvas.height, edges: [y.a, x.b, y.b, x.a] };
}
var images = /* @__PURE__ */ new Map();
function decode(url) {
  return images.get(url) ?? images.set(url, new Promise((resolve, reject) => {
    const image2 = new Image();
    image2.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image2.naturalWidth;
      canvas.height = image2.naturalHeight;
      canvas.getContext("2d").drawImage(image2, 0, 0);
      resolve(canvas);
    };
    image2.onerror = reject;
    image2.src = url;
  })).get(url);
}
var px = (value2) => `${+value2.toFixed(4)}px`;
var rendered = /* @__PURE__ */ new Map();
function lunaImageVars(scheme, dark, dpr) {
  const key4 = `${scheme}|${dark}|${dpr}`;
  if (rendered.has(key4)) return rendered.get(key4);
  const work = (async () => {
    if (/jsdom/i.test(navigator.userAgent) || !document.createElement("canvas").getContext?.("2d")) return "";
    const loader = async (which) => {
      const { sheet, rects } = lunaSchemes[which], packed = await decode(sheet);
      return (name) => crop(packed, ...rects[name]);
    };
    const load = await loader(scheme);
    const vars = [];
    const palette = dark ? darkPalettes[scheme] : null;
    const stateColors = dark ? lunaStateTokens[scheme].dark : lunaStateTokens[scheme].light;
    const partMap = parts(scheme, dpr);
    for (const [name, part] of Object.entries(partMap)) {
      const scale = dpr / (part.sourceScale ?? 1);
      for (let index = 0; index < part.states; index++) {
        const source = typeof part.source === "function" ? part.source(load, index) : state(load(part.source), index, part.states, part.horizontal);
        let tint;
        if (name === "tool" && (index === 4 || index === 5)) {
          tint = { kind: "recessed", fill: stateColors["pressed-bg"], rim: stateColors["pressed-border"], hoverLift: index === 5 ? dark ? 10 : -8 : 0 };
        } else if (dark && name === "button" && index === 2) {
          tint = { kind: "recessed", fill: stateColors["viewed-bg"], rim: stateColors["viewed-border"] };
        } else if (dark && (name === "tab" || name === "tab-left") && index === 2) {
          tint = { kind: "tab-active", fill: stateColors["tab-active-bg"], rim: palette.edge, bar: stateColors["tab-active-bar"] };
        } else if (dark && (name === "tab" || name === "tab-left") && index === 0) {
          tint = { kind: "tab-idle", boost: 10 };
        }
        const image2 = render(source, part, scale, dark && darkPalettes[scheme], tint);
        vars.push(`--xp-${name}-${index}:url("${image2.url}")`);
        if (index) continue;
        const [top, right, bottom, left] = image2.edges;
        vars.push(
          `--xp-${name}-slice:${top} ${right} ${bottom} ${left}`,
          `--xp-${name}-edge:${[top, right, bottom, left].map((edge) => px(edge / dpr)).join(" ")}`,
          `--xp-${name}-t:${px(top / dpr)}`,
          `--xp-${name}-r:${px(right / dpr)}`,
          `--xp-${name}-b:${px(bottom / dpr)}`,
          `--xp-${name}-l:${px(left / dpr)}`,
          `--xp-${name}-w:${px(image2.width / dpr)}`,
          `--xp-${name}-h:${px(image2.height / dpr)}`
        );
      }
    }
    const buttonPart = partMap.button;
    const pressedSource = state(load("button"), 2, buttonPart.states, buttonPart.horizontal);
    const pressedScale = dpr / (buttonPart.sourceScale ?? 1);
    vars.push(
      `--xp-button-pressed:url("${render(pressedSource, buttonPart, pressedScale, dark && darkPalettes[scheme], { kind: "recessed", fill: stateColors["pressed-bg"], rim: stateColors["pressed-border"] }).url}")`,
      `--xp-button-danger:url("${render(pressedSource, buttonPart, pressedScale, dark && darkPalettes[scheme], { kind: "recessed", fill: stateColors["pressed-danger-bg"], rim: stateColors["pressed-danger-border"] }).url}")`
    );
    const silver = scheme === "silver" ? load : await loader("silver"), grey = parts("silver", dpr);
    for (const [name, part] of [["grey-caption", grey.caption], ["grey-frame", grey.frame]]) {
      const source = typeof part.source === "function" ? part.source(silver, 1) : state(silver(part.source), 1, part.states, part.horizontal);
      vars.push(`--xp-${name}:url("${render(source, part, dpr / (part.sourceScale ?? 1), dark && darkPalettes.silver).url}")`);
    }
    vars.push("--xp-fallback:transparent", "--xp-fallback-caption:transparent");
    return vars.join(";");
  })().catch(() => "");
  rendered.set(key4, work);
  return work;
}
var aero_default = readCachedResourceUrl("atelier_aero_png");
var theme_default4 = {
  "Button.Pushbutton": {
    imagecount: "6",
    resource: "516",
    sizingmargins: "4, 4, 4, 4"
  },
  "Button.Radiobutton": {
    imagecount: "8",
    resource: "517"
  },
  "Button.Radiobutton.Hi": {
    imagecount: "8",
    resource: "519"
  },
  "Button.Checkbox": {
    imagecount: "20",
    resource: "508"
  },
  "Button.Checkbox.Hi": {
    imagecount: "20",
    resource: "510"
  },
  "Button.GroupBox": {
    imagecount: "1",
    resource: "515",
    sizingmargins: "2, 2, 2, 3"
  },
  "Combobox.DropDownButton": {
    imagecount: "4",
    resource: "524",
    sizingmargins: "2, 2, 7, 8"
  },
  "Combobox.DropDownGlyph": {
    imagecount: "4",
    resource: "521",
    sizingmargins: "2, 2, 7, 8"
  },
  "Combobox.DropDownGlyph.Hi": {
    imagecount: "4",
    resource: "523",
    sizingmargins: "2, 2, 7, 8"
  },
  "ScrollBar.ArrowBtn": {
    imagecount: "20",
    resource: "717",
    sizingmargins: "8, 8, 8, 8"
  },
  "ScrollBar.ArrowGlyph": {
    imagecount: "20",
    resource: "718",
    sizingmargins: "8, 8, 8, 8"
  },
  "ScrollBar.ArrowGlyph.Hi": {
    imagecount: "20",
    resource: "720",
    sizingmargins: "8, 8, 8, 8"
  },
  "Scrollbar.ThumbBtnHorz": {
    imagecount: "5",
    resource: "732",
    sizingmargins: "11, 8, 8, 8"
  },
  "Scrollbar.ThumbBtnVert": {
    imagecount: "5",
    resource: "733",
    sizingmargins: "8, 8, 5, 5"
  },
  "Scrollbar.LowerTrackHorz": {
    imagecount: "5",
    resource: "727",
    sizingmargins: "0, 0, 4, 3"
  },
  "Scrollbar.LowerTrackVert": {
    imagecount: "5",
    resource: "728",
    sizingmargins: "10, 3, 0, 0"
  },
  "Scrollbar.GripperHorz": {
    imagecount: "5",
    resource: "721"
  },
  "Scrollbar.GripperHorz.Hi": {
    imagecount: "5",
    resource: "723"
  },
  "Scrollbar.GripperVert": {
    imagecount: "5",
    resource: "724"
  },
  "Scrollbar.GripperVert.Hi": {
    imagecount: "5",
    resource: "726"
  },
  "Tab.TabItem": {
    imagecount: "5",
    resource: "822",
    sizingmargins: "2, 2, 13, 4"
  },
  "Tab.TabItemLeftEdge": {
    imagecount: "5",
    resource: "824",
    sizingmargins: "2, 2, 13, 4"
  },
  "Tab.Pane": {
    imagecount: "1",
    resource: "821",
    sizingmargins: "1, 3, 1, 2"
  },
  "Toolbar.Button": {
    imagecount: "8",
    resource: "849",
    sizingmargins: "3, 3, 13, 4"
  },
  "Progress.Bar": {
    imagecount: "1",
    resource: "648",
    sizingmargins: "9, 9, 7, 6"
  },
  "Progress.Fill": {
    imagecount: "1",
    resource: "656",
    sizingmargins: "25, 25, 7, 6"
  },
  "Header.HeaderItem": {
    imagecount: "12",
    resource: "554",
    sizingmargins: "2, 3, 9, 14"
  },
  "DWMWindow.dwm_min": {
    imagecount: "4",
    sizingmargins: "4, 4, 4, 4"
  },
  "DWMWindow.dwm_min_solo": {
    imagecount: "4",
    sizingmargins: "4, 4, 4, 4"
  },
  "DWMWindow.dwm_max": {
    imagecount: "4",
    sizingmargins: "4, 4, 4, 4"
  },
  "DWMWindow.dwm_max_solo": {
    imagecount: "4",
    sizingmargins: "4, 4, 4, 4"
  },
  "DWMWindow.dwm_restore": {
    imagecount: "4",
    sizingmargins: "4, 4, 4, 4"
  },
  "DWMWindow.dwm_restore_solo": {
    imagecount: "4",
    sizingmargins: "4, 4, 4, 4"
  },
  "DWMWindow.dwm_close": {
    imagecount: "4",
    sizingmargins: "4, 4, 4, 4"
  },
  "DWMWindow.dwm_close_solo": {
    imagecount: "4",
    sizingmargins: "4, 4, 4, 4"
  },
  "DWMWindow.dwm_reflect": {
    imagecount: "1"
  }
};
var aeroRects = { "button": [64, 704, 11, 126], "checkbox": [7, 704, 13, 260], "checkbox_hi": [0, 0, 20, 400], "combo_button": [141, 704, 5, 84], "combo_glyph": [50, 993, 10, 76], "combo_glyph_hi": [101, 993, 11, 24], "dwm_close": [342, 704, 49, 80], "dwm_close_solo": [0, 993, 49, 80], "dwm_max": [222, 704, 29, 80], "dwm_max_solo": [252, 704, 29, 80], "dwm_min": [162, 704, 29, 80], "dwm_min_solo": [192, 704, 29, 80], "dwm_reflect": [0, 401, 401, 302], "dwm_restore": [282, 704, 29, 80], "dwm_restore_solo": [312, 704, 29, 80], "group_box": [185, 993, 5, 6], "header_item": [0, 704, 6, 288], "progress_fill": [133, 993, 51, 14], "progress_track": [113, 993, 19, 14], "radio": [94, 704, 13, 104], "radio_hi": [43, 704, 20, 160], "scroll_arrow_glyphs": [21, 704, 13, 260], "scroll_arrow_glyphs_hi": [21, 0, 20, 400], "scroll_arrows": [42, 0, 17, 340], "scroll_gripper_horizontal": [88, 993, 10, 45], "scroll_gripper_horizontal_hi": [61, 993, 16, 70], "scroll_gripper_vertical": [78, 993, 9, 50], "scroll_gripper_vertical_hi": [147, 704, 14, 80], "scroll_shaft_horizontal": [99, 993, 1, 40], "scroll_shaft_vertical": [191, 993, 14, 5], "scroll_thumb_horizontal": [120, 704, 20, 85], "scroll_thumb_vertical": [76, 704, 17, 110], "tab_item": [108, 704, 5, 95], "tab_item_left": [114, 704, 5, 95], "tab_pane": [206, 993, 5, 4], "toolbar_button": [35, 704, 7, 208] };
var aeroAssets = { sheet: aero_default, theme: theme_default4, rects: aeroRects };
var glassPalettes = {
  sky: { light: [116, 174, 232], dark: [28, 62, 102], accent: "#1b6ec2", accentDark: "#1d66b8", focus: "#3399ff", focusDark: "#5ea8ef" },
  obsidian: { light: [26, 34, 46], dark: [15, 20, 28], darkGlassInLight: true, accent: "#1c65b5", accentDark: "#2166b5", focus: "#308ce8", focusDark: "#5caeff" },
  graphite: { light: [122, 132, 146], dark: [40, 45, 54], accent: "#2b64ab", accentDark: "#2c66ad", focus: "#3b82d6", focusDark: "#6aaaf5" },
  frost: { light: [206, 222, 238], dark: [48, 58, 72], accent: "#1b6bc0", accentDark: "#2168b8", focus: "#2f8be6", focusDark: "#66b3ff" },
  emerald: { light: [72, 168, 142], dark: [22, 66, 56], accent: "#147a5b", accentDark: "#167d5e", focus: "#1e9e78", focusDark: "#40c79e", emerald: true }
};
var rgba = ([r, g, b], alpha) => `rgba(${r},${g},${b},${alpha})`;
var mix = (a, b, t) => [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * t));
var hex = ([r, g, b]) => "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
function aeroFontCss() {
  const family = '"Segoe UI","Microsoft YaHei","PingFang SC",sans-serif';
  return {
    faces: "",
    vars: `--xp-font:${family};--xp-font-size:12px;--xp-line:17px;--xp-caption-font:${family};--xp-caption-size:12px;--xp-title-font:${family};--xp-title-size:15px;--xp-dot:1px;--xp-crisp:none`
  };
}
function aeroTokens(rawScheme, dark, glass) {
  const scheme = isAeroScheme(rawScheme) ? rawScheme : "sky";
  const palette = glassPalettes[scheme];
  const rgb = dark ? palette.dark : palette.light;
  const darkCaption = dark || !!palette.darkGlassInLight;
  const captionBg = glass ? rgba(rgb, dark ? 0.72 : palette.darkGlassInLight ? 0.78 : 0.62) : hex(mix(rgb, dark ? [16, 20, 26] : [235, 243, 252], dark ? 0.22 : 0.18));
  const inactiveRgb = mix(rgb, dark ? [36, 40, 48] : [215, 224, 235], 0.52);
  const inactiveBg = glass ? rgba(inactiveRgb, dark ? 0.56 : 0.48) : hex(inactiveRgb);
  const accent = dark ? palette.accentDark : palette.accent;
  const focusAccent = dark ? palette.focusDark : palette.focus;
  const pressed = palette.emerald ? dark ? { bg: "linear-gradient(180deg,#205548 0%,#17463a 48%,#12382f 50%,#194a3d 100%)", border: "#48c9a0", ink: "#e4fff6" } : { bg: "linear-gradient(180deg,#d8f5ec 0%,#bceadd 48%,#9ddfd0 50%,#b4e7da 100%)", border: "#198263", ink: "#0d4d3a" } : dark ? { bg: "linear-gradient(180deg,#284e7a 0%,#1f426c 48%,#17355a 50%,#1f4570 100%)", border: "#68b2f8", ink: "#e6f3ff" } : { bg: "linear-gradient(180deg,#dceffd 0%,#c0e2fb 48%,#a6d5f8 50%,#bce0fb 100%)", border: "#2c72b8", ink: "#0d3c73" };
  const base = dark ? {
    face: "#252932",
    window: "#1b1e24",
    ink: "#eef2f7",
    muted: "#9aa5b5",
    edge: "#4a5568",
    line: "#38404f",
    light3d: "#3d4656",
    shadow3d: "#141820",
    dark3d: "#0b0e14",
    gradient1: "#1f2734",
    gradient2: "#181f2a",
    taskFill: "#222936",
    taskText: "#b8d6f8",
    taskLink: "#7ec0ff",
    "link-hover": "#b3dcff",
    groupText: "#7ebeff",
    graytext: "#8d96a6",
    info: "#2a2f3a",
    "info-ink": "#eef2f7",
    danger: "#ff8a84",
    "live-bg": "#b82e24",
    "pressed-bg": pressed.bg,
    "pressed-border": pressed.border,
    "pressed-ink": pressed.ink,
    "pressed-danger-bg": "linear-gradient(180deg,#54282b 0%,#462023 48%,#3c1a1d 50%,#4a2226 100%)",
    "pressed-danger-border": "#e07872",
    "pressed-danger-ink": "#ffd8d4",
    "viewed-bg": "linear-gradient(180deg,#21252e 0%,#1b1f27 50%,#1f232c 100%)",
    "viewed-border": "#464e5e",
    "viewed-ink": "#9aa5b5",
    "tab-active-bar": focusAccent
  } : {
    face: "#f0f0f0",
    window: "#ffffff",
    ink: "#15181c",
    muted: "#5f6875",
    edge: "#8e9eb5",
    line: "#cfd7e3",
    light3d: "#ffffff",
    shadow3d: "#a0a8b4",
    dark3d: "#697382",
    gradient1: "#f1f5fb",
    gradient2: "#e4ecf7",
    taskFill: "#f4f7fc",
    taskText: "#1e395b",
    taskLink: "#0066cc",
    "link-hover": "#004da8",
    groupText: "#0046d5",
    graytext: "#767676",
    info: "#ffffff",
    "info-ink": "#4c4c4c",
    danger: "#c42b1c",
    "live-bg": "#c42b1c",
    "pressed-bg": pressed.bg,
    "pressed-border": pressed.border,
    "pressed-ink": pressed.ink,
    "pressed-danger-bg": "linear-gradient(180deg,#fde8e6 0%,#f7d2cf 48%,#f1c2be 50%,#f5ccc8 100%)",
    "pressed-danger-border": "#c24c44",
    "pressed-danger-ink": "#8c1d13",
    "viewed-bg": "linear-gradient(180deg,#dfdfdf 0%,#d4d4d4 50%,#cccccc 100%)",
    "viewed-border": "#8f959e",
    "viewed-ink": "#4a525d",
    "tab-active-bar": focusAccent
  };
  return {
    ...base,
    highlight: accent,
    "highlight-ink": "#ffffff",
    "highlight-xor": dark ? "#b25900" : "#cc6600",
    caption: hex(rgb),
    "caption-ink": darkCaption ? "#f5f8fc" : "#000000",
    "inactive-caption": hex(inactiveRgb),
    "inactive-caption-ink": darkCaption ? "#c6d0de" : "#2e3642",
    "caption-shadow": darkCaption ? "rgba(0,0,0,0.85)" : "rgba(255,255,255,0.92)",
    "special-text": "#ffffff",
    "grey-caption-ink": dark ? "#9099a8" : "#5c6470",
    // Aero-specific tokens (emitted as --xp-aero-* to share the same token pipeline)
    "aero-glass": captionBg,
    "aero-glass-inactive": inactiveBg,
    "aero-glass-border": dark ? "rgba(0,0,0,0.78)" : "rgba(20,38,62,0.58)",
    "aero-glass-inner": dark ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.62)",
    "aero-glass-streak": dark ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.44)",
    "aero-glass-glow": darkCaption ? "0 0 8px rgba(0,0,0,0.9),0 1px 2px rgba(0,0,0,0.95)" : "0 0 10px rgba(255,255,255,0.95),0 0 4px rgba(255,255,255,0.95)",
    "aero-focus": focusAccent,
    "aero-btn-bg": dark ? "linear-gradient(180deg,#3a414e 0%,#303642 48%,#252a34 50%,#2b313c 100%)" : "linear-gradient(180deg,#f2f2f2 0%,#ebebeb 48%,#dddddd 50%,#cfcfcf 100%)",
    "aero-btn-hover": dark ? "linear-gradient(180deg,#395574 0%,#2b4a6c 48%,#1d3c5e 50%,#254b72 100%)" : "linear-gradient(180deg,#eaf6fd 0%,#d9f0fc 48%,#bee6fd 50%,#a7d9f5 100%)",
    "aero-btn-active": dark ? "linear-gradient(180deg,#254261 0%,#1c3857 48%,#152d47 50%,#1d3b59 100%)" : "linear-gradient(180deg,#e5f4fc 0%,#c4e5f6 48%,#98d1ef 50%,#68b3db 100%)",
    "aero-btn-border": dark ? "#535d6e" : "#707070",
    "aero-btn-hover-border": dark ? "#5ea8ef" : "#3c7fb1",
    "aero-btn-inner": dark ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.82)",
    "aero-nav-bg": dark ? "#1d222b" : "#f1f5fb",
    "aero-nav-border": dark ? "#313a48" : "#d6e2f2",
    "aero-nav-hover": dark ? "linear-gradient(180deg,rgba(78,154,240,0.22),rgba(54,126,214,0.32))" : "linear-gradient(180deg,#f5faff,#dcecfc)",
    "aero-nav-selected": dark ? "linear-gradient(180deg,rgba(78,154,240,0.36),rgba(48,118,204,0.48))" : "linear-gradient(180deg,#e6f3ff,#c6e2fc)",
    "aero-nav-pill-border": dark ? "rgba(110,180,255,0.55)" : "#7da2ce",
    "aero-surface-top": dark ? "#2a303b" : "#fafcff",
    "aero-surface-bot": dark ? "#20252e" : "#e6eef8",
    "aero-bar-bg": dark ? "linear-gradient(180deg,#2f3644 0%,#262c38 48%,#1e242e 50%,#232934 100%)" : "linear-gradient(180deg,#fafcff 0%,#edf3fb 48%,#dde8f6 50%,#e9f1fb 100%)"
  };
}
function crop2(image2, x, y, w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  c.getContext("2d").drawImage(image2, x, y, w, h, 0, 0, w, h);
  return c;
}
function scaleCanvas(src, width, height, smooth) {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  const ctx = c.getContext("2d");
  ctx.imageSmoothingEnabled = smooth;
  if (smooth) ctx.imageSmoothingQuality = "high";
  ctx.drawImage(src, 0, 0, src.width, src.height, 0, 0, width, height);
  return c;
}
var sliceState = (strip, index, count) => {
  const h = Math.max(1, Math.floor(strip.height / count));
  return crop2(strip, 0, index * h, strip.width, h);
};
function overlay2(bg, fg) {
  bg.getContext("2d").drawImage(fg, Math.floor((bg.width - fg.width) / 2), Math.floor((bg.height - fg.height) / 2));
  return bg;
}
function stretchWidth(src, width, left, right) {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = src.height;
  const ctx = c.getContext("2d"), midSrc = Math.max(1, src.width - left - right), midDst = Math.max(0, width - left - right);
  if (left > 0) ctx.drawImage(src, 0, 0, left, src.height, 0, 0, left, src.height);
  if (midDst > 0) ctx.drawImage(src, left, 0, midSrc, src.height, left, 0, midDst, src.height);
  if (right > 0) ctx.drawImage(src, src.width - right, 0, right, src.height, width - right, 0, right, src.height);
  return c;
}
var aeroParts = {
  button: { source: "button", states: 6, margins: [4, 4, 4, 4], section: "Button.Pushbutton" },
  checkbox: { source: "checkbox", hiSource: "checkbox_hi", baseW: 13, baseH: 13, states: 20, section: "Button.Checkbox", highContrastDark: true },
  radio: { source: "radio", hiSource: "radio_hi", baseW: 13, baseH: 13, states: 8, section: "Button.Radiobutton", highContrastDark: true },
  combo: {
    source: (load, i, n) => {
      const bg = load("combo_button"), fg = load("combo_glyph");
      return bg && fg ? overlay2(stretchWidth(sliceState(bg, i, n), 16, 2, 2), sliceState(fg, i, n)) : null;
    },
    hiSource: (load, i, n) => {
      const bg = load("combo_button"), fg = load("combo_glyph_hi");
      if (!bg || !fg) return null;
      const base = stretchWidth(sliceState(bg, i, n), 16, 2, 2);
      return overlay2(scaleCanvas(base, 24, Math.round(base.height * 1.5), true), sliceState(fg, i, n));
    },
    baseW: 16,
    baseH: 21,
    states: 4,
    margins: [2, 2, 7, 8],
    section: "Combobox.DropDownButton"
  },
  arrow: {
    // Win7 ScrollBar.ArrowBtn has 20 states (4 dirs × 5 states). Normalize onto
    // the 16-state `--xp-arrow-0..15` contract (4 dirs × 4 states: normal/hot/pressed/disabled)
    // shared by scrollbars, danmaku steppers, and header/publisher fold arrows.
    source: (load, i) => {
      const bg = load("scroll_arrows"), fg = load("scroll_arrow_glyphs");
      const win7Index = Math.floor(i / 4) * 5 + i % 4;
      return bg && fg ? overlay2(sliceState(bg, win7Index, 20), sliceState(fg, win7Index, 20)) : null;
    },
    hiSource: (load, i) => {
      const bg = load("scroll_arrows"), fg = load("scroll_arrow_glyphs_hi");
      const win7Index = Math.floor(i / 4) * 5 + i % 4;
      if (!bg || !fg) return null;
      return overlay2(scaleCanvas(sliceState(bg, win7Index, 20), 26, 26, true), sliceState(fg, win7Index, 20));
    },
    baseW: 17,
    baseH: 17,
    states: 16
  },
  "thumb-v": { source: "scroll_thumb_vertical", states: 5, margins: [8, 8, 5, 5], section: "Scrollbar.ThumbBtnVert" },
  "thumb-h": { source: "scroll_thumb_horizontal", states: 5, margins: [11, 8, 8, 8], section: "Scrollbar.ThumbBtnHorz" },
  "gripper-v": { source: "scroll_gripper_vertical", hiSource: "scroll_gripper_vertical_hi", baseW: 9, baseH: 10, states: 5, section: "Scrollbar.GripperVert" },
  "gripper-h": { source: "scroll_gripper_horizontal", hiSource: "scroll_gripper_horizontal_hi", baseW: 10, baseH: 9, states: 5, section: "Scrollbar.GripperHorz" },
  "shaft-v": { source: "scroll_shaft_vertical", states: 5, margins: [10, 3, 0, 0], section: "Scrollbar.LowerTrackVert" },
  "shaft-h": { source: "scroll_shaft_horizontal", states: 5, margins: [0, 0, 4, 3], section: "Scrollbar.LowerTrackHorz" },
  tab: { source: "tab_item", states: 5, margins: [2, 2, 13, 4], section: "Tab.TabItem" },
  "tab-left": { source: "tab_item_left", states: 5, margins: [2, 2, 13, 4], section: "Tab.TabItemLeftEdge" },
  "tab-pane": { source: "tab_pane", states: 1, margins: [1, 3, 1, 2], section: "Tab.Pane" },
  "group-box": { source: "group_box", states: 1, margins: [2, 2, 2, 3], section: "Button.GroupBox" },
  tool: { source: "toolbar_button", states: 8, margins: [3, 3, 13, 4], section: "Toolbar.Button" },
  "progress-track": { source: "progress_track", states: 1, margins: [9, 9, 7, 6], section: "Progress.Bar" },
  "progress-chunk": { source: "progress_fill", states: 1, margins: [25, 25, 7, 6], section: "Progress.Fill", noDark: true },
  header: { source: "header_item", states: 12, margins: [2, 3, 9, 14], section: "Header.HeaderItem" },
  "dwm-min": { source: "dwm_min", states: 4, margins: [4, 4, 4, 4], noDark: true },
  "dwm-min-solo": { source: "dwm_min_solo", states: 4, margins: [4, 4, 4, 4], noDark: true },
  "dwm-max": { source: "dwm_max", states: 4, margins: [4, 4, 4, 4], noDark: true },
  "dwm-max-solo": { source: "dwm_max_solo", states: 4, margins: [4, 4, 4, 4], noDark: true },
  "dwm-restore": { source: "dwm_restore", states: 4, margins: [4, 4, 4, 4], noDark: true },
  "dwm-restore-solo": { source: "dwm_restore_solo", states: 4, margins: [4, 4, 4, 4], noDark: true },
  "dwm-close": { source: "dwm_close", states: 4, margins: [4, 4, 4, 4], noDark: true },
  "dwm-close-solo": { source: "dwm_close_solo", states: 4, margins: [4, 4, 4, 4], noDark: true },
  "dwm-reflect": { source: "dwm_reflect", states: 1, noDark: true, darkAlpha: 0.58, alwaysSmooth: true }
};
function readMargins(section, fallback2) {
  const raw = section ? aeroAssets.theme[section]?.sizingmargins : "";
  const parsed = raw ? raw.split(",").map(Number) : [];
  return parsed.length === 4 && parsed.every(Number.isFinite) ? parsed : fallback2 ?? [0, 0, 0, 0];
}
function readStates(section, fallback2) {
  const raw = section ? Number(aeroAssets.theme[section]?.imagecount) : NaN;
  return Number.isFinite(raw) && raw > 0 ? raw : fallback2;
}
var hueToRgb = (p, q, t) => {
  t = (t + 1) % 1;
  return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
};
function renderAeroPart(source, margins2, dpr, dark, darkAlpha, highContrastDark = false, logicalW, logicalH, alwaysSmooth = false) {
  const [l, r, t, b] = margins2;
  const smooth = alwaysSmooth || !isIntegerDpr(dpr);
  const width = Math.max(1, Math.round((logicalW ?? source.width) * dpr));
  const height = Math.max(1, Math.round((logicalH ?? source.height) * dpr));
  const edges = [Math.round(t * dpr), Math.round(r * dpr), Math.round(b * dpr), Math.round(l * dpr)];
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  const ctx = c.getContext("2d");
  ctx.imageSmoothingEnabled = smooth;
  if (smooth) ctx.imageSmoothingQuality = "high";
  if (darkAlpha !== void 0) ctx.globalAlpha = darkAlpha;
  ctx.drawImage(source, 0, 0, source.width, source.height, 0, 0, width, height);
  ctx.globalAlpha = 1;
  if (dark) {
    const img = ctx.getImageData(0, 0, width, height), d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const a = d[i + 3];
      if (!a) continue;
      const rr = d[i] / 255, gg = d[i + 1] / 255, bb = d[i + 2] / 255;
      const max = Math.max(rr, gg, bb), min = Math.min(rr, gg, bb);
      const delta = max - min, light = (max + min) / 2;
      let h = 0, s = 0;
      if (delta > 1e-4) {
        s = delta / (1 - Math.abs(2 * light - 1));
        h = (max === rr ? ((gg - bb) / delta + 6) % 6 : max === gg ? (bb - rr) / delta + 2 : (rr - gg) / delta + 4) / 6;
      }
      const colorWeight = Math.min(1, s * 1.15);
      let nl, ns;
      if (highContrastDark) {
        if (light < 0.5 && s >= 0.22) {
          nl = 0.84 - light / 0.5 * 0.14;
          ns = Math.max(0.75, s);
        } else if (light <= 0.3) {
          nl = 0.88 - light / 0.3 * 0.24;
          ns = s * 0.85;
        } else if (light < 0.66) {
          nl = 0.64 + colorWeight * 0.1;
          ns = s < 0.12 ? 0.24 : Math.min(0.9, s * 1.1);
          if (s < 0.12) h = 0.585;
        } else {
          const u = (light - 0.66) / 0.34;
          nl = 0.15 + u * 0.16 + colorWeight * (0.07 + u * 0.05);
          ns = s * 0.72;
        }
      } else {
        if (light <= 0.3) {
          nl = 0.86 - light / 0.3 * 0.4;
        } else if (light < 0.62) {
          const u = (light - 0.3) / 0.32;
          nl = 0.46 - u * 0.1 + colorWeight * 0.09;
        } else {
          const u = (light - 0.62) / 0.38;
          nl = 0.14 + u * 0.2 + colorWeight * (0.06 + u * 0.04);
        }
        ns = light >= 0.62 ? s * 0.66 : s * 0.86;
      }
      if (ns <= 1e-3) {
        const v = Math.max(0, Math.min(255, Math.round(nl * 255)));
        d[i] = d[i + 1] = d[i + 2] = v;
      } else {
        const q = nl < 0.5 ? nl * (1 + ns) : nl + ns - nl * ns, p = 2 * nl - q;
        d[i] = Math.round(hueToRgb(p, q, h + 1 / 3) * 255);
        d[i + 1] = Math.round(hueToRgb(p, q, h) * 255);
        d[i + 2] = Math.round(hueToRgb(p, q, h - 1 / 3) * 255);
      }
    }
    ctx.putImageData(img, 0, 0);
  }
  return { url: c.toDataURL("image/png"), width, height, edges };
}
var decoded = /* @__PURE__ */ new Map();
function decodeSheet(url) {
  return decoded.get(url) ?? decoded.set(url, new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      c.getContext("2d").drawImage(img, 0, 0);
      resolve(c);
    };
    img.onerror = reject;
    img.src = url;
  })).get(url);
}
var rendered2 = /* @__PURE__ */ new Map();
var px2 = (value2) => `${+value2.toFixed(4)}px`;
function aeroImageVars(_scheme, dark, dpr) {
  if (!aeroAssets.sheet || !Object.keys(aeroAssets.rects).length) return Promise.resolve("");
  const key4 = `${dark}|${dpr}`;
  if (rendered2.has(key4)) return rendered2.get(key4);
  const work = (async () => {
    if (/jsdom/i.test(navigator.userAgent) || !document.createElement("canvas").getContext?.("2d")) return "";
    const sheet = await decodeSheet(aeroAssets.sheet);
    const load = (name) => {
      const rect = aeroAssets.rects[name];
      return rect ? crop2(sheet, rect[0], rect[1], rect[2], rect[3]) : null;
    };
    const vars = [];
    const fractional = !isIntegerDpr(dpr);
    for (const [name, part] of Object.entries(aeroParts)) {
      const count = readStates(part.section, part.states);
      const margins2 = readMargins(part.section, part.margins);
      const useHi = fractional && !!part.hiSource;
      const activeSource = useHi ? part.hiSource : part.source;
      const staticStrip = typeof activeSource === "string" ? load(activeSource) ?? (typeof part.source === "string" ? load(part.source) : null) : null;
      if (typeof activeSource === "string" && !staticStrip) continue;
      for (let i = 0; i < count; i++) {
        const slice = typeof activeSource === "function" ? activeSource(load, i, count) : sliceState(staticStrip, i, count);
        if (!slice) break;
        const out = renderAeroPart(
          slice,
          margins2,
          dpr,
          dark && !part.noDark,
          dark ? part.darkAlpha : void 0,
          !!part.highContrastDark,
          useHi ? part.baseW : void 0,
          useHi ? part.baseH : void 0,
          !!part.alwaysSmooth
        );
        vars.push(`--xp-${name}-${i}:url("${out.url}")`);
        if (i) continue;
        const [top, right, bottom, left] = out.edges;
        vars.push(
          `--xp-${name}-slice:${top} ${right} ${bottom} ${left}`,
          `--xp-${name}-edge:${[top, right, bottom, left].map((e) => px2(e / dpr)).join(" ")}`,
          `--xp-${name}-w:${px2(out.width / dpr)}`,
          `--xp-${name}-h:${px2(out.height / dpr)}`
        );
      }
    }
    if (vars.length) vars.push("--xp-fallback:transparent", "--xp-aero-live-bg:transparent", "--xp-aero-live-border:transparent", "--xp-aero-live-shadow:none");
    return vars.join(";");
  })().catch(() => "");
  rendered2.set(key4, work);
  return work;
}
var ui2 = "[data-bili-blocker-ui]";
var glassOn = "html[data-atelier-skin=aero][data-atelier-glass=on]";
var floatingGlass = [
  "#bili-atelier-blocker-panel",
  ".atelier-dialog",
  ".vl-dialog",
  ".lh",
  ".vl-image-window",
  ".xp-menu",
  ".vl-menu",
  ".lh-pop",
  ".atelier-groups-window",
  ".alf-quick",
  ".acm-card"
].join(",");
var svgUrl = (body, w = 12, h = 10) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${body}</svg>`)}")`;
var aeroGlyphMin = svgUrl("<rect x='2' y='6' width='8' height='2' fill='#fff' stroke='#000' stroke-opacity='.55' stroke-width='.7'/>");
var aeroGlyphMax = svgUrl("<path d='M2 2h8v6H2zM3.5 4v2.5h5V4z' fill-rule='evenodd' fill='#fff' stroke='#000' stroke-opacity='.55' stroke-width='.6'/>");
var aeroGlyphRestore = svgUrl("<path d='M4 1.5h6.5v5H9V8.5H2.5v-5H4zm1.5 1.5v.5H9V5h.5V3zM4 5v2h3.5V5z' fill-rule='evenodd' fill='#fff' stroke='#000' stroke-opacity='.55' stroke-width='.5'/>");
var aeroGlyphClose = svgUrl("<path d='M2.2 1.4L6 4.7 9.8 1.4l1.1 1.1L7.3 5.5l3.6 3-1.1 1.1L6 6.4 2.2 9.6 1.1 8.5l3.6-3-3.6-3z' fill='#fff' stroke='#000' stroke-opacity='.55' stroke-width='.5'/>");
var glyphMin = aeroGlyphMin;
var glyphMax = aeroGlyphMax;
var glyphRestore = aeroGlyphRestore;
var glyphClose = aeroGlyphClose;
var glyphCheck = svgUrl("<path d='M2 6.2l2.6 2.8L10.4 2.4' fill='none' stroke='#164c8c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>", 12, 12);
var glyphCheckDark = svgUrl("<path d='M2 6.2l2.6 2.8L10.4 2.4' fill='none' stroke='#9cd2ff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>", 12, 12);
var glyphChevron = svgUrl("<path d='M2.5 3.5L6 7.2 9.5 3.5' fill='none' stroke='#3d4756' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/>", 12, 10);
var glyphChevronDark = svgUrl("<path d='M2.5 3.5L6 7.2 9.5 3.5' fill='none' stroke='#cfd8e6' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/>", 12, 10);
var groupSelector2 = (selector) => {
  const s = selector.trim();
  return s.includes(",") && !/^:is\(.*\)$/.test(s) ? `:is(${s})` : s;
};
function aeroButtonCss(selector, important = false) {
  const s = groupSelector2(selector), i = important ? "!important" : "";
  return `${s}{${xpFont}${i};color:var(--xp-ink)${i};box-sizing:border-box${i};display:inline-flex;align-items:center;justify-content:center;gap:4px;cursor:default;min-height:23px;padding:2px 10px${i};margin:0;border:1px solid var(--xp-aero-live-border,var(--xp-aero-btn-border))${i};border-radius:3px${i};box-shadow:var(--xp-aero-live-shadow,inset 0 1px 0 var(--xp-aero-btn-inner),inset 0 0 0 1px rgba(255,255,255,0.18))${i};text-decoration:none${i};text-shadow:none${i};white-space:nowrap;background:var(--xp-aero-live-bg,var(--xp-aero-btn-bg))${i};border-image-source:var(--xp-button-0,none)${i};border-image-slice:var(--xp-button-slice,0) fill${i};border-image-width:var(--xp-button-edge,0)${i};border-image-repeat:stretch${i};transition:background-color .18s ease,border-color .18s ease,box-shadow .18s ease;outline:none}
${s}:hover{background:var(--xp-aero-live-bg,var(--xp-aero-btn-hover))${i};border-color:var(--xp-aero-live-border,var(--xp-aero-btn-hover-border))${i};border-image-source:var(--xp-button-1,none)${i};box-shadow:var(--xp-aero-live-shadow,inset 0 1px 0 rgba(255,255,255,0.72),0 0 4px rgba(60,155,235,0.35))${i}}
${s}:active{background:var(--xp-aero-live-bg,var(--xp-aero-btn-active))${i};border-color:var(--xp-aero-live-border,#2c628b)${i};border-image-source:var(--xp-button-2,none)${i};box-shadow:var(--xp-aero-live-shadow,inset 0 1px 2px rgba(0,30,60,0.32))${i}}
${s}[aria-pressed=true]:not(.btnIsView){background:var(--xp-pressed-bg)${i};border-color:var(--xp-pressed-border)${i};border-image-source:none${i};color:var(--xp-pressed-ink)${i};box-shadow:inset 0 1px 2px rgba(0,0,0,0.28),inset 0 0 0 1px rgba(255,255,255,0.14)${i}}
${s}.acm-hate[aria-pressed=true]{background:var(--xp-pressed-danger-bg)${i};border-color:var(--xp-pressed-danger-border)${i};border-image-source:none${i};color:var(--xp-pressed-danger-ink)${i};box-shadow:inset 0 1px 2px rgba(0,0,0,0.28),inset 0 0 0 1px rgba(255,255,255,0.12)${i}}
${s}.btnIsView{background:var(--xp-viewed-bg)${i};border-color:var(--xp-viewed-border)${i};border-image-source:none${i};color:var(--xp-viewed-ink)${i};box-shadow:inset 0 1px 2px rgba(0,0,0,0.22)${i}}
${s}:focus-visible,${s}.xp-default{border-color:var(--xp-aero-live-border,var(--xp-aero-btn-hover-border))${i};border-image-source:var(--xp-button-4,none)${i};box-shadow:var(--xp-aero-live-shadow,inset 0 0 0 1px rgba(102,190,255,0.75),0 0 3px rgba(60,155,235,0.45))${i}}
${s}:disabled{color:var(--xp-graytext)${i};border-image-source:var(--xp-button-3,none)${i};box-shadow:none${i}}`;
}
function aeroFieldCss(selector) {
  const s = groupSelector2(selector);
  return `${s}{${xpFont};color:var(--xp-ink);background:var(--xp-window);border:1px solid var(--xp-edge);border-top-color:var(--xp-shadow3d);border-radius:2px;box-shadow:inset 0 1px 2px rgba(0,0,0,0.06);outline:none;padding:2px 5px;margin:0;box-sizing:border-box;transition:border-color .15s ease,box-shadow .15s ease}
${s}:hover{border-color:var(--xp-aero-btn-hover-border)}
${s}:focus{border-color:var(--xp-aero-focus,var(--xp-highlight));box-shadow:inset 0 1px 2px rgba(0,0,0,0.08),0 0 3px rgba(51,153,255,0.38)}
${s}:is(:disabled,[readonly]){background:var(--xp-face)}${s}:disabled{color:var(--xp-graytext)}
${s}::placeholder{color:var(--xp-graytext);opacity:1}`;
}
function aeroSelectCss(selector) {
  const s = groupSelector2(selector);
  return `${s}{appearance:none;-webkit-appearance:none;padding-right:22px;background:${glyphChevron} right 5px center/12px 10px no-repeat,var(--xp-aero-btn-bg);border-color:var(--xp-aero-btn-border);border-radius:3px}
:where(html[data-atelier-brightness=dark]) ${s}{background-image:${glyphChevronDark},var(--xp-aero-btn-bg)}
${s}:hover{border-color:var(--xp-aero-btn-hover-border);background-image:${glyphChevron},var(--xp-aero-btn-hover)}
:where(html[data-atelier-brightness=dark]) ${s}:hover{background-image:${glyphChevronDark},var(--xp-aero-btn-hover)}`;
}
function aeroCheckCss(selector, radio) {
  const s = groupSelector2(selector), part = radio ? "radio" : "checkbox", radius = radio ? "50%" : "2px";
  return `${s}{appearance:none;-webkit-appearance:none;flex:none;width:var(--xp-${part}-w,13px);height:var(--xp-${part}-h,13px);margin:0 5px 0 0;padding:0;border:1px solid var(--xp-aero-live-border,var(--xp-aero-btn-border));border-radius:${radius};vertical-align:middle;background:var(--xp-${part}-0,var(--xp-aero-btn-bg)) center/100% 100% no-repeat;box-shadow:var(--xp-aero-live-shadow,inset 0 1px 2px rgba(0,0,0,0.12));transition:border-color .15s ease,box-shadow .15s ease;cursor:default}
${s}:hover{border-color:var(--xp-aero-live-border,var(--xp-aero-btn-hover-border));background-image:var(--xp-${part}-1,var(--xp-aero-btn-hover));box-shadow:var(--xp-aero-live-shadow,0 0 3px rgba(60,155,235,0.45))}
${s}:active{background-image:var(--xp-${part}-2,var(--xp-aero-btn-active))}
${s}:checked{border-color:var(--xp-aero-live-border,var(--xp-aero-btn-hover-border));background:var(--xp-${part}-4,${radio ? "radial-gradient(circle at 50% 45%,#74caff 0%,#1f6fc2 55%,#124680 100%)" : `${glyphCheck} center/11px 11px no-repeat,var(--xp-aero-btn-hover)`}) center/100% 100% no-repeat}
${radio ? "" : `:where(html[data-atelier-brightness=dark]) ${s}:checked{background:var(--xp-checkbox-4,${glyphCheckDark} center/11px 11px no-repeat,var(--xp-aero-btn-hover)) center/100% 100% no-repeat}`}
${s}:checked:hover{background-image:var(--xp-${part}-5,${radio ? "radial-gradient(circle at 50% 45%,#74caff 0%,#1f6fc2 55%,#124680 100%)" : glyphCheck})}
${s}:checked:active{background-image:var(--xp-${part}-6,${radio ? "radial-gradient(circle at 50% 45%,#74caff 0%,#1f6fc2 55%,#124680 100%)" : glyphCheck})}
${radio ? "" : `${s}:indeterminate{background-image:var(--xp-checkbox-8,var(--xp-aero-btn-hover))}`}
${s}:disabled{opacity:.5;background-image:var(--xp-${part}-3,var(--xp-aero-btn-bg))}${s}:checked:disabled{background-image:var(--xp-${part}-7,var(--xp-aero-btn-bg))}`;
}
function aeroScrollbarCss(scope) {
  const s = scope.split(",").flatMap((part) => [`${part.trim()}::-webkit-scrollbar`, `${part.trim()} ::-webkit-scrollbar`]).join(",");
  const p = (name) => scope.split(",").flatMap((part) => [`${part.trim()}::-webkit-scrollbar-${name}`, `${part.trim()} ::-webkit-scrollbar-${name}`]).join(",");
  const arrow = (axis2, edge, dir, from) => `${p(`button:${axis2}:${edge}:${dir}`)}{display:block;width:var(--xp-arrow-w,17px);height:var(--xp-arrow-h,17px);background:var(--xp-arrow-${from},var(--xp-face)) center/100% 100% no-repeat}
${p(`button:${axis2}:${edge}:${dir}:hover`)}{background-image:var(--xp-arrow-${from + 1},var(--xp-aero-btn-hover))}
${p(`button:${axis2}:${edge}:${dir}:active`)}{background-image:var(--xp-arrow-${from + 2},var(--xp-aero-btn-active))}`;
  return `${s}{width:var(--xp-arrow-w,17px);height:var(--xp-arrow-h,17px)}
${p("button")}{display:none}
${arrow("vertical", "start", "decrement", 0)}${arrow("vertical", "end", "increment", 4)}${arrow("horizontal", "start", "decrement", 8)}${arrow("horizontal", "end", "increment", 12)}
${p("track:vertical")}{background:linear-gradient(90deg,var(--xp-face),var(--xp-window));border-image-source:var(--xp-shaft-v-0,none);border-image-slice:var(--xp-shaft-v-slice,0) fill;border-image-width:var(--xp-shaft-v-edge,0);border-image-repeat:stretch}
${p("track:horizontal")}{background:linear-gradient(180deg,var(--xp-face),var(--xp-window));border-image-source:var(--xp-shaft-h-0,none);border-image-slice:var(--xp-shaft-h-slice,0) fill;border-image-width:var(--xp-shaft-h-edge,0);border-image-repeat:stretch}
${p("thumb:vertical")}{min-height:30px;border:1px solid var(--xp-aero-live-border,var(--xp-aero-btn-border));border-radius:3px;border-image-source:var(--xp-thumb-v-0,none);border-image-slice:var(--xp-thumb-v-slice,0) fill;border-image-width:var(--xp-thumb-v-edge,0);border-image-repeat:stretch;background:var(--xp-gripper-v-0,var(--xp-aero-btn-bg)) center/var(--xp-gripper-v-w,auto) var(--xp-gripper-v-h,auto) no-repeat}
${p("thumb:vertical:hover")}{border-image-source:var(--xp-thumb-v-1,none);background-image:var(--xp-gripper-v-1,var(--xp-aero-btn-hover))}
${p("thumb:vertical:active")}{border-image-source:var(--xp-thumb-v-2,none);background-image:var(--xp-gripper-v-2,var(--xp-aero-btn-active))}
${p("thumb:horizontal")}{min-width:30px;border:1px solid var(--xp-aero-live-border,var(--xp-aero-btn-border));border-radius:3px;border-image-source:var(--xp-thumb-h-0,none);border-image-slice:var(--xp-thumb-h-slice,0) fill;border-image-width:var(--xp-thumb-h-edge,0);border-image-repeat:stretch;background:var(--xp-gripper-h-0,var(--xp-aero-btn-bg)) center/var(--xp-gripper-h-w,auto) var(--xp-gripper-h-h,auto) no-repeat}
${p("thumb:horizontal:hover")}{border-image-source:var(--xp-thumb-h-1,none);background-image:var(--xp-gripper-h-1,var(--xp-aero-btn-hover))}
${p("thumb:horizontal:active")}{border-image-source:var(--xp-thumb-h-2,none);background-image:var(--xp-gripper-h-2,var(--xp-aero-btn-active))}
${p("corner")}{background:var(--xp-face)}`;
}
var aeroComponentCss = `
.xp-text{position:relative;filter:none}
${ui2} ::selection{background:var(--xp-highlight);color:var(--xp-highlight-ink)}
${ui2} :focus-visible{outline:1px dotted var(--xp-aero-focus,var(--xp-highlight));outline-offset:-2px}
${ui2} img{image-rendering:auto}
${aeroButtonCss(":is(.xp-button,.luna-button,.lf-button,.luna-history button)")}
${aeroFieldCss(`.xp-field,${ui2} :is(input:not([type]),input[type=text],input[type=search],input[type=number],input[type=url],input[type=password],textarea,select)`)}
${aeroSelectCss(`select.xp-field,${ui2} :is(select,select.xp-field)`)}
${aeroCheckCss(`.xp-check,${ui2} input[type=checkbox]`, false)}
${aeroCheckCss(`.xp-radio,${ui2} input[type=radio]`, true)}
${aeroScrollbarCss(ui2)}

/* DWM Aero Glass window frame: genuine aero.msstyles STREAM #971 reflection texture (p40)
   scrolled with the window to keep GPU-composited scrolling, subtle top specular rim,
   rounded corners (overflow:clip preserves sticky descendants), and tiered blur. */
.xp-window{box-sizing:border-box;display:flex;flex-direction:column;min-width:0;color:var(--xp-ink);border:1px solid var(--xp-aero-glass-border);border-radius:7px 7px 6px 6px;padding:0 6px 6px;background:var(--xp-dwm-reflect-0,none) 0 0/802px 604px repeat,linear-gradient(180deg,rgba(255,255,255,0.22) 0%,rgba(255,255,255,0.04) 12px,transparent 20px),var(--xp-aero-glass);box-shadow:inset 0 0 0 1px var(--xp-aero-glass-inner),0 6px 20px rgba(0,0,0,0.32),0 1px 4px rgba(0,0,0,0.22);overflow:clip}
html[data-atelier-brightness=dark] .xp-window{background:var(--xp-dwm-reflect-0,none) 0 0/802px 604px repeat,linear-gradient(180deg,rgba(255,255,255,0.14) 0%,rgba(255,255,255,0.02) 12px,transparent 20px),var(--xp-aero-glass)}
.xp-window[data-inactive]{background:var(--xp-dwm-reflect-0,none) 0 0/802px 604px repeat,linear-gradient(180deg,rgba(255,255,255,0.12) 0%,transparent 16px),var(--xp-aero-glass-inactive);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.28),0 3px 10px rgba(0,0,0,0.18)}
.xp-window>:not(.xp-caption){border-left:1px solid var(--xp-aero-glass-border);border-right:1px solid var(--xp-aero-glass-border)}
.xp-window>.xp-caption+:not(.xp-caption){border-top:1px solid var(--xp-aero-glass-border)}
.xp-window>:last-child:not(.xp-caption){border-bottom:1px solid var(--xp-aero-glass-border);border-radius:0 0 2px 2px}
${glassOn} :is(${floatingGlass}){backdrop-filter:blur(12px) saturate(1.25);-webkit-backdrop-filter:blur(12px) saturate(1.25)}

/* Caption bar & seamless joined Win7 DWMWindow 3-button cluster + solo button variants */
.xp-caption{position:relative;box-sizing:border-box;flex:none;display:flex;align-items:center;gap:5px;min-height:28px;margin:0 -6px;padding:0 6px 1px 8px;color:var(--xp-caption-ink);background:transparent;user-select:none}
.xp-window[data-inactive]>.xp-caption{color:var(--xp-inactive-caption-ink)}
.xp-caption :is(h1,h2,.xp-caption-title){flex:1;min-width:0;margin:0;padding:2px 0;font:normal var(--xp-caption-size)/18px var(--xp-caption-font);color:inherit;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:var(--xp-aero-glass-glow)}
.xp-caption img{flex:none;width:16px;height:16px;object-fit:contain;filter:drop-shadow(0 1px 1px rgba(0,0,0,0.35))}
.xp-caption .luna-caption-actions{gap:0!important;align-self:flex-start;margin:0}
.xp-caption-button{position:relative;flex:none;align-self:flex-start;margin:0;width:var(--xp-dwm-min-w,29px);height:var(--xp-dwm-min-h,20px);padding:0;border:0;border-radius:0;background:center/100% 100% no-repeat;box-shadow:none;cursor:default}
.xp-caption-button+.xp-caption-button{margin-left:0}
.xp-caption>.xp-caption-button+.xp-caption-button{margin-left:-5px}
.xp-caption-button[data-kind=minimize]{background-image:var(--xp-dwm-min-0,${glyphMin})}
.xp-caption-button[data-kind=minimize]:hover{z-index:2;background-image:var(--xp-dwm-min-1,${glyphMin})}
.xp-caption-button[data-kind=minimize]:active{background-image:var(--xp-dwm-min-2,${glyphMin})}
.xp-window[data-inactive] .xp-caption-button[data-kind=minimize]{background-image:var(--xp-dwm-min-3,${glyphMin})}
.xp-window[data-inactive] .xp-caption-button[data-kind=minimize]:hover{background-image:var(--xp-dwm-min-1,${glyphMin})}
.xp-caption-button[data-kind=minimize]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)){background-image:var(--xp-dwm-min-solo-0,${glyphMin})}
.xp-caption-button[data-kind=minimize]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)):hover{background-image:var(--xp-dwm-min-solo-1,${glyphMin})}
.xp-caption-button[data-kind=minimize]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)):active{background-image:var(--xp-dwm-min-solo-2,${glyphMin})}
.xp-window[data-inactive] .xp-caption-button[data-kind=minimize]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)){background-image:var(--xp-dwm-min-solo-3,${glyphMin})}
.xp-window[data-inactive] .xp-caption-button[data-kind=minimize]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)):hover{background-image:var(--xp-dwm-min-solo-1,${glyphMin})}
.xp-caption-button[data-kind=maximize]{background-image:var(--xp-dwm-max-0,${glyphMax})}
.xp-caption-button[data-kind=maximize]:hover{z-index:2;background-image:var(--xp-dwm-max-1,${glyphMax})}
.xp-caption-button[data-kind=maximize]:active{background-image:var(--xp-dwm-max-2,${glyphMax})}
.xp-window[data-inactive] .xp-caption-button[data-kind=maximize]{background-image:var(--xp-dwm-max-3,${glyphMax})}
.xp-window[data-inactive] .xp-caption-button[data-kind=maximize]:hover{background-image:var(--xp-dwm-max-1,${glyphMax})}
.xp-caption-button[data-kind=maximize]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)){background-image:var(--xp-dwm-max-solo-0,${glyphMax})}
.xp-caption-button[data-kind=maximize]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)):hover{background-image:var(--xp-dwm-max-solo-1,${glyphMax})}
.xp-caption-button[data-kind=maximize]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)):active{background-image:var(--xp-dwm-max-solo-2,${glyphMax})}
.xp-window[data-inactive] .xp-caption-button[data-kind=maximize]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)){background-image:var(--xp-dwm-max-solo-3,${glyphMax})}
.xp-window[data-inactive] .xp-caption-button[data-kind=maximize]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)):hover{background-image:var(--xp-dwm-max-solo-1,${glyphMax})}
.xp-caption-button[data-kind=restore]{background-image:var(--xp-dwm-restore-0,${glyphRestore})}
.xp-caption-button[data-kind=restore]:not(.xp-caption-button+.xp-caption-button):has(+.xp-caption-button:not([hidden])){border-bottom-left-radius:5px;overflow:hidden}
.xp-caption-button[data-kind=restore]:hover{z-index:2;background-image:var(--xp-dwm-restore-1,${glyphRestore})}
.xp-caption-button[data-kind=restore]:active{background-image:var(--xp-dwm-restore-2,${glyphRestore})}
.xp-window[data-inactive] .xp-caption-button[data-kind=restore]{background-image:var(--xp-dwm-restore-3,${glyphRestore})}
.xp-window[data-inactive] .xp-caption-button[data-kind=restore]:hover{background-image:var(--xp-dwm-restore-1,${glyphRestore})}
.xp-caption-button[data-kind=restore]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)){background-image:var(--xp-dwm-restore-solo-0,${glyphRestore})}
.xp-caption-button[data-kind=restore]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)):hover{background-image:var(--xp-dwm-restore-solo-1,${glyphRestore})}
.xp-caption-button[data-kind=restore]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)):active{background-image:var(--xp-dwm-restore-solo-2,${glyphRestore})}
.xp-window[data-inactive] .xp-caption-button[data-kind=restore]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)){background-image:var(--xp-dwm-restore-solo-3,${glyphRestore})}
.xp-window[data-inactive] .xp-caption-button[data-kind=restore]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)):hover{background-image:var(--xp-dwm-restore-solo-1,${glyphRestore})}
.xp-caption-button[data-kind=close]{width:var(--xp-dwm-close-w,49px);height:var(--xp-dwm-close-h,20px);background-image:var(--xp-dwm-close-0,${glyphClose})}
.xp-caption-button[data-kind=close]:hover{z-index:2;background-image:var(--xp-dwm-close-1,${glyphClose})}
.xp-caption-button[data-kind=close]:active{background-image:var(--xp-dwm-close-2,${glyphClose})}
.xp-window[data-inactive] .xp-caption-button[data-kind=close]{background-image:var(--xp-dwm-close-3,${glyphClose})}
.xp-window[data-inactive] .xp-caption-button[data-kind=close]:hover{background-image:var(--xp-dwm-close-1,${glyphClose})}
.xp-caption-button[data-kind=close]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)){background-image:var(--xp-dwm-close-solo-0,${glyphClose})}
.xp-caption-button[data-kind=close]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)):hover{background-image:var(--xp-dwm-close-solo-1,${glyphClose})}
.xp-caption-button[data-kind=close]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)):active{background-image:var(--xp-dwm-close-solo-2,${glyphClose})}
.xp-window[data-inactive] .xp-caption-button[data-kind=close]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)){background-image:var(--xp-dwm-close-solo-3,${glyphClose})}
.xp-window[data-inactive] .xp-caption-button[data-kind=close]:not(.xp-caption-button+.xp-caption-button):not(:has(+.xp-caption-button)):hover{background-image:var(--xp-dwm-close-solo-1,${glyphClose})}

/* Toolbars (genuine aero.msstyles Toolbar.Button 9-slice with CSS fallback) */
.xp-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:2px;padding:3px 5px;background:var(--xp-aero-bar-bg);border-bottom:1px solid var(--xp-line);box-shadow:inset 0 1px 0 var(--xp-light3d)}
.xp-tool{${xpFont};color:var(--xp-ink);display:inline-flex;align-items:center;gap:4px;min-height:23px;padding:2px 8px;margin:0;border:1px solid transparent;border-radius:3px;background:transparent;border-image-source:none;border-image-slice:var(--xp-tool-slice,0) fill;border-image-width:var(--xp-tool-edge,0);border-image-repeat:stretch;box-shadow:none;cursor:default;white-space:nowrap;transition:background-color .15s ease,border-color .15s ease,box-shadow .15s ease}
.xp-tool:hover{border-color:var(--xp-aero-live-border,var(--xp-aero-nav-pill-border));background:var(--xp-aero-live-bg,var(--xp-aero-nav-hover));border-image-source:var(--xp-tool-1,none);box-shadow:var(--xp-aero-live-shadow,inset 0 1px 0 rgba(255,255,255,0.65))}
.xp-tool:active{border-color:var(--xp-aero-live-border,var(--xp-aero-btn-hover-border));background:var(--xp-aero-live-bg,var(--xp-aero-nav-selected));border-image-source:var(--xp-tool-2,none);box-shadow:var(--xp-aero-live-shadow,inset 0 1px 2px rgba(0,30,60,0.22))}
.xp-tool[aria-pressed=true]{border-color:var(--xp-pressed-border);background:var(--xp-pressed-bg);color:var(--xp-pressed-ink);border-image-source:none;box-shadow:inset 0 1px 2px rgba(0,0,0,0.24),inset 0 0 0 1px rgba(255,255,255,0.14)}
.xp-tool[aria-pressed=true]:hover{border-color:var(--xp-pressed-border);background:var(--xp-pressed-bg);color:var(--xp-pressed-ink);border-image-source:none;filter:brightness(1.06)}
.xp-tool:disabled{color:var(--xp-graytext);border-color:transparent;background:none;border-image-source:none}
.xp-tool:disabled img{opacity:.55}
.xp-tool-separator{flex:none;align-self:stretch;width:0;margin:3px 4px;border-left:1px solid var(--xp-line);border-right:1px solid var(--xp-light3d)}

/* Tabs (genuine aero.msstyles Tab.TabItem & Tab.Pane 9-slice with CSS fallback) */
.xp-tabs{display:flex;align-items:flex-end;flex-wrap:wrap;gap:2px;padding:3px 3px 0;position:relative;z-index:1;margin-bottom:-1px}
.xp-tab{${xpFont};color:var(--xp-ink);position:relative;top:0;display:inline-flex;align-items:center;gap:4px;min-height:22px;padding:2px 10px 3px;margin:0;border:1px solid var(--xp-aero-live-border,var(--xp-aero-btn-border));border-bottom:1px solid var(--xp-aero-live-border,var(--xp-edge));border-radius:3px 3px 0 0;background:var(--xp-aero-live-bg,var(--xp-aero-btn-bg));border-image-source:var(--xp-tab-0,none);border-image-slice:var(--xp-tab-slice,0) fill;border-image-width:var(--xp-tab-edge,0);border-image-repeat:stretch;box-shadow:var(--xp-aero-live-shadow,inset 0 1px 0 var(--xp-aero-btn-inner));cursor:default;white-space:nowrap}
.xp-tab:hover{background:var(--xp-aero-live-bg,var(--xp-aero-btn-hover));border-color:var(--xp-aero-live-border,var(--xp-aero-btn-hover-border));border-image-source:var(--xp-tab-1,none)}
.xp-tab:is([aria-selected=true],[aria-current=page]){top:-1px;z-index:2;color:var(--xp-pressed-ink);background:var(--xp-aero-live-bg,var(--xp-window));border-color:var(--xp-aero-live-border,var(--xp-edge));border-bottom-color:var(--xp-aero-live-border,var(--xp-window));border-image-source:var(--xp-tab-2,none);box-shadow:0 1px 0 var(--xp-window)}
html[data-atelier-skin=aero][data-atelier-brightness=dark] .xp-tab:is([aria-selected=true],[aria-current=page]){background:var(--xp-window);border-color:var(--xp-edge);border-bottom-color:var(--xp-window);border-image-source:none;box-shadow:inset 0 2px 0 var(--xp-tab-active-bar),0 1px 0 var(--xp-window)}
.xp-tabpanel{position:relative;background:var(--xp-aero-live-bg,var(--xp-window));border:1px solid var(--xp-aero-live-border,var(--xp-edge));border-radius:0 3px 3px 3px;border-image-source:var(--xp-tab-pane-0,none);border-image-slice:var(--xp-tab-pane-slice,0) fill;border-image-width:var(--xp-tab-pane-edge,0);border-image-repeat:stretch}
.xp-window>.xp-tabpanel{border-image:none;border-top:1px solid var(--xp-edge);border-left:1px solid var(--xp-aero-glass-border);border-right:1px solid var(--xp-aero-glass-border);border-bottom:0;border-radius:0}

/* Status bar & genuine aero.msstyles Progress.Bar / Progress.Fill with sheen */
.xp-status{display:flex;align-items:stretch;gap:3px;flex:none;min-height:23px;padding:2px 5px;background:var(--xp-aero-bar-bg);border-top:1px solid var(--xp-line);color:var(--xp-ink)}
.xp-status-pane{flex:1;min-width:0;display:flex;align-items:center;padding:0 5px;border-right:1px solid var(--xp-line);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.xp-status-pane:last-child{border-right:0}
.xp-status-pane:empty{visibility:hidden}
.xp-progress{position:relative;box-sizing:border-box;overflow:hidden;flex:none;width:120px;height:15px;border-radius:2px;background:var(--xp-aero-live-bg,linear-gradient(180deg,#d8dde4,#edf0f5 50%,#e2e6ec));border:1px solid var(--xp-aero-live-border,var(--xp-aero-btn-border));border-image-source:var(--xp-progress-track-0,none);border-image-slice:var(--xp-progress-track-slice,0) fill;border-image-width:var(--xp-progress-track-edge,0);border-image-repeat:stretch;box-shadow:var(--xp-aero-live-shadow,inset 0 1px 2px rgba(0,0,0,0.16))}
html[data-atelier-brightness=dark] .xp-progress{background:var(--xp-aero-live-bg,linear-gradient(180deg,#1b1f27,#262c36))}
.xp-progress>i{position:absolute;top:1px;bottom:1px;left:1px;width:calc((100% - 2px) * var(--value,0));border-radius:1px;background:var(--xp-aero-live-bg,linear-gradient(180deg,#8bf098 0%,#28d444 48%,#06b025 50%,#1cd43b 100%));border:0 solid transparent;border-image-source:var(--xp-progress-chunk-0,none);border-image-slice:var(--xp-progress-chunk-slice,0) fill;border-image-width:var(--xp-progress-chunk-edge,0);border-image-repeat:stretch;overflow:hidden}
.xp-progress>i::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.52) 50%,transparent 100%);width:48px;animation:aero-sheen 2.2s linear infinite}
.xp-progress[data-marquee]>i{width:42%;animation:aero-marquee 1.6s ease-in-out infinite}
@keyframes aero-sheen{from{transform:translateX(-56px)}to{transform:translateX(160px)}}
@keyframes aero-marquee{0%{left:-44%}100%{left:104%}}

/* GroupBox (genuine aero.msstyles Button.GroupBox 9-slice with CSS fallback) */
.xp-groupbox{position:relative;margin:11px 0 0;padding:12px 10px 10px;border:1px solid var(--xp-aero-live-border,var(--xp-line));border-radius:4px;border-image-source:var(--xp-group-box-0,none);border-image-slice:var(--xp-group-box-slice,0);border-image-width:var(--xp-group-box-edge,0);border-image-repeat:stretch;background:transparent}
.xp-groupbox>:is(legend,h3,.xp-groupbox-title):first-child{position:absolute;top:calc(var(--xp-line) / -2);left:8px;margin:0;padding:0 4px;background:var(--xp-face);color:var(--xp-group-text);font-weight:normal}

/* Win7 Explorer Navigation Pane (transforms XP's blue Task Pane cleanly) */
.xp-taskpane{box-sizing:border-box;display:flex;flex-direction:column;gap:10px;padding:10px 8px;overflow:auto;background:var(--xp-aero-nav-bg);border-right:1px solid var(--xp-aero-nav-border)}
.xp-task-group{display:flex;flex-direction:column;gap:2px}
.xp-task-head{${xpFont};font-weight:600;box-sizing:border-box;width:100%;display:flex;align-items:center;justify-content:space-between;gap:4px;min-height:24px;padding:2px 8px;margin:0;color:var(--xp-task-text);border:1px solid transparent;border-radius:3px;background:transparent;cursor:default;text-align:left;transition:background-color .15s ease,border-color .15s ease}
.xp-task-head::after{content:"\u25BE";font-size:11px;opacity:.65}
.xp-task-group[data-collapsed] .xp-task-head::after{content:"\u25B8"}
.xp-task-head:hover{background:var(--xp-aero-nav-hover);border-color:var(--xp-aero-nav-pill-border)}
.xp-task-body{display:flex;flex-direction:column;gap:2px;padding:2px 0 4px 4px;color:var(--xp-ink);background:transparent;border:0}
.xp-task-group[data-collapsed] .xp-task-body{display:none}
.xp-task-link{${xpFont};display:flex;align-items:center;gap:7px;width:100%;padding:4px 8px;margin:0;border:1px solid transparent;border-radius:3px;background:transparent;color:var(--xp-ink);text-align:left;cursor:pointer;text-decoration:none;transition:background-color .15s ease,border-color .15s ease}
.xp-task-link:hover{text-decoration:none;background:var(--xp-aero-nav-hover);border-color:var(--xp-aero-nav-pill-border);color:var(--xp-ink)}
.xp-task-link[aria-current=page]{color:var(--xp-pressed-ink);background:var(--xp-aero-nav-selected);border-color:var(--xp-aero-btn-hover-border);box-shadow:inset 0 1px 0 rgba(255,255,255,0.45)}
.xp-task-link img{width:16px;height:16px;flex:none}

/* Menus & Tooltips */
.xp-menu{box-sizing:border-box;padding:3px;background:var(--xp-face);color:var(--xp-ink);border:1px solid var(--xp-edge);border-radius:3px;box-shadow:0 4px 14px rgba(0,0,0,0.28),inset 0 0 0 1px var(--xp-light3d)}
.xp-menu-item{${xpFont};display:flex;align-items:center;gap:6px;width:100%;min-height:23px;padding:2px 18px 2px 6px;margin:0;border:1px solid transparent;border-radius:2px;background:transparent;color:inherit;text-align:left;cursor:default;transition:background-color .12s ease,border-color .12s ease}
.xp-menu-item:is(:hover,:focus){background:var(--xp-aero-nav-selected);border-color:var(--xp-aero-nav-pill-border);color:var(--xp-ink);outline:none}
.xp-menu-separator{height:0;margin:3px 2px;border-top:1px solid var(--xp-line);border-bottom:1px solid var(--xp-light3d)}
.xp-tooltip{position:fixed;z-index:2147483647;box-sizing:border-box;max-width:min(420px,calc(100vw - 16px));padding:3px 7px 4px;${xpFont};color:var(--xp-info-ink);background:linear-gradient(180deg,var(--xp-info),var(--xp-aero-surface-bot));border:1px solid var(--xp-edge);border-radius:3px;box-shadow:0 3px 9px rgba(0,0,0,0.24);white-space:pre-wrap;overflow-wrap:anywhere;pointer-events:none}

/* Dual-DPI image rendering: integer DPRs (100% / 200%) keep crisp pixel-locked Win7 sprites;
   fractional DPRs (125% / 150% / 175%) switch every UI control & icon to smooth scaling. */
html[data-atelier-skin=aero][data-atelier-dpi-mode=integer] :is(${ui2} img,.xp-button,.luna-button,.lf-button,.luna-history button,.atelier-control,.xp-check,${ui2} input[type=checkbox],.xp-radio,${ui2} input[type=radio],.xp-caption-button,.xp-tool,.xp-tab,.xp-tabpanel,.xp-progress,.xp-progress>i,.xp-groupbox){image-rendering:pixelated}
html[data-atelier-skin=aero][data-atelier-dpi-mode=fractional] :is(${ui2} img,#bili-atelier-blocker-panel .luna-radio,.acm-where,.afp-caption-icon img,.alf-publish-fold,.alf-quick-top img,.vl-lv-col,.bpx-player-dm-switch,.bpx-player-dm-setting,.bpx-player-mode-selection-row .selection-span::before){image-rendering:auto}
html[data-atelier-skin=aero][data-atelier-dpi-mode=fractional] .afp-face>img.afp-pixel{object-fit:contain;image-rendering:auto}
html[data-atelier-skin=aero] .atelier-ip-qr-img{image-rendering:pixelated}

/* Atelier appearance preview backdrop in Aero mode */
html[data-atelier-skin=aero] #bili-atelier-blocker-panel .atelier-appearance-preview{background:radial-gradient(ellipse at 22% 85%,#1e6fd9 0%,#2892e8 35%,#79c6f5 72%,#d6effc 100%);border:1px solid var(--xp-edge);border-radius:4px;box-shadow:inset 0 1px 4px rgba(0,0,0,0.2)}
html[data-atelier-skin=aero][data-atelier-brightness=dark] #bili-atelier-blocker-panel .atelier-appearance-preview{background:radial-gradient(ellipse at 24% 85%,#0b2847 0%,#123e68 38%,#1b2c42 75%,#0d131d 100%)}
html[data-atelier-skin=aero][data-atelier-glass=on] #bili-atelier-blocker-panel .atelier-appearance-preview :is(.preview-inactive,.preview-active,.preview-message){backdrop-filter:blur(8px) saturate(1.2);-webkit-backdrop-filter:blur(8px) saturate(1.2)}
html[data-atelier-skin=aero] #bili-atelier-blocker-panel .luna-address{border-radius:2px}
html[data-atelier-skin=aero] #bili-atelier-blocker-panel .luna-content{border-radius:3px}
html[data-atelier-skin=aero] #bili-atelier-blocker-panel .atelier-skin-option{border:1px solid var(--xp-aero-btn-border);border-radius:4px;background:var(--xp-aero-btn-bg);color:var(--xp-ink);box-shadow:inset 0 1px 0 var(--xp-aero-btn-inner);transition:background-color .15s ease,border-color .15s ease,box-shadow .15s ease}
html[data-atelier-skin=aero] #bili-atelier-blocker-panel .atelier-skin-option:hover{background:var(--xp-aero-nav-hover);border-color:var(--xp-aero-btn-hover-border)}
html[data-atelier-skin=aero] #bili-atelier-blocker-panel .atelier-skin-option[aria-checked=true]{background:var(--xp-aero-nav-selected);color:var(--xp-ink);border-color:var(--xp-aero-btn-hover-border);box-shadow:inset 0 1px 0 rgba(255,255,255,0.45),0 0 0 1px color-mix(in srgb,var(--xp-highlight) 35%,transparent)}
html[data-atelier-skin=aero] #bili-atelier-blocker-panel .atelier-skin-option[data-skin=xp] .atelier-skin-option-icon{image-rendering:pixelated}
html[data-atelier-skin=aero] #atelier-launcher .atelier-quick-menu h2{border-radius:2px;background:var(--xp-aero-glass);color:var(--xp-caption-ink);text-shadow:var(--xp-aero-glass-glow)}
html[data-atelier-skin=aero] #atelier-launcher img[data-atelier-fixed-skin=xp]{image-rendering:pixelated}
html[data-atelier-skin=aero] .adc-card:has(.btnIsView){background:var(--xp-aero-glass-inactive);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.2),0 2px 8px rgba(0,0,0,0.14)}
html[data-atelier-skin=aero] .adc-card:has(.btnIsView)>.xp-caption{color:var(--xp-inactive-caption-ink)}
`;
var aeroControlCss = `.xp-text{position:relative;filter:none}
${aeroButtonCss(".atelier-control", true)}
.atelier-control[data-confirm-block=true]{color:var(--xp-danger)!important;border-color:var(--xp-danger)!important}
.btnView.atelier-control,.bili-blocker-inline-action.atelier-control{width:auto!important;min-width:40px;height:auto!important;min-height:21px;padding:1px 7px!important;line-height:var(--xp-line)!important}
.bili-blocker-inline-action.atelier-control{min-width:52px}
.bili-blocker-home-video-action.atelier-control,.bili-blocker-home-live-action.atelier-control,.bili-blocker-space-profile-action.atelier-control,.vl-up-block.atelier-control{min-width:58px}`;
var aeroDriver = {
  id: "aero",
  usesCrispText: false,
  supportsPixelScale: false,
  componentCss: aeroComponentCss,
  controlCss: aeroControlCss,
  fontCss: () => aeroFontCss(),
  tokens: (scheme, dark, glass) => aeroTokens(scheme, dark, glass),
  imageVars: (scheme, dark, dpr) => {
    primeAeroIcons();
    return aeroImageVars(scheme, dark, dpr);
  }
};
registerSkinDriver(aeroDriver);
var xpScheme = (scheme) => isLunaScheme(scheme) ? scheme : "blue";
var xpDriver = {
  id: "xp",
  usesCrispText: true,
  supportsPixelScale: true,
  componentCss: xpComponentCss,
  controlCss: xpControlCss,
  fontCss: (dpr) => xpFontCss(dpr),
  tokens: (scheme, dark) => lunaTokens(xpScheme(scheme), dark),
  imageVars: (scheme, dark, dpr) => lunaImageVars(xpScheme(scheme), dark, dpr)
};
registerSkinDriver(xpDriver);
var key3 = "BiliAtelier_UI";
var appearanceChanged = "atelier-appearance-changed";
var defaultLauncherPos = { edge: "right", y: 0.72 };
function readUiPreferences() {
  const stored = typeof GM_getValue === "function" ? GM_getValue(key3, {}) : {};
  return {
    skin: isSkinId(stored?.skin) ? stored.skin : "xp",
    theme: ["page", "light", "dark"].includes(stored?.theme) ? stored.theme : "page",
    // Olive used to be the only scheme, never a choice; everyone starts on XP's default blue.
    scheme: isLunaScheme(stored?.scheme) ? stored.scheme : "blue",
    aeroScheme: isAeroScheme(stored?.aeroScheme) ? stored.aeroScheme : "sky",
    aeroGlass: stored?.aeroGlass !== false,
    edge: stored?.edge === "left" ? "left" : "right",
    y: Number.isFinite(stored?.y) ? Math.max(0, Math.min(1, stored.y)) : defaultLauncherPos.y,
    aeroEdge: stored?.aeroEdge === "left" ? "left" : "right",
    aeroY: Number.isFinite(stored?.aeroY) ? Math.max(0, Math.min(1, stored.aeroY)) : defaultLauncherPos.y,
    // " · 本地隐藏 N" after reply counts; this browser only, on unless turned off.
    hiddenCount: stored?.hiddenCount !== false
  };
}
function readLauncherPos(skin) {
  const prefs = readUiPreferences();
  const target = skin ?? prefs.skin;
  return target === "aero" ? { edge: prefs.aeroEdge, y: prefs.aeroY } : { edge: prefs.edge, y: prefs.y };
}
function saveLauncherPos(pos, skin) {
  const target = skin ?? readUiPreferences().skin;
  saveUiPreferences(target === "aero" ? { aeroEdge: pos.edge, aeroY: pos.y } : { edge: pos.edge, y: pos.y });
}
function saveUiPreferences(change) {
  if (typeof GM_setValue === "function") GM_setValue(key3, { ...readUiPreferences(), ...change });
  window.dispatchEvent(new Event(appearanceChanged));
}
var relayUiPreferences = () => relayRemoteChanges(key3, appearanceChanged);
function pageIsDark() {
  if (/(?:^|;\s*)DedeUserID=\d+/.test(document.cookie)) {
    const cookieTheme = document.cookie.match(/(?:^|;\s*)theme_style=(dark|light)(?:;|$)/)?.[1];
    if (cookieTheme === "dark") return true;
    if (cookieTheme === "light") return false;
  }
  for (const node of [document.documentElement, document.body]) {
    if (!node) continue;
    const theme2 = `${node.className} ${node.getAttribute("data-theme") || ""} ${node.getAttribute("theme") || ""}`;
    if (/(?:^|[\s_-])(?:dark|night)(?:$|[\s_-])/i.test(theme2)) return true;
    if (/(?:^|[\s_-])light(?:$|[\s_-])/i.test(theme2)) return false;
  }
  for (const node of [document.body, document.documentElement]) {
    if (!node) continue;
    const components = getComputedStyle(node).backgroundColor.match(/[\d.]+/g)?.map(Number);
    if (components?.length >= 3 && (components.length < 4 || components[3] > 0.5))
      return components[0] * 0.2126 + components[1] * 0.7152 + components[2] * 0.0722 < 128;
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}
var sharedControlCss = xpDriver.controlCss;
function currentControlCss() {
  return resolveSkinDriver(readUiPreferences().skin).controlCss;
}
function appearanceState() {
  const { skin, theme: theme2, scheme, aeroScheme, aeroGlass } = readUiPreferences();
  const driver2 = resolveSkinDriver(skin);
  return {
    skin: driver2.id,
    scheme,
    aeroScheme,
    activeScheme: driver2.id === "aero" ? aeroScheme : scheme,
    glass: driver2.id === "aero" && aeroGlass,
    dark: theme2 === "dark" || theme2 === "page" && pageIsDark(),
    dpr: window.devicePixelRatio || 1
  };
}
var started2 = false;
var appearanceRender = Promise.resolve();
var waitForAppearanceReady = () => appearanceRender;
function ensureAppearance() {
  if (started2) return;
  started2 = true;
  const styles = ["atelier-appearance", "atelier-fonts", "atelier-controls"].map((id) => {
    const style = document.createElement("style");
    style.id = id;
    return style;
  });
  const [theme2, fonts, controls] = styles;
  (document.head || document.documentElement).append(...styles);
  let current = "", appliedSkin = "", fontKey = "", appliedDpiMode = "";
  const update = () => {
    const { skin, activeScheme, glass, dark, dpr } = appearanceState();
    const driver2 = resolveSkinDriver(skin);
    setActiveSkinDriver(driver2);
    const dpiMode = dpiModeFor(dpr);
    const { scale: scale2, zoom } = driver2.supportsPixelScale ? currentPixelScale() : { scale: null, zoom: 1 };
    const key4 = `${driver2.id}|${activeScheme}|${glass}|${dark}|${dpr}|${scale2}`;
    if (key4 === current) {
      syncZoom();
      return;
    }
    current = key4;
    document.documentElement.dataset.atelierSkin = driver2.id;
    document.documentElement.dataset.atelierBrightness = dark ? "dark" : "light";
    document.documentElement.dataset.atelierGlass = glass ? "on" : "off";
    document.documentElement.dataset.atelierDpiMode = dpiMode;
    if (dpiMode !== appliedDpiMode) {
      appliedDpiMode = dpiMode;
      window.dispatchEvent(new Event(dpiModeChanged));
    }
    if (driver2.id !== appliedSkin) {
      appliedSkin = driver2.id;
      setZoomedCss(controls, `${driver2.componentCss}
${driver2.controlCss}`);
    }
    if (driver2.usesCrispText) ensureCrispFilter(document);
    const font = driver2.fontCss(dpr), drawn = scale2 ? driver2.fontCss(scale2) : null;
    const nextFontKey = `${driver2.id}|${dpr}`;
    if (fontKey !== nextFontKey) {
      fonts.textContent = font.faces;
      fontKey = nextFontKey;
    }
    const tokens = driver2.tokens(activeScheme, dark, glass);
    const aliases2 = {
      surface: "var(--xp-window)",
      panel: "var(--xp-face)",
      field: "var(--xp-window)",
      ink: "var(--xp-ink)",
      muted: "var(--xp-muted)",
      edge: "var(--xp-line)",
      highlight: "var(--xp-light3d)",
      shadow: "var(--xp-shadow3d)",
      accent: "var(--xp-caption)",
      selected: "color-mix(in srgb,var(--xp-highlight) 24%,var(--xp-window))",
      hover: "color-mix(in srgb,var(--xp-highlight) 9%,var(--xp-window))",
      button: "var(--xp-face)",
      danger: "var(--xp-danger)",
      caption: "var(--xp-caption)",
      dark: String(Number(dark))
    };
    const base = `${Object.entries(tokens).map(([name, value2]) => `--xp-${name.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase())}:${value2}`).join(";")};${Object.entries(aliases2).map(([name, value2]) => `--atelier-${name}:${value2}`).join(";")};${font.vars};--atelier-zoom:${+zoom.toFixed(6)};color-scheme:${dark ? "dark" : "light"}`;
    const sheet = (images2 = "", drawnImages = "") => `:root{${base}${images2 && ";" + images2}}` + (drawn ? `
${fullScreenPlayerScope}{--atelier-zoom:1}
${zoomedScope}{${drawn.vars};--atelier-zoom:${+zoom.toFixed(6)}${drawnImages && ";" + drawnImages}}
${unzoomedScope}{${font.vars};--atelier-zoom:1${images2 && ";" + images2}}
${zoomCss(zoom)}` : "");
    theme2.textContent = sheet();
    appearanceRender = Promise.all([driver2.imageVars(activeScheme, dark, dpr), scale2 ? driver2.imageVars(activeScheme, dark, scale2) : ""]).then(([images2, drawnImages]) => {
      if (current === key4 && (images2 || drawnImages)) theme2.textContent = sheet(images2, drawnImages);
    }).catch(() => {
    });
    watchScale(dpr);
    syncZoom();
  };
  let scale;
  const watchScale = (dpr) => {
    scale?.removeEventListener("change", update);
    scale = window.matchMedia?.(`(resolution: ${dpr}dppx)`);
    scale?.addEventListener("change", update);
  };
  const observer = new MutationObserver(update);
  for (const root of [document.documentElement, document.body]) if (root) observer.observe(root, { attributes: true, attributeFilter: ["class", "style", "data-theme", "theme"] });
  document.addEventListener("DOMContentLoaded", () => {
    if (document.body) observer.observe(document.body, { attributes: true, attributeFilter: ["class", "style", "data-theme", "theme"] });
    update();
  }, { once: true });
  window.addEventListener(appearanceChanged, update);
  window.addEventListener(pixelScaleChanged, update);
  window.matchMedia?.("(prefers-color-scheme: dark)").addEventListener("change", update);
  document.addEventListener("biliThemeChange", update);
  update();
}
var rootId = "bili-atelier-info-log";
var styleId = "bili-atelier-info-log-style";
var maxItems = 6;
function ensureInfoLogStyle() {
  ensureAppearance();
  if (document.getElementById(styleId)) {
    return;
  }
  const style = document.createElement("style");
  style.id = styleId;
  setZoomedCss(style, `
#${rootId} {
  position: fixed;
  top: 84px;
  right: 24px;
  z-index: 2147483640;
  width: min(360px, calc(100vw - 32px));
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  pointer-events: none;
  font: var(--xp-font-size)/var(--xp-line) var(--xp-font);
}
#${rootId} .bili-atelier-info-log-item {
  box-sizing: border-box;
  max-width: 100%;
  min-width: 180px;
  padding: 5px 8px 6px 10px;
  border: 1px solid var(--xp-ink);
  border-left: 4px solid var(--xp-highlight);
  background: var(--xp-info);
  color: var(--xp-info-ink);
  box-shadow: 2px 2px 2px #0005;
  opacity: 0;
  overflow: hidden;
  overflow-wrap: anywhere;
}
#${rootId} .bili-atelier-info-log-item.is-visible { opacity: 1; }
#${rootId} .bili-atelier-info-log-item.is-leaving { display: none; }
#${rootId} .bili-atelier-info-log-success { border-left-color: #3fb34f; }
#${rootId} .bili-atelier-info-log-warning { border-left-color: #f7b500; }
#${rootId} .bili-atelier-info-log-error { border-left-color: var(--xp-danger); }
`);
  (document.head || document.documentElement).appendChild(style);
}
function ensureInfoLogRoot() {
  if (!document.body) {
    return null;
  }
  ensureInfoLogStyle();
  let root = document.getElementById(rootId);
  if (!root) {
    root = document.createElement("div");
    root.id = rootId;
    root.setAttribute("data-bili-blocker-ui", "true");
    root.setAttribute("data-bili-atelier-ui", "info-log");
    root.setAttribute("role", "status");
    root.setAttribute("aria-live", "polite");
    document.body.appendChild(root);
  }
  return root;
}
function showInfoLog(message, tone = "info", durationMs = 3600) {
  const text = String(message || "").replace(/\s+/g, " ").trim();
  if (!text) {
    return;
  }
  const root = ensureInfoLogRoot();
  if (!root) {
    document.addEventListener("DOMContentLoaded", () => showInfoLog(text, tone, durationMs), { once: true });
    return;
  }
  const item = document.createElement("div");
  item.className = `bili-atelier-info-log-item bili-atelier-info-log-${tone}`;
  const label = item.appendChild(document.createElement("span"));
  label.className = "xp-text";
  label.textContent = text;
  root.prepend(item);
  item.style.maxHeight = `${Math.max(48, item.scrollHeight + 20)}px`;
  window.requestAnimationFrame(() => item.classList.add("is-visible"));
  while (root.children.length > maxItems) {
    root.lastElementChild?.remove();
  }
  window.setTimeout(() => {
    item.classList.add("is-leaving");
    window.setTimeout(() => item.remove(), 320);
  }, durationMs);
}
var catalog_default = {
  schema: "bili-atelier-xp-sounds",
  version: 1,
  defaultVolume: 0.55,
  source: {
    imageName: "xp sp3 official.iso",
    bytes: 630237184,
    volume: "GRTMPVOL_CN"
  },
  categories: [
    {
      id: "navigation",
      name: "\u5BFC\u822A\u4E0E\u7A97\u53E3",
      sample: "xpstart",
      defaultVolume: 1,
      defaultEnabled: true
    },
    {
      id: "controls",
      name: "\u6309\u94AE\u4E0E\u9009\u62E9",
      sample: "xpmenu",
      defaultVolume: 1,
      defaultEnabled: true
    }
  ],
  cues: {
    control: {
      sound: "xpmenu",
      category: "controls",
      priority: 10
    },
    navigate: {
      sound: "xpstart",
      category: "navigation",
      priority: 40
    },
    open: {
      sound: "xprestor",
      category: "navigation",
      priority: 40
    },
    close: {
      sound: "xpmin",
      category: "navigation",
      priority: 40
    },
    expand: {
      sound: "xprestor",
      category: "navigation",
      priority: 40
    },
    collapse: {
      sound: "xpmin",
      category: "navigation",
      priority: 40
    }
  },
  sounds: [
    {
      id: "xpmenu",
      file: "xpmenu.wav",
      name: "Windows XP \u83DC\u5355\u547D\u4EE4",
      previewOnly: false,
      durationMs: 31,
      channels: 1,
      sampleRate: 22050,
      bits: 16,
      peakDbFS: -20.6,
      rmsDbFS: -36.23,
      gain: 1,
      bytes: 1404,
      sha256: "da4fc6f8917b97725e6de85bb45b574c7895ec46672e6eb439a462cfd9940ac7",
      source: "I386/XPMENU.WA_",
      compressedSha256: "2c73d31fdd47a2f456b64682f568ab6362a7ce8f6a6b6d38cc0ee8132b59d8f5"
    },
    {
      id: "xpmin",
      file: "xpmin.wav",
      name: "Windows XP \u6700\u5C0F\u5316",
      previewOnly: false,
      durationMs: 511,
      channels: 1,
      sampleRate: 22050,
      bits: 16,
      peakDbFS: -24.38,
      rmsDbFS: -37.4,
      gain: 1,
      bytes: 22580,
      sha256: "974da6baee4187c37e514186b99691132988140cca95402589c6fdc1417e5926",
      source: "I386/XPMIN.WA_",
      compressedSha256: "37a5861aa70198e03c83ecdd5252e51d8a6be4cf13e241dda491e46bd4201de2"
    },
    {
      id: "xprestor",
      file: "xprestor.wav",
      name: "Windows XP \u8FD8\u539F",
      previewOnly: false,
      durationMs: 440,
      channels: 1,
      sampleRate: 22050,
      bits: 16,
      peakDbFS: -24.36,
      rmsDbFS: -37.68,
      gain: 1,
      bytes: 19458,
      sha256: "480dea5b1808dd67c5a5946e7a47e8e582d5cb1c7fdce4b037140157da0ecadf",
      source: "I386/XPRESTOR.WA_",
      compressedSha256: "bf362bfb0c53d25d64075f046d9406da9b071c688f066c1c9edfc38174dd231e"
    },
    {
      id: "xpstart",
      file: "xpstart.wav",
      name: "Windows XP \u5F00\u59CB",
      previewOnly: false,
      durationMs: 49,
      channels: 1,
      sampleRate: 22050,
      bits: 16,
      peakDbFS: -19.66,
      rmsDbFS: -36.72,
      gain: 0.96122,
      bytes: 2202,
      sha256: "d5712a8963eb3e1e181b25649ecff3080ede89c96350eb07e7d7cad429e959ea",
      source: "I386/XPSTART.WA_",
      compressedSha256: "501e2d3dd60d27514d2cf4e0349a360e5b09ce149427e8c9642dd665dc9add18"
    }
  ]
};
var xpmenu_default = readCachedResourceUrl("atelier_xpmenu_wav");
var xpmin_default = readCachedResourceUrl("atelier_xpmin_wav");
var xprestor_default = readCachedResourceUrl("atelier_xprestor_wav");
var xpstart_default = readCachedResourceUrl("atelier_xpstart_wav");
var win7nav_default = readCachedResourceUrl("atelier_win7nav_wav");
var aeroSoundClips = [
  { id: "win7nav", name: "Windows 7 \u5BFC\u822A\u5F00\u59CB", durationMs: 64, gain: 2.5106, offsetMs: 0, previewOnly: false }
];
var aeroSoundSources = { win7nav: win7nav_default };
var aeroControlScale = 0.65;
var aeroCueSounds = {
  control: { sound: "win7nav", scale: aeroControlScale },
  navigate: { sound: "win7nav" },
  open: { sound: "win7nav" },
  close: { sound: "win7nav" },
  expand: { sound: "win7nav" },
  collapse: { sound: "win7nav" }
};
var soundSources = {
  xpmenu: xpmenu_default,
  xpmin: xpmin_default,
  xprestor: xprestor_default,
  xpstart: xpstart_default,
  ...aeroSoundSources
};
var soundCategories = ["navigation", "controls"];
var volume = (value2, fallback2) => typeof value2 === "number" && Number.isFinite(value2) ? Math.max(0, Math.min(1, value2)) : fallback2;
function normalizeSoundPreferences(raw) {
  const value2 = raw;
  return {
    enabled: typeof value2?.enabled === "boolean" ? value2.enabled : true,
    volume: volume(value2?.volume, 0.55),
    categories: Object.fromEntries(soundCategories.map((category) => [category, {
      enabled: typeof value2?.categories?.[category]?.enabled === "boolean" ? value2.categories[category].enabled : true,
      volume: volume(value2?.categories?.[category]?.volume, 1)
    }]))
  };
}
var SoundEngine = class {
  constructor(transport2, preferences, allowed, now, defer) {
    this.transport = transport2;
    this.preferences = preferences;
    this.allowed = allowed;
    this.now = now;
    this.defer = defer;
    this.scheduled = false;
    this.lastId = "";
    this.lastAt = -Infinity;
  }
  request(request2, action, valid = () => true) {
    if (!soundCategories.includes(request2.category)) return;
    if (!valid() || !this.allowed() || request2.asset.previewOnly && !request2.preview) return;
    if (!this.pending || this.pending.action !== action || request2.priority >= this.pending.request.priority) this.pending = { request: request2, action, valid };
    if (!this.scheduled) {
      this.scheduled = true;
      this.defer(() => this.flush());
    }
  }
  stop() {
    this.pending = void 0;
    this.transport.stop();
  }
  flush() {
    this.scheduled = false;
    const pending = this.pending;
    this.pending = void 0;
    if (!pending || !pending.valid() || !this.allowed()) return;
    const { request: request2 } = pending, prefs = this.preferences(), category = prefs.categories[request2.category];
    if (!prefs.enabled || !category.enabled) return;
    const gain = prefs.volume * category.volume * request2.asset.gain;
    if (!(gain > 0) || !this.transport.ready(request2.asset.id)) return;
    const now = this.now();
    if (!request2.preview && now - this.lastAt < (this.lastId === request2.asset.id ? 180 : 55)) return;
    if (this.transport.playing()) this.transport.stop();
    if (this.transport.play(request2.asset.id, gain, request2.asset.offsetMs)) {
      this.lastAt = now;
      this.lastId = request2.asset.id;
    }
  }
};
var soundMediaPrefix = "AtelierSounds_media_";
var soundMediaLeaseMs = 15e4;
function activeMediaHeartbeat(raw, now) {
  const value2 = raw;
  return value2?.version === 1 && value2.playing === true && typeof value2.at === "number" && Number.isFinite(value2.at) && value2.at <= now + 5e3 && now - value2.at <= soundMediaLeaseMs;
}
var pulseKey = "AtelierSounds_mediaPulse";
function startSoundMediaMonitor(changed) {
  const key4 = soundMediaPrefix + crypto.randomUUID();
  const media = /* @__PURE__ */ new Set(), roots = /* @__PURE__ */ new WeakSet(), frames = /* @__PURE__ */ new WeakSet();
  let suspended = false, playing = false, published = false;
  const events = new AbortController();
  const observer = new MutationObserver((records) => {
    for (const record of records) for (const node of record.addedNodes) if (node.nodeType === 1) discover(node);
    update();
  });
  function signal() {
    GM_setValue(pulseKey, crypto.randomUUID());
  }
  function publish(force = false) {
    if (playing && !suspended) {
      if (force || !published) {
        GM_setValue(key4, { version: 1, at: Date.now(), playing: true });
        signal();
      }
      published = true;
    } else if (published) {
      GM_deleteValue(key4);
      published = false;
      signal();
    }
  }
  function track(node) {
    if (media.has(node)) return;
    media.add(node);
    for (const name of ["play", "playing", "pause", "ended", "emptied", "abort"]) node.addEventListener(name, update, { signal: events.signal });
  }
  function discover(root) {
    if (root instanceof HTMLMediaElement) track(root);
    if (root.shadowRoot) watch(root.shadowRoot);
    for (const node of root.querySelectorAll("video,audio")) track(node);
    for (const node of root.querySelectorAll("*")) if (node.shadowRoot) watch(node.shadowRoot);
    const foundFrames = [...root.querySelectorAll("iframe")];
    if (root.tagName === "IFRAME") foundFrames.unshift(root);
    for (const frame of foundFrames) {
      const read = () => {
        try {
          if (frame.contentDocument) watch(frame.contentDocument);
        } catch {
        }
      };
      if (!frames.has(frame)) {
        frames.add(frame);
        frame.addEventListener("load", read, { signal: events.signal });
      }
      read();
    }
  }
  function watch(root) {
    if (roots.has(root)) return;
    roots.add(root);
    observer.observe(root, { childList: true, subtree: true });
    root.addEventListener("play", (event) => {
      const target = event.target;
      if (target && (target.tagName === "VIDEO" || target.tagName === "AUDIO" || target instanceof HTMLMediaElement)) track(target);
      update();
    }, { capture: true, signal: events.signal });
    discover(root);
  }
  function update() {
    let next = false;
    for (const node of media) {
      let connected = node.isConnected;
      try {
        const frame = node.ownerDocument.defaultView?.frameElement;
        if (frame && !frame.isConnected) connected = false;
      } catch {
      }
      if (!connected) {
        media.delete(node);
        continue;
      }
      if (!node.paused && !node.ended) next = true;
    }
    const was = playing;
    playing = next;
    publish();
    if (was !== next) changed();
  }
  function blocked() {
    if (!suspended) update();
    if (playing && !suspended) return true;
    const now = Date.now();
    for (const other of GM_listValues()) {
      if (!other.startsWith(soundMediaPrefix) || other === key4) continue;
      if (activeMediaHeartbeat(GM_getValue(other), now)) return true;
    }
    return false;
  }
  watch(document);
  update();
  const heartbeat = window.setInterval(() => {
    if (!suspended) {
      discover(document);
      update();
      publish(true);
    }
  }, 1e4);
  if (typeof GM_addValueChangeListener === "function") GM_addValueChangeListener(pulseKey, (_, __, ___, remote) => {
    if (remote) changed();
  });
  window.addEventListener("pagehide", () => {
    suspended = true;
    publish();
    changed();
  }, { signal: events.signal });
  window.addEventListener("pageshow", () => {
    suspended = false;
    discover(document);
    update();
    publish(true);
  }, { signal: events.signal });
  for (const old of GM_listValues()) if (old.startsWith(soundMediaPrefix) && !activeMediaHeartbeat(GM_getValue(old), Date.now())) GM_deleteValue(old);
  return { blocked, dispose() {
    suspended = true;
    publish();
    events.abort();
    observer.disconnect();
    window.clearInterval(heartbeat);
  } };
}
var aliases = { folder: "navigate", open: "open", close: "close", minimize: "collapse", maximize: "expand", restore: "expand", menu: "control", select: "control", click: "control", start: "control", cancel: "control" };
var preferenceKey = "AtelierSounds_preferences";
var soundPreferencesChanged = "atelier-sound-preferences-changed";
var clips = new Map([
  ...catalog_default.sounds.map((asset) => [asset.id, asset]),
  ...aeroSoundClips.map((asset) => [asset.id, asset])
]);
var WebAudioTransport = class {
  constructor() {
    this.buffers = /* @__PURE__ */ new Map();
    this.loading = /* @__PURE__ */ new Set();
    this.failures = /* @__PURE__ */ new Map();
    this.supported = typeof window.AudioContext === "function";
  }
  /** Decodes every clip not decoded or on its way. A bad clip disables that
   * clip only; it is never replaced by a download. */
  prepare(decoder) {
    for (const [id, source] of Object.entries(soundSources)) {
      if (this.buffers.has(id) || this.loading.has(id)) continue;
      const scheme = /^(blob|data):/.exec(source)?.[1] ?? "";
      const fail = (stage) => (error) => {
        this.loading.delete(id);
        const { name, message } = error ?? {};
        const text = typeof message === "string" ? typeof name === "string" && name !== "Error" ? `${name}: ${message}` : message : String(error);
        this.failures.set(id, { stage, scheme, message: text });
      };
      const decode2 = (bytes) => decoder.decodeAudioData(bytes).then((buffer) => {
        this.loading.delete(id);
        this.failures.delete(id);
        this.buffers.set(id, buffer);
      }, fail("\u89E3\u7801"));
      this.loading.add(id);
      try {
        if (scheme === "blob") {
          void fetch(source).then((response) => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return response.arrayBuffer();
          }).then(decode2, fail("\u8BFB\u53D6"));
        } else if (scheme === "data") {
          const binary = atob(source.slice(source.indexOf(",") + 1));
          void decode2(Uint8Array.from(binary, (character) => character.charCodeAt(0)).buffer);
        } else fail("\u8BFB\u53D6")(new Error("Tampermonkey \u6CA1\u6709\u7ED9\u51FA\u8FD9\u4E2A\u8D44\u6E90"));
      } catch (error) {
        fail("\u8BFB\u53D6")(error);
      }
    }
  }
  preload() {
    try {
      if (typeof window.OfflineAudioContext === "function") this.prepare(new OfflineAudioContext(1, 1, 44100));
    } catch {
    }
  }
  unlock() {
    if (!this.supported) return;
    try {
      if (!this.context) {
        this.context = new AudioContext();
        this.prepare(this.context);
      }
      if (this.context.state !== "running") void this.context.resume().catch(() => {
      });
    } catch {
      this.supported = false;
    }
  }
  clips() {
    return { total: Object.keys(soundSources).length, loaded: this.buffers.size, loading: this.loading.size, failure: [...this.failures.values()][0] };
  }
  available() {
    return this.supported;
  }
  unlocked() {
    return this.context?.state === "running";
  }
  ready(id) {
    return this.unlocked() && this.buffers.has(id);
  }
  playing() {
    return !!this.source;
  }
  play(id, gain, offsetMs = 0) {
    if (!this.ready(id)) return false;
    try {
      const source = this.context.createBufferSource(), volume2 = this.context.createGain();
      source.buffer = this.buffers.get(id);
      volume2.gain.value = gain;
      source.connect(volume2);
      volume2.connect(this.context.destination);
      this.source = source;
      source.onended = () => {
        source.disconnect();
        volume2.disconnect();
        if (this.source === source) this.source = void 0;
      };
      const duration = typeof source.buffer.duration === "number" && Number.isFinite(source.buffer.duration) ? source.buffer.duration : 0;
      const offset = offsetMs > 0 ? Math.min(offsetMs / 1e3, Math.max(0, duration - 0.01)) : 0;
      if (offset > 0) source.start(0, offset);
      else source.start();
      return true;
    } catch {
      this.source = void 0;
      return false;
    }
  }
  stop() {
    const source = this.source;
    this.source = void 0;
    if (source) try {
      source.stop();
    } catch {
    }
  }
};
var engine;
var transport;
var monitor;
var gesture = 0;
var sequence = 0;
var foregroundEpoch = 0;
var started3 = false;
var previewPlaying = false;
var foreground = () => window.top === window.self && !document.hidden && document.hasFocus();
var readSoundPreferences = () => normalizeSoundPreferences(typeof GM_getValue === "function" ? GM_getValue(preferenceKey, null) : null);
function writeSoundPreferences(value2) {
  GM_setValue(preferenceKey, normalizeSoundPreferences(value2));
  engine?.stop();
  window.dispatchEvent(new Event(soundPreferencesChanged));
}
function request(cue) {
  const alias = aliases[cue];
  if (!alias) return;
  const value2 = catalog_default.cues[alias];
  const aero = activeSkinDriver()?.id === "aero";
  const aeroTarget = aero ? aeroCueSounds[alias] : void 0;
  const base = clips.get(aeroTarget ? aeroTarget.sound : value2.sound);
  const asset = aeroTarget?.scale !== void 0 ? { ...base, gain: base.gain * aeroTarget.scale } : base;
  return { asset, category: value2.category, priority: value2.priority };
}
function enqueue(cue, action, valid) {
  if (!action) return;
  try {
    const mapped = request(cue);
    if (!mapped) return;
    if (previewPlaying) {
      engine?.stop();
      previewPlaying = false;
    }
    engine?.request(mapped, action, valid);
  } catch {
  }
}
function sound(cue) {
  try {
    enqueue(cue, gesture);
  } catch {
  }
}
function soundTask(startCue, owner) {
  const action = gesture, epoch = foregroundEpoch;
  let finished = false;
  const valid = () => epoch === foregroundEpoch && (!owner || (typeof owner === "function" ? owner() : owner.isConnected && !owner.hidden));
  if (startCue) enqueue(startCue, action, valid);
  return {
    finish(cue) {
      if (finished) return;
      finished = true;
      if (["folder", "open", "close", "minimize", "maximize", "restore", "cancel"].includes(cue)) enqueue(cue, action, valid);
    },
    cancel() {
      finished = true;
    }
  };
}
function previewSound(id, category, scale = 1) {
  const base = clips.get(id);
  if (!base || !gesture) return;
  const asset = scale !== 1 ? { ...base, gain: base.gain * scale } : base;
  previewPlaying = true;
  engine?.request({ asset, category, priority: 100, preview: true }, gesture);
}
function stopSoundPreview() {
  if (previewPlaying) {
    engine?.stop();
    previewPlaying = false;
  }
}
function soundPlaybackStatus() {
  const prefs = readSoundPreferences();
  if (!prefs.enabled) return "\u97F3\u6548\u5DF2\u5173\u95ED";
  if (prefs.volume === 0) return "\u603B\u97F3\u91CF\u4E3A\u96F6";
  if (transport && !transport.available()) return "\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4F7F\u7528 Web Audio";
  const clips2 = transport?.clips();
  if (clips2 && !clips2.loading && clips2.failure) {
    const { stage, scheme, message } = clips2.failure;
    return `\u58F0\u97F3\u6CA1\u6709\u8F7D\u5165\uFF08${clips2.loaded}/${clips2.total}\uFF09\uFF1A${scheme ? `${scheme}: \u5730\u5740${stage}\u5931\u8D25` : "\u6CA1\u6709\u62FF\u5230\u8D44\u6E90\u5730\u5740"}\uFF08${message}\uFF09`;
  }
  if (monitor?.blocked()) return "\u68C0\u6D4B\u5230\u5A92\u4F53\u64AD\u653E\uFF0C\u97F3\u6548\u6682\u65F6\u5B89\u9759";
  if (!foreground()) return "\u53EA\u5728\u5F53\u524D\u524D\u53F0\u7A97\u53E3\u64AD\u653E";
  if (!transport?.unlocked()) return "\u9996\u6B21\u70B9\u51FB\u540E\u53EF\u64AD\u653E\uFF1B\u6D4F\u89C8\u5668\u963B\u6B62\u7684\u58F0\u97F3\u4E0D\u4F1A\u8865\u64AD";
  if (clips2?.loading) return `\u58F0\u97F3\u8F7D\u5165\u4E2D\uFF08${clips2.loaded}/${clips2.total}\uFF09`;
  return `\u5DF2\u5C31\u7EEA \xB7 ${clips2?.loaded ?? 0}/${clips2?.total ?? 0} \u4E2A\u58F0\u97F3\u5DF2\u8F7D\u5165 \xB7 \u8BD5\u542C\u4E5F\u9075\u5B88\u97F3\u91CF\u3001\u5206\u7C7B\u5F00\u5173\u548C\u5A92\u4F53\u907F\u8BA9`;
}
function startSounds() {
  if (started3) return;
  started3 = true;
  try {
    transport = new WebAudioTransport();
    transport.preload();
    monitor = startSoundMediaMonitor(() => {
      if (monitor?.blocked()) engine?.stop();
    });
    engine = new SoundEngine(transport, readSoundPreferences, () => foreground() && !monitor.blocked(), Date.now, (run) => {
      window.setTimeout(() => {
        try {
          run();
        } catch {
          transport?.stop();
        }
      }, 0);
    });
    const activate = (event) => {
      if (!event.isTrusted || !foreground()) return;
      transport.unlock();
      const current = gesture = ++sequence;
      window.setTimeout(() => {
        if (gesture === current) gesture = 0;
      }, 0);
    };
    for (const name of ["pointerdown", "click", "keydown", "change", "submit"]) document.addEventListener(name, activate, true);
    const leave = () => {
      foregroundEpoch++;
      gesture = 0;
      engine?.stop();
    };
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) leave();
    });
    window.addEventListener("pagehide", leave);
    window.addEventListener("blur", () => {
      window.setTimeout(() => {
        if (!document.hasFocus()) leave();
      }, 0);
    });
    if (typeof GM_addValueChangeListener === "function") GM_addValueChangeListener(preferenceKey, (_, __, ___, remote) => {
      if (remote) {
        engine?.stop();
        window.dispatchEvent(new Event(soundPreferencesChanged));
      }
    });
  } catch {
    transport?.stop();
  }
}
var atelierPanelId = "bili-atelier-blocker-panel";
function ensureLunaTheme() {
  ensureAppearance();
  if (document.getElementById("bili-atelier-luna-style")) return;
  const style = document.createElement("style");
  style.id = "bili-atelier-luna-style";
  const id = `#${atelierPanelId}`;
  setZoomedCss(style, `
.vl-menu-host{position:fixed;inset:0 auto auto 0;z-index:2147483646}
.vl-menu{position:fixed;min-width:180px;${xpFont}}
.vl-menu .xp-menu-item{padding-left:2px}
.vl-menu-check{flex:none;width:16px;text-align:center}
.vl-menu-default{font-weight:bold}
${id}{position:fixed;z-index:2147483600;inset:32px 0 auto;margin:auto;width:min(1000px,calc(100vw - 48px));height:min(720px,calc(100vh - 64px));isolation:isolate;${xpFont};color:var(--xp-ink);text-align:left;letter-spacing:normal;text-transform:none;white-space:normal}
${id},${id} *{box-sizing:border-box}${id} [hidden]{display:none!important}
${id} :is(h1,h2,h3,p){margin:0;padding:0;color:inherit;font:inherit}${id} :is(h2,h3){font-weight:bold}
${id} :is(button,input,textarea,select){letter-spacing:normal}
${id} .xp-caption h1{font:bold var(--xp-caption-size)/var(--xp-line) var(--xp-caption-font)}
${id} img{display:block;object-fit:contain;flex-shrink:0}
${id} .luna-caption-actions{display:flex;gap:2px;align-items:center}
${id} .luna-layout{display:grid;grid-template-columns:202px minmax(0,1fr);flex:1;min-height:0}
${id} .luna-sidebar{min-height:0}
${id} .luna-main{min-width:0;min-height:0;display:flex;flex-direction:column;background:var(--xp-face);padding:6px 8px 0}
${id} .luna-breadcrumb{display:flex;align-items:center;gap:6px;flex-shrink:0;margin-bottom:8px;color:var(--xp-muted)}
${id} .luna-address{flex:1;min-width:0;display:flex;align-items:center;gap:5px;min-height:22px;padding:1px 4px;background:var(--xp-window);color:var(--xp-ink);border:1px solid var(--xp-edge)}
${id} .luna-address img{width:16px;height:16px}
${id} .luna-content{padding:12px 14px;overflow:auto;flex:1;min-height:0;background:var(--xp-window);border:1px solid var(--xp-edge)}
${id} .luna-content.xp-tabpanel{border-width:1px}
${id} .luna-content h2{margin-bottom:6px}${id} .luna-description{color:var(--xp-muted);margin-bottom:12px}
${id} .luna-rule-tabs{display:flex;flex-wrap:wrap;gap:4px 18px;padding:2px 0 8px}
${id} .luna-rule-tab{display:inline-flex;align-items:center;gap:5px;min-height:20px;padding:0 2px;margin:0;border:0;background:none;color:inherit;cursor:default}
${id} .luna-radio{flex:none;width:var(--xp-radio-w,13px);height:var(--xp-radio-h,13px);background:var(--xp-radio-0) center/100% 100% no-repeat;image-rendering:pixelated}
${id} .luna-rule-tab:hover .luna-radio{background-image:var(--xp-radio-1)}${id} .luna-rule-tab[aria-selected=true] .luna-radio{background-image:var(--xp-radio-4)}${id} .luna-rule-tab[aria-selected=true]:hover .luna-radio{background-image:var(--xp-radio-5)}
${id} .luna-editor{width:100%;display:block;resize:vertical;min-height:140px;height:clamp(170px,36vh,380px);overflow-y:scroll}
${id} .luna-hint{color:var(--xp-muted);margin:6px 0}
${id} .luna-footer{flex-shrink:0;display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:6px;padding:8px 0}
${id} :is(.luna-button,.luna-history button){min-width:75px}
${id} .luna-status[data-dirty=true]{color:var(--xp-danger)}
${id} .luna-data-group{margin-top:16px}${id} .xp-groupbox>h3:first-child{color:var(--xp-group-text);font-weight:normal}${id} .xp-tabpanel .xp-groupbox>h3:first-child{background:var(--xp-window)}${id} .luna-data-group>.luna-hint{margin-top:0}
${id} .luna-button-row{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
${id} .luna-viewed-list{white-space:pre-wrap;overflow-wrap:anywhere;${xpFont};padding:6px;margin:10px 0;max-height:35vh;overflow:auto;background:var(--xp-window);border:1px solid var(--xp-edge)}
${id} .luna-history .bili-blocker-history-header{display:flex;justify-content:flex-end;gap:7px;margin-bottom:8px}
${id} .luna-history .bili-blocker-history-header>div:first-child{margin-right:auto}${id} .luna-history .bili-blocker-history-actions{display:flex;gap:5px}
${id} .luna-history .bili-blocker-history-item{padding:8px 0;border-top:1px solid var(--xp-line);overflow-wrap:anywhere}
${id} .luna-history .bili-blocker-history-type-badge{display:inline-block;color:var(--xp-group-text);font-weight:bold;margin-bottom:3px}
${id} .luna-history .bili-blocker-history-meta{color:var(--xp-muted);display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px}
${id} .luna-history .bili-blocker-history-summary{margin:4px 0;font-weight:bold}${id} .luna-history .bili-blocker-history-detail{color:var(--xp-muted)}
${id} .luna-history .bili-blocker-history-footer{margin-top:6px;text-align:right}
${id} .luna-history button{${xpFont}}
${id} .atelier-appearance{display:flex;flex-direction:column;gap:8px;max-width:680px}
${id} .atelier-appearance-layout{display:grid;grid-template-columns:minmax(320px,1fr) minmax(240px,1fr);gap:12px 14px;align-items:start}
${id} .atelier-appearance-group{display:flex;flex-direction:column;gap:10px}
${id} .atelier-appearance-controls{display:flex;flex-direction:column;gap:10px}
${id} .atelier-appearance-controls>.luna-hint{margin:0}
${id} .atelier-skin-toggle{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
${id} .atelier-skin-option{${xpFont};display:flex;align-items:center;gap:8px;min-width:0;padding:6px 8px;margin:0;text-align:left;cursor:default;color:var(--xp-ink);background:var(--xp-window);border:1px solid var(--xp-edge);box-shadow:inset 1px 1px var(--xp-light3d),inset -1px -1px var(--xp-shadow3d)}
${id} .atelier-skin-option:hover{background:var(--atelier-hover);border-color:var(--xp-highlight)}
${id} .atelier-skin-option:focus-visible{outline:1px dotted var(--xp-ink);outline-offset:-3px}
${id} .atelier-skin-option[aria-checked=true]{background:var(--xp-highlight);color:var(--xp-highlight-ink);border-color:var(--xp-highlight);box-shadow:inset 0 0 0 1px var(--xp-light3d)}
${id} .atelier-skin-option[aria-checked=true]:focus-visible{outline-color:var(--xp-highlight-ink)}
${id} .atelier-skin-option-icon{width:24px;height:24px;flex:none;object-fit:contain}
${id} .atelier-skin-option[data-skin=aero] .atelier-skin-option-icon{image-rendering:auto}
${id} .atelier-skin-option-text{display:flex;flex-direction:column;min-width:0;line-height:1.25}
${id} .atelier-skin-option-text strong{font-weight:bold;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${id} .atelier-skin-option-sub{color:var(--xp-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${id} .atelier-skin-option[aria-checked=true] .atelier-skin-option-sub{color:inherit;opacity:.9}
${id} .atelier-appearance-preview{position:relative;height:194px;padding:12px;background:var(--xp-window);border:1px solid;border-color:var(--xp-shadow3d) var(--xp-light3d) var(--xp-light3d) var(--xp-shadow3d);box-shadow:inset 1px 1px var(--xp-dark3d);overflow:hidden}
${id} .atelier-appearance-preview .xp-window{position:absolute}
${id} .atelier-appearance-preview .preview-inactive{left:12px;top:12px;width:236px;height:118px}
${id} .atelier-appearance-preview .preview-active{left:32px;top:40px;width:246px;height:118px}
${id} .atelier-appearance-preview .preview-message{left:134px;top:96px;width:176px}
${id} .atelier-appearance-preview .preview-body{flex:1;margin:4px;padding:4px;background:var(--xp-window);border:1px solid var(--xp-edge)}
${id} .atelier-appearance-preview .preview-message .preview-body{background:none;border:0;display:flex;flex-direction:column;align-items:center;gap:8px}
${id} .atelier-appearance-row{display:grid;grid-template-columns:84px minmax(0,1fr);align-items:center;gap:8px}
${id} .atelier-interface{display:flex;flex-direction:column;gap:8px;max-width:740px}${id} .atelier-interface>.luna-hint{margin:6px 0 0}
${id} .atelier-interface-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px;align-items:start}
${id} .atelier-interface-col{display:flex;flex-direction:column;gap:12px;min-width:0}
${id} .atelier-interface-group{display:flex;flex-direction:column;gap:7px}${id} .atelier-interface-group>.luna-hint{margin:0}
${id} .atelier-interface-check{display:flex;align-items:flex-start;gap:6px}${id} .atelier-interface-check>input{flex:none;margin:1px 0 0}
${id} .atelier-interface-action{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;padding-top:2px}${id} .atelier-interface-action>.luna-hint{margin:0}
${id} .atelier-interface-slider{display:flex;align-items:center;gap:8px;padding-left:19px}
${id} .atelier-interface-slider>input{width:clamp(96px,20vw,180px);margin:0;accent-color:var(--atelier-accent)}
${id} .atelier-interface-slider>output{min-width:4ch;font-variant-numeric:tabular-nums}
${id} .atelier-interface-slider[data-disabled]{color:var(--xp-graytext)}
${id} .atelier-ip-auth{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 10px;padding-left:19px}
${id} .atelier-ip-auth[data-disabled] .atelier-ip-auth-status{color:var(--xp-graytext)}
${id} .atelier-ip-auth-actions{display:flex;align-items:center;gap:6px}
${id} .atelier-ip-auth-actions [hidden]{display:none}
${id} .luna-sounds{display:flex;flex-direction:column;gap:10px;max-width:620px;min-width:0}
${id} .luna-sounds>.luna-description{margin-bottom:2px}
${id} .luna-sound-group{display:flex;flex-direction:column;gap:8px;min-width:0}
${id} .luna-sound-row{display:grid;grid-template-columns:112px minmax(110px,1fr) 4ch auto;align-items:center;gap:8px 10px;min-width:0}
${id} .luna-sound-row-master{padding-bottom:6px;border-bottom:1px solid var(--xp-line)}
${id} .luna-sound-row[data-disabled=true]{color:var(--xp-graytext)}
${id} .luna-sound-toggle{margin:0;align-items:center}
${id} .luna-sound-range{width:100%;min-width:0;margin:0;accent-color:var(--atelier-accent)}
${id} .luna-sound-output{text-align:right;font-variant-numeric:tabular-nums}
${id} .luna-sound-try{min-width:56px!important}
${id} .luna-sound-audition{display:flex;flex-direction:column;gap:6px}
${id} .luna-sound-audition-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:3px 0;border-bottom:1px solid var(--xp-line)}
${id} .luna-sound-audition-row:last-child{border-bottom:0;padding-bottom:0}
${id} .luna-sound-audition-label{min-width:0}
${id} .luna-sound-audition-footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px 10px;padding-top:4px;border-top:1px solid var(--xp-line)}
${id} .luna-sound-audition-footer>.luna-hint{margin:0}
${id} .luna-sound-status{padding:6px 8px;border:1px solid var(--xp-edge);background:var(--xp-face);color:var(--xp-ink)}
@media(max-width:780px){${id} .atelier-appearance-layout,${id} .atelier-interface-grid{grid-template-columns:minmax(0,1fr)}${id} .luna-sound-row{grid-template-columns:96px minmax(80px,1fr) 4ch auto}}
${id}[data-maximized=true]{inset:0;width:auto;height:auto;box-shadow:none}
${id}[data-maximized=true] .luna-rules-content{display:flex;flex-direction:column}${id}[data-maximized=true] .luna-rules-content>*{flex-shrink:0}${id}[data-maximized=true] .luna-editor-host{flex:1 0 auto;display:flex;flex-direction:column}${id}[data-maximized=true] .luna-editor{flex:1 0 auto;resize:none}
${id}[data-minimized=true]{inset:auto 12px 12px auto;width:min(300px,calc(100vw - 24px));height:auto;margin:0}${id}[data-minimized=true] :is(.luna-layout,.xp-status){display:none}
#atelier-launcher{position:fixed;z-index:2147483500;width:44px;height:44px;isolation:isolate;color:var(--xp-ink);${xpFont}}
body:has(.bpx-player-container[data-screen=web])>#atelier-launcher,html:is([data-atelier-screen=web],[data-atelier-screen=full]) #atelier-launcher{display:none!important}
#atelier-launcher [hidden]{display:none!important}#atelier-launcher .atelier-launcher-button{width:44px;height:44px;min-width:0;padding:4px;touch-action:none;box-shadow:1px 2px 4px #0004}
#atelier-launcher img{width:16px;height:16px;object-fit:contain}#atelier-launcher img[data-atelier-fixed-skin=aero]{image-rendering:auto}#atelier-launcher .atelier-launcher-button img{width:32px;height:32px}
#atelier-launcher .atelier-menu-check{width:16px;height:16px;flex-shrink:0;display:grid;place-items:center}#atelier-launcher .atelier-menu-check.checked::after{content:"\u2713"}
.atelier-quick-menu{position:absolute;bottom:0;right:50px;width:190px}
#atelier-launcher[data-edge=left] .atelier-quick-menu{right:auto;left:50px}
#atelier-launcher .atelier-quick-menu h2{${xpFont};font-weight:bold;color:var(--xp-caption-ink);background:linear-gradient(90deg,var(--xp-caption),var(--xp-inactive-caption));margin:0 0 2px;padding:3px 6px}
.atelier-dialog{z-index:2147483647;position:fixed;inset:0;margin:auto;width:min(420px,calc(100vw - 32px));max-height:calc(100vh - 40px);padding:0;${xpFont};overflow:visible}
.atelier-dialog[open]{display:flex}
.atelier-dialog::backdrop{background:transparent}
.atelier-dialog-body{padding:12px 12px 6px;overflow:auto;min-height:0}.atelier-dialog p{white-space:pre-wrap;margin:0 0 10px;overflow-wrap:anywhere}
.atelier-blocking-dialog{width:min(340px,calc(100vw - 32px));cursor:wait;user-select:none}
.atelier-blocking-dialog::backdrop{background:rgba(0,0,0,0.32);cursor:wait}
.atelier-blocking-dialog .atelier-dialog-body{display:flex;flex-direction:column;gap:10px;padding:12px 14px 14px}
.atelier-blocking-dialog p{margin:0}
.atelier-blocking-progress{width:100%}
.atelier-dialog :is(input,textarea){width:100%}
.atelier-dialog textarea{height:220px;resize:vertical}
.atelier-dialog-actions{display:flex;justify-content:center;gap:6px;padding:6px 12px 12px}.atelier-dialog-actions .atelier-control{min-width:75px}
.atelier-dialog-choices{display:flex;flex-direction:column;gap:6px}.atelier-dialog-choices button{justify-content:flex-start;white-space:normal}
.atelier-ip-auth-body{display:flex;flex-direction:column;align-items:center;text-align:center}
.atelier-ip-auth-body>p:first-child{text-align:left}
.atelier-ip-qr-box{display:grid;place-items:center;width:180px;height:180px;margin:2px 0 8px;background:#fff;border:1px solid var(--xp-edge)}
.atelier-ip-qr-img{display:block;width:164px;height:164px;image-rendering:pixelated}.atelier-ip-qr-img[hidden]{display:none}
.atelier-ip-qr-status{margin:0 0 4px!important;color:var(--xp-muted)}
@media(max-width:640px){${id}{inset:6px;width:calc(100vw - 12px);height:calc(100vh - 12px)}${id} .luna-layout{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}${id} .luna-sidebar{flex-direction:row;padding:6px;overflow:auto}${id} .luna-sidebar .xp-task-group{min-width:100%}${id} .luna-sidebar .xp-task-body{flex-direction:row;flex-wrap:wrap;gap:4px 12px}${id} .luna-sidebar .xp-task-link{width:auto}${id} .luna-content{padding:9px}}
`);
  (document.head || document.documentElement).appendChild(style);
}
var atelierAreas = [
  { id: "following", label: "\u672C\u5730\u5173\u6CE8" },
  { id: "viewed", label: "\u5DF2\u770B\u7BA1\u7406" },
  { id: "video", label: "\u5C4F\u853D\u7BA1\u7406" },
  { id: "data", label: "\u6570\u636E\u4E0E\u540C\u6B65" },
  { id: "settings", label: "\u8BBE\u7F6E" }
];
var atelierTabs = {
  following: [],
  viewed: [],
  video: [["user", "\u7528\u6237"], ["video", "\u89C6\u9891"], ["comment", "\u8BC4\u8BBA"], ["dynamic", "\u52A8\u6001"], ["live", "\u76F4\u64AD"], ["history", "\u5C4F\u853D\u5386\u53F2"]],
  data: [["data", "\u5BFC\u5165\u4E0E\u5BFC\u51FA"], ["sync", "PC / Android \u540C\u6B65"]],
  settings: [["settings", "\u5916\u89C2"], ["interface", "\u754C\u9762"], ["sounds", "\u97F3\u6548"], ["cast", "\u6295\u5C4F"]]
};
function areaFor(section) {
  for (const area of atelierAreas) if (atelierTabs[area.id].some(([id]) => id === section)) return area.id;
  return section;
}
var driver;
function registerAtelierNavigation(next) {
  driver = next;
}
function openAtelier(section = "following") {
  driver?.open(section);
}
function toggleAtelier(section) {
  driver?.toggle(section);
}
var notifyAtelierDataChanged = () => window.dispatchEvent(new Event("atelier-sync-applied"));
  },
  "./core-blocker-actions.js"(require, module, exports) {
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
  actionsCss: () => actionsCss,
  cardRuleMenu: () => cardRuleMenu,
  createCommentUserBlockButton: () => createCommentUserBlockButton,
  createUpBlockButton: () => createUpBlockButton,
  decideBlockableItem: () => decideBlockableItem,
  ensureActionButton: () => ensureActionButton,
  ensureProfileBlockButtons: () => ensureProfileBlockButtons,
  ensureSpaceProfileBlockButton: () => ensureSpaceProfileBlockButton,
  foldContent: () => foldContent,
  foldCss: () => foldCss,
  isHomePageLocation: () => isHomePageLocation,
  isSpacePageLocation: () => isSpacePageLocation,
  linkMenuItems: () => linkMenuItems,
  localHiddenNote: () => localHiddenNote,
  onLocalHiddenNoteChange: () => onLocalHiddenNoteChange,
  paintNativeHiddenNotes: () => paintNativeHiddenNotes,
  parseSpaceProfileUid: () => parseSpaceProfileUid,
  parseUid: () => parseUid,
  readRuleSnapshotWithHistoryAliases: () => readRuleSnapshotWithHistoryAliases,
  ruleMenuItems: () => ruleMenuItems
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_GUINEFIU = require("./core-blocker-content-editor.js");
var import_chunk_ZFC6WNI5 = require("./core-core-config.js");
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
var targets = /* @__PURE__ */ new WeakMap();
function webLink(value) {
  if (!value) return "";
  try {
    const url = new URL(value, location.href);
    return /^https?:$/.test(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}
function linkMenuItems(value, label = "\u5728\u65B0\u6807\u7B7E\u9875\u4E2D\u6253\u5F00") {
  const url = webLink(value);
  return [
    { label, bold: true, disabled: !url, action: () => {
      window.open(url, "_blank", "noopener,noreferrer");
    } },
    { label: "\u590D\u5236\u94FE\u63A5", disabled: !url, action: async () => {
      try {
        await navigator.clipboard.writeText(url);
        (0, import_chunk_CMSEFQFQ.showInfoLog)("\u5DF2\u590D\u5236\u94FE\u63A5", "success");
      } catch {
        (0, import_chunk_CMSEFQFQ.showInfoLog)("\u590D\u5236\u94FE\u63A5\u5931\u8D25", "error");
      }
    } }
  ];
}
function ruleMenuItems(card, kind, seed) {
  const selection = window.getSelection();
  const selected = selection && card.contains(selection.anchorNode) && card.contains(selection.focusNode) ? selection.toString().trim() : "";
  return [
    { label: "\u8BBE\u7F6E\u5C4F\u853D\u89C4\u5219", disabled: !import_chunk_ZFC6WNI5.config.blocker.enabled, action: () => (0, import_chunk_GUINEFIU.editContentRule)(kind, selected || seed) },
    { label: "\u7BA1\u7406\u6240\u6709\u5C4F\u853D\u89C4\u5219", disabled: !import_chunk_ZFC6WNI5.config.blocker.enabled, action: () => (0, import_chunk_GUINEFIU.manageContentRules)(kind) }
  ];
}
function videoActions(value) {
  const url = webLink(value);
  if (!url) return [];
  const path = new URL(url).pathname;
  const id = (0, import_chunk_AKDU5LI7.parseViewedId)(path.match(/\/video\/(BV[0-9A-Za-z]+)/i)?.[1] || path.match(/\/bangumi\/play\/((?:ss|ep)\d+)/)?.[1]);
  return id ? [{ label: (0, import_chunk_ZFC6WNI5.isViewedVideo)(id) ? "\u6807\u8BB0\u4E3A\u672A\u770B" : "\u6807\u8BB0\u4E3A\u5DF2\u770B", action: () => (0, import_chunk_ZFC6WNI5.toggleViewedVideo)(id) }] : [];
}
function nativeDynamic(card) {
  const fromVue = (el) => el?.__vue__?.$props?.data ?? el?.__vueParentComponent?.props?.data;
  let data = fromVue(card);
  if (!data && typeof unsafeWindow !== "undefined") {
    const index = [...document.querySelectorAll(".bili-dyn-item")].indexOf(card);
    if (index >= 0) data = fromVue(unsafeWindow.document.querySelectorAll(".bili-dyn-item")[index]);
  }
  const id = card.getAttribute("data-did") || data?.id_str;
  return { url: /^\d+$/.test(String(id)) ? `https://t.bilibili.com/${id}` : void 0, data };
}
function cardRuleMenu(card, kind, seed, url, uid) {
  if (!targets.has(card)) card.addEventListener("contextmenu", (event) => {
    if (event.shiftKey || event.defaultPrevented || !(event.target instanceof Element)) return;
    const current = targets.get(card);
    const target = event.target;
    if (target.closest("input,textarea,[contenteditable=true],.acm-item")) return;
    const link = target.closest("a[href]");
    const native = current.kind === "dynamic" && !current.url ? nativeDynamic(card) : void 0;
    const forwarded = target.closest(".bili-dyn-content__forw");
    const post = forwarded ? native?.data?.orig : native?.data;
    let items;
    if (target.closest(".adc-name,.adc-face-link,.bili-dyn-item__avatar,.bili-dyn-title__text,.bili-dyn-content__forw__uname,.bili-dyn-content__forw__author,.bili-video-card__info--owner") || link?.hostname === "space.bilibili.com") {
      const mid = post?.modules?.module_author?.mid || !forwarded && current.uid;
      const space = link?.hostname === "space.bilibili.com" ? link.href : mid ? `https://space.bilibili.com/${mid}` : "";
      items = linkMenuItems(space, "\u5728\u65B0\u6807\u7B7E\u9875\u4E2D\u6253\u5F00\u4E2A\u4EBA\u7A7A\u95F4");
    } else if (current.kind === "dynamic" && target.closest(".adc-pic,.dyn-card-opus__pics,.bili-dyn-card-image,.bili-album")) {
      const img = target.closest("img") ?? target.closest("a")?.querySelector("img");
      if (!img) return;
      const imageUrl = link?.classList.contains("adc-pic") ? link.href : img.currentSrc || img.src;
      items = [{ label: "\u67E5\u770B\u56FE\u7247", bold: true, action: () => img.click() }, ...linkMenuItems(imageUrl)];
    } else {
      const videoLink = link?.hostname === "www.bilibili.com" && /^\/(?:video|bangumi\/play|cheese\/play)\//.test(link.pathname);
      const media = target.closest(".adc-video,.bili-dyn-card-video,.bili-dyn-card-pgc,.bili-dyn-card-ugc-season,.opus-text-rich-hl.video") ?? (videoLink ? link.closest(".adc-media") ?? link : null);
      if (current.kind === "dynamic" && media) {
        const major = post?.modules?.module_dynamic?.major;
        const video = major?.archive ?? major?.pgc ?? major?.ugc_season;
        const href = link?.href || media.querySelector("a[href]")?.href || webLink(video?.jump_url) || (video?.bvid ? `https://www.bilibili.com/video/${video.bvid}` : "");
        const title = media.querySelector(".adc-media-title,[class*='__title']")?.textContent || link?.textContent || "";
        items = [...linkMenuItems(href), ...videoActions(href), "separator", ...ruleMenuItems(media, "video", title.trim())];
      } else if (current.kind === "dynamic" && link && link.href !== (current.url || native?.url)) {
        items = linkMenuItems(link.href);
      } else {
        const url2 = current.url || native?.url;
        items = [
          ...linkMenuItems(url2),
          ...current.kind === "video" ? videoActions(url2) : [],
          "separator",
          ...ruleMenuItems(card, current.kind, current.seed)
        ];
      }
    }
    event.preventDefault();
    event.stopPropagation();
    (0, import_chunk_ZFC6WNI5.openMenu)(items, { x: event.clientX, y: event.clientY });
  });
  targets.set(card, { kind, seed, url, uid });
}
var states = /* @__PURE__ */ new WeakMap();
var foldCss = `
html:not([data-atelier-show-blocked]) [data-atelier-rule-folded]{min-height:0!important;height:auto!important;aspect-ratio:auto!important;background-image:none!important}
html:not([data-atelier-show-blocked]) [data-atelier-rule-folded] > :not(.atelier-rule-toggle){display:none!important}
html[data-atelier-show-blocked] .atelier-rule-toggle{display:none!important}
.atelier-rule-toggle{display:block;position:relative;z-index:1;align-self:start;max-width:100%;padding:4px 8px;color:var(--xp-ink,inherit);background:var(--xp-face,Canvas);border:1px solid var(--xp-shadow3d,GrayText);cursor:pointer;font:inherit}
`;
function foldContent(card, identity, matched, opened) {
  const state = states.get(card);
  if (matched && state?.identity === identity && state.control.parentElement === card) return;
  state?.control.remove();
  states.delete(card);
  card.removeAttribute("data-atelier-rule-folded");
  if (!matched) return;
  const control = document.createElement("button");
  control.type = "button";
  control.className = "atelier-rule-toggle";
  control.setAttribute("data-bili-blocker-ui", "true");
  const paint = (folded) => {
    card.toggleAttribute("data-atelier-rule-folded", folded);
    control.textContent = folded ? "\u5DF2\u6309\u89C4\u5219\u6298\u53E0" : "\u6536\u8D77";
    control.setAttribute("aria-expanded", String(!folded));
  };
  control.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const expanding = card.hasAttribute("data-atelier-rule-folded");
    if (expanding) opened?.add(identity);
    else opened?.delete(identity);
    paint(!expanding);
  });
  card.prepend(control);
  states.set(card, { identity, control });
  paint(!opened?.has(identity));
}
var checks = {
  video: [],
  comment: [{ field: "content", fuzzy: "commentOn", regex: "commentOnCanonical", label: "\u8BC4\u8BBA" }],
  dynamic: [],
  live: [
    { field: "roomId", exact: "precise_liveRoomId", label: "\u7CBE\u786E\u76F4\u64AD\u95F4 ID" },
    { field: "partition", exact: "precise_partition", label: "\u7CBE\u786E\u76F4\u64AD\u5206\u533A" },
    { field: "liveTitle", fuzzy: "liveTitle", regex: "liveTitleCanonical", label: "\u76F4\u64AD\u6807\u9898" }
  ]
};
function readRuleSnapshotWithHistoryAliases() {
  const rules = (0, import_chunk_GUINEFIU.readRuleSnapshot)();
  const preciseNameAliases = new Set(rules.precise_name.map((item) => String(item)));
  for (const entry of (0, import_chunk_AKDU5LI7.readBlockHistory)()) {
    if (entry.kind !== "comment" || entry.uid === void 0 || !entry.name || (0, import_chunk_GUINEFIU.exactMatch)(rules.precise_uid, entry.uid) === null) {
      continue;
    }
    preciseNameAliases.add(entry.name);
  }
  return {
    ...rules,
    precise_name: Array.from(preciseNameAliases)
  };
}
function blockUser(uid, name, rules) {
  if (uid !== void 0) {
    const uidMatch = (0, import_chunk_GUINEFIU.exactMatch)(rules.precise_uid, uid);
    if (uidMatch) {
      return { type: "\u7CBE\u786E UID", matching: uidMatch.matching, ruleKey: "precise_uid", ruleValue: uidMatch.matching };
    }
  }
  const nameMatch = (0, import_chunk_GUINEFIU.blockExactFuzzyRegex)(name, {
    exactRules: rules.precise_name,
    fuzzyRules: rules.name,
    regexRules: rules.nameCanonical,
    options: { caseInsensitive: true },
    onInvalidRegexRule: ({ rule, error }) => (0, import_chunk_ZFC6WNI5.warnLog)(`\u7528\u6237\u540D\u6B63\u5219\u65E0\u6548\uFF1A${rule}`, error)
  });
  if (nameMatch) {
    const ruleKey = nameMatch.kind === "exact" ? "precise_name" : nameMatch.kind === "regex" ? "nameCanonical" : "name";
    return { type: `\u7528\u6237\u540D${nameMatch.kind}`, matching: nameMatch.matching, ruleKey, ruleValue: nameMatch.matching };
  }
  return null;
}
function runCheck(check, item, rules) {
  const value = item[check.field];
  if ("exact" in check) {
    const match2 = value ? (0, import_chunk_GUINEFIU.exactMatch)(rules[check.exact], value) : null;
    return match2 && { type: check.label, matching: match2.matching, ruleKey: check.exact, ruleValue: match2.matching };
  }
  const match = (0, import_chunk_GUINEFIU.blockExactFuzzyRegex)(value, {
    fuzzyRules: rules[check.fuzzy],
    regexRules: rules[check.regex],
    options: { caseInsensitive: true },
    onInvalidRegexRule: ({ rule, error }) => (0, import_chunk_ZFC6WNI5.warnLog)(`${check.label}\u6B63\u5219\u65E0\u6548\uFF1A${rule}`, error)
  });
  if (!match) return null;
  const ruleKey = match.kind === "regex" ? check.regex : check.fuzzy;
  return { type: `${check.label}${match.kind}`, matching: match.matching, ruleKey, ruleValue: match.matching };
}
function decideBlockableItem(item, rules) {
  if (item.uid !== void 0 && (0, import_chunk_GUINEFIU.exactMatch)(rules.precise_uid_white, item.uid) !== null) {
    return null;
  }
  const userDecision = blockUser(item.uid, item.name, rules);
  if (userDecision) {
    return userDecision;
  }
  if (item.kind === "video" || item.kind === "dynamic") {
    return (0, import_chunk_GUINEFIU.matchContent)(item.kind, item.parts ?? [{ title: item.title, video: true }, { body: item.content, video: item.kind === "video" }], rules);
  }
  for (const check of checks[item.kind]) {
    const decision = runCheck(check, item, rules);
    if (decision) return decision;
  }
  return null;
}
function getManualChoices(item) {
  const choices = [];
  if (item.uid !== void 0) {
    choices.push({ label: `\u5C4F\u853D UID ${item.uid}`, key: "precise_uid", value: item.uid });
  }
  if (item.name) {
    choices.push({ label: `\u5C4F\u853D\u7528\u6237\u540D ${item.name}`, key: "precise_name", value: item.name });
  }
  if (item.title) {
    choices.push({ label: `\u5C4F\u853D\u6807\u9898\u5173\u952E\u8BCD ${item.title.slice(0, 30)}`, key: "title", value: item.title });
  }
  if (item.content) {
    choices.push({ label: `\u5C4F\u853D\u8BC4\u8BBA\u5173\u952E\u8BCD ${item.content.slice(0, 30)}`, key: "commentOn", value: item.content });
  }
  if (item.liveTitle) {
    choices.push({ label: `\u5C4F\u853D\u76F4\u64AD\u6807\u9898 ${item.liveTitle.slice(0, 30)}`, key: "liveTitle", value: item.liveTitle });
  }
  if (item.roomId) {
    choices.push({ label: `\u5C4F\u853D\u76F4\u64AD\u95F4 ${item.roomId}`, key: "precise_liveRoomId", value: item.roomId });
  }
  if (item.partition) {
    choices.push({ label: `\u5C4F\u853D\u76F4\u64AD\u5206\u533A ${item.partition}`, key: "precise_partition", value: item.partition });
  }
  return choices;
}
function getUserBlockChoices(item) {
  const choices = [];
  if (item.uid !== void 0) {
    choices.push({ key: "precise_uid", value: item.uid });
  }
  if (item.name) {
    choices.push({ key: "precise_name", value: item.name });
  }
  return choices;
}
function getLiveOwnerBlockChoices(item) {
  const choices = getUserBlockChoices(item);
  return choices.length === 0 && item.roomId ? [{ key: "precise_liveRoomId", value: item.roomId }] : choices;
}
function currentLocation() {
  return typeof location !== "undefined" ? location : null;
}
function isHomePageLocation(value = currentLocation()) {
  return value?.hostname === "www.bilibili.com" && /^\/?$/.test(value.pathname || "");
}
function isSpacePageLocation(value = currentLocation()) {
  return value?.hostname === "space.bilibili.com" && /^\/\d+/.test(value.pathname || "");
}
function parseUid(value) {
  const match = value?.match(/space\.bilibili\.com\/(\d+)|data-user-id=["']?(\d+)|data-usercard-mid=["']?(\d+)|^(\d+)$/i);
  const raw = match?.[1] || match?.[2] || match?.[3] || match?.[4];
  if (!raw) {
    return void 0;
  }
  const uid = Number.parseInt(raw, 10);
  return Number.isFinite(uid) ? uid : void 0;
}
function parseSpaceProfileUid(pathname = currentLocation()?.pathname) {
  return parseUid(pathname?.match(/^\/(\d+)/)?.[1]);
}
var actionClass = "bili-blocker-action";
var inlineActionClass = "bili-blocker-inline-action";
var homeVideoActionClass = "bili-blocker-home-video-action";
var homeLiveActionClass = "bili-blocker-home-live-action";
var profileActionClass = "bili-blocker-profile-action";
var spaceProfileActionClass = "bili-blocker-space-profile-action";
var actionsCss = `.${actionClass}{position:absolute;top:4px;right:4px;z-index:20}
.${inlineActionClass},.${homeVideoActionClass},.${homeLiveActionClass},.${profileActionClass},.${spaceProfileActionClass}{margin-left:8px;vertical-align:middle}
.${homeVideoActionClass},.${homeLiveActionClass}{float:right;flex:0 0 auto;margin-left:auto}`;
function styleCompactButton(button) {
  button.style.marginLeft = "8px";
  (0, import_chunk_ZFC6WNI5.styleAtelierAction)(button);
}
function actionButton(className, title = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = "\u5C4F\u853D";
  if (title) button.title = title;
  return button;
}
function twoClicks(button, act, paint = (confirming) => {
  button.textContent = confirming ? "\u786E\u8BA4\uFF1F" : "\u5C4F\u853D";
}) {
  let timer;
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (timer !== void 0) window.clearTimeout(timer);
    if (button.dataset.confirmBlock !== "true") {
      button.dataset.confirmBlock = "true";
      paint(true);
      (0, import_chunk_CMSEFQFQ.sound)("select");
      timer = window.setTimeout(() => {
        if (button.dataset.confirmBlock === "true") {
          button.dataset.confirmBlock = "";
          paint(false);
        }
      }, 2500);
      return;
    }
    button.dataset.confirmBlock = "";
    act();
    if (!button.disabled) paint(false);
  });
}
function applyManualBlockChoices(item, rescan, choices, type = "\u624B\u52A8\u5C4F\u853D", options = {}) {
  const feedback = options.feedback ?? (0, import_chunk_CMSEFQFQ.soundTask)();
  const hideCurrent = options.hideCurrent !== false;
  const linkedRules = [];
  let firstError = "";
  let added = 0;
  let primaryChoice;
  for (const choice of choices) {
    const result = (0, import_chunk_GUINEFIU.addRuleItem)(choice.key, choice.value);
    if (result.status) added++;
    if (result.status || result.res === "\u5DF2\u5B58\u5728\u6B64\u5185\u5BB9") {
      const value = result.status && "value" in result ? result.value : choice.value;
      const rule = { key: choice.key, value };
      linkedRules.push(rule);
      primaryChoice ||= rule;
      continue;
    }
    firstError ||= String(result.res);
  }
  if (linkedRules.length > 0 && primaryChoice) {
    const manualDecision = {
      type,
      matching: primaryChoice.value,
      ruleKey: primaryChoice.key,
      ruleValue: primaryChoice.value,
      linkedRules
    };
    if (hideCurrent) {
      (0, import_chunk_ZFC6WNI5.hideElement)(item, manualDecision);
    } else {
      (0, import_chunk_AKDU5LI7.recordBlockHistory)(item, manualDecision);
    }
    (0, import_chunk_CMSEFQFQ.showInfoLog)(`${type}\uFF1A${(0, import_chunk_GUINEFIU.shortReadableText)((0, import_chunk_AKDU5LI7.summarizeBlockedItem)(item), 36)}`, "success");
    rescan();
    if (hideCurrent) {
      (0, import_chunk_ZFC6WNI5.hideElement)(item, manualDecision);
    }
    feedback.finish(added > 0 ? "success" : "click");
    return true;
  }
  void (0, import_chunk_AKDU5LI7.atelierAlert)(firstError || "\u5F53\u524D\u5143\u7D20\u6CA1\u6709\u53EF\u63D0\u53D6\u7684\u5C4F\u853D\u5B57\u6BB5");
  feedback.finish("error");
  return false;
}
function alertManualFailure(message) {
  const feedback = (0, import_chunk_CMSEFQFQ.soundTask)();
  void (0, import_chunk_AKDU5LI7.atelierAlert)(message);
  feedback.finish("error");
}
function blockWith(item, rescan, choices, type, missing, options = {}) {
  if (choices.length === 0) {
    alertManualFailure(missing);
    return false;
  }
  return applyManualBlockChoices(item, rescan, choices, type, options);
}
async function handleManualBlock(item, rescan) {
  const choices = getManualChoices(item);
  if (choices.length === 0) {
    alertManualFailure("\u5F53\u524D\u5143\u7D20\u6CA1\u6709\u53EF\u63D0\u53D6\u7684\u5C4F\u853D\u5B57\u6BB5");
    return;
  }
  const feedback = (0, import_chunk_CMSEFQFQ.soundTask)();
  const selected = await (0, import_chunk_AKDU5LI7.atelierDialog)({ title: "\u9009\u62E9\u5C4F\u853D\u65B9\u5F0F", message: "\u9009\u62E9\u8981\u5C4F\u853D\u7684\u5B57\u6BB5", choices: choices.map((choice2, index) => ({ value: String(index), label: choice2.label })) });
  const choice = selected === null ? void 0 : choices[Number(selected)];
  if (!choice) {
    feedback.finish("cancel");
    return;
  }
  applyManualBlockChoices(item, rescan, [choice], "\u624B\u52A8\u5C4F\u853D", { feedback });
}
function commentUserButton(item, rescan, className, options = {}) {
  const button = actionButton(className);
  twoClicks(button, () => blockWith(item, rescan, getUserBlockChoices(item), "\u624B\u52A8\u5C4F\u853D\u8BC4\u8BBA\u533A\u7528\u6237", "\u5F53\u524D\u8BC4\u8BBA\u6CA1\u6709\u53EF\u63D0\u53D6\u7684\u7528\u6237\u5B57\u6BB5", options));
  (0, import_chunk_ZFC6WNI5.styleAtelierAction)(button);
  return button;
}
function createCommentUserBlockButton(item, rescan, className) {
  return commentUserButton(item, rescan, className, { hideCurrent: false });
}
var insertAfterLinkOrAppend = (target, button) => {
  if (target.tagName === "A") target.insertAdjacentElement("afterend", button);
  else target.appendChild(button);
};
var firstIn = (item, selector) => (item.el.shadowRoot || item.el).querySelector(selector);
var homeVideoCards = ".bili-feed-card,.feed-card,.bili-video-card,.recommend-card,.floor-single-card,.video-card,.video-list-item";
var homeLiveCards = ".bili-live-card,.live-card,.room-card,.bili-feed-card,.feed-card,.bili-video-card,.recommend-card,.floor-single-card,.video-list-item,.index_item_JSGkw";
var placements = [
  {
    // 首页 video cards: the UP, after two clicks, beside the owner line.
    applies: (item) => item.kind === "video" && !item.collection && isHomePageLocation() && !!item.el.closest(homeVideoCards) && (item.uid !== void 0 || !!item.name),
    create: (item, rescan) => {
      const button = actionButton(homeVideoActionClass, item.uid !== void 0 ? `\u5C4F\u853D UP ${item.uid}` : `\u5C4F\u853D UP ${item.name || ""}`);
      twoClicks(button, () => blockWith(item, rescan, getUserBlockChoices(item), "\u624B\u52A8\u5C4F\u853DUP", "\u5F53\u524D\u89C6\u9891\u5361\u7247\u6CA1\u6709\u53EF\u63D0\u53D6\u7684 UP \u5B57\u6BB5"));
      (0, import_chunk_ZFC6WNI5.styleAtelierAction)(button);
      return button;
    },
    place: (item, button) => insertAfterLinkOrAppend(firstIn(item, ".bili-video-card__info--bottom,.bili-video-card__info--owner,.video-card-info,.info,.meta") || item.insertionEl || item.el, button)
  },
  {
    // 首页 and space live cards: the streamer, or the room when no streamer is named.
    applies: (item) => item.kind === "live" && (isHomePageLocation() || isSpacePageLocation()) && !!item.el.closest(homeLiveCards) && (item.uid !== void 0 || !!item.name || !!item.roomId),
    create: (item, rescan) => {
      const button = actionButton(homeLiveActionClass, item.uid !== void 0 ? `\u5C4F\u853D\u76F4\u64AD\u4E3B\u64AD ${item.uid}` : item.name ? `\u5C4F\u853D\u76F4\u64AD\u4E3B\u64AD ${item.name}` : `\u5C4F\u853D\u76F4\u64AD\u95F4 ${item.roomId || ""}`);
      twoClicks(button, () => blockWith(item, rescan, getLiveOwnerBlockChoices(item), "\u624B\u52A8\u5C4F\u853D\u76F4\u64ADUP", "\u5F53\u524D\u76F4\u64AD\u5361\u7247\u6CA1\u6709\u53EF\u63D0\u53D6\u7684\u4E3B\u64AD\u6216\u76F4\u64AD\u95F4\u5B57\u6BB5"));
      (0, import_chunk_ZFC6WNI5.styleAtelierAction)(button);
      return button;
    },
    place: (item, button) => insertAfterLinkOrAppend(firstIn(item, ".bili-live-card__info--bottom,.bili-live-card__info,.bili-video-card__info--bottom,.bili-video-card__info--owner,.live-card__info,.room-card-info,.video-card-info,.info,.meta") || item.insertionEl || item.el, button)
  },
  {
    // Comments: the commenter, beside their name.
    applies: (item) => item.kind === "comment",
    create: (item, rescan) => commentUserButton(item, rescan, inlineActionClass),
    place: (item, button) => {
      const target = (item.insertionEl !== item.el ? item.insertionEl : null) || firstIn(item, "#user-name,.user-name,.sub-user-name,.name,.user,.reply-info,.info") || item.el;
      if (target.tagName === "A" || target.matches("#user-name,.user-name,.sub-user-name,.name")) target.insertAdjacentElement("afterend", button);
      else target.appendChild(button);
      styleCompactButton(button);
    }
  },
  {
    // Anything else but videos and live cards: a corner button that asks which field.
    applies: (item) => item.kind !== "video" && item.kind !== "live",
    create: (item, rescan) => {
      const button = actionButton(actionClass);
      button.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        void handleManualBlock(item, rescan);
      });
      (0, import_chunk_ZFC6WNI5.styleAtelierAction)(button);
      return button;
    },
    place: (item, button) => {
      if (window.getComputedStyle(item.el).position === "static") item.el.style.position = "relative";
      item.el.appendChild(button);
    }
  }
];
function hasManualActionButton(item) {
  const selector = `.${actionClass},.${inlineActionClass},.${homeVideoActionClass},.${homeLiveActionClass}`;
  const insertionParent = item.insertionEl !== item.el ? item.insertionEl.parentElement : null;
  return Boolean(
    item.el.querySelector(selector) || item.el.shadowRoot?.querySelector(selector) || insertionParent?.querySelector(selector)
  );
}
function ensureActionButton(item, rescan) {
  if ((0, import_chunk_ZFC6WNI5.isHiddenElement)(item.el) || hasManualActionButton(item)) return;
  const placement = placements.find((candidate) => candidate.applies(item));
  if (!placement) return;
  placement.place(item, placement.create(item, rescan));
}
function findSpaceProfileNameTarget() {
  for (const selector of [
    "#h-name",
    ".h-name",
    ".n-name",
    ".space-header .upinfo-detail__top .nickname",
    ".space-header .name",
    ".h-basic .name",
    ".user-info .name",
    ".username",
    ".nickname"
  ]) {
    const target = document.querySelector(selector);
    if (target && !target.closest("[data-bili-blocker-ui]") && target.textContent?.trim()) {
      return target;
    }
  }
  return null;
}
function readSpaceProfileUser() {
  if (!isSpacePageLocation()) {
    return null;
  }
  const target = findSpaceProfileNameTarget();
  if (!target) {
    return null;
  }
  const uid = parseSpaceProfileUid();
  const name = target.textContent?.replace(/\s+/g, " ").trim() || void 0;
  if (uid === void 0 && !name) {
    return null;
  }
  return { uid, name, target };
}
function handleOwnerBlock(user, target, rescan) {
  const item = {
    kind: "video",
    el: target,
    insertionEl: target,
    uid: user.uid,
    name: user.name,
    title: "UP \u4E2A\u4EBA\u4E3B\u9875"
  };
  return blockWith(item, rescan, getUserBlockChoices(user), "\u624B\u52A8\u5C4F\u853DUP", "\u5F53\u524D\u4E2A\u4EBA\u4E3B\u9875\u6CA1\u6709\u53EF\u63D0\u53D6\u7684 UP \u5B57\u6BB5", { hideCurrent: false });
}
var userKey = (user) => `${user.uid ?? ""}|${user.name ?? ""}`;
function ownerBlockedRules(user) {
  const rules = (0, import_chunk_GUINEFIU.readRuleSnapshot)();
  const blockedRules = [];
  if (user.uid !== void 0) {
    const uidMatch = (0, import_chunk_GUINEFIU.exactMatch)(rules.precise_uid, user.uid);
    if (uidMatch) {
      blockedRules.push({ key: "precise_uid", value: uidMatch.matching });
    }
  }
  if (user.name) {
    const nameMatch = (0, import_chunk_GUINEFIU.exactMatch)(rules.precise_name, user.name);
    if (nameMatch) {
      blockedRules.push({ key: "precise_name", value: nameMatch.matching });
    }
  }
  return blockedRules;
}
function paintOwnerToggle(button, user) {
  const blocked = ownerBlockedRules(user).length > 0;
  const label = user.uid !== void 0 ? `UP ${user.uid}` : `UP ${user.name || ""}`;
  button.dataset.userKey = userKey(user);
  button.dataset.blocked = blocked ? "true" : "";
  const confirming = button.dataset.confirmBlock === "true";
  const labelText = confirming ? "\u786E\u8BA4\uFF1F" : blocked ? "\u5DF2\u5C4F\u853D" : "\u5C4F\u853D";
  if (button.textContent !== labelText) button.textContent = labelText;
  button.title = confirming ? `\u518D\u70B9\u4E00\u6B21${blocked ? "\u89E3\u9664\u5C4F\u853D" : "\u5C4F\u853D"} ${label}` : blocked ? `\u89E3\u9664\u5C4F\u853D ${label}` : `\u5C4F\u853D ${label}`;
  button.disabled = false;
}
function handleOwnerUnblock(user, rescan) {
  const blockedRules = ownerBlockedRules(user);
  if (blockedRules.length === 0) {
    return false;
  }
  const failures = blockedRules.map((rule) => (0, import_chunk_GUINEFIU.removeRuleItem)(rule.key, rule.value)).filter((result) => !result.status);
  if (failures.length > 0) {
    alertManualFailure(String(failures[0].res));
    return false;
  }
  (0, import_chunk_AKDU5LI7.removeHistoryByRules)(blockedRules);
  (0, import_chunk_AKDU5LI7.notifyBlockHistoryChanged)();
  (0, import_chunk_CMSEFQFQ.showInfoLog)(`\u5DF2\u89E3\u9664\u5C4F\u853D\uFF1A${user.name || user.uid || "\u5F53\u524DUP"}`, "success");
  rescan();
  (0, import_chunk_CMSEFQFQ.sound)("success");
  return true;
}
function createOwnerBlockToggle(user, target, rescan, className) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  const paint = () => paintOwnerToggle(button, user);
  paint();
  twoClicks(button, () => {
    if (button.dataset.blocked === "true") handleOwnerUnblock(user, rescan);
    else handleOwnerBlock(user, target(), rescan);
  }, paint);
  const follow = () => {
    if (!button.isConnected) {
      document.removeEventListener(import_chunk_AKDU5LI7.historyChangedEvent, follow);
      window.removeEventListener("atelier-sync-applied", follow);
      return;
    }
    if (button.dataset.confirmBlock !== "true") paint();
  };
  document.addEventListener(import_chunk_AKDU5LI7.historyChangedEvent, follow);
  window.addEventListener("atelier-sync-applied", follow);
  (0, import_chunk_ZFC6WNI5.styleAtelierAction)(button);
  return button;
}
function ensureSpaceProfileBlockButton(rescan) {
  const profileUser = readSpaceProfileUser();
  if (!profileUser) {
    return;
  }
  const { target } = profileUser;
  const existingButton = target.parentElement?.querySelector(`.${spaceProfileActionClass}`) || target.querySelector(`.${spaceProfileActionClass}`);
  if (existingButton?.dataset.userKey === userKey(profileUser)) {
    paintOwnerToggle(existingButton, profileUser);
    return;
  }
  existingButton?.remove();
  const button = createOwnerBlockToggle(profileUser, () => target, rescan, spaceProfileActionClass);
  styleCompactButton(button);
  target.insertAdjacentElement("afterend", button);
}
function extractProfileUser(container) {
  const profileData = container.__data?.card;
  const profileUid = Number.parseInt(String(profileData?.mid ?? ""), 10);
  const profileName = String(profileData?.name ?? "").trim();
  if (Number.isFinite(profileUid) || profileName) {
    return { uid: Number.isFinite(profileUid) ? profileUid : void 0, name: profileName || void 0 };
  }
  const vueUserData = container.querySelector(".user-card-m-exp.card-loaded")?.__vue__?.userData;
  const vueUid = Number.parseInt(String(vueUserData?.mid ?? ""), 10);
  const vueName = String(vueUserData?.name ?? "").trim();
  if (Number.isFinite(vueUid) || vueName) {
    return { uid: Number.isFinite(vueUid) ? vueUid : void 0, name: vueName || void 0 };
  }
  const searchRoot = container.shadowRoot || container;
  const link = searchRoot.querySelector('a[href*="space.bilibili.com/"]');
  const uid = parseUid(link?.href) ?? parseUid(container.outerHTML.slice(0, 700));
  const name = link?.textContent?.trim() || searchRoot.querySelector(".name,.nickname,.username,.user-name")?.textContent?.trim();
  return { uid, name: name || void 0 };
}
function ensureProfileBlockButtons(rescan) {
  const containers = Array.from(
    document.querySelectorAll(".usercard-wrap,.up-panel-container,bili-user-profile,.bili-user-profile")
  );
  for (const container of containers) {
    const searchRoot = container.shadowRoot || container;
    if (container.closest("[data-bili-blocker-ui]")) {
      continue;
    }
    const existing = searchRoot.querySelector(`.${profileActionClass}`);
    if (existing) {
      (0, import_chunk_ZFC6WNI5.placeVideoUpAction)(searchRoot, existing, "block");
      continue;
    }
    const user = extractProfileUser(container);
    if (user.uid === void 0 && !user.name) {
      continue;
    }
    const target = searchRoot.querySelector("#action") || searchRoot.querySelector(".user,.name,.nickname,.username,.user-name") || searchRoot.querySelector('a[href*="space.bilibili.com/"]') || container;
    const button = actionButton(profileActionClass, user.uid !== void 0 ? `\u5C4F\u853D UID ${user.uid}` : `\u5C4F\u853D\u7528\u6237 ${user.name}`);
    styleCompactButton(button);
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const feedback = (0, import_chunk_CMSEFQFQ.soundTask)();
      const result = user.uid !== void 0 ? (0, import_chunk_GUINEFIU.addRuleItem)("precise_uid", user.uid) : (0, import_chunk_GUINEFIU.addRuleItem)("precise_name", user.name);
      void (0, import_chunk_AKDU5LI7.atelierAlert)(String(result.res));
      feedback.finish(result.status ? "success" : result.res === "\u5DF2\u5B58\u5728\u6B64\u5185\u5BB9" ? "click" : "error");
      if (result.status) {
        rescan();
      }
    });
    if ((0, import_chunk_ZFC6WNI5.placeVideoUpAction)(searchRoot, button, "block")) continue;
    insertAfterLinkOrAppend(target, button);
  }
}
function createUpBlockButton(user, rescan) {
  const button = createOwnerBlockToggle(user, () => button, rescan, "vl-up-block");
  return button;
}
function localHiddenNote(hidden) {
  return hidden > 0 && (0, import_chunk_CMSEFQFQ.readUiPreferences)().hiddenCount && !(0, import_chunk_ZFC6WNI5.isShowingBlocked)() ? ` \xB7 \u672C\u5730\u9690\u85CF ${hidden}` : "";
}
function onLocalHiddenNoteChange(paint, signal) {
  window.addEventListener(import_chunk_CMSEFQFQ.appearanceChanged, paint, { signal });
  window.addEventListener(import_chunk_ZFC6WNI5.blockedVisibilityChangedEvent, paint, { signal });
}
var commentTags = /* @__PURE__ */ new Set(["BILI-COMMENT-THREAD-RENDERER", "BILI-COMMENT-REPLY-RENDERER"]);
var composedParent = (node) => node.parentNode instanceof ShadowRoot ? node.parentNode.host : node.parentNode;
function hiddenComments(area) {
  let hidden = 0;
  for (const element of (0, import_chunk_ZFC6WNI5.concealedElements)()) {
    if (!element.isConnected || !commentTags.has(element.tagName)) continue;
    let inside = false, underHidden = false;
    for (let node = composedParent(element); node; node = composedParent(node)) {
      if (node === area) {
        inside = true;
        break;
      }
      if (node instanceof HTMLElement && commentTags.has(node.tagName) && (0, import_chunk_ZFC6WNI5.isHiddenElement)(node)) underHidden = true;
    }
    if (inside && !underHidden) hidden++;
  }
  return hidden;
}
function paintNativeHiddenNotes() {
  for (const area of document.querySelectorAll("bili-comments")) {
    const header = area.shadowRoot?.querySelector("bili-comments-header-renderer");
    const count = header?.shadowRoot?.querySelector("#title > #count");
    if (!count) continue;
    const note = localHiddenNote(hiddenComments(area));
    let label = count.querySelector(":scope > .atelier-hidden-note");
    if (!note) {
      label?.remove();
      continue;
    }
    if (!label) {
      label = document.createElement("span");
      label.className = "atelier-hidden-note";
      label.setAttribute("data-bili-blocker-ui", "");
      label.style.cssText = "margin-left:4px;color:var(--text4,#c9ccd0);font-weight:normal;white-space:nowrap";
      count.append(label);
    }
    if (label.textContent !== note) label.textContent = note;
  }
}
  },
  "./core-blocker-content-editor.js"(require, module, exports) {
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
  LocalFollowApi: () => LocalFollowApi,
  addLocalFollow: () => addLocalFollow,
  addRuleItem: () => addRuleItem,
  blockExactFuzzyRegex: () => blockExactFuzzyRegex,
  blockedUserSyncStore: () => blockedUserSyncStore,
  createLocalFollowGroup: () => createLocalFollowGroup,
  deleteLocalFollowGroup: () => deleteLocalFollowGroup,
  editContentRule: () => editContentRule,
  exactMatch: () => exactMatch,
  exportNonEmptyRuleSnapshot: () => exportNonEmptyRuleSnapshot,
  formatRuleText: () => formatRuleText,
  importRuleSnapshot: () => importRuleSnapshot,
  invertLocalFollowMembership: () => invertLocalFollowMembership,
  isUserBlockDecision: () => isUserBlockDecision,
  localFollowBackup: () => localFollowBackup,
  localFollowBatch: () => localFollowBatch,
  localFollowChangedEvent: () => localFollowChangedEvent,
  localFollowFeatures: () => localFollowFeatures,
  localFollowIsSent: () => localFollowIsSent,
  localFollowKnown: () => localFollowKnown,
  localFollowMd5: () => localFollowMd5,
  localFollowPending: () => localFollowPending,
  localFollowRecords: () => localFollowRecords,
  localFollowSnapshot: () => localFollowSnapshot,
  localFollowWbiQuery: () => localFollowWbiQuery,
  manageContentRules: () => manageContentRules,
  markLocalFollowSent: () => markLocalFollowSent,
  matchContent: () => matchContent,
  mergeLocalFollowOperations: () => mergeLocalFollowOperations,
  mergeRemoteLocalFollow: () => mergeRemoteLocalFollow,
  moveLocalFollowGroup: () => moveLocalFollowGroup,
  normalizeLocalUid: () => normalizeLocalUid,
  onLocalFollowMutation: () => onLocalFollowMutation,
  parseLocalFollowBatch: () => parseLocalFollowBatch,
  parseLocalFollowInput: () => parseLocalFollowInput,
  parseRuleText: () => parseRuleText,
  pruneHiddenLocalFollowKeys: () => pruneHiddenLocalFollowKeys,
  readLocalFollowCache: () => readLocalFollowCache,
  readLocalFollowOutbox: () => readLocalFollowOutbox,
  readLocalFollowPreferences: () => readLocalFollowPreferences,
  readRuleSnapshot: () => readRuleSnapshot,
  recordLocalFollowVisit: () => recordLocalFollowVisit,
  removeLocalFollow: () => removeLocalFollow,
  removeLocalFollows: () => removeLocalFollows,
  removeRuleItem: () => removeRuleItem,
  renameLocalFollowGroup: () => renameLocalFollowGroup,
  renderHistoryPanel: () => renderHistoryPanel,
  restoreLocalFollowSnapshot: () => restoreLocalFollowSnapshot,
  ruleDefinitions: () => ruleDefinitions,
  safeLocalFace: () => safeLocalFace,
  setLocalFollowGroupIcon: () => setLocalFollowGroupIcon,
  setLocalFollowMembership: () => setLocalFollowMembership,
  shortReadableText: () => shortReadableText,
  startLocalFollowingStore: () => startLocalFollowingStore,
  storeConsolidatedLocalFollowBatch: () => storeConsolidatedLocalFollowBatch,
  writeLocalFollowCache: () => writeLocalFollowCache,
  writeLocalFollowOutbox: () => writeLocalFollowOutbox,
  writeLocalFollowPreferences: () => writeLocalFollowPreferences,
  writeRuleList: () => writeRuleList
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
var uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
var lexical = (a, b) => a < b ? -1 : a > b ? 1 : 0;
var validUuid = (value) => typeof value === "string" && value.length === 36 && uuidPattern.test(value);
var validUid = (value) => /^[1-9][0-9]*$/.exec(value)?.[0] === value && Number.isSafeInteger(Number(value));
function fields(value, names) {
  return value !== null && typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === names.length && names.every((name) => Object.prototype.hasOwnProperty.call(value, name));
}
function validFace(value) {
  if (typeof value !== "string") return false;
  if (value === "") return true;
  if (!/^https?:\/\//.test(value) || /\s/.test(value)) return false;
  try {
    const url = new URL(value);
    return Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}
function readKey(key) {
  if (typeof key !== "string") throw new Error("\u672C\u5730\u5173\u6CE8\u6761\u76EE\u952E\u635F\u574F");
  const parts = key.split(":");
  if (parts.length === 2 && parts[0] === "follow" && validUid(parts[1])) return { kind: "follow", uid: parts[1] };
  if (parts.length === 2 && parts[0] === "group" && validUuid(parts[1])) return { kind: "group", group: parts[1] };
  if (parts.length === 2 && parts[0] === "group-icon" && validUuid(parts[1])) return { kind: "icon", group: parts[1] };
  if (parts.length === 4 && parts[0] === "member" && validUid(parts[1]) && validUuid(parts[2]) && validUuid(parts[3]))
    return { kind: "member", uid: parts[1], generation: parts[2], group: parts[3] };
  if (key === "group-order") return { kind: "order" };
  throw new Error("\u672C\u5730\u5173\u6CE8\u6761\u76EE\u952E\u635F\u574F");
}
function readValue(key, value) {
  switch (key.kind) {
    case "follow":
      if (value === null) return null;
      if (fields(value, ["name", "face", "addedAt"]) && typeof value.name === "string" && validFace(value.face) && typeof value.addedAt === "number" && Number.isSafeInteger(value.addedAt) && value.addedAt >= 0)
        return { name: value.name, face: value.face, addedAt: value.addedAt };
      break;
    case "group":
      if (value === null) return null;
      if (typeof value === "string" && value.length > 0 && value === value.trim()) return value;
      break;
    case "member":
      if (typeof value === "boolean") return value;
      break;
    case "icon":
      if (Number.isInteger(value) && value > 0 && value <= 65535) return value;
      break;
    case "order":
      if (Array.isArray(value) && value.every(validUuid) && new Set(value).size === value.length) return [...value];
  }
  throw new Error("\u672C\u5730\u5173\u6CE8\u6761\u76EE\u503C\u635F\u574F");
}
function readOperation(input) {
  if (!fields(input, ["id", "key", "value", "parents"]) || !validUuid(input.id) || !Array.isArray(input.parents) || !input.parents.every(validUuid) || new Set(input.parents).size !== input.parents.length || input.parents.includes(input.id))
    throw new Error("\u672C\u5730\u5173\u6CE8\u64CD\u4F5C\u635F\u574F");
  const key = readKey(input.key);
  return { id: input.id, key: input.key, value: readValue(key, input.value), parents: [...input.parents].sort(lexical) };
}
function parseLocalFollowBatch(input) {
  if (!fields(input, ["schema", "version", "operations"]) || input.schema !== "bili-atelier-local-following" || input.version !== 1 && input.version !== 2 || !Array.isArray(input.operations) || input.operations.length > 1e4)
    throw new Error("\u4E0D\u652F\u6301\u7684\u672C\u5730\u5173\u6CE8\u540C\u6B65\u683C\u5F0F\u6216\u7248\u672C");
  const operations = input.operations.map(readOperation);
  if (new Set(operations.map((o) => o.id)).size !== operations.length) throw new Error("\u672C\u5730\u5173\u6CE8\u6279\u6B21\u5305\u542B\u91CD\u590D\u64CD\u4F5C ID");
  return { schema: "bili-atelier-local-following", version: input.version, operations };
}
function localFollowBatch(operations) {
  const version = operations.some((o) => o.key.startsWith("group-icon:")) ? 2 : 1;
  return parseLocalFollowBatch({ schema: "bili-atelier-local-following", version, operations });
}
function mergeLocalFollowOperations(...arrays) {
  const map = /* @__PURE__ */ new Map();
  for (const array of arrays) for (const input of array) {
    const op = readOperation(input), previous = map.get(op.id);
    if (previous && JSON.stringify(previous) !== JSON.stringify(op)) throw new Error("\u672C\u5730\u5173\u6CE8\u64CD\u4F5C ID \u51B2\u7A81");
    map.set(op.id, op);
  }
  const groupKeys = new Set([...map.values()].filter((o) => o.key.startsWith("group:")).map((o) => o.key));
  const degrees = /* @__PURE__ */ new Map(), children = /* @__PURE__ */ new Map();
  for (const op of map.values()) {
    degrees.set(op.id, op.parents.length);
    for (const parentId of op.parents) {
      const parent = map.get(parentId);
      if (!parent) throw new Error("\u672C\u5730\u5173\u6CE8\u5386\u53F2\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u6062\u590D\u7F3A\u5931\u6587\u4EF6");
      if (parent.key !== op.key) throw new Error("\u672C\u5730\u5173\u6CE8\u64CD\u4F5C\u8DE8\u6761\u76EE\u5F15\u7528\u7236\u8BB0\u5F55");
      if (!children.has(parentId)) children.set(parentId, []);
      children.get(parentId).push(op.id);
    }
    const key = readKey(op.key);
    if (key.kind === "member") {
      const generation = map.get(key.generation);
      if (!generation || generation.key !== `follow:${key.uid}` || generation.value === null || !groupKeys.has(`group:${key.group}`))
        throw new Error("\u672C\u5730\u5173\u6CE8\u6210\u5458\u5F15\u7528\u4E0D\u5B58\u5728\u7684\u8D26\u53F7\u4EE3\u6216\u5206\u7EC4");
    }
    if (key.kind === "icon" && !groupKeys.has(`group:${key.group}`)) throw new Error("\u672C\u5730\u5173\u6CE8\u56FE\u6807\u5F15\u7528\u4E0D\u5B58\u5728\u7684\u5206\u7EC4");
    if (key.kind === "order" && op.value.some((id) => !groupKeys.has(`group:${id}`)))
      throw new Error("\u672C\u5730\u5173\u6CE8\u6392\u5E8F\u5F15\u7528\u4E0D\u5B58\u5728\u7684\u5206\u7EC4");
  }
  const queue = [...degrees].filter(([, n]) => n === 0).map(([id]) => id);
  for (let i = 0; i < queue.length; i++) for (const id of children.get(queue[i]) || []) {
    degrees.set(id, degrees.get(id) - 1);
    if (degrees.get(id) === 0) queue.push(id);
  }
  if (queue.length !== map.size) throw new Error("\u672C\u5730\u5173\u6CE8\u5386\u53F2\u5B58\u5728\u5FAA\u73AF\u5F15\u7528");
  return [...map.values()].sort((a, b) => lexical(a.id, b.id));
}
function headsOf(operations) {
  const covered = new Set(operations.flatMap((o) => o.parents));
  const heads = /* @__PURE__ */ new Map();
  for (const op of operations) if (!covered.has(op.id)) {
    if (!heads.has(op.key)) heads.set(op.key, []);
    heads.get(op.key).push(op);
  }
  return heads;
}
function localFollowFrontier(operations) {
  return headsOf(mergeLocalFollowOperations(operations));
}
function winner(heads) {
  return heads.find((o) => o.value === null || o.value === false) || heads[heads.length - 1];
}
function materializeLocalFollow(operations) {
  const heads = localFollowFrontier(operations), groupMap = /* @__PURE__ */ new Map();
  for (const [key, ops] of heads) if (key.startsWith("group:")) {
    const value = winner(ops).value;
    if (value === null) continue;
    const id = key.slice(6), icon = heads.get(`group-icon:${id}`);
    groupMap.set(id, icon ? { id, name: value, icon: winner(icon).value } : { id, name: value });
  }
  const orderHeads = heads.get("group-order");
  const order = orderHeads ? winner(orderHeads).value.filter((id) => groupMap.has(id)) : [];
  const ordered = new Set(order);
  order.push(...[...groupMap.keys()].filter((id) => !ordered.has(id)).sort(lexical));
  const groups = order.map((id) => groupMap.get(id));
  const accounts = [];
  for (const [key, ops] of heads) if (key.startsWith("follow:")) {
    const chosen = winner(ops);
    if (chosen.value === null) continue;
    const uid = key.slice(7), generations = ops.map((o) => o.id);
    const groupIds = order.filter((group) => {
      const memberships = generations.flatMap((generation) => heads.get(`member:${uid}:${generation}:${group}`) || []);
      return memberships.some((o) => o.value === true) && !memberships.some((o) => o.value === false);
    });
    accounts.push({ uid, ...chosen.value, generations, groupIds });
  }
  accounts.sort((a, b) => a.uid.length - b.uid.length || lexical(a.uid, b.uid));
  return { accounts, groups };
}
var prefix = "AtelierLocalFollow_";
var outboxKey = `${prefix}outbox`;
var localFollowChangedEvent = "atelier-local-following-changed";
var listeners = /* @__PURE__ */ new Set();
var uuid = () => crypto.randomUUID();
var recordKeys = () => GM_listValues().filter((key) => key.startsWith(prefix + "record_") || key.startsWith(prefix + "pull_")).sort();
function localFollowRecords(keys = recordKeys()) {
  const result = /* @__PURE__ */ new Map();
  const add = (id, raw) => {
    if (!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(id)) throw new Error("\u672C\u5730\u5173\u6CE8\u65E5\u5FD7\u6587\u4EF6\u540D\u635F\u574F");
    const batch = parseLocalFollowBatch(raw);
    const old = result.get(id);
    if (old && canonicalBatch(old) !== canonicalBatch(batch)) {
      throw new Error("\u672C\u5730\u5173\u6CE8\u6279\u6B21 ID \u51B2\u7A81");
    }
    result.set(id, batch);
  };
  for (const key of keys) {
    if (key.startsWith(prefix + "record_")) add(key.slice((prefix + "record_").length), GM_getValue(key));
    else if (key.startsWith(prefix + "pull_")) {
      const value = GM_getValue(key);
      if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("\u672C\u5730\u5173\u6CE8\u62C9\u53D6\u65E5\u5FD7\u635F\u574F");
      for (const [id, raw] of Object.entries(value)) add(id, raw);
    }
  }
  return [...result].sort(([a], [b]) => a.localeCompare(b));
}
var memo;
var localFollowKnown = () => {
  const keys = recordKeys(), names = keys.join("\n");
  if (memo?.names !== names) memo = { names, known: mergeLocalFollowOperations(...localFollowRecords(keys).map(([, batch]) => batch.operations)) };
  return memo.known;
};
var localFollowSnapshot = () => {
  const known = localFollowKnown();
  return memo.snapshot ??= materializeLocalFollow(known);
};
var localFollowIsSent = (id) => GM_getValue(prefix + "sent_" + id, false) === true;
var markLocalFollowSent = (id) => {
  GM_setValue(prefix + "sent_" + id, true);
};
var localFollowPending = () => localFollowRecords().filter(([id]) => !localFollowIsSent(id)).reduce((n, [, batch]) => n + batch.operations.length, 0);
var localFollowHasMerged = () => GM_getValue(prefix + "merged", false) === true;
var localFollowBackup = () => GM_getValue(prefix + "backup", null);
function onLocalFollowMutation(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
function notify(local) {
  window.dispatchEvent(new Event(localFollowChangedEvent));
  if (local) for (const listener of listeners) listener();
}
function pulse() {
  GM_setValue(prefix + "pulse", uuid());
}
var started = false;
function startLocalFollowingStore() {
  if (started) return;
  started = true;
  if (typeof GM_addValueChangeListener === "function") GM_addValueChangeListener(prefix + "pulse", (_, __, ___, remote) => {
    if (remote) notify(false);
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) notify(false);
  });
}
function mergeRemoteLocalFollow(remote) {
  const parsed = remote.map(([id, raw]) => {
    if (!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(id)) throw new Error("\u8FDC\u7AEF\u672C\u5730\u5173\u6CE8\u6279\u6B21\u540D\u79F0\u65E0\u6548");
    return [id, parseLocalFollowBatch(raw)];
  });
  const current = localFollowRecords();
  const all = new Map(current);
  for (const [id, incoming] of parsed) {
    const existing = all.get(id);
    if (existing && canonicalBatch(existing) !== canonicalBatch(incoming)) throw new Error("\u672C\u5730\u5173\u6CE8\u6279\u6B21 ID \u51B2\u7A81");
    all.set(id, incoming);
  }
  mergeLocalFollowOperations(...[...all.values()].map((batch) => batch.operations));
  if (!localFollowHasMerged()) {
    if (localFollowBackup() === null) GM_setValue(prefix + "backup", {
      schema: "bili-atelier-local-following-backup",
      version: 1,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      snapshot: localFollowSnapshot(),
      batches: Object.fromEntries(current)
    });
  }
  if (parsed.length) GM_setValue(prefix + "pull_" + uuid(), Object.fromEntries(parsed));
  for (const [id] of parsed) markLocalFollowSent(id);
  GM_setValue(prefix + "merged", true);
  pulse();
  notify(false);
}
function canonicalBatch(batch) {
  return JSON.stringify(batch.operations.map((op) => ({ id: op.id, key: op.key, value: op.value, parents: [...op.parents].sort() })).sort((a, b) => a.id.localeCompare(b.id)));
}
function edit(intent) {
  const known = localFollowKnown();
  const changes = intent(materializeLocalFollow(known));
  if (!changes.length) return;
  const heads = localFollowFrontier(known);
  const operations = [];
  for (const [key, value] of changes) {
    const operation = { id: uuid(), key, value, parents: (heads.get(key) ?? []).map((head) => head.id).sort() };
    operations.push(operation);
    heads.set(key, [operation]);
  }
  mergeLocalFollowOperations(known, operations);
  if (operations.length <= 1e4) GM_setValue(prefix + "record_" + uuid(), localFollowBatch(operations));
  else {
    const transaction = {};
    for (let index = 0; index < operations.length; index += 1e4) transaction[uuid()] = localFollowBatch(operations.slice(index, index + 1e4));
    GM_setValue(prefix + "pull_" + uuid(), transaction);
  }
  pulse();
  notify(true);
}
function normalizeLocalUid(value) {
  const text = String(value ?? "").trim();
  return /^[1-9]\d*$/.test(text) && Number.isSafeInteger(Number(text)) ? text : null;
}
function parseLocalFollowInput(value) {
  const direct = normalizeLocalUid(value);
  if (direct) return direct;
  try {
    const url = new URL(value.trim().replace(/^\/\//, "https://"));
    if (url.hostname !== "space.bilibili.com" || !/^https?:$/.test(url.protocol) || url.username || url.password || url.port) return null;
    return normalizeLocalUid(url.pathname.match(/^\/(\d+)(?:\/|$)/)?.[1]);
  } catch {
    return null;
  }
}
function safeLocalFace(value) {
  if (typeof value !== "string" || !value) return "";
  try {
    const url = new URL(value.startsWith("//") ? "https:" + value : value);
    return /^https?:$/.test(url.protocol) && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}
function addLocalFollow(profile, now = Date.now()) {
  const uid = normalizeLocalUid(profile.uid);
  if (!uid) throw new Error("\u65E0\u6548\u7684\u8D26\u53F7 UID");
  edit((snapshot) => snapshot.accounts.some((account) => account.uid === uid) ? [] : [
    [`follow:${uid}`, { name: String(profile.name).trim(), face: safeLocalFace(profile.face), addedAt: now }]
  ]);
}
function removeLocalFollow(uid) {
  removeLocalFollows([uid]);
}
function removeLocalFollows(uids) {
  const selected = new Set(uids);
  edit((snapshot) => snapshot.accounts.filter((account) => selected.has(account.uid)).map((account) => [`follow:${account.uid}`, null]));
}
function createLocalFollowGroup(name) {
  const id = uuid();
  edit((snapshot) => [[`group:${id}`, name.trim()], ["group-order", [...snapshot.groups.map((group) => group.id), id]]]);
  return id;
}
function renameLocalFollowGroup(id, name) {
  edit((snapshot) => {
    if (!snapshot.groups.some((group) => group.id === id)) throw new Error("\u8BE5\u5206\u7EC4\u5DF2\u88AB\u5220\u9664");
    return [[`group:${id}`, name.trim()]];
  });
}
function deleteLocalFollowGroup(id) {
  edit((snapshot) => snapshot.groups.some((group) => group.id === id) ? [[`group:${id}`, null]] : []);
}
function moveLocalFollowGroup(id, direction) {
  edit((snapshot) => {
    const order = snapshot.groups.map((group) => group.id), index = order.indexOf(id);
    if (index < 0 || index + direction < 0 || index + direction >= order.length) return [];
    [order[index], order[index + direction]] = [order[index + direction], order[index]];
    return [["group-order", order]];
  });
}
function setLocalFollowGroupIcon(id, icon) {
  edit((snapshot) => {
    const group = snapshot.groups.find((group2) => group2.id === id);
    if (!group) throw new Error("\u8BE5\u5206\u7EC4\u5DF2\u88AB\u5220\u9664");
    return group.icon === icon ? [] : [[`group-icon:${id}`, icon]];
  });
}
function invertLocalFollowMembership(uids, groupId) {
  const chosen = new Set(uids);
  edit((snapshot) => {
    if (!snapshot.groups.some((group) => group.id === groupId)) throw new Error("\u8BE5\u5206\u7EC4\u5DF2\u88AB\u5220\u9664");
    return snapshot.accounts.filter((account) => chosen.has(account.uid)).flatMap((account) => account.generations.map((generation) => [`member:${account.uid}:${generation}:${groupId}`, !account.groupIds.includes(groupId)]));
  });
}
function setLocalFollowMembership(uids, groupId, member) {
  const chosen = new Set(uids);
  edit((snapshot) => {
    if (!snapshot.groups.some((group) => group.id === groupId)) throw new Error("\u8BE5\u5206\u7EC4\u5DF2\u88AB\u5220\u9664");
    return snapshot.accounts.filter((account) => chosen.has(account.uid)).flatMap((account) => account.generations.map((generation) => [`member:${account.uid}:${generation}:${groupId}`, member]));
  });
}
function readLocalFollowCache(uid) {
  return GM_getValue(prefix + "cache_" + uid, {}) || {};
}
function writeLocalFollowCache(uid, patch) {
  if (!normalizeLocalUid(uid)) return;
  const current = readLocalFollowCache(uid), updates = { ...current.updates };
  for (const [kind, value] of Object.entries(patch.updates ?? {})) if (Number.isSafeInteger(value) && value > (updates[kind] ?? 0)) updates[kind] = value;
  GM_setValue(prefix + "cache_" + uid, { ...current, ...patch, updates });
  pulse();
  notify(false);
}
function recordLocalFollowVisit(uid, now = Date.now()) {
  if (localFollowSnapshot().accounts.some((account) => account.uid === uid)) writeLocalFollowCache(uid, { viewedAt: now });
}
var readLocalFollowPreferences = () => GM_getValue(prefix + "preferences", null);
var writeLocalFollowPreferences = (value) => GM_setValue(prefix + "preferences", value);
function restoreLocalFollowSnapshot(target) {
  const known = localFollowKnown();
  const current = materializeLocalFollow(known);
  const heads = localFollowFrontier(known);
  const operations = [];
  const pushOp = (key, value) => {
    const operation = { id: uuid(), key, value, parents: (heads.get(key) ?? []).map((h) => h.id).sort() };
    operations.push(operation);
    heads.set(key, [operation]);
    return operation;
  };
  const currentGroups = new Map(current.groups.map((g) => [g.id, g]));
  const targetGroupIds = [];
  const targetGroupSet = /* @__PURE__ */ new Set();
  for (const g of target.groups) {
    const name = String(g.name ?? "").trim();
    if (!name || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(g.id) || targetGroupSet.has(g.id)) continue;
    targetGroupSet.add(g.id);
    targetGroupIds.push(g.id);
    const existing = currentGroups.get(g.id);
    if (!existing || existing.name !== name) pushOp(`group:${g.id}`, name);
    if (typeof g.icon === "number" && Number.isInteger(g.icon) && g.icon > 0 && g.icon <= 65535 && existing?.icon !== g.icon) {
      pushOp(`group-icon:${g.id}`, g.icon);
    }
  }
  for (const oldGroup of current.groups) {
    if (!targetGroupSet.has(oldGroup.id)) pushOp(`group:${oldGroup.id}`, null);
  }
  const currentOrder = current.groups.map((g) => g.id).filter((id) => targetGroupSet.has(id));
  if (targetGroupIds.length !== currentOrder.length || targetGroupIds.some((id, idx) => currentOrder[idx] !== id)) {
    if (targetGroupIds.length) pushOp("group-order", targetGroupIds);
  }
  const currentAccounts = new Map(current.accounts.map((a) => [a.uid, a]));
  const targetAccountSet = /* @__PURE__ */ new Set();
  for (const a of target.accounts) {
    const uid = normalizeLocalUid(a.uid);
    if (!uid || targetAccountSet.has(uid)) continue;
    targetAccountSet.add(uid);
    const existing = currentAccounts.get(uid);
    const desiredGroups = new Set((a.groupIds ?? []).filter((id) => targetGroupSet.has(id)));
    if (!existing) {
      const addedAt = Number.isSafeInteger(a.addedAt) && a.addedAt >= 0 ? a.addedAt : Date.now();
      const followOp = pushOp(`follow:${uid}`, { name: String(a.name ?? "").trim(), face: safeLocalFace(a.face), addedAt });
      for (const gid of targetGroupIds) if (desiredGroups.has(gid)) pushOp(`member:${uid}:${followOp.id}:${gid}`, true);
    } else {
      for (const gid of targetGroupIds) {
        const want = desiredGroups.has(gid);
        if (existing.groupIds.includes(gid) !== want) {
          for (const generation of existing.generations) pushOp(`member:${uid}:${generation}:${gid}`, want);
        }
      }
    }
  }
  for (const oldAccount of current.accounts) {
    if (!targetAccountSet.has(oldAccount.uid)) pushOp(`follow:${oldAccount.uid}`, null);
  }
  if (!operations.length) return;
  mergeLocalFollowOperations(known, operations);
  if (operations.length <= 1e4) GM_setValue(prefix + "record_" + uuid(), localFollowBatch(operations));
  else {
    const transaction = {};
    for (let index = 0; index < operations.length; index += 1e4) transaction[uuid()] = localFollowBatch(operations.slice(index, index + 1e4));
    GM_setValue(prefix + "pull_" + uuid(), transaction);
  }
  pulse();
  notify(true);
}
function readLocalFollowOutbox() {
  const raw = GM_getValue(outboxKey, null);
  if (!Array.isArray(raw)) return [];
  return raw.filter((e) => e && typeof e.id === "string" && e.batch && Array.isArray(e.sources)).map((e) => ({ id: e.id, batch: parseLocalFollowBatch(e.batch), sources: e.sources.filter((s) => typeof s === "string") }));
}
function writeLocalFollowOutbox(entries) {
  if (entries.length) GM_setValue(outboxKey, entries);
  else if (typeof GM_deleteValue === "function") GM_deleteValue(outboxKey);
  else GM_setValue(outboxKey, []);
}
function storeConsolidatedLocalFollowBatch(id, batch, sources = []) {
  GM_setValue(prefix + "pull_" + uuid(), { [id]: batch });
  markLocalFollowSent(id);
  for (const source of sources) markLocalFollowSent(source);
}
function pruneHiddenLocalFollowKeys(hiddenIds) {
  if (!hiddenIds.size || typeof GM_deleteValue !== "function") return;
  for (const key of GM_listValues()) {
    if (key.startsWith(prefix + "record_")) {
      const id = key.slice((prefix + "record_").length);
      if (hiddenIds.has(id) && localFollowIsSent(id)) {
        GM_deleteValue(key);
        GM_deleteValue(prefix + "sent_" + id);
      }
    } else if (key.startsWith(prefix + "pull_")) {
      const value = GM_getValue(key);
      if (!value || typeof value !== "object") continue;
      const entries = Object.entries(value);
      if (!entries.some(([id]) => hiddenIds.has(id))) continue;
      const remaining = entries.filter(([id]) => !hiddenIds.has(id));
      if (remaining.length) GM_setValue(key, Object.fromEntries(remaining));
      else GM_deleteValue(key);
      for (const [id] of entries) if (hiddenIds.has(id)) GM_deleteValue(prefix + "sent_" + id);
    }
  }
}
var localFollowApiUrl = (value) => (0, import_chunk_AKDU5LI7.allowedRead)(import_chunk_AKDU5LI7.endpoints.gm, value, "\u65E0\u6548\u7684\u672C\u5730\u5173\u6CE8\u53EA\u8BFB\u63A5\u53E3");
var localFollowGmRequest = (value, signal) => new Promise((resolve, reject) => {
  const url = localFollowApiUrl(value);
  let done = false, request;
  const finish = (error, data) => {
    if (done) return;
    done = true;
    signal.removeEventListener("abort", cancel);
    if (error) reject(error);
    else resolve(data);
  };
  const cancel = () => {
    if (done) return;
    finish(new DOMException("\u68C0\u67E5\u5DF2\u53D6\u6D88", "AbortError"));
    request?.abort?.();
  };
  if (signal.aborted) {
    cancel();
    return;
  }
  signal.addEventListener("abort", cancel, { once: true });
  try {
    request = GM_xmlhttpRequest({
      method: "GET",
      url,
      anonymous: false,
      timeout: 2e4,
      headers: { Accept: "application/json" },
      onload: (response) => {
        try {
          if (response.finalUrl) localFollowApiUrl(response.finalUrl);
          if (response.status < 200 || response.status >= 300) throw new import_chunk_AKDU5LI7.BiliReadError(`\u8BFB\u53D6\u5931\u8D25\uFF1AHTTP ${response.status}`, response.status);
          const raw = JSON.parse(response.responseText);
          finish(void 0, raw);
        } catch (error) {
          finish(error);
        }
      },
      onerror: () => finish(new import_chunk_AKDU5LI7.BiliReadError("\u7F51\u7EDC\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u91CD\u8BD5")),
      ontimeout: () => finish(new import_chunk_AKDU5LI7.BiliReadError("\u8BFB\u53D6\u8D85\u65F6\uFF0C\u8BF7\u624B\u52A8\u91CD\u8BD5")),
      onabort: cancel
    });
  } catch (error) {
    finish(error);
  }
});
var localFollowFeatures = "itemOpusStyle,listOnlyfans,opusBigCover,onlyfansVote,decorationCard,onlyfansAssetsV2,forwardListHidden,ugcDelete,onlyfansQaCard";
function localFollowMd5(text) {
  const bytes = new TextEncoder().encode(text), length = Math.ceil((bytes.length + 9) / 64) * 64;
  const data = new Uint8Array(length);
  data.set(bytes);
  data[bytes.length] = 128;
  const view = new DataView(data.buffer);
  view.setUint32(length - 8, bytes.length * 8, true);
  view.setUint32(length - 4, Math.floor(bytes.length / 536870912), true);
  const shifts = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
  let a0 = 1732584193, b0 = 4023233417, c0 = 2562383102, d0 = 271733878;
  for (let offset = 0; offset < length; offset += 64) {
    let a = a0, b = b0, c = c0, d = d0;
    for (let i = 0; i < 64; i++) {
      const round = i >>> 4;
      const f = round === 0 ? b & c | ~b & d : round === 1 ? d & b | ~d & c : round === 2 ? b ^ c ^ d : c ^ (b | ~d);
      const g = round === 0 ? i : round === 1 ? (5 * i + 1) % 16 : round === 2 ? (3 * i + 5) % 16 : 7 * i % 16;
      const n = a + f + Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) + view.getInt32(offset + g * 4, true) | 0;
      const shift = shifts[round * 4 + i % 4], next = b + (n << shift | n >>> 32 - shift) | 0;
      a = d;
      d = c;
      c = b;
      b = next;
    }
    a0 = a0 + a | 0;
    b0 = b0 + b | 0;
    c0 = c0 + c | 0;
    d0 = d0 + d | 0;
  }
  return [a0, b0, c0, d0].flatMap((n) => [0, 8, 16, 24].map((shift) => (n >>> shift & 255).toString(16).padStart(2, "0"))).join("");
}
var mixin = [46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35, 27, 43, 5, 49, 33, 9, 42, 19, 29, 28, 14, 39, 12, 38, 41, 13];
function localFollowWbiQuery(params, key, now = Date.now()) {
  const values = { ...params, wts: String(Math.floor(now / 1e3)) };
  const query = Object.keys(values).sort().map((name) => `${encodeURIComponent(name)}=${encodeURIComponent(values[name].replace(/[!'()*]/g, ""))}`).join("&");
  return `${query}&w_rid=${localFollowMd5(query + key)}`;
}
var beijingDay = (now = Date.now()) => new Date(now + 8 * 36e5).toISOString().slice(0, 10);
var spaceDeviceReqJson = '{"platform":"web","device":"pc","spmid":"333.1387"}';
function shouldInvalidateWbi(error, raw) {
  const status = error instanceof import_chunk_AKDU5LI7.BiliReadError ? error.status : 0;
  const code = Number(raw?.code);
  return status === 412 || code === -352 || code === -403 || code === -412 || code === 412;
}
function successful(raw) {
  if (!raw || raw.code !== 0 || !raw.data || typeof raw.data !== "object") {
    const code = Number(raw?.code);
    throw new import_chunk_AKDU5LI7.BiliReadError(typeof raw?.message === "string" ? raw.message : "\u63A5\u53E3\u8FD4\u56DE\u65E0\u6548\u8D44\u6599", [412, 429].includes(Math.abs(code)) ? Math.abs(code) : 0);
  }
  return raw.data;
}
var LocalFollowApi = class {
  constructor(request = localFollowGmRequest, now = Date.now) {
    this.request = request;
    this.now = now;
    this.key = "";
    this.keyDay = "";
  }
  invalidateSigningKey() {
    this.key = "";
    this.keyDay = "";
  }
  async profile(uid, signal) {
    if (!normalizeLocalUid(uid)) throw new Error("\u8BF7\u8F93\u5165\u6709\u6548\u7684 UID \u6216\u4E2A\u4EBA\u4E3B\u9875\u94FE\u63A5");
    const card = successful(await this.request(`https://api.bilibili.com/x/web-interface/card?mid=${uid}`, signal)).card;
    if (normalizeLocalUid(card?.mid) !== uid || typeof card?.name !== "string" || !card.name.trim()) throw new Error("\u672A\u53D6\u5F97\u8BE5\u8D26\u53F7\u7684\u6709\u6548\u8D44\u6599");
    return { uid, name: card.name.trim(), face: safeLocalFace(card.face) };
  }
  /** One lookup serves every concurrent read. It owns its signal, so one
   * read's timeout or stop never fails the others; a failed lookup is
   * forgotten and the next read tries again. */
  async signingKey(signal) {
    const day = beijingDay(this.now());
    if (this.key && this.keyDay === day) return this.key;
    const lookup = this.keyLookup ??= this.lookupKey(day).finally(() => {
      this.keyLookup = void 0;
    });
    return await Promise.race([lookup, new Promise((_, reject) => {
      const stop = () => reject(new DOMException("\u68C0\u67E5\u5DF2\u53D6\u6D88", "AbortError"));
      if (signal.aborted) stop();
      else signal.addEventListener("abort", stop, { once: true });
    })]);
  }
  async lookupKey(day) {
    const raw = await this.request("https://api.bilibili.com/x/web-interface/nav", new AbortController().signal);
    const images = raw?.data?.wbi_img;
    const pieces = [images?.img_url, images?.sub_url].map((value) => {
      try {
        return new URL(value).pathname.split("/").pop()?.split(".")[0] ?? "";
      } catch {
        return "";
      }
    }).join("");
    if (!/^[0-9a-f]{64}$/i.test(pieces)) throw new import_chunk_AKDU5LI7.BiliReadError("\u672A\u53D6\u5F97\u516C\u5F00\u7B7E\u540D\u4FE1\u606F", [412, 429].includes(Math.abs(Number(raw?.code))) ? Math.abs(Number(raw.code)) : 0);
    this.key = mixin.map((index) => pieces[index]).join("");
    this.keyDay = day;
    return this.key;
  }
  async dynamic(uid, signal, offset = "") {
    if (!normalizeLocalUid(uid)) throw new Error("\u65E0\u6548\u8D26\u53F7");
    const key = await this.signingKey(signal);
    if (signal.aborted) throw new DOMException("\u68C0\u67E5\u5DF2\u53D6\u6D88", "AbortError");
    const query = localFollowWbiQuery({
      host_mid: uid,
      offset,
      timezone_offset: String((/* @__PURE__ */ new Date()).getTimezoneOffset()),
      platform: "web",
      features: localFollowFeatures,
      web_location: "333.1387",
      "x-bili-device-req-json": spaceDeviceReqJson
    }, key, this.now());
    let raw;
    try {
      raw = await this.request(`https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/space?${query}`, signal);
    } catch (error) {
      if (shouldInvalidateWbi(error)) this.invalidateSigningKey();
      throw error;
    }
    if (shouldInvalidateWbi(void 0, raw)) this.invalidateSigningKey();
    const data = successful(raw);
    if (!Array.isArray(data.items)) throw new import_chunk_AKDU5LI7.BiliReadError("\u52A8\u6001\u9875\u683C\u5F0F\u65E0\u6548\uFF0C\u4FDD\u7559\u5DF2\u6709\u8BB0\u5F55");
    return data;
  }
  /** Reads an account-feed page with the page's own parameters. A changed
   * offset invalidates any WBI signature, so the query is signed again. */
  async online(nativeUrl, offset, signal) {
    const url = new URL(nativeUrl);
    url.searchParams.set("offset", offset);
    let href = url.href;
    const signed = url.searchParams.has("w_rid");
    if (signed) {
      const params = {};
      for (const [name, value] of url.searchParams) if (name !== "w_rid" && name !== "wts") params[name] = value;
      href = `${url.origin}${url.pathname}?${localFollowWbiQuery(params, await this.signingKey(signal), this.now())}`;
    }
    let raw;
    try {
      raw = await this.request(localFollowApiUrl(href), signal);
    } catch (error) {
      if (signed && shouldInvalidateWbi(error)) this.invalidateSigningKey();
      throw error;
    }
    if (signed && shouldInvalidateWbi(void 0, raw)) this.invalidateSigningKey();
    const data = successful(raw);
    if (!Array.isArray(data.items)) throw new import_chunk_AKDU5LI7.BiliReadError("\u52A8\u6001\u9875\u683C\u5F0F\u65E0\u6548");
    return data;
  }
};
var scopeNames = { video: "\u89C6\u9891", dynamic: "\u52A8\u6001", both: "\u89C6\u9891\u548C\u52A8\u6001" };
var fieldNames = { title: "\u4EC5\u6807\u9898", text: "\u6807\u9898\uFF0B\u6587\u6848" };
var modeNames = { keyword: "\u6309\u5173\u952E\u5B57", regex: "\u6309\u6B63\u5219\u8868\u8FBE\u5F0F" };
function contentKey({ scope, fields: fields2, mode }) {
  if (scope === "video" && fields2 === "title") return mode === "keyword" ? "title" : "titleCanonical";
  if (scope === "dynamic" && fields2 === "text") return mode === "keyword" ? "dynamic" : "dynamicCanonical";
  return `content.${scope}.${fields2}.${mode}`;
}
var contentGroups = Object.keys(scopeNames).flatMap((scope) => Object.keys(fieldNames).flatMap((fields2) => Object.keys(modeNames).map((mode) => ({ scope, fields: fields2, mode, key: contentKey({ scope, fields: fields2, mode }) }))));
function matchContent(kind, parts, lists) {
  for (const group of contentGroups) {
    const rules = lists[group.key];
    if (!rules?.length || kind === "video" && group.scope === "dynamic") continue;
    for (const pattern of rules) {
      const value = String(pattern);
      let regex;
      if (group.mode === "regex") {
        try {
          regex = new RegExp(value, "i");
        } catch {
          continue;
        }
      }
      const keyword = value.replace(/\s+/g, "").toLowerCase();
      const matches = (s) => !!s && (regex ? regex.test(s) : !!keyword && s.replace(/\s+/g, "").toLowerCase().includes(keyword));
      if (parts.some((part) => (kind !== "dynamic" || group.scope !== "video" || part.video) && (matches(part.title) || group.fields === "text" && matches(part.body)))) {
        const label = group.scope === "dynamic" ? "\u52A8\u6001" : "\u6807\u9898";
        return { type: label + (regex ? "regex" : "fuzzy"), matching: pattern, ruleValue: pattern, ruleKey: group.key, fold: true };
      }
    }
  }
  return null;
}
var defaultMatchOptions = {
  caseInsensitive: false,
  collapseWhitespace: true
};
function resolveOptions(options = {}) {
  return { ...defaultMatchOptions, ...options };
}
function normalizeText(value, options = {}) {
  if (value === null || value === void 0) {
    return null;
  }
  const resolvedOptions = resolveOptions(options);
  let text = String(value).trim();
  if (text.length === 0) {
    return null;
  }
  if (resolvedOptions.collapseWhitespace) {
    text = text.replace(/[\t\r\f\n\s]+/g, "");
  }
  if (resolvedOptions.caseInsensitive) {
    text = text.toLowerCase();
  }
  return text.length > 0 ? text : null;
}
function normalizeRuleValue(value, options = {}) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }
  return normalizeText(value, options);
}
function validateRuleInput(value, integerRule = false) {
  if (value === null || value === void 0) {
    return { status: false, res: "\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A" };
  }
  const trimmed = String(value).trim();
  if (trimmed.length === 0) {
    return { status: false, res: "\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A" };
  }
  if (!integerRule) {
    return { status: true, res: trimmed };
  }
  const parsed = /^-?\d+$/.test(trimmed) ? Number.parseInt(trimmed, 10) : Number.NaN;
  if (!Number.isFinite(parsed)) {
    return { status: false, res: "\u8BF7\u8F93\u5165\u6570\u5B57\uFF01" };
  }
  return { status: true, res: parsed };
}
function exactMatch(ruleList, value, options = {}) {
  if (!Array.isArray(ruleList)) {
    return null;
  }
  const normalizedValue = normalizeRuleValue(value, options);
  if (normalizedValue === null) {
    return null;
  }
  for (const rule of ruleList) {
    const normalizedRule = normalizeRuleValue(rule, options);
    if (normalizedRule === null) {
      continue;
    }
    if (normalizedRule === normalizedValue) {
      return { kind: "exact", matching: rule };
    }
  }
  return null;
}
function fuzzyMatch(ruleList, value, options = {}) {
  if (!Array.isArray(ruleList)) {
    return null;
  }
  const normalizedValue = normalizeText(value, options);
  if (normalizedValue === null) {
    return null;
  }
  for (const rule of ruleList) {
    const normalizedRule = normalizeText(rule, options);
    if (normalizedRule === null) {
      continue;
    }
    if (normalizedValue.includes(normalizedRule)) {
      return { kind: "fuzzy", matching: rule };
    }
  }
  return null;
}
function regexMatch(ruleList, value, options = {}) {
  if (!Array.isArray(ruleList)) {
    return null;
  }
  const normalizedValue = normalizeText(value, options);
  if (normalizedValue === null) {
    return null;
  }
  for (const rule of ruleList) {
    const normalizedRule = normalizeText(rule, { ...options, collapseWhitespace: false });
    if (normalizedRule === null) {
      continue;
    }
    try {
      const regexp = new RegExp(normalizedRule, options.caseInsensitive ? "i" : "");
      if (regexp.test(normalizedValue)) {
        return { kind: "regex", matching: rule };
      }
    } catch (error) {
      options.onInvalidRule?.({ rule: String(rule), error });
    }
  }
  return null;
}
function blockExactFuzzyRegex(value, config) {
  const exact = exactMatch(config.exactRules, value, config.options);
  if (exact) {
    return exact;
  }
  const fuzzy = fuzzyMatch(config.fuzzyRules, value, config.options);
  if (fuzzy) {
    return fuzzy;
  }
  return regexMatch(config.regexRules, value, {
    ...config.options,
    onInvalidRule: config.onInvalidRegexRule
  });
}
var ruleDefinitions = [
  { key: "precise_uid", label: "\u7528\u6237 UID\uFF08\u7CBE\u786E\uFF09", integer: true },
  { key: "precise_uid_white", label: "\u7528\u6237 UID \u767D\u540D\u5355\uFF08\u7CBE\u786E\uFF09", integer: true },
  { key: "name", label: "\u7528\u6237\u540D\uFF08\u6A21\u7CCA\uFF09" },
  { key: "precise_name", label: "\u7528\u6237\u540D\uFF08\u7CBE\u786E\uFF09" },
  { key: "nameCanonical", label: "\u7528\u6237\u540D\uFF08\u6B63\u5219\uFF09" },
  { key: "title", label: "\u89C6\u9891\u6807\u9898\uFF08\u6A21\u7CCA\uFF09" },
  { key: "titleCanonical", label: "\u89C6\u9891\u6807\u9898\uFF08\u6B63\u5219\uFF09" },
  { key: "commentOn", label: "\u8BC4\u8BBA\u5173\u952E\u8BCD\uFF08\u6A21\u7CCA\uFF09", textarea: true },
  { key: "commentOnCanonical", label: "\u8BC4\u8BBA\u5173\u952E\u8BCD\uFF08\u6B63\u5219\uFF09", textarea: true },
  { key: "dynamic", label: "\u52A8\u6001\u5173\u952E\u8BCD\uFF08\u6A21\u7CCA\uFF09", textarea: true },
  { key: "dynamicCanonical", label: "\u52A8\u6001\u5173\u952E\u8BCD\uFF08\u6B63\u5219\uFF09", textarea: true },
  { key: "liveTitle", label: "\u76F4\u64AD\u6807\u9898\uFF08\u6A21\u7CCA\uFF09" },
  { key: "liveTitleCanonical", label: "\u76F4\u64AD\u6807\u9898\uFF08\u6B63\u5219\uFF09" },
  ...contentGroups.filter((group) => group.key.startsWith("content.")).map((group) => ({
    key: group.key,
    label: [scopeNames[group.scope], fieldNames[group.fields], modeNames[group.mode]].join(" \xB7 ")
  })),
  { key: "precise_liveRoomId", label: "\u76F4\u64AD\u95F4 ID\uFF08\u7CBE\u786E\uFF09" },
  { key: "precise_partition", label: "\u76F4\u64AD\u5206\u533A\uFF08\u7CBE\u786E\uFF09" }
];
var integerRuleKeys = new Set(ruleDefinitions.filter((rule) => rule.integer).map((rule) => rule.key));
function emptySnapshot() {
  return Object.fromEntries(ruleDefinitions.map((rule) => [rule.key, []]));
}
function normalizeStoredRules(value, integer = false) {
  if (!Array.isArray(value)) {
    return [];
  }
  const normalized = [];
  for (const item of value) {
    const validation = validateRuleInput(item, integer);
    if (!validation.status || normalized.includes(validation.res)) {
      continue;
    }
    normalized.push(validation.res);
  }
  return normalized;
}
function readRuleList(key) {
  const integer = integerRuleKeys.has(key);
  return normalizeStoredRules(GM_getValue(key, []), integer);
}
var syncedRules = { precise_uid: { prefix: "u:", key: import_chunk_AKDU5LI7.uidKey }, precise_name: { prefix: "n:", key: import_chunk_AKDU5LI7.nameKey } };
var isSyncedRule = (key) => Object.prototype.hasOwnProperty.call(syncedRules, key);
var journal;
var keysOf = (key, values) => new Set(values.map(syncedRules[key].key).filter(import_chunk_AKDU5LI7.validKey));
function writeRuleList(key, values) {
  const integer = integerRuleKeys.has(key);
  const normalized = normalizeStoredRules(values, integer);
  if (isSyncedRule(key)) journal?.(keysOf(key, readRuleList(key)), keysOf(key, normalized));
  GM_setValue(key, normalized);
  return normalized;
}
var blockedUserSyncStore = {
  keys: () => /* @__PURE__ */ new Set([...keysOf("precise_uid", readRuleList("precise_uid")), ...keysOf("precise_name", readRuleList("precise_name"))]),
  applySync(desired) {
    const mine = new Set([...desired].filter((key) => key.startsWith("u:") || key.startsWith("n:")));
    if ((0, import_chunk_AKDU5LI7.sameKeys)(mine, blockedUserSyncStore.keys())) return false;
    for (const key of Object.keys(syncedRules)) {
      const { prefix: prefix2, key: toKey } = syncedRules[key];
      const local = readRuleList(key).filter((value) => !(0, import_chunk_AKDU5LI7.validKey)(toKey(value)));
      const synced = [...mine].filter((entry) => entry.startsWith(prefix2)).map((entry) => entry.slice(prefix2.length));
      GM_setValue(key, normalizeStoredRules([...local, ...synced], integerRuleKeys.has(key)));
    }
    return true;
  },
  setJournal(next) {
    journal = next;
  }
};
function readRuleSnapshot() {
  const snapshot = emptySnapshot();
  for (const rule of ruleDefinitions) {
    snapshot[rule.key] = readRuleList(rule.key);
  }
  return snapshot;
}
function addRuleItem(key, value) {
  const validation = validateRuleInput(value, integerRuleKeys.has(key));
  if (!validation.status) {
    return validation;
  }
  const current = readRuleList(key);
  if (current.includes(validation.res)) {
    return { status: false, res: "\u5DF2\u5B58\u5728\u6B64\u5185\u5BB9" };
  }
  current.push(validation.res);
  writeRuleList(key, current);
  return { status: true, res: "\u6DFB\u52A0\u6210\u529F", value: validation.res };
}
function removeRuleItem(key, value) {
  const validation = validateRuleInput(value, integerRuleKeys.has(key));
  if (!validation.status) {
    return validation;
  }
  const current = readRuleList(key);
  const index = current.findIndex((item) => item === validation.res);
  if (index < 0) {
    return { status: false, res: "\u89C4\u5219\u4E0D\u5B58\u5728" };
  }
  current.splice(index, 1);
  writeRuleList(key, current);
  return { status: true, res: "\u5DF2\u89E3\u9664\u5C4F\u853D", value: validation.res };
}
function importRuleSnapshot(data, mode) {
  if (!data || typeof data !== "object") {
    return { status: false, res: "\u89C4\u5219\u5185\u5BB9\u5FC5\u987B\u662F\u5BF9\u8C61" };
  }
  let changed = 0;
  for (const rule of ruleDefinitions) {
    const incoming = data[rule.key];
    if (!Array.isArray(incoming)) {
      continue;
    }
    if (mode === "overwrite") {
      const written = writeRuleList(rule.key, incoming);
      changed += written.length;
      continue;
    }
    const current = readRuleList(rule.key);
    const merged = writeRuleList(rule.key, current.concat(incoming));
    changed += Math.max(0, merged.length - current.length);
  }
  return { status: true, res: `\u5BFC\u5165\u5B8C\u6210\uFF0C\u53D8\u66F4 ${changed} \u6761` };
}
function exportNonEmptyRuleSnapshot() {
  const snapshot = readRuleSnapshot();
  const result = {};
  for (const rule of ruleDefinitions) {
    if (snapshot[rule.key].length > 0) {
      result[rule.key] = snapshot[rule.key];
    }
  }
  return result;
}
function parseRuleText(value, integer = false) {
  const lines = value.split(/\r?\n/g);
  return normalizeStoredRules(lines, integer);
}
function formatRuleText(values) {
  return values.join("\n");
}
function modal(title) {
  (0, import_chunk_CMSEFQFQ.ensureLunaTheme)();
  const dialog = (0, import_chunk_AKDU5LI7.element)("dialog", "atelier-dialog xp-window");
  dialog.setAttribute("data-bili-blocker-ui", "true");
  dialog.setAttribute("aria-label", title);
  const header = (0, import_chunk_AKDU5LI7.element)("header", "xp-caption");
  header.append((0, import_chunk_AKDU5LI7.element)("h2", "", title));
  const body = (0, import_chunk_AKDU5LI7.element)("div", "atelier-dialog-body");
  const actions = (0, import_chunk_AKDU5LI7.element)("div", "atelier-dialog-actions");
  dialog.append(header, body, actions);
  dialog.addEventListener("close", () => dialog.remove());
  const close = () => {
    if (dialog.close) dialog.close();
    else dialog.remove();
  };
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });
  document.body.append(dialog);
  if (dialog.showModal) dialog.showModal();
  else dialog.setAttribute("open", "");
  return { body, actions, close, dialog };
}
function editContentRule(scope, seed = "", original, changed) {
  const { body, actions, close } = modal(original ? "\u7F16\u8F91\u5185\u5BB9\u89C4\u5219" : "\u6DFB\u52A0\u5185\u5BB9\u89C4\u5219");
  const value = (0, import_chunk_AKDU5LI7.element)("input");
  value.value = original?.value ?? seed;
  const label = (0, import_chunk_AKDU5LI7.element)("label", "", "\u5339\u914D\u5185\u5BB9 ");
  label.append(value);
  body.append(label);
  function choice(title, choices, selected) {
    const label2 = (0, import_chunk_AKDU5LI7.element)("label", "", title + " "), select = (0, import_chunk_AKDU5LI7.element)("select");
    for (const [id, name] of Object.entries(choices)) select.add(new Option(String(name), id));
    select.value = selected;
    label2.append(select);
    body.append(label2);
    return () => select.value;
  }
  body.style.display = "grid";
  body.style.gap = "6px";
  const mode = choice("\u65B9\u5F0F", modeNames, original?.mode ?? "keyword");
  const range = choice("\u8303\u56F4", scopeNames, original?.scope ?? scope);
  const fields2 = choice("\u5B57\u6BB5", fieldNames, original?.fields ?? (scope === "dynamic" ? "text" : "title"));
  const error = (0, import_chunk_AKDU5LI7.element)("span");
  error.setAttribute("role", "alert");
  body.append(error);
  function save() {
    const rule = { mode: mode(), scope: range(), fields: fields2(), value: value.value.trim() };
    if (!rule.value) {
      error.textContent = "\u8BF7\u8F93\u5165\u5339\u914D\u5185\u5BB9";
      value.focus();
      return;
    }
    if (rule.mode === "regex") {
      try {
        new RegExp(rule.value, "i");
      } catch {
        error.textContent = "\u6B63\u5219\u8868\u8FBE\u5F0F\u65E0\u6548";
        value.focus();
        return;
      }
    }
    const key = contentKey(rule);
    if (!original || contentKey(original) !== key || original.value !== rule.value) {
      const result = addRuleItem(key, rule.value);
      if (!result.status) {
        error.textContent = String(result.res);
        return;
      }
      if (original) removeRuleItem(contentKey(original), original.value);
      (0, import_chunk_CMSEFQFQ.notifyAtelierDataChanged)();
      changed?.();
    }
    close();
  }
  actions.append((0, import_chunk_AKDU5LI7.button)("\u4FDD\u5B58", save), (0, import_chunk_AKDU5LI7.button)("\u53D6\u6D88", close));
  value.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.isComposing) save();
  });
  value.focus();
  value.select();
}
function manageContentRules(scope) {
  const { body, actions, close } = modal("\u5185\u5BB9\u89C4\u5219");
  body.style.maxHeight = "55vh";
  body.style.overflow = "auto";
  function draw() {
    body.replaceChildren();
    for (const group of contentGroups) for (const pattern of readRuleList(group.key)) {
      const rule = { ...group, value: String(pattern) };
      const row = (0, import_chunk_AKDU5LI7.element)("div", "luna-rule-row");
      row.append(
        (0, import_chunk_AKDU5LI7.element)("strong", "", rule.value),
        (0, import_chunk_AKDU5LI7.element)("div", "", [modeNames[rule.mode], scopeNames[rule.scope], fieldNames[rule.fields]].join(" \xB7 ")),
        (0, import_chunk_AKDU5LI7.button)("\u7F16\u8F91", () => editContentRule(scope, "", rule, draw)),
        (0, import_chunk_AKDU5LI7.button)("\u5220\u9664", () => {
          removeRuleItem(group.key, rule.value);
          (0, import_chunk_CMSEFQFQ.notifyAtelierDataChanged)();
          draw();
        })
      );
      body.append(row);
    }
    if (!body.childElementCount) body.textContent = "\u6682\u65E0\u5185\u5BB9\u89C4\u5219";
  }
  draw();
  actions.append((0, import_chunk_AKDU5LI7.button)("\u6DFB\u52A0\u89C4\u5219", () => editContentRule(scope, "", void 0, draw)), (0, import_chunk_AKDU5LI7.button)("\u5173\u95ED", close));
}
var userRuleKeys = /* @__PURE__ */ new Set(["precise_uid", "precise_name", "name", "nameCanonical"]);
function formatHistoryTime(timestamp) {
  return new Date(timestamp).toLocaleString();
}
function kindLabel(kind) {
  if (kind === "comment") {
    return "\u8BC4\u8BBA";
  }
  if (kind === "live") {
    return "\u76F4\u64AD";
  }
  if (kind === "dynamic") {
    return "\u52A8\u6001";
  }
  return "\u89C6\u9891";
}
function isUserRuleKey(ruleKey) {
  return Boolean(ruleKey && userRuleKeys.has(ruleKey));
}
function isUserBlockDecision(decision) {
  return isUserRuleKey(decision.ruleKey);
}
function compactText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}
function shortText(value, maxLength) {
  const textValue = compactText(value);
  if (!textValue) {
    return "\u672A\u77E5\u5185\u5BB9";
  }
  return textValue.length > maxLength ? `${textValue.slice(0, maxLength)}...` : textValue;
}
function isLeakedStyleText(value) {
  return /:host\s*\{|--bili-rich-text-|^\s*\.[\w-]+\s*\{/.test(value);
}
function shortReadableText(value, maxLength, fallback = "\u672A\u77E5\u5185\u5BB9") {
  const textValue = compactText(value);
  const readable = !textValue || isLeakedStyleText(textValue) ? fallback : textValue;
  return readable.length > maxLength ? `${readable.slice(0, maxLength)}...` : readable;
}
function historyUserId(entry) {
  if (entry.uid !== void 0) {
    return String(entry.uid);
  }
  if (entry.ruleKey === "precise_uid" && entry.ruleValue !== void 0) {
    return String(entry.ruleValue);
  }
  if (entry.ruleKey === "precise_uid" && entry.matching !== void 0) {
    return String(entry.matching);
  }
  return "\u672A\u77E5";
}
function historyTypeLabel(entry) {
  if (entry.kind === "comment" && isUserRuleKey(entry.ruleKey)) {
    return "\u8BC4\u8BBA\u533A\u7528\u6237";
  }
  if (entry.kind === "video" && isUserRuleKey(entry.ruleKey)) {
    return "UP";
  }
  if (entry.kind === "live" && isUserRuleKey(entry.ruleKey)) {
    return "\u76F4\u64ADUP";
  }
  if (entry.kind === "dynamic" && isUserRuleKey(entry.ruleKey)) {
    return "\u52A8\u6001UP";
  }
  if (entry.ruleKey === "dynamic" || entry.ruleKey === "dynamicCanonical") {
    return "\u52A8\u6001\u5173\u952E\u8BCD";
  }
  if (entry.ruleKey === "commentOn" || entry.ruleKey === "commentOnCanonical") {
    return "\u8BC4\u8BBA\u5173\u952E\u8BCD";
  }
  if (entry.ruleKey === "title" || entry.ruleKey === "titleCanonical") {
    return "\u89C6\u9891\u6807\u9898";
  }
  if (entry.ruleKey === "liveTitle" || entry.ruleKey === "liveTitleCanonical") {
    return "\u76F4\u64AD\u6807\u9898";
  }
  if (entry.ruleKey === "precise_liveRoomId") {
    return "\u76F4\u64AD\u95F4";
  }
  if (entry.ruleKey === "precise_partition") {
    return "\u76F4\u64AD\u5206\u533A";
  }
  return kindLabel(entry.kind);
}
function historyEntrySummary(entry) {
  const typeLabel = historyTypeLabel(entry);
  if (typeLabel === "UP") {
    const name = entry.name ? ` / ${entry.name}` : "";
    return `UP ID\uFF1A${historyUserId(entry)}${name}`;
  }
  if (typeLabel === "\u8BC4\u8BBA\u533A\u7528\u6237") {
    return `\u7528\u6237 ID\uFF1A${historyUserId(entry)} / \u8BC4\u8BBA\uFF1A${shortReadableText(entry.content || entry.summary, 28, "\u65E7\u8BB0\u5F55\u672A\u4FDD\u5B58\u8BC4\u8BBA\u6B63\u6587")}`;
  }
  if (typeLabel === "\u76F4\u64ADUP") {
    const name = entry.name ? ` / ${entry.name}` : "";
    return `\u76F4\u64AD UP ID\uFF1A${historyUserId(entry)}${name}`;
  }
  if (typeLabel === "\u8BC4\u8BBA\u5173\u952E\u8BCD") {
    return shortReadableText(entry.content || entry.summary, 52, "\u65E7\u8BB0\u5F55\u672A\u4FDD\u5B58\u8BC4\u8BBA\u6B63\u6587");
  }
  if (typeLabel === "\u89C6\u9891\u6807\u9898") {
    return shortText(entry.title || entry.summary, 52);
  }
  if (typeLabel === "\u76F4\u64AD\u6807\u9898") {
    return shortText(entry.liveTitle || entry.summary, 52);
  }
  return shortText(entry.summary, 52);
}
function historyEntryDetail(entry) {
  const typeLabel = historyTypeLabel(entry);
  const parts = [];
  if (typeLabel === "UP" || typeLabel === "\u8BC4\u8BBA\u533A\u7528\u6237" || typeLabel === "\u76F4\u64ADUP") {
    if (entry.name) {
      parts.push(`\u7528\u6237\u540D\uFF1A${entry.name}`);
    }
  } else if (entry.detail) {
    parts.push(entry.detail);
  }
  if (entry.bv) {
    parts.push(`BV\uFF1A${entry.bv}`);
  }
  if (entry.roomId) {
    parts.push(`\u76F4\u64AD\u95F4\uFF1A${entry.roomId}`);
  }
  parts.push(`\u547D\u4E2D\uFF1A${entry.matching}`);
  return parts.join(" / ");
}
function appendText(parent, tagName, className, text) {
  const el = document.createElement(tagName);
  el.className = className;
  el.textContent = text;
  parent.appendChild(el);
  return el;
}
function renderHistoryPanel(panel, rescan) {
  panel.textContent = "";
  panel.setAttribute("data-bili-blocker-ui", "true");
  const header = document.createElement("div");
  header.className = "bili-blocker-history-header";
  appendText(header, "div", "", "\u5C4F\u853D\u5386\u53F2");
  const headerActions = document.createElement("div");
  headerActions.className = "bili-blocker-history-actions";
  const refreshButton = document.createElement("button");
  refreshButton.type = "button";
  refreshButton.textContent = "\u5237\u65B0";
  refreshButton.addEventListener("click", () => {
    renderHistoryPanel(panel, rescan);
    (0, import_chunk_CMSEFQFQ.sound)("click");
  });
  headerActions.appendChild(refreshButton);
  const clearButton = document.createElement("button");
  clearButton.type = "button";
  clearButton.textContent = "\u6E05\u7A7A";
  clearButton.addEventListener("click", () => {
    const changed = (0, import_chunk_AKDU5LI7.readBlockHistory)().length > 0;
    (0, import_chunk_AKDU5LI7.writeBlockHistory)([]);
    renderHistoryPanel(panel, rescan);
    (0, import_chunk_CMSEFQFQ.sound)(changed ? "delete" : "click");
  });
  headerActions.appendChild(clearButton);
  header.appendChild(headerActions);
  panel.appendChild(header);
  const body = document.createElement("div");
  body.className = "bili-blocker-history-body";
  const history = (0, import_chunk_AKDU5LI7.readBlockHistory)();
  if (history.length === 0) {
    appendText(body, "div", "bili-blocker-history-empty", "\u8FD8\u6CA1\u6709\u5C4F\u853D\u8BB0\u5F55");
    panel.appendChild(body);
    return;
  }
  for (const entry of history) {
    const item = document.createElement("div");
    item.className = "bili-blocker-history-item";
    appendText(item, "div", "bili-blocker-history-type-badge", historyTypeLabel(entry));
    const meta = document.createElement("div");
    meta.className = "bili-blocker-history-meta";
    appendText(meta, "span", "", `${kindLabel(entry.kind)} \xB7 ${entry.type}`);
    appendText(meta, "span", "", formatHistoryTime(entry.timestamp));
    item.appendChild(meta);
    appendText(item, "div", "bili-blocker-history-summary", historyEntrySummary(entry));
    appendText(item, "div", "bili-blocker-history-detail", historyEntryDetail(entry));
    const footer = document.createElement("div");
    footer.className = "bili-blocker-history-footer";
    const unblockButton = document.createElement("button");
    unblockButton.type = "button";
    const removableRules = (0, import_chunk_AKDU5LI7.entryRuleReferences)(entry);
    if (removableRules.length > 0) {
      unblockButton.textContent = "\u89E3\u9664";
      unblockButton.addEventListener("click", () => {
        const feedback = (0, import_chunk_CMSEFQFQ.soundTask)(void 0, () => panel.isConnected && !panel.hidden);
        const results = removableRules.map((rule) => removeRuleItem(rule.key, rule.value));
        const failures = results.filter((result) => !result.status && result.res !== "\u89C4\u5219\u4E0D\u5B58\u5728");
        if (failures.length === 0) {
          (0, import_chunk_AKDU5LI7.removeHistoryByRules)(removableRules);
          (0, import_chunk_CMSEFQFQ.showInfoLog)(`\u5DF2\u89E3\u9664\u5C4F\u853D\uFF1A${historyEntrySummary(entry)}`, "success");
          rescan();
          renderHistoryPanel(panel, rescan);
          feedback.finish(results.some((result) => result.status) ? "success" : "click");
          return;
        }
        void (0, import_chunk_AKDU5LI7.atelierAlert)(String(failures[0].res));
        feedback.finish("error");
      });
    } else {
      unblockButton.textContent = "\u4E0D\u53EF\u89E3\u9664";
      unblockButton.disabled = true;
    }
    footer.appendChild(unblockButton);
    item.appendChild(footer);
    body.appendChild(item);
  }
  panel.appendChild(body);
}
  },
  "./core-cast-protocol.js"(require, module, exports) {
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
  CAST_BRIDGE_SCHEMA: () => CAST_BRIDGE_SCHEMA,
  CAST_BRIDGE_VERSION: () => CAST_BRIDGE_VERSION,
  DEFAULT_CAST_BRIDGE_URL: () => DEFAULT_CAST_BRIDGE_URL,
  castConfigChanged: () => castConfigChanged,
  checkBridgeHealth: () => checkBridgeHealth,
  clearBridgeConfig: () => clearBridgeConfig,
  extractLiveRoomIdFromLocation: () => extractLiveRoomIdFromLocation,
  formatCastClock: () => formatCastClock,
  getBridgeConfig: () => getBridgeConfig,
  getCastPrefs: () => getCastPrefs,
  getCastStatus: () => getCastStatus,
  listBridgeDevices: () => listBridgeDevices,
  parseCastBridgeConfig: () => parseCastBridgeConfig,
  probeBridgeDevice: () => probeBridgeDevice,
  saveBridgeConfig: () => saveBridgeConfig,
  saveCastPrefs: () => saveCastPrefs,
  scanBridgeDevices: () => scanBridgeDevices,
  sendCastControl: () => sendCastControl,
  startBridgeCast: () => startBridgeCast,
  startCastStorageRelay: () => startCastStorageRelay
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
var CAST_BRIDGE_SCHEMA = "bili-atelier-cast-bridge";
var CAST_BRIDGE_VERSION = 1;
var CAST_BRIDGE_DEFAULT_PORT = 49321;
var DEFAULT_CAST_BRIDGE_HOST = "192.168.42.151";
var DEFAULT_CAST_BRIDGE_URL = `http://${DEFAULT_CAST_BRIDGE_HOST}:${CAST_BRIDGE_DEFAULT_PORT}`;
var TOKEN_RE = /^[A-Za-z0-9_-]{16,128}$/;
var LAN_DOMAIN_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;
var IPV4_RE = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
var MEDIA_KINDS = /* @__PURE__ */ new Set(["ugc", "pgc", "live"]);
var PROTOCOL_PREFS = /* @__PURE__ */ new Set(["auto", "nva", "dlna"]);
var CONTROL_ACTIONS = /* @__PURE__ */ new Set([
  "play",
  "pause",
  "resume",
  "stop",
  "seek",
  "volume",
  "danmaku",
  "speed",
  "quality",
  "switchPart"
]);
function isAllowedLanIpv4(host) {
  const m = IPV4_RE.exec(host);
  if (!m) return false;
  const a = Number(m[1]), b = Number(m[2]), c = Number(m[3]), d = Number(m[4]);
  if (a > 255 || b > 255 || c > 255 || d > 255) return false;
  if (a === 127) return true;
  if (a === 10) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 169 && b === 254) return true;
  return false;
}
function isAllowedLanHost(rawHost) {
  const host = String(rawHost || "").trim().toLowerCase();
  if (!host || host.includes(":")) return false;
  if (host === "localhost") return true;
  if (IPV4_RE.test(host)) return isAllowedLanIpv4(host);
  if (!LAN_DOMAIN_RE.test(host)) return false;
  return host.endsWith(".lan") || host.endsWith(".local");
}
function validateCastBridgeUrl(raw) {
  if (typeof raw !== "string") throw new Error("\u6295\u5C4F\u6865\u63A5\u5730\u5740\u5FC5\u987B\u662F\u5B57\u7B26\u4E32");
  const trimmed = raw.trim();
  if (!trimmed) throw new Error("\u6295\u5C4F\u6865\u63A5\u5730\u5740\u4E0D\u80FD\u4E3A\u7A7A");
  if (trimmed.includes("[")) throw new Error("\u6682\u4E0D\u652F\u6301 IPv6 \u6865\u63A5\u5730\u5740\uFF0C\u8BF7\u4F7F\u7528\u5C40\u57DF\u7F51 IPv4 \u6216 .lan/.local \u57DF\u540D");
  let url;
  try {
    url = new URL(trimmed);
  } catch {
    throw new Error(`\u65E0\u6548\u7684\u6295\u5C4F\u6865\u63A5\u5730\u5740: ${trimmed}`);
  }
  const scheme = url.protocol.toLowerCase();
  if (scheme !== "http:" && scheme !== "https:") {
    throw new Error(`\u6295\u5C4F\u6865\u63A5\u5730\u5740\u4EC5\u652F\u6301 http \u6216 https: ${trimmed}`);
  }
  if (url.username || url.password) {
    throw new Error("\u6295\u5C4F\u6865\u63A5\u5730\u5740\u4E0D\u80FD\u5305\u542B\u7528\u6237\u540D\u6216\u5BC6\u7801");
  }
  if (url.search || url.hash) {
    throw new Error("\u6295\u5C4F\u6865\u63A5\u5730\u5740\u4E0D\u80FD\u5305\u542B\u67E5\u8BE2\u53C2\u6570\u6216\u951A\u70B9");
  }
  if (url.pathname && url.pathname !== "/") {
    throw new Error("\u6295\u5C4F\u6865\u63A5\u5730\u5740\u4E0D\u80FD\u5305\u542B\u5B50\u8DEF\u5F84");
  }
  const host = url.hostname.toLowerCase();
  if (!isAllowedLanHost(host)) {
    throw new Error(`\u4EC5\u5141\u8BB8\u5C40\u57DF\u7F51 IP\u3001localhost\u3001*.lan \u6216 *.local \u5730\u5740: ${host}`);
  }
  if (url.port) {
    const portNum = Number(url.port);
    if (!Number.isInteger(portNum) || portNum < 1 || portNum > 65535) {
      throw new Error(`\u7AEF\u53E3\u8D85\u51FA\u8303\u56F4: ${url.port}`);
    }
  }
  const portPart = url.port ? `:${url.port}` : "";
  return `${scheme}//${host}${portPart}`;
}
function validateCastBridgeToken(raw) {
  if (typeof raw !== "string") throw new Error("\u6865\u63A5\u5BC6\u94A5\u5FC5\u987B\u662F\u5B57\u7B26\u4E32");
  const trimmed = raw.trim();
  if (!TOKEN_RE.test(trimmed)) {
    throw new Error("\u6865\u63A5\u5BC6\u94A5\u9700\u4E3A 16-128 \u4F4D\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u6216\u77ED\u6A2A\u7EBF");
  }
  return trimmed;
}
function parseCastBridgeConfig(input) {
  if (typeof input === "string") {
    const trimmed = input.trim();
    if (trimmed.startsWith("atelier-cast://")) {
      return parseCastBridgeUri(trimmed);
    }
    let decoded;
    try {
      decoded = JSON.parse(trimmed);
    } catch {
      throw new Error("\u914D\u5BF9\u914D\u7F6E\u4E0D\u662F\u6709\u6548\u7684 JSON \u6216 atelier-cast:// \u94FE\u63A5");
    }
    return parseCastBridgeConfig(decoded);
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("\u914D\u5BF9\u914D\u7F6E\u5FC5\u987B\u662F JSON \u5BF9\u8C61\u6216 atelier-cast:// \u94FE\u63A5");
  }
  const obj = input;
  if (obj.schema !== CAST_BRIDGE_SCHEMA) {
    throw new Error(`\u914D\u5BF9\u914D\u7F6E schema \u4E0D\u5339\u914D: ${String(obj.schema)}`);
  }
  if (typeof obj.version !== "number" || !Number.isInteger(obj.version) || obj.version !== CAST_BRIDGE_VERSION) {
    throw new Error(`\u914D\u5BF9\u914D\u7F6E\u7248\u672C\u4E0D\u53D7\u652F\u6301: ${String(obj.version)}`);
  }
  const url = validateCastBridgeUrl(obj.url);
  const token = validateCastBridgeToken(obj.token);
  const result = {
    schema: CAST_BRIDGE_SCHEMA,
    version: CAST_BRIDGE_VERSION,
    url,
    token
  };
  if (typeof obj.deviceName === "string") {
    const cleaned = obj.deviceName.trim();
    if (cleaned) result.deviceName = cleaned.slice(0, 64);
  }
  return result;
}
function parseCastBridgeUri(rawUri) {
  let uri;
  try {
    uri = new URL(rawUri.trim());
  } catch {
    throw new Error("\u65E0\u6548\u7684 atelier-cast:// \u914D\u5BF9\u94FE\u63A5");
  }
  if (uri.protocol.toLowerCase() !== "atelier-cast:" || uri.hostname.toLowerCase() !== "pair") {
    throw new Error("\u65E0\u6548\u7684 atelier-cast:// \u914D\u5BF9\u94FE\u63A5");
  }
  const url = validateCastBridgeUrl(uri.searchParams.get("url"));
  const token = validateCastBridgeToken(uri.searchParams.get("token"));
  const name = (uri.searchParams.get("name") || "").trim();
  const result = {
    schema: CAST_BRIDGE_SCHEMA,
    version: CAST_BRIDGE_VERSION,
    url,
    token
  };
  if (name) result.deviceName = name.slice(0, 64);
  return result;
}
function positiveInt(raw) {
  if (typeof raw === "number" && Number.isFinite(raw) && Number.isInteger(raw) && raw > 0) {
    return raw;
  }
  return void 0;
}
function nonNegativeInt(raw) {
  if (typeof raw === "number" && Number.isFinite(raw) && Number.isInteger(raw) && raw >= 0) {
    return raw;
  }
  return void 0;
}
function trimmedNonEmpty(raw) {
  if (typeof raw !== "string") return void 0;
  const s = raw.trim();
  return s ? s : void 0;
}
function normalizeCastPlayRequest(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("\u64AD\u653E\u8BF7\u6C42\u5FC5\u987B\u662F JSON \u5BF9\u8C61");
  }
  const obj = input;
  const kind = obj.kind;
  if (!MEDIA_KINDS.has(kind)) {
    throw new Error(`\u4E0D\u652F\u6301\u7684\u6295\u5C4F\u5A92\u4F53\u7C7B\u578B: ${String(obj.kind)}`);
  }
  const rawProto = obj.protocol === void 0 || obj.protocol === null ? "auto" : obj.protocol;
  if (typeof rawProto !== "string" || !PROTOCOL_PREFS.has(rawProto)) {
    throw new Error(`\u4E0D\u652F\u6301\u7684\u6295\u5C4F\u534F\u8BAE\u504F\u597D: ${String(obj.protocol)}`);
  }
  const protocol = rawProto;
  const deviceId = trimmedNonEmpty(obj.deviceId);
  const bvid = trimmedNonEmpty(obj.bvid);
  const aid = positiveInt(obj.aid);
  const cid = positiveInt(obj.cid);
  const epId = positiveInt(obj.epId);
  const seasonId = positiveInt(obj.seasonId);
  const roomId = positiveInt(obj.roomId);
  const title = trimmedNonEmpty(obj.title);
  const qn = positiveInt(obj.qn);
  const partIndex = nonNegativeInt(obj.partIndex);
  let positionSec = 0;
  if (typeof obj.positionSec === "number" && Number.isFinite(obj.positionSec)) {
    positionSec = obj.positionSec < 0 ? 0 : Math.floor(obj.positionSec);
  }
  const parts = [];
  if (Array.isArray(obj.parts)) {
    for (const item of obj.parts) {
      if (!item || typeof item !== "object" || Array.isArray(item)) continue;
      const p = item;
      const pCid = positiveInt(p.cid);
      if (!pCid) continue;
      const part = { cid: pCid };
      const pAid = positiveInt(p.aid);
      const pEpId = positiveInt(p.epId);
      const pPage = positiveInt(p.page);
      const pTitle = trimmedNonEmpty(p.title);
      if (pAid) part.aid = pAid;
      if (pEpId) part.epId = pEpId;
      if (pPage) part.page = pPage;
      if (pTitle) part.title = pTitle;
      parts.push(part);
    }
  }
  if (kind === "ugc" && !aid && !bvid) {
    throw new Error("UGC \u6295\u5C4F\u5FC5\u987B\u63D0\u4F9B aid \u6216 bvid");
  }
  if (kind === "pgc" && !epId && !cid) {
    throw new Error("\u756A\u5267/\u5F71\u89C6\u6295\u5C4F\u5FC5\u987B\u63D0\u4F9B epId \u6216 cid");
  }
  if (kind === "live" && !roomId) {
    throw new Error("\u76F4\u64AD\u6295\u5C4F\u5FC5\u987B\u63D0\u4F9B roomId");
  }
  const out = { kind, protocol, positionSec };
  if (deviceId) out.deviceId = deviceId;
  if (bvid) out.bvid = bvid;
  if (aid) out.aid = aid;
  if (cid) out.cid = cid;
  if (epId) out.epId = epId;
  if (seasonId) out.seasonId = seasonId;
  if (roomId) out.roomId = roomId;
  if (title) out.title = title;
  if (qn) out.qn = qn;
  if (partIndex !== void 0) out.partIndex = partIndex;
  if (parts.length) out.parts = parts;
  return out;
}
function normalizeCastControlRequest(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("\u63A7\u5236\u8BF7\u6C42\u5FC5\u987B\u662F JSON \u5BF9\u8C61");
  }
  const obj = input;
  const action = obj.action;
  if (!CONTROL_ACTIONS.has(action)) {
    throw new Error(`\u4E0D\u652F\u6301\u7684\u6295\u5C4F\u63A7\u5236\u6307\u4EE4: ${String(obj.action)}`);
  }
  switch (action) {
    case "play":
    case "pause":
    case "resume":
    case "stop":
      return { action };
    case "seek": {
      if (typeof obj.positionSec !== "number" || !Number.isFinite(obj.positionSec) || obj.positionSec < 0) {
        throw new Error("seek \u5FC5\u987B\u63D0\u4F9B\u975E\u8D1F positionSec");
      }
      return { action, positionSec: Math.floor(obj.positionSec) };
    }
    case "volume": {
      if (typeof obj.volume !== "number" || !Number.isFinite(obj.volume)) {
        throw new Error("volume \u5FC5\u987B\u63D0\u4F9B 0-100 \u6574\u6570");
      }
      const vol = Math.round(obj.volume);
      if (vol < 0 || vol > 100) throw new Error("volume \u5FC5\u987B\u5728 0-100 \u4E4B\u95F4");
      return { action, volume: vol };
    }
    case "danmaku": {
      if (typeof obj.enabled !== "boolean") {
        throw new Error("danmaku \u5FC5\u987B\u63D0\u4F9B\u5E03\u5C14\u503C enabled");
      }
      return { action, enabled: obj.enabled };
    }
    case "speed": {
      if (typeof obj.speed !== "number" || !Number.isFinite(obj.speed)) {
        throw new Error("speed \u5FC5\u987B\u63D0\u4F9B\u500D\u901F\u6570\u503C");
      }
      if (obj.speed < 0.5 || obj.speed > 2) {
        throw new Error("speed \u5FC5\u987B\u5728 0.5 \u5230 2.0 \u4E4B\u95F4");
      }
      return { action, speed: obj.speed };
    }
    case "quality": {
      const qn = positiveInt(obj.qn);
      if (!qn) throw new Error("quality \u5FC5\u987B\u63D0\u4F9B\u6B63\u6574\u6570 qn");
      return { action, qn };
    }
    case "switchPart": {
      const partIndex = nonNegativeInt(obj.partIndex);
      const cid = positiveInt(obj.cid);
      const epId = positiveInt(obj.epId);
      if (partIndex === void 0 && !cid && !epId) {
        throw new Error("switchPart \u5FC5\u987B\u63D0\u4F9B partIndex\u3001cid \u6216 epId");
      }
      const out = { action };
      if (partIndex !== void 0) out.partIndex = partIndex;
      if (cid) out.cid = cid;
      if (epId) out.epId = epId;
      return out;
    }
  }
}
function extractLiveRoomIdFromLocation(loc) {
  if (loc.hostname.toLowerCase() !== "live.bilibili.com") return null;
  const match = /^\/(?:(?:blanc|h5)\/)?(\d+)(?:\/|$)/.exec(loc.pathname);
  if (!match) return null;
  const id = Number(match[1]);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}
function formatCastClock(seconds) {
  const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  const h = Math.floor(safe / 3600);
  const m = Math.floor(safe % 3600 / 60);
  const s = safe % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}
var CAST_BRIDGE_STORAGE_KEY = "BiliAtelier_CastBridge";
var CAST_PREFS_STORAGE_KEY = "BiliAtelier_CastPrefs";
var castConfigChanged = "atelier-cast-config-changed";
var customTransport = null;
var relayed = false;
function startCastStorageRelay() {
  if (relayed) return;
  relayed = true;
  (0, import_chunk_CMSEFQFQ.relayRemoteChanges)(CAST_BRIDGE_STORAGE_KEY, castConfigChanged);
  (0, import_chunk_CMSEFQFQ.relayRemoteChanges)(CAST_PREFS_STORAGE_KEY, castConfigChanged);
}
function gmGet(key) {
  if (typeof GM_getValue === "function") return GM_getValue(key, null);
  return null;
}
function gmSet(key, value) {
  if (typeof GM_setValue === "function") GM_setValue(key, value);
}
function gmDelete(key) {
  if (typeof GM_deleteValue === "function") GM_deleteValue(key);
}
function emitConfigChanged() {
  if (typeof window !== "undefined" && typeof CustomEvent === "function") {
    window.dispatchEvent(new CustomEvent(castConfigChanged));
  }
}
function getBridgeConfig() {
  try {
    const raw = gmGet(CAST_BRIDGE_STORAGE_KEY);
    if (!raw) return null;
    return parseCastBridgeConfig(raw);
  } catch {
    return null;
  }
}
function saveBridgeConfig(input) {
  const parsed = parseCastBridgeConfig(input);
  gmSet(CAST_BRIDGE_STORAGE_KEY, JSON.stringify(parsed));
  emitConfigChanged();
  return parsed;
}
function clearBridgeConfig() {
  gmDelete(CAST_BRIDGE_STORAGE_KEY);
  emitConfigChanged();
}
function getCastPrefs() {
  try {
    const raw = gmGet(CAST_PREFS_STORAGE_KEY);
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    const pref = parsed?.preferredProtocol;
    const preferredProtocol = pref === "nva" || pref === "dlna" || pref === "auto" ? pref : "auto";
    const lastDeviceId = typeof parsed?.lastDeviceId === "string" && parsed.lastDeviceId.trim() ? parsed.lastDeviceId.trim() : void 0;
    return { preferredProtocol, ...lastDeviceId ? { lastDeviceId } : {} };
  } catch {
    return { preferredProtocol: "auto" };
  }
}
function saveCastPrefs(partial) {
  const next = { ...getCastPrefs(), ...partial };
  gmSet(CAST_PREFS_STORAGE_KEY, JSON.stringify(next));
  emitConfigChanged();
  return next;
}
function defaultGmTransport(req) {
  return new Promise((resolve, reject) => {
    if (typeof GM_xmlhttpRequest !== "function") {
      reject(new Error("\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301 GM_xmlhttpRequest\uFF0C\u65E0\u6CD5\u8FDE\u63A5\u5C40\u57DF\u7F51\u6295\u5C4F\u6865\u63A5"));
      return;
    }
    let hostLabel = req.url;
    try {
      hostLabel = new URL(req.url).hostname;
    } catch {
    }
    GM_xmlhttpRequest({
      method: req.method,
      url: req.url,
      headers: req.headers,
      data: req.data,
      timeout: req.timeout,
      anonymous: true,
      onload: (res) => resolve({
        status: Number(res?.status || 0),
        responseText: String(res?.responseText ?? "")
      }),
      ontimeout: () => reject(
        new Error(
          "\u8FDE\u63A5\u624B\u673A\u6295\u5C4F\u6865\u63A5\u8D85\u65F6\uFF1A\u8BF7\u786E\u8BA4\u624B\u673A\u4E0E\u7535\u8111\u5728\u540C\u4E00\u5C40\u57DF\u7F51\uFF0C\u4E14 PiliPlus \u5728\u524D\u53F0\u5E76\u5DF2\u5F00\u542F\u300C\u7F51\u9875\u7AEF\u6295\u5C4F\u6865\u63A5\u300D"
        )
      ),
      onerror: (err) => {
        const detail = String(err?.error || err?.statusText || "").trim();
        const suffix = detail ? ` [${detail}]` : "";
        if (/ERR_CONNECTION_REFUSED|ECONNREFUSED/i.test(detail)) {
          reject(
            new Error(
              `\u624B\u673A\u6865\u63A5\u7AEF\u53E3\u672A\u76D1\u542C\uFF1A\u8BF7\u786E\u8BA4\u624B\u673A PiliPlus \u4FDD\u6301\u5728\u524D\u53F0\u4E14\u5DF2\u5F00\u542F\u300C\u7F51\u9875\u7AEF\u6295\u5C4F\u6865\u63A5\u300D\uFF0C\u5E76\u6838\u5BF9\u5730\u5740\u4E0E\u7AEF\u53E3${suffix}`
            )
          );
          return;
        }
        if (/ERR_BLOCKED_BY_CLIENT|PRIVATE_NETWORK|LOCAL_NETWORK/i.test(detail)) {
          reject(
            new Error(
              `\u6D4F\u89C8\u5668\u62E6\u622A\u4E86\u5C40\u57DF\u7F51\u8BBF\u95EE\uFF1A\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u300C\u672C\u5730\u7F51\u7EDC\u8BBF\u95EE\u300D\u6743\u9650\u6216\u5E7F\u544A\u62E6\u622A\u5668\u89C4\u5219${suffix}`
            )
          );
          return;
        }
        if (/not_whitelisted|not whitelisted|not permitted|not allowed|refused to connect|denied|strict mode|domain/i.test(detail)) {
          reject(
            new Error(
              `\u6CB9\u7334\u62E6\u622A\u4E86\u5C40\u57DF\u7F51\u5730\u5740 ${hostLabel}\uFF1A\u8BF7\u5728\u6CB9\u7334\u5F39\u7A97\u70B9\u300C\u59CB\u7EC8\u5141\u8BB8\u57DF\u540D\u300D\uFF1B\u82E5\u672A\u5F39\u7A97\uFF0C\u8BF7\u6253\u5F00\u300C\u6CB9\u7334\u7BA1\u7406\u9762\u677F \u203A Bili Atelier \u203A \u8BBE\u7F6E \u203A XHR \u5B89\u5168 \u203A \u7528\u6237\u57DF\u540D\u767D\u540D\u5355\u300D\u6DFB\u52A0 ${hostLabel}\uFF08\u5E76\u786E\u8BA4\u672A\u5728\u9ED1\u540D\u5355\u4E2D\uFF09${suffix}`
            )
          );
          return;
        }
        reject(
          new Error(
            `\u65E0\u6CD5\u8FDE\u63A5\u624B\u673A\u6295\u5C4F\u6865\u63A5\uFF08${hostLabel}\uFF09\uFF1A\u8BF7\u786E\u8BA4\u624B\u673A PiliPlus \u5728\u524D\u53F0\u5E76\u5DF2\u5F00\u542F\u300C\u7F51\u9875\u7AEF\u6295\u5C4F\u6865\u63A5\u300D\uFF1B\u82E5\u88AB\u6CB9\u7334\u62E6\u622A\uFF0C\u8BF7\u5728\u300C\u6CB9\u7334 \u203A Bili Atelier \u203A \u8BBE\u7F6E \u203A XHR \u5B89\u5168 \u203A \u7528\u6237\u57DF\u540D\u767D\u540D\u5355\u300D\u6DFB\u52A0 ${hostLabel}${suffix}`
          )
        );
      },
      onabort: () => reject(
        new Error(
          `\u6CB9\u7334\u53D6\u6D88\u4E86\u5BF9 ${hostLabel} \u7684\u8BF7\u6C42\uFF1A\u8BF7\u5728\u300C\u6CB9\u7334\u7BA1\u7406\u9762\u677F \u203A Bili Atelier \u203A \u8BBE\u7F6E \u203A XHR \u5B89\u5168\u300D\u628A ${hostLabel} \u52A0\u5165\u7528\u6237\u57DF\u540D\u767D\u540D\u5355\uFF08\u5E76\u4ECE\u9ED1\u540D\u5355\u79FB\u9664\uFF09`
        )
      )
    });
  });
}
async function bridgeRequest(method, path, options = {}) {
  const cfg = options.config ? parseCastBridgeConfig(options.config) : getBridgeConfig();
  if (!cfg) {
    throw new Error("\u5C1A\u672A\u914D\u5BF9\u624B\u673A\u6295\u5C4F\u6865\u63A5\uFF0C\u8BF7\u5148\u5728 Atelier \u6295\u5C4F\u8BBE\u7F6E\u4E2D\u7C98\u8D34\u624B\u673A\u7AEF\u914D\u5BF9\u914D\u7F6E");
  }
  const safeBase = validateCastBridgeUrl(cfg.url);
  const headers = {
    Authorization: `Bearer ${cfg.token}`,
    Accept: "application/json"
  };
  let data;
  if (options.body !== void 0) {
    headers["Content-Type"] = "application/json";
    data = JSON.stringify(options.body);
  }
  const transport = customTransport ?? defaultGmTransport;
  const res = await transport({
    method,
    url: `${safeBase}${path}`,
    headers,
    data,
    timeout: options.timeoutMs ?? 6e3
  });
  let parsed = null;
  if (res.responseText) {
    try {
      parsed = JSON.parse(res.responseText);
    } catch {
      parsed = null;
    }
  }
  if (res.status === 401) {
    throw new Error(parsed?.error || "\u6865\u63A5\u5BC6\u94A5\u9A8C\u8BC1\u5931\u8D25\uFF0C\u8BF7\u5728\u624B\u673A\u7AEF\u91CD\u65B0\u590D\u5236\u914D\u5BF9\u914D\u7F6E");
  }
  if (res.status === 403) {
    throw new Error(parsed?.error || "\u624B\u673A\u7AEF\u62D2\u7EDD\u4E86\u6B64\u6B21\u5C40\u57DF\u7F51\u8BF7\u6C42\uFF08\u8BF7\u786E\u8BA4\u4F7F\u7528\u624B\u673A\u771F\u5B9E\u5C40\u57DF\u7F51 IP \u6216 .lan \u57DF\u540D\uFF09");
  }
  if (res.status < 200 || res.status >= 300) {
    throw new Error(parsed?.error || `\u6295\u5C4F\u6865\u63A5\u8FD4\u56DE\u5F02\u5E38 (HTTP ${res.status})`);
  }
  if (parsed && parsed.ok === false) {
    throw new Error(parsed.error || "\u6295\u5C4F\u64CD\u4F5C\u5931\u8D25");
  }
  return parsed;
}
async function checkBridgeHealth(overrideConfig) {
  return bridgeRequest("GET", "/api/v1/health", {
    timeoutMs: 4e3,
    config: overrideConfig
  });
}
async function listBridgeDevices() {
  const res = await bridgeRequest("GET", "/api/v1/devices", { timeoutMs: 5e3 });
  return {
    devices: Array.isArray(res.devices) ? res.devices : [],
    scanning: Boolean(res.scanning),
    lastDeviceId: res.lastDeviceId || void 0
  };
}
async function scanBridgeDevices(durationMs = 3500) {
  const res = await bridgeRequest("POST", "/api/v1/devices/scan", {
    body: { durationMs },
    timeoutMs: Math.max(8e3, durationMs + 5e3)
  });
  return {
    devices: Array.isArray(res.devices) ? res.devices : [],
    lastDeviceId: res.lastDeviceId || void 0
  };
}
async function probeBridgeDevice(target) {
  const trimmed = target.trim();
  if (!trimmed) throw new Error("\u8BF7\u8F93\u5165\u7535\u89C6\u5C40\u57DF\u7F51 IP\uFF08\u5982 192.168.42.155\uFF09");
  const res = await bridgeRequest("POST", "/api/v1/devices/probe", {
    body: { target: trimmed },
    timeoutMs: 9e3
  });
  return {
    found: Array.isArray(res.found) ? res.found : [],
    devices: Array.isArray(res.devices) ? res.devices : []
  };
}
async function getCastStatus() {
  const res = await bridgeRequest("GET", "/api/v1/cast/status", {
    timeoutMs: 5e3
  });
  return res.status;
}
async function startBridgeCast(request) {
  const normalized = normalizeCastPlayRequest(request);
  const res = await bridgeRequest("POST", "/api/v1/cast/play", {
    body: normalized,
    timeoutMs: 14e3
  });
  if (normalized.deviceId) {
    saveCastPrefs({ lastDeviceId: normalized.deviceId });
  }
  return res.status;
}
async function sendCastControl(request) {
  const normalized = normalizeCastControlRequest(request);
  const res = await bridgeRequest("POST", "/api/v1/cast/control", {
    body: normalized,
    timeoutMs: 8e3
  });
  return res.status;
}
  },
  "./core-local-following-concurrent.js"(require, module, exports) {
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
  LocalFollowChecker: () => LocalFollowChecker,
  latestLocalFollowUpdate: () => latestLocalFollowUpdate,
  localFollowUpdateTypes: () => localFollowUpdateTypes,
  observeLocalFollowDynamics: () => observeLocalFollowDynamics,
  runConcurrentReads: () => runConcurrentReads,
  sortLocalFollows: () => sortLocalFollows
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_GUINEFIU = require("./core-blocker-content-editor.js");
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var localReadLimit = 32;
var localReadTimeout = 8e3;
var LocalReadTimeout = class extends Error {
  constructor(timeout) {
    super(`\u8BFB\u53D6\u8D85\u65F6\uFF08${Math.round(timeout / 1e3)} \u79D2\uFF09`);
    this.timeout = timeout;
  }
};
async function runConcurrentReads(options) {
  const queue = [...options.keys], active = /* @__PURE__ */ new Set();
  const timeout = options.timeout ?? localReadTimeout;
  let stopped = false;
  const stopAll = () => {
    stopped = true;
    queue.length = 0;
    for (const controller of active) controller.abort();
  };
  if (options.batch.aborted) stopAll();
  else options.batch.addEventListener("abort", stopAll, { once: true });
  const worker = async () => {
    while (!stopped && queue.length) {
      const key = queue.shift(), controller = new AbortController();
      active.add(controller);
      let timedOut = false;
      const timer = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeout);
      const aborted = new Promise((_, reject) => controller.signal.addEventListener("abort", () => reject(new DOMException("\u8BFB\u53D6\u5DF2\u505C\u6B62", "AbortError")), { once: true }));
      try {
        const value = await Promise.race([options.read(key, controller.signal), aborted]);
        if (!stopped && !controller.signal.aborted) options.onValue(key, value);
      } catch (error) {
        if (timedOut && !stopped) {
          if (options.onError(key, new LocalReadTimeout(timeout))) stopAll();
        } else if (!stopped && !controller.signal.aborted && options.onError(key, error)) stopAll();
      } finally {
        clearTimeout(timer);
        active.delete(controller);
      }
    }
  };
  const workers = Math.min(options.limit ?? localReadLimit, queue.length);
  await Promise.all(Array.from({ length: workers }, worker));
  options.batch.removeEventListener("abort", stopAll);
}
var localFollowUpdateTypes = { video: "\u6295\u7A3F", post: "\u6587\u5B57\uFF0F\u56FE\u6587", article: "\u4E13\u680F", repost: "\u8F6C\u53D1", live: "\u76F4\u64AD", audio: "\u97F3\u9891" };
var kinds = {
  DYNAMIC_TYPE_AV: "video",
  DYNAMIC_TYPE_UGC_SEASON: "video",
  DYNAMIC_TYPE_WORD: "post",
  DYNAMIC_TYPE_DRAW: "post",
  DYNAMIC_TYPE_ARTICLE: "article",
  DYNAMIC_TYPE_FORWARD: "repost",
  DYNAMIC_TYPE_LIVE: "live",
  DYNAMIC_TYPE_LIVE_RCMD: "live",
  DYNAMIC_TYPE_LIVE_H5: "live",
  DYNAMIC_TYPE_MUSIC: "audio"
};
function observeLocalFollowDynamics(raw, onlyUid) {
  const data = raw;
  if (!data || !Array.isArray(data.items)) return;
  const followed = new Set((0, import_chunk_GUINEFIU.localFollowSnapshot)().accounts.map((account) => account.uid));
  const updates = /* @__PURE__ */ new Map();
  for (const item of data.items) {
    const kind = kinds[item?.type], author = item?.modules?.module_author;
    const uid = (0, import_chunk_GUINEFIU.normalizeLocalUid)(author?.mid), seconds = Number(author?.pub_ts);
    if (!kind || !uid || onlyUid && uid !== onlyUid || !followed.has(uid) || !Number.isSafeInteger(seconds) || seconds <= 0 || !Number.isSafeInteger(seconds * 1e3)) continue;
    const record = updates.get(uid) ?? {};
    record[kind] = Math.max(record[kind] ?? 0, seconds * 1e3);
    updates.set(uid, record);
  }
  for (const [uid, record] of updates) (0, import_chunk_GUINEFIU.writeLocalFollowCache)(uid, { updates: record });
}
function latestLocalFollowUpdate(cache, types) {
  const times = types.map((kind) => cache.updates?.[kind]).filter((value) => Number.isSafeInteger(value) && value > 0);
  return times.length ? Math.max(...times) : void 0;
}
var names = new Intl.Collator("zh-CN-u-co-pinyin", { sensitivity: "base", numeric: true });
function sortLocalFollows(accounts, sort, ascending, types, query = "") {
  const caches = new Map(accounts.map((account) => [account.uid, (0, import_chunk_GUINEFIU.readLocalFollowCache)(account.uid)]));
  const term = query.trim().toLocaleLowerCase();
  const name = (account) => caches.get(account.uid)?.name || account.name;
  const value = (account) => sort === "added" ? account.addedAt : sort === "viewed" ? caches.get(account.uid)?.viewedAt : latestLocalFollowUpdate(caches.get(account.uid), types);
  return accounts.filter((account) => !term || account.uid.includes(term) || name(account).toLocaleLowerCase().includes(term)).sort((a, b) => {
    let result;
    if (sort === "name") result = names.compare(name(a), name(b)) * (ascending ? 1 : -1);
    else {
      const left = value(a), right = value(b);
      result = left == null ? right == null ? 0 : 1 : right == null ? -1 : (left - right) * (ascending ? 1 : -1);
    }
    return result || a.uid.length - b.uid.length || a.uid.localeCompare(b.uid);
  });
}
var LocalFollowChecker = class {
  constructor(api = new import_chunk_GUINEFIU.LocalFollowApi(), changed = () => {
  }, limits = {}) {
    this.api = api;
    this.changed = changed;
    this.limits = limits;
    this.state = { running: false, total: 0, completed: 0, failed: 0, message: "\u4EC5\u663E\u793A\u672C\u673A\u5DF2\u83B7\u53D6\u7684\u53D1\u5E03\u8BB0\u5F55" };
  }
  cancel() {
    this.abort?.abort();
  }
  async check(uids) {
    if (this.state.running) return "skipped";
    const abort = this.abort = new AbortController();
    const queue = [...new Set(uids)].filter((uid) => (0, import_chunk_GUINEFIU.normalizeLocalUid)(uid));
    this.state = { running: true, total: queue.length, completed: 0, failed: 0, message: "\u6B63\u5728\u540C\u65F6\u8BFB\u53D6\u5404\u8D26\u53F7\u539F\u59CB\u52A8\u6001\u7B2C\u4E00\u9875" };
    this.changed(this.state);
    try {
      await runConcurrentReads({
        ...this.limits,
        keys: queue,
        batch: abort.signal,
        // Removed accounts need no request; no implicit re-add.
        read: async (uid, signal) => (0, import_chunk_GUINEFIU.localFollowSnapshot)().accounts.some((account) => account.uid === uid) ? await this.api.dynamic(uid, signal) : null,
        onValue: (uid, raw) => {
          if (!raw) return;
          observeLocalFollowDynamics(raw, uid);
          (0, import_chunk_GUINEFIU.writeLocalFollowCache)(uid, { checkedAt: Date.now(), checkError: "" });
          this.state.completed++;
          this.changed(this.state);
        },
        onError: (uid, error) => {
          this.state.failed++;
          const message = error instanceof Error ? error.message : "\u8BFB\u53D6\u5931\u8D25";
          (0, import_chunk_GUINEFIU.writeLocalFollowCache)(uid, { checkError: message });
          this.changed(this.state);
          if (error instanceof import_chunk_AKDU5LI7.BiliReadError && error.stopsBatch) {
            this.state.message = `${message}\uFF1B\u5DF2\u505C\u6B62\u6574\u6279\uFF0C\u8BF7\u7A0D\u540E\u624B\u52A8\u68C0\u67E5`;
            return true;
          }
          return false;
        }
      });
      if (abort.signal.aborted) this.state.message = "\u68C0\u67E5\u5DF2\u53D6\u6D88\uFF0C\u672A\u53D1\u9001\u5269\u4F59\u8BF7\u6C42";
      else if (!this.state.message.includes("\u505C\u6B62\u6574\u6279")) this.state.message = `\u672C\u8F6E\u6210\u529F ${this.state.completed}\uFF0C\u5931\u8D25 ${this.state.failed}\uFF1B\u65F6\u95F4\u4EC5\u4EE3\u8868\u5DF2\u83B7\u53D6\u8BB0\u5F55`;
    } finally {
      this.state.running = false;
      this.state.currentUid = void 0;
      this.abort = void 0;
      this.changed(this.state);
    }
    return abort.signal.aborted ? "cancelled" : this.state.failed ? this.state.completed ? "partial" : "error" : this.state.completed ? "success" : "skipped";
  }
};
  },
  "./core-space-luna-prefs.js"(require, module, exports) {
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
  prepareSpaceLuna: () => prepareSpaceLuna,
  readSpaceFolded: () => readSpaceFolded,
  readSpaceMaxCols: () => readSpaceMaxCols,
  readUploadViewMode: () => readUploadViewMode,
  registerSpacePageMode: () => registerSpacePageMode,
  setSpaceLunaEnabled: () => setSpaceLunaEnabled,
  showNativeSpace: () => showNativeSpace,
  spaceAttribute: () => spaceAttribute,
  spaceLunaEnabled: () => spaceLunaEnabled,
  spaceLunaKey: () => spaceLunaKey,
  spaceMaxColChoices: () => spaceMaxColChoices,
  spaceMaxColsChanged: () => spaceMaxColsChanged,
  spacePath: () => spacePath,
  spaceRoute: () => spaceRoute,
  writeSpaceFolded: () => writeSpaceFolded,
  writeSpaceMaxCols: () => writeSpaceMaxCols,
  writeUploadViewMode: () => writeUploadViewMode
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
var spaceLunaKey = "BiliAtelier_SpaceLuna";
var spaceAttribute = "data-atelier-space";
var spaceFoldKey = "BiliAtelier_SpaceWindows";
var spaceViewModeKey = "BiliAtelier_SpaceUploadView";
var spaceMaxColsKey = "BiliAtelier_SpaceMaxCols";
var spaceMaxColsChanged = "atelier-space-max-cols-changed";
var defaultSpaceMaxCols = 6;
var spaceMaxColChoices = [2, 3, 4, 5, 6, 7, 8];
var spaceLunaEnabled = () => typeof GM_getValue === "function" && GM_getValue(spaceLunaKey, true) !== false;
var setSpaceLunaEnabled = (enabled) => {
  if (typeof GM_setValue === "function") GM_setValue(spaceLunaKey, enabled);
};
function spaceRoute(where = location) {
  if (where.hostname !== "space.bilibili.com") return null;
  if (where.hash && /^#\//.test(where.hash)) return null;
  const match = /^\/(\d+)(?:\/(dynamic|upload(?:\/video)?|search|(?:relation|fans)\/(follow|fans)))?\/?$/.exec(where.pathname);
  if (!match) return null;
  if (match[3] === "follow" || match[3] === "fans") {
    return { uid: match[1], tab: "relation", relationKind: match[3] };
  }
  const tab = !match[2] ? "home" : match[2].startsWith("upload") ? "uploads" : match[2];
  return { uid: match[1], tab };
}
function spacePath(uid, tab, extra = "") {
  if (tab === "home") return `/${uid}`;
  if (tab === "dynamic") return `/${uid}/dynamic`;
  if (tab === "uploads") return `/${uid}/upload/video`;
  if (tab === "relation") return `/${uid}/relation/${extra === "fans" ? "fans" : "follow"}`;
  const q = extra.trim();
  return q ? `/${uid}/search?keyword=${encodeURIComponent(q)}` : `/${uid}/search`;
}
var hideCss = `html[${spaceAttribute}=drawn] #app{display:none!important}`;
function prepareSpaceLuna() {
  if (typeof GM_getValue !== "function" || !spaceRoute() || !spaceLunaEnabled()) return false;
  document.documentElement.setAttribute(spaceAttribute, "drawn");
  (0, import_chunk_AKDU5LI7.prepareLunaHeader)();
  if (!document.getElementById("atelier-space-hide")) {
    const style = document.createElement("style");
    style.id = "atelier-space-hide";
    style.textContent = hideCss;
    (document.head || document.documentElement).append(style);
  }
  return true;
}
function showNativeSpace() {
  document.documentElement.removeAttribute(spaceAttribute);
  document.getElementById("atelier-space-hide")?.remove();
  document.getElementById("atelier-space")?.remove();
}
function readSpaceFolded(name, fallback = false) {
  const stored = typeof GM_getValue === "function" ? GM_getValue((0, import_chunk_CMSEFQFQ.skinStorageKey)(spaceFoldKey), {}) : {};
  return typeof stored?.[name] === "boolean" ? stored[name] : fallback;
}
function writeSpaceFolded(name, folded) {
  if (typeof GM_setValue !== "function") return;
  const key = (0, import_chunk_CMSEFQFQ.skinStorageKey)(spaceFoldKey);
  GM_setValue(key, { ...GM_getValue(key, {}) ?? {}, [name]: folded });
}
function readUploadViewMode() {
  const stored = typeof GM_getValue === "function" ? GM_getValue(spaceViewModeKey, "grid") : "grid";
  return stored === "list" ? "list" : "grid";
}
function writeUploadViewMode(mode) {
  if (typeof GM_setValue === "function") GM_setValue(spaceViewModeKey, mode);
}
function readSpaceMaxCols() {
  const raw = typeof GM_getValue === "function" ? Number(GM_getValue(spaceMaxColsKey, defaultSpaceMaxCols)) : defaultSpaceMaxCols;
  const n = Math.round(raw);
  return Number.isFinite(n) && n >= 2 && n <= 8 ? n : defaultSpaceMaxCols;
}
function writeSpaceMaxCols(cols) {
  const n = Math.max(2, Math.min(8, Math.round(cols)));
  if (typeof GM_setValue === "function") GM_setValue(spaceMaxColsKey, n);
  document.getElementById("atelier-space")?.style.setProperty("--as-cols", String(n));
  window.dispatchEvent(new CustomEvent(spaceMaxColsChanged, { detail: n }));
}
function registerSpacePageMode() {
  if (!spaceRoute()) return;
  (0, import_chunk_AKDU5LI7.registerPageMode)({
    native: () => document.documentElement.getAttribute(spaceAttribute) !== "drawn",
    setNative: (native) => {
      setSpaceLunaEnabled(!native);
      location.reload();
    }
  });
}
  },
  "./core-video-luna-prefs.js"(require, module, exports) {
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
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  coverKey: () => coverKey,
  infoRightChanged: () => infoRightChanged,
  infoRightKey: () => infoRightKey,
  isLunaBangumiPath: () => isLunaBangumiPath,
  isLunaListPath: () => isLunaListPath,
  isLunaVideoLocation: () => isLunaVideoLocation,
  nativeAttribute: () => nativeAttribute,
  pbpShown: () => pbpShown,
  pbpShownChanged: () => pbpShownChanged,
  prepareVideoLuna: () => prepareVideoLuna,
  registerVideoPageMode: () => registerVideoPageMode,
  seekPreviewChanged: () => seekPreviewChanged,
  seekPreviewKey: () => seekPreviewKey,
  seekPreviewShown: () => seekPreviewShown,
  setPbpShown: () => setPbpShown,
  setSeekPreviewShown: () => setSeekPreviewShown,
  setVideoCoverEnabled: () => setVideoCoverEnabled,
  setVideoInfoRightEnabled: () => setVideoInfoRightEnabled,
  setVideoLunaEnabled: () => setVideoLunaEnabled,
  showNativeArea: () => showNativeArea,
  showNativePage: () => showNativePage,
  videoAttribute: () => videoAttribute,
  videoCoverChanged: () => videoCoverChanged,
  videoCoverEnabled: () => videoCoverEnabled,
  videoInfoRightEnabled: () => videoInfoRightEnabled,
  videoLunaEnabled: () => videoLunaEnabled,
  videoLunaKey: () => videoLunaKey
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
var videoLunaKey = "BiliAtelier_VideoLuna";
var key = videoLunaKey;
function videoLunaEnabled() {
  const stored = typeof GM_getValue === "function" ? GM_getValue(key, null) : null;
  return stored?.enabled !== false;
}
function setVideoLunaEnabled(enabled) {
  if (typeof GM_setValue === "function") GM_setValue(key, { enabled });
}
var coverKey = "BiliAtelier_VideoCover";
var videoCoverChanged = "atelier-video-cover-changed";
function videoCoverEnabled() {
  const stored = typeof GM_getValue === "function" ? GM_getValue(coverKey, null) : null;
  return stored?.enabled !== false;
}
function setVideoCoverEnabled(enabled) {
  if (typeof GM_setValue === "function") GM_setValue(coverKey, { enabled });
  window.dispatchEvent(new Event(videoCoverChanged));
}
var infoRightKey = "BiliAtelier_VideoInfoRight";
var infoRightChanged = "atelier-video-info-right-changed";
function videoInfoRightEnabled() {
  const stored = typeof GM_getValue === "function" ? GM_getValue(infoRightKey, null) : null;
  return stored?.enabled === true;
}
function setVideoInfoRightEnabled(enabled) {
  if (typeof GM_setValue === "function") GM_setValue(infoRightKey, { enabled });
  window.dispatchEvent(new Event(infoRightChanged));
}
var seekPreviewKey = "BiliAtelier_SeekPreview";
var seekPreviewChanged = "atelier-seek-preview-changed";
function seekPreviewShown() {
  const stored = typeof GM_getValue === "function" ? GM_getValue(seekPreviewKey, null) : null;
  return stored?.enabled !== false;
}
function setSeekPreviewShown(shown) {
  if (typeof GM_setValue === "function") GM_setValue(seekPreviewKey, { enabled: shown });
  window.dispatchEvent(new Event(seekPreviewChanged));
}
var isLunaVideoLocation = (where = location) => where.hostname === "www.bilibili.com" && (/^\/video\/(?:BV|av)/i.test(where.pathname) || isLunaListPath(where.pathname) || isLunaBangumiPath(where.pathname));
var isLunaListPath = (pathname) => /^\/list\/(?:ml\d+|watchlater|\d+)\/?$/i.test(pathname);
var isLunaBangumiPath = (pathname) => /^\/bangumi\/play\/(?:ep|ss)\d+\/?$/i.test(pathname);
var videoAttribute = "data-atelier-video";
var nativeAttribute = "data-atelier-native";
function showNativeArea(area) {
  const html = document.documentElement, areas = new Set((html.getAttribute(nativeAttribute) ?? "").split(/\s+/).filter(Boolean));
  if (areas.has(area)) return;
  areas.add(area);
  html.setAttribute(nativeAttribute, [...areas].join(" "));
}
var on = `html[${videoAttribute}=luna]`;
var unless = (area) => `${on}:not([${nativeAttribute}~=${area}])`;
function wallpaperCss(brightness, resource) {
  const url = (0, import_chunk_CMSEFQFQ.readCachedResourceUrl)(resource);
  if (!url) return "";
  const desktop = `${on}:not([data-atelier-skin=aero])[data-atelier-brightness=${brightness}]:not([data-atelier-screen=web],[data-atelier-screen=full])`;
  return `
${desktop} :is(#app.app-v1,#app.playlist-app,#__next){background:url("${url}") center / cover no-repeat fixed!important}
${desktop} #__next .home-container>.main-container{background:transparent!important}
`;
}
function aeroWallpaperCss() {
  const desktop = (brightness) => `${on}[data-atelier-skin=aero][data-atelier-brightness=${brightness}]:not([data-atelier-screen=web],[data-atelier-screen=full])`;
  const lightUrl = (0, import_chunk_CMSEFQFQ.readCachedResourceUrl)("atelier_harmony_jpg");
  const darkUrl = (0, import_chunk_CMSEFQFQ.readCachedResourceUrl)("atelier_harmony_night_jpg");
  const lightBg = lightUrl ? `url("${lightUrl}") center / cover no-repeat fixed` : "radial-gradient(ellipse 90% 75% at 22% 85%,#1b6ed6 0%,#2d96ec 34%,#7ecbf7 68%,#dcf2fe 100%) fixed";
  const darkBg = darkUrl ? `url("${darkUrl}") center / cover no-repeat fixed` : "radial-gradient(ellipse 90% 75% at 24% 85%,#0c3259 0%,#12466e 34%,#182940 70%,#0c111a 100%) fixed";
  return `
${desktop("light")} :is(#app.app-v1,#app.playlist-app,#__next){background:${lightBg}!important}
${desktop("dark")} :is(#app.app-v1,#app.playlist-app,#__next){background:${darkBg}!important}
${on}[data-atelier-skin=aero]:not([data-atelier-screen=web],[data-atelier-screen=full]) #__next .home-container>.main-container{background:transparent!important}
`;
}
var videoHideCss = `
${on} #bilibili-player{background-color:#000!important}
${unless("head")} :is(#viewbox_report,.playlist-container--left>.video-info-container){display:none!important}
${unless("info")} :is(#v_desc,#bgm-entry,.video-tag-container,#commentapp,.playlist-container--left>.video-desc-container,.plp-l #comment-module){display:none!important}
${unless("info")} :is(#arc_toolbar_report,#playlistToolbar,.plp-l .toolbar){height:0!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important;visibility:hidden!important}
${unless("up")} :is(:is(.right-container-inner,.playlist-container--right)>.up-panel-container,.plp-l [class*=mediainfo_mediaInfoWrap]){display:none!important}
${unless("pod")} :is(.rcmd-tab .video-pod,.plp-r [class*=PaginatedEpList_root]){display:none!important}
${unless("list")} .playlist-container--right>.action-list-container{display:none!important}
${unless("rec")} :is(.rcmd-tab>:not(.video-pod),.playlist-container--right>.recommend-list-container,.plp-r [class*=recommend_wrap]){display:none!important}
${on} :is(.left-container>.ad-report,.video-pod-above-modules__inner>:not(#danmukuBox),.right-bottom-banner,.video-card-ad-small,#slide_ad,.ad-floor-exp){display:none!important}
`;
function prepareVideoLuna() {
  if (typeof GM_getValue !== "function" || !isLunaVideoLocation() || !videoLunaEnabled()) return false;
  document.documentElement.setAttribute(videoAttribute, "luna");
  (0, import_chunk_AKDU5LI7.prepareLunaHeader)();
  if (!document.getElementById("atelier-video-hide")) {
    const style = document.createElement("style");
    style.id = "atelier-video-hide";
    style.textContent = videoHideCss + wallpaperCss("light", "atelier_bliss_jpg") + wallpaperCss("dark", "atelier_bliss_night_jpg") + aeroWallpaperCss();
    (document.head || document.documentElement).append(style);
  }
  return true;
}
function showNativePage() {
  document.documentElement.setAttribute(videoAttribute, "native");
}
var pbpFoldKey = "BiliAtelier_VideoWindows";
var pbpShownChanged = "atelier-pbp-shown-changed";
function pbpShown() {
  const stored = typeof GM_getValue === "function" ? GM_getValue(pbpFoldKey, {}) : {};
  return typeof stored?.["high-energy"] === "boolean" ? stored["high-energy"] : true;
}
function setPbpShown(shown) {
  if (typeof GM_setValue === "function") GM_setValue(pbpFoldKey, { ...GM_getValue(pbpFoldKey, {}) ?? {}, "high-energy": shown });
  window.dispatchEvent(new Event(pbpShownChanged));
}
function registerVideoPageMode(mount) {
  if (!isLunaVideoLocation()) return;
  (0, import_chunk_AKDU5LI7.registerPageMode)({
    native: () => document.documentElement.getAttribute(videoAttribute) !== "luna",
    setNative: (native) => {
      setVideoLunaEnabled(!native);
      if (native) {
        location.reload();
        return;
      }
      prepareVideoLuna();
      if (mount) {
        mount();
        (0, import_chunk_AKDU5LI7.notifyPageModeChanged)();
      } else location.reload();
    }
  });
}
  },
  "./core-viewed-marker.js"(require, module, exports) {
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
  markAllViewed: () => markAllViewed,
  startViewedMarker: () => startViewedMarker
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_ZFC6WNI5 = require("./core-core-config.js");
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
var firstLink = (host) => (0, import_chunk_AKDU5LI7.viewedIdFromHref)(host.querySelector("a[href]")?.getAttribute("href"));
var firstImage = (host) => host.querySelector("img");
var card = (hosts, outermost = false) => ({ hosts, outermost, id: firstLink, cover: firstImage });
var beforeTitle = (title) => (host, button) => {
  const target = host.querySelector(title);
  if (!target) return false;
  target.before(button);
  return true;
};
var pageState = () => (typeof unsafeWindow !== "undefined" ? unsafeWindow : window).__INITIAL_STATE__;
var pathBvid = () => /^\/video\/(BV1[0-9A-Za-z]{9})/i.exec(location.pathname)?.[1] ?? "";
var playingBvid = () => {
  const bvid = pageState()?.bvid;
  return (0, import_chunk_AKDU5LI7.isBvid)(bvid) ? bvid : pathBvid();
};
function playingId() {
  const state = pageState();
  if (!(0, import_chunk_AKDU5LI7.isBvid)(state?.bvid)) return (0, import_chunk_AKDU5LI7.viewedIdFromBvid)(pathBvid());
  return (0, import_chunk_AKDU5LI7.viewedIdFromBvid)(state.bvid, Number(state.videoData?.videos) > 1 ? Number(state.p) || 1 : void 0);
}
function partId(bvid, row, list, rows) {
  const index = list ? [...list.querySelectorAll(rows)].indexOf(row) : -1;
  return bvid && index >= 0 ? (0, import_chunk_AKDU5LI7.viewedIdFromBvid)(bvid, index + 1) : "";
}
function collectionBvid(item) {
  const key = item?.getAttribute("data-key");
  if ((0, import_chunk_AKDU5LI7.isBvid)(key)) return key;
  return /\/video\/(BV1[0-9A-Za-z]{9})/i.exec(item?.querySelector('a[href*="/video/BV"]')?.getAttribute("href") ?? "")?.[1] ?? "";
}
var mainVideo = {
  hosts: ".video-info-meta .pubdate-ip",
  id: playingId,
  inline: (host, button) => {
    host.append(button);
    return true;
  }
};
var recommendations = card(".card-box .pic-box");
var collection = [
  { hosts: ".pod-item .cover", id: (host) => (0, import_chunk_AKDU5LI7.viewedIdFromBvid)(collectionBvid(host.closest(".pod-item"))), cover: firstImage },
  { hosts: ".pod-item", id: (host) => host.querySelector(".cover") ? "" : (0, import_chunk_AKDU5LI7.viewedIdFromBvid)(collectionBvid(host)), inline: beforeTitle(".title") },
  { hosts: ".pod-item .page-item", id: (host) => partId(collectionBvid(host.closest(".pod-item")), host, host.parentElement, ":scope > .page-item"), inline: beforeTitle(".title") },
  {
    hosts: ".multip .video-pod__item, .multip.grid .page",
    id: (host) => {
      const list = host.closest(".multip");
      return host.closest(".pod-item") ? "" : partId(playingBvid(), host, list, list?.matches(".grid") ? ".page" : ".video-pod__item");
    },
    inline: (host, button) => {
      const title = host.querySelector(".title") ?? [...host.children].find((child) => child.tagName === "SPAN");
      if (title) title.before(button);
      else host.prepend(button);
      return true;
    }
  }
];
var endScreen = {
  hosts: ".bpx-player-ending-related-item",
  id: (host) => {
    const items = [...host.parentElement?.querySelectorAll(":scope > .bpx-player-ending-related-item") ?? []];
    const related = pageState()?.related, bvid = Array.isArray(related) ? related[items.indexOf(host)]?.bvid : "";
    return (0, import_chunk_AKDU5LI7.isBvid)(bvid) ? (0, import_chunk_AKDU5LI7.viewedIdFromBvid)(bvid) : "";
  },
  cover: (host) => host.querySelector(".bpx-player-ending-related-item-img")
};
var cards = card(".bili-video-card, .video-card", true);
var dynamicVideo = card(".bili-dyn-content__orig__major");
var feedVideo = {
  hosts: ".adc-video[data-bvid]",
  id: (host) => (0, import_chunk_AKDU5LI7.isBvid)(host.dataset.bvid) ? (0, import_chunk_AKDU5LI7.viewedIdFromBvid)(host.dataset.bvid) : "",
  cover: (host) => host.querySelector(".adc-cover")
};
var coverList = (bulk) => ({
  spots: [card(".bili-video-card__cover")],
  bulk,
  css: ".bili-video-card__cover>.btnView{left:auto;right:0;z-index:201}"
});
var historyPage = {
  spots: [
    { hosts: ".ahc-media[data-viewed-id]", id: (host) => host.dataset.viewedId ?? "", cover: (host) => host.querySelector(".ahc-cover") },
    card("html:not([data-atelier-history=drawn]) .bili-video-card__cover")
  ],
  bulk: "html:not([data-atelier-history=drawn]) .breadcrumbs__top .right",
  css: ".bili-video-card__cover>.btnView{left:auto;right:0;z-index:201}\n.ahc-media>.btnView{opacity:1;left:auto;right:4px;top:4px;z-index:2}"
};
function viewedPage(where = location) {
  const { hostname, pathname } = where;
  if (hostname === "search.bilibili.com") return { spots: [cards, card(".media-card")] };
  if (hostname === "space.bilibili.com") return { spots: [card(".bili-video-card__cover"), feedVideo, dynamicVideo] };
  if (hostname === "t.bilibili.com") return { spots: [feedVideo, dynamicVideo] };
  if (hostname !== "www.bilibili.com") return null;
  if (/^\/video\//i.test(pathname)) return { spots: [mainVideo, recommendations, ...collection, endScreen] };
  if (/^\/list\//i.test(pathname)) return { spots: [mainVideo, recommendations] };
  if (/^\/(?:account\/)?history\b/.test(pathname)) return historyPage;
  if (/^\/watchlater\b/.test(pathname)) return coverList(".list-header-options");
  if (/^\/(?:bangumi|cheese|festival)\//.test(pathname)) return null;
  return { spots: [cards] };
}
var coverMark = "data-atelier-viewed-cover";
var baseCss = `
.btnView{position:absolute;left:0;top:0;z-index:3;opacity:.8}
.btnView:is(:hover,:focus-visible){opacity:1}
.btnView.atelier-viewed-inline{position:static;flex:0 0 auto;margin:0 6px 0 0}
.pubdate-ip>.btnView.atelier-viewed-inline{margin:0 0 0 10px}
.atelier-viewed-bulk{margin:0 12px 0 0}
[${coverMark}]{opacity:var(--atelier-viewed-opacity,.45)!important}`;
var buttons = /* @__PURE__ */ new WeakMap();
var covers = /* @__PURE__ */ new WeakMap();
function paint(button, viewed) {
  const label = viewed ? "\u5DF2\u770B" : "\u672A\u770B";
  if (button.textContent !== label) button.textContent = label;
  if (button.classList.contains("btnIsView") !== viewed) {
    button.classList.toggle("btnIsView", viewed);
    button.classList.toggle("btnNotView", !viewed);
  }
  if (button.getAttribute("aria-pressed") !== String(viewed)) button.setAttribute("aria-pressed", String(viewed));
  const cover = covers.get(button);
  if (cover && cover.hasAttribute(coverMark) !== viewed) cover.toggleAttribute(coverMark, viewed);
}
function repaintAll(event) {
  const detail = event?.detail;
  if (detail && typeof detail.viewed === "boolean") {
    const ids = detail.ids ?? (detail.id ? [detail.id] : null);
    if (ids && ids.length) {
      const target = new Set(ids);
      for (const button of document.querySelectorAll("button.btnView[data-av]")) {
        if (target.has(button.dataset.av)) paint(button, detail.viewed);
      }
      return;
    }
  }
  const viewed = (0, import_chunk_ZFC6WNI5.viewedLookup)();
  for (const button of document.querySelectorAll("button.btnView[data-av]")) paint(button, viewed(button.dataset.av));
}
function makeButton() {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btnView btnNotView";
  button.setAttribute("aria-label", "\u5DF2\u770B");
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (button.dataset.av) (0, import_chunk_ZFC6WNI5.toggleViewedVideo)(button.dataset.av);
  });
  (0, import_chunk_ZFC6WNI5.styleAtelierAction)(button);
  return button;
}
function setCover(button, cover) {
  const before = covers.get(button);
  if (before === cover) return;
  before?.removeAttribute(coverMark);
  if (cover) {
    covers.set(button, cover);
    cover.toggleAttribute(coverMark, button.classList.contains("btnIsView"));
  } else covers.delete(button);
}
function mark(spot, host, viewed) {
  let button = buttons.get(host);
  if (button && !host.contains(button)) {
    setCover(button, null);
    button = void 0;
  }
  const id = spot.id(host), cover = spot.cover ? spot.cover(host) : null;
  if (!id || spot.cover && !cover) {
    if (button) {
      setCover(button, null);
      button.remove();
      buttons.delete(host);
    }
    return;
  }
  if (!button) {
    button = makeButton();
    button.dataset.av = id;
    paint(button, viewed(id));
    if (spot.cover) host.append(button);
    else {
      button.classList.add("atelier-viewed-inline");
      if (!spot.inline(host, button)) return;
    }
    buttons.set(host, button);
  } else if (spot.cover && button.parentElement !== host) host.append(button);
  if (button.dataset.av !== id) {
    button.dataset.av = id;
    paint(button, viewed(id));
  }
  setCover(button, cover);
}
async function markAllViewed() {
  const feedback = (0, import_chunk_CMSEFQFQ.soundTask)();
  const ids = [...new Set([...document.querySelectorAll("button.btnView.btnNotView[data-av]")].map((button) => button.dataset.av))];
  if (!ids.length) {
    (0, import_chunk_CMSEFQFQ.showInfoLog)("\u672C\u9875\u5DF2\u52A0\u8F7D\u7684\u89C6\u9891\u90FD\u5DF2\u6807\u4E3A\u5DF2\u770B");
    feedback.finish("click");
    return;
  }
  if (!await (0, import_chunk_AKDU5LI7.atelierConfirm)(`\u628A\u672C\u9875\u5DF2\u52A0\u8F7D\u7684 ${ids.length} \u4E2A\u672A\u770B\u89C6\u9891\u90FD\u6807\u4E3A\u5DF2\u770B\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u80FD\u64A4\u9500\u3002`)) {
    feedback.finish("cancel");
    return;
  }
  const changed = (0, import_chunk_ZFC6WNI5.setViewedVideos)(ids, true);
  (0, import_chunk_CMSEFQFQ.showInfoLog)("\u4E00\u952E\u5DF2\u770B\uFF1A" + changed + " \u4E2A\u89C6\u9891", "success");
  feedback.finish(changed ? "success" : "click");
}
function ensureBulk(page) {
  const place = page.bulk && document.querySelector(page.bulk);
  if (!place || place.querySelector(":scope > .atelier-viewed-bulk")) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "atelier-viewed-bulk";
  button.textContent = "\u4E00\u952E\u5DF2\u770B";
  button.title = "\u628A\u672C\u9875\u5DF2\u52A0\u8F7D\u7684\u672A\u770B\u89C6\u9891\u90FD\u6807\u4E3A\u5DF2\u770B\uFF1B\u5F80\u4E0B\u7FFB\u53EF\u52A0\u8F7D\u66F4\u591A";
  button.addEventListener("click", () => {
    void markAllViewed();
  });
  (0, import_chunk_ZFC6WNI5.styleAtelierAction)(button);
  place.prepend(button);
}
function startViewedMarker() {
  const page = viewedPage();
  if (!page) return;
  const style = document.createElement("style");
  style.setAttribute("data-atelier-viewed", "");
  const hosts = page.spots.filter((spot) => spot.cover).map((spot) => spot.hosts).join(",");
  style.textContent = baseCss + `
:is(${hosts}){position:relative}
${page.css ?? ""}`;
  document.head.append(style);
  const scanHosts = (roots) => {
    const viewed = (0, import_chunk_ZFC6WNI5.viewedLookup)();
    for (const spot of page.spots) {
      const seen = /* @__PURE__ */ new Set();
      for (const root of roots) {
        if (root instanceof HTMLElement && root.matches(spot.hosts) && !seen.has(root)) {
          seen.add(root);
          if (!(spot.outermost && root.parentElement?.closest(spot.hosts)) && !root.closest(".bili-header, a[href]")) {
            mark(spot, root, viewed);
          }
        }
        for (const host of root.querySelectorAll(spot.hosts)) {
          if (seen.has(host)) continue;
          seen.add(host);
          if (spot.outermost && host.parentElement?.closest(spot.hosts)) continue;
          if (host.closest(".bili-header, a[href]")) continue;
          mark(spot, host, viewed);
        }
      }
    }
  };
  const scan = () => {
    scanHosts([document]);
    ensureBulk(page);
  };
  const hostSelector = page.spots.map((spot) => spot.hosts).join(",");
  const dirtyRoots = /* @__PURE__ */ new Set();
  let checkBulk = false, timer = 0;
  const collectRecord = (record) => {
    const targetEl = record.target instanceof Element ? record.target : record.target.parentElement;
    if (targetEl?.closest(".btnView")) return;
    if (record.type !== "childList") {
      if (!targetEl) return;
      if (page.bulk && targetEl.closest(page.bulk)) checkBulk = true;
      const host = targetEl.closest(hostSelector);
      if (host) dirtyRoots.add(host);
      return;
    }
    for (const node of record.addedNodes) {
      if (!(node instanceof Element) || node.closest(".btnView")) continue;
      if (page.bulk && (node.closest(page.bulk) || node.querySelector(page.bulk))) checkBulk = true;
      const enclosing = node.closest(hostSelector);
      if (enclosing) dirtyRoots.add(enclosing);
      else if (node.querySelector(hostSelector)) dirtyRoots.add(node);
    }
    if (record.removedNodes.length > 0 && targetEl) {
      if (page.bulk && targetEl.closest(page.bulk)) checkBulk = true;
      const host = targetEl.closest(hostSelector);
      if (host) dirtyRoots.add(host);
    }
  };
  const flush = () => {
    timer = 0;
    const roots = [...dirtyRoots].filter((node) => node.isConnected);
    const bulk = checkBulk;
    dirtyRoots.clear();
    checkBulk = false;
    if (roots.length) scanHosts(roots);
    if (bulk) ensureBulk(page);
  };
  new MutationObserver((records) => {
    for (const record of records) collectRecord(record);
    if (!timer && (dirtyRoots.size || checkBulk)) timer = window.setTimeout(flush, 80);
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["href", "data-key", "data-bvid", "class"] });
  window.addEventListener(import_chunk_ZFC6WNI5.viewedMarksChanged, repaintAll);
  window.addEventListener("atelier-sync-applied", () => repaintAll());
  scan();
}
  },
  "./core-watch-history-prefs.js"(require, module, exports) {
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
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  historyAttribute: () => historyAttribute,
  historyLunaEnabled: () => historyLunaEnabled,
  historyLunaKey: () => historyLunaKey,
  isHistoryLocation: () => isHistoryLocation,
  prepareWatchHistory: () => prepareWatchHistory,
  registerWatchHistoryMode: () => registerWatchHistoryMode,
  setHistoryLunaEnabled: () => setHistoryLunaEnabled,
  showNativeHistory: () => showNativeHistory
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var historyLunaKey = "BiliAtelier_HistoryLuna";
var key = historyLunaKey;
var historyAttribute = "data-atelier-history";
var isHistoryLocation = (where = location) => where.hostname === "www.bilibili.com" && /^\/(?:account\/)?history(?:\/|$)/.test(where.pathname);
function historyLunaEnabled() {
  const stored = typeof GM_getValue === "function" ? GM_getValue(key, null) : null;
  return stored?.enabled !== false;
}
function setHistoryLunaEnabled(enabled) {
  if (typeof GM_setValue === "function") GM_setValue(key, { enabled });
}
var hideCss = `html[${historyAttribute}=drawn] #app{display:none!important}`;
function prepareWatchHistory() {
  if (typeof GM_getValue !== "function" || !isHistoryLocation() || !historyLunaEnabled()) return false;
  document.documentElement.setAttribute(historyAttribute, "drawn");
  (0, import_chunk_AKDU5LI7.prepareLunaHeader)();
  if (!document.getElementById("atelier-history-hide")) {
    const style = document.createElement("style");
    style.id = "atelier-history-hide";
    style.textContent = hideCss;
    (document.head || document.documentElement).append(style);
  }
  return true;
}
function showNativeHistory() {
  document.documentElement.removeAttribute(historyAttribute);
  document.getElementById("atelier-history-hide")?.remove();
  document.getElementById("atelier-history")?.remove();
}
function registerWatchHistoryMode() {
  if (!isHistoryLocation()) return;
  (0, import_chunk_AKDU5LI7.registerPageMode)({
    native: () => document.documentElement.getAttribute(historyAttribute) !== "drawn",
    setNative: (native) => {
      setHistoryLunaEnabled(!native);
      location.reload();
    }
  });
}
  }
  };
  const __atelierExternal = {
  "./atelier-window.js": "atelier_mod_atelier_window",
  "./luna-header.js": "atelier_mod_luna_header",
  "./luna-shared.js": "atelier_mod_luna_shared",
  "./page-feed.js": "atelier_mod_page_feed",
  "./page-history.js": "atelier_mod_page_history",
  "./page-space.js": "atelier_mod_page_space",
  "./page-video.js": "atelier_mod_page_video",
  "./shared-cast.js": "atelier_mod_shared_cast",
  "./shared-dynamic-list.js": "atelier_mod_shared_dynamic_list",
  "./shared-groups.js": "atelier_mod_shared_groups",
  "./shared-ip-location.js": "atelier_mod_shared_ip_location",
  "./shared-layout.js": "atelier_mod_shared_layout",
  "./shared-shell-icon.js": "atelier_mod_shared_shell_icon",
  "./shared-ui-window-drag.js": "atelier_mod_shared_ui_window_drag"
};
  const __atelierGmNames = ["unsafeWindow","GM_getValue","GM_setValue","GM_deleteValue","GM_listValues","GM_xmlhttpRequest","GM_addValueChangeListener","GM_registerMenuCommand","GM_getResourceURL","GM_getResourceText"];
  const __atelierGmValues = () => [typeof unsafeWindow !== "undefined" ? unsafeWindow : void 0, typeof GM_getValue !== "undefined" ? GM_getValue : void 0, typeof GM_setValue !== "undefined" ? GM_setValue : void 0, typeof GM_deleteValue !== "undefined" ? GM_deleteValue : void 0, typeof GM_listValues !== "undefined" ? GM_listValues : void 0, typeof GM_xmlhttpRequest !== "undefined" ? GM_xmlhttpRequest : void 0, typeof GM_addValueChangeListener !== "undefined" ? GM_addValueChangeListener : void 0, typeof GM_registerMenuCommand !== "undefined" ? GM_registerMenuCommand : void 0, typeof GM_getResourceURL !== "undefined" ? GM_getResourceURL : void 0, typeof GM_getResourceText !== "undefined" ? GM_getResourceText : void 0];
  const __atelierCache = Object.create(null);
  let __atelierModuleWarned = false;
  function __atelierRequire(id) {
    if (Object.prototype.hasOwnProperty.call(__atelierCache, id)) {
      return __atelierCache[id].exports;
    }
    const module = { exports: {} };
    __atelierCache[id] = module;
    try {
      const inline = __atelierInline[id];
      if (inline) {
        inline(__atelierRequire, module, module.exports);
        return module.exports;
      }
      const resourceName = __atelierExternal[id];
      if (!resourceName) throw new Error("Unknown Atelier module: " + id);
      let source = "";
      try {
        source = typeof GM_getResourceText === "function" ? GM_getResourceText(resourceName) : "";
      } catch { source = ""; }
      if (typeof source !== "string" || !source.trim()) {
        if (!__atelierModuleWarned) {
          __atelierModuleWarned = true;
          console.warn("[Bili Atelier] 部分功能模块不可用，请检查 Tampermonkey 的脚本更新。核心功能仍可使用。");
        }
        throw new Error("Atelier module resource unavailable: " + resourceName);
      }
      const factory = new Function(
        "require", "module", "exports", ...__atelierGmNames,
        source + "\n//# sourceURL=bili-atelier/" + id.slice(2)
      );
      factory(__atelierRequire, module, module.exports, ...__atelierGmValues());
      return module.exports;
    } catch (error) {
      delete __atelierCache[id];
      throw error;
    }
  }
  __atelierRequire("./main.js");
})();

/*! Full license texts of the bundled libraries:

qrcode:
The MIT License (MIT)

Copyright (c) 2012 Ryan Day

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

dijkstrajs:
Dijkstra path-finding functions. Adapted from the Dijkstar Python project.

Copyright (C) 2008
  Wyatt Baldwin <self@wyattbaldwin.com>
  All rights reserved

Licensed under the MIT license.

  http://www.opensource.org/licenses/mit-license.php

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
