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

