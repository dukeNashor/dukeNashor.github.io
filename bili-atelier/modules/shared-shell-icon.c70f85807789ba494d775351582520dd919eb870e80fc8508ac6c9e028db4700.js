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
  shellFolderIcon: () => shellFolderIcon,
  shellIcon: () => shellIcon,
  shellIconColumns: () => shellIconColumns,
  shellIconIds: () => shellIconIds,
  shellIconSheets: () => shellIconSheets,
  shellIconsAvailable: () => shellIconsAvailable,
  skinFolderImage: () => skinFolderImage
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_CV4VLZ3Z = require("./core-core-bili-endpoints.js");
var shell32_32_default = (0, import_chunk_CV4VLZ3Z.readCachedResourceUrl)("atelier_shell32_32_png");
var shell32_16_default = (0, import_chunk_CV4VLZ3Z.readCachedResourceUrl)("atelier_shell32_16_png");
var folder_32_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAEpElEQVR42u2XXWgcVRTHf3dnd2Pirt0mqU1aaVILtRQDtVjoQ4nYR7G+lYIo4rtWFIX6JPrWBxGlIBS0Qu1DhYKgT0KxFUlrm9Y0NTVNk3Q3m93t7M5+ZGeyHzNz5/qws5Am2SQ1EQQ9MAy7M8z5nf/8z7l34P/4r4dYy/WhU/TbLrtqNtrIJLdOnMYAJKDWCxBc7s/fvuSTjq2Dh0Oh0EBH18ATwXCMcLSPcLSf7ssfTg5evfrqL6OMAdUWEMsVptakwNApdvbufX26/4XPgHkQun9nBlQPFQO+Onnkp+OfZt8HJgC7qVBAsN/16Io9uefQY9GdsfZI115pz3Hu/A9HPjrD5cYD8VYEGD6z9ey+o8OvaY83718UcpD8xCXu3Ph+YnME1bV9/zNaeBPtnQNo4U10dPcADogiiBLJK19z/uyFn7d3q7hR5tzxLxgC6k0Qsbj6/gMfTPfuPwbBGy3eWgjc5xtnYQA2lcIfSMfAyoxQNw1sK0/dNGmL7Ka9ax/BthhaOMalC+9ePvYx7wD3gMoSD9guuyJbDkAgvoJtHKR3keTQd1TzWbTwU4SjfbRF+2jvfINIb4xo7yFfXxfyw9C+A7M0xZ8JEQ0ExLOe56Wb/nkIoGajoVyQAVCyJUL80jd0dL5M/+AJEPWGv4TjN4YH6AuqSkJ4E9X8TZJZ3MVFP/TD8xB4NtjCfzDY80Xq8wUsfZK6VaRaTBHpfYXe596DwMxiTy0TdkM122DWwATMhkkaXbGkDS39Ch2RPSRHv6U6Z6K1bSHac4hw9AiRbTuI9hyEwDxoE2tIDlAD6lTyo8QfiJIQogmwVAG9SAIlycfHaYsdpv/FtyBQAmH7RxX4/RFHjQPYSLvIvVkKnifLLQHePMlU+iUXabtE+g5C6PoGDNs64JCcHq8JIWzAAtxWk9BtGAlfXnODAGz0XLkCmuWbQrUCUHUrjXQtIjtcUPb68yuJmblGriQqSqmyD9B6LbCrDwDo2NwNbn79AJ4HOGRLWAs6oDWAI0PjoUB9jxbsAMfZEAArPcLELHlgblUFlArMoTzwXFDu+gGkBCRWhYoP4KzkAQSeqpgz4DngbowCZuYON++J7OIZsCxAKTdC59bdIHM+/UZ4APJlMS+lXN2EAFooAtIB294QgLHJtAVazV8B5YoAVpUrW1AHke7fVsAszGAVZzALCe7fT9Su3xVpIOevgCtvyYIaEqXAra6pC+xamYqVxSwlsYpJxid1605CGCOTZG7fF/pkStMBXSl1GyivChAQqPbY01AvgLu0CypWjup8DnNuFrOUZHSiXByLC2P4LqmLN0VCCM0EDKVURgiRllIaQB4o+l2gVvVAMNTe8IDjYJpprLkUlYpBfGa2Np2ul29Pi+y1cVLXx0VKCM1SSulAWgiRklLq/ryv+Ed98fhdEaBmM2PmRjFTvzI2kbASupi7NYU+NCaSU2mhg1ZQShlA2vO8DGD4E66ZsLZgnVaP/F3w+dsMFMri6OkfA7FsCQ3IK6WyCxIW/N1qdUGFaq0J17J/bwO2aZq2TUpZ899bs7rqgj5W8M98GYnGlpegP7XcjUz4r4u/AFjoaaL+ecRWAAAAAElFTkSuQmCC";
var folder_16_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABa0lEQVR42qWTPUsDQRCGn8seHGpjpQiCGLCwESEgamlhJ1iYvxAQtLCwE/wqLQQLIWJpqQiCFhYWFoKQSkvBdGr6XO6Sy+xY3CXRREzEgWF3YffZd2bfhX+G02WtPQMK+YyqKtZarLXMrT2lgRJQ6SojOfwt7g8nFZgF+pOL2jNWUMhnNJMrACdt2Bx3BxOICCLSVCYiLO+X0sAHELiqCuERiLQBDlnYfOlQe7k1hDFmRUQugKLzeDytM9ksRBEP5+c/lhhFEfV6vZmqcW+Xdt7SrrUWfJ+Hqyvm15+7v9v7Loxsc7YxgDFmJQaUy3ie90MfOqNaLOKNnCBxyWOuiEAYNmURhr8CgiDAA6y1AI6bTKjVavGOcrkrYLAFwE2ktAC+/yugUol9FQNSLUC1Wu1ZAdAoWR1g/Hpv9LVhksb41UBfjWStRVVZPU3dOI7z6CRWnTLGLALDf/iIJRG5bXi6Pznc9wdAAJQ+AbIh5wdr34zIAAAAAElFTkSuQmCC";
var shellIconIds = [
  4,
  5,
  7,
  8,
  9,
  10,
  11,
  12,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  28,
  29,
  32,
  33,
  35,
  37,
  39,
  40,
  41,
  44,
  45,
  46,
  47,
  48,
  134,
  137,
  138,
  139,
  140,
  141,
  146,
  151,
  152,
  154,
  155,
  156,
  157,
  160,
  165,
  167,
  168,
  169,
  170,
  172,
  173,
  175,
  178,
  196,
  197,
  198,
  199,
  200,
  210,
  222,
  224,
  225,
  227,
  229,
  230,
  233,
  235,
  236,
  237,
  238,
  239,
  240,
  242,
  244,
  245,
  248,
  249,
  250,
  252,
  254,
  256,
  257,
  258,
  259,
  263,
  267,
  268,
  269,
  270,
  271,
  272,
  273,
  274,
  275,
  276,
  277,
  278,
  279,
  281,
  283,
  289,
  291,
  292,
  293,
  294,
  295,
  296,
  297,
  298,
  299,
  300,
  301,
  302,
  303,
  304,
  305,
  306,
  307,
  308,
  309,
  310,
  311,
  312,
  313,
  314,
  315,
  316,
  317,
  318,
  319,
  321,
  322,
  323,
  324,
  325,
  326,
  327,
  328,
  329,
  330,
  331,
  338,
  512,
  1001,
  1004,
  1011
];
var shellFolderIcon = 4;
var shellIconColumns = 16;
var shellIconSheets = { 32: shell32_32_default, 16: shell32_16_default };
var shellFolderImages = { 32: folder_32_default, 16: folder_16_default };
var aero_shell32_64_default = (0, import_chunk_CV4VLZ3Z.readCachedResourceUrl)("atelier_aero_shell32_64_png");
var aero_shell32_32_default = (0, import_chunk_CV4VLZ3Z.readCachedResourceUrl)("atelier_aero_shell32_32_png");
var aero_shell32_16_default = (0, import_chunk_CV4VLZ3Z.readCachedResourceUrl)("atelier_aero_shell32_16_png");
var folder_32_default2 = "data:image/png;base64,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";
var folder_16_default2 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAB9ElEQVR42nWTPWsUURSGn9nZhIUUgpAiJIgRBTu1szYgVmLnD7DRUsRSrCWIjZjWnyAWooVaCDZqISFVotuIFi7ZZL9m7r3nw2J2JztRX7gwHM773PNxJwOY/HzyyjO76kpuIrg5eIaZ4qbY0em66dbKhUebTJWNfz3OAVk8cZbWwmWK/gvCeJ/+/oBT5zfIFxZnuUgc0dt93129tHlmFmstrdzTCpVj8oml5VucPH2fth2w+/UDYdTDXTENZGS46TpzanFMUr4GclQTEgP9H9tYKrE0QdMYc2vktwHw4xhFJeEmmEpl1IBpwO0fAHOtA2aCW4lKwixi2kLiAJcKMJ9btzCjmgkmEdMRqoJrxDWiYYCEAVIOyPM23z7eftYAmEpt1hSIxfcqNi1bygESDpFwSLttuOudJsC0NksqmRx8rgASMYlT8xCJQxbXHjbm0J5VMDNLLJBYYCq4BkwzJA5xjZimaubuTYCqNMwSiqoqjbi20Oi4VVupANYcook0zBILzAzT6SqlwKTETbj75fBvQPVojsyaSnAHF9ykvhmg15s0WmjVLcyZNZXMr3deT9ce4O57zSGm9LYcdzdUDTyrX7jRQekQvAPu05t9D3yr/htnHzvvbq6mUFxLsbzuZld+9yY7k5E/P7e+/ObijZdd/qM/AePMdCYyb8UAAAAASUVORK5CYII=";
var aeroShellIconSheets = { 64: aero_shell32_64_default, 32: aero_shell32_32_default, 16: aero_shell32_16_default };
var aeroShellFolderImages = { 32: folder_32_default2, 16: folder_16_default2 };
var shellIconsAvailable = () => !!shellIconSheets[32] && !!shellIconSheets[16];
function ensureStyle() {
  if (document.getElementById("atelier-shell-icons")) return;
  const style = document.createElement("style");
  style.id = "atelier-shell-icons";
  const aeroRules = aeroShellIconSheets[16] && aeroShellIconSheets[32] ? `
html[data-atelier-skin=aero] .xp-shell-16{background-image:url("${aeroShellIconSheets[16]}")}
html[data-atelier-skin=aero] .xp-shell-32{background-image:url("${aeroShellIconSheets[32]}")}
html[data-atelier-skin=aero][data-atelier-dpi-mode=fractional] .xp-shell-icon{image-rendering:auto}
html[data-atelier-skin=aero][data-atelier-dpi-mode=fractional] .xp-shell-16{background-image:url("${aeroShellIconSheets[32]}");background-size:256px auto}${aeroShellIconSheets[64] ? `
html[data-atelier-skin=aero][data-atelier-dpi-mode=fractional] .xp-shell-32{background-image:url("${aeroShellIconSheets[64]}");background-size:512px auto}` : ""}` : "";
  style.textContent = `.xp-shell-icon{display:inline-block;flex:none;background-repeat:no-repeat;image-rendering:pixelated;vertical-align:middle}
.xp-shell-16{width:16px;height:16px;background-image:url("${shellIconSheets[16]}")}
.xp-shell-32{width:32px;height:32px;background-image:url("${shellIconSheets[32]}")}${aeroRules}`;
  (document.head || document.documentElement).append(style);
}
var skinFolderImage = (size) => (0, import_chunk_CV4VLZ3Z.activeSkinDriver)()?.id === "aero" ? aeroShellFolderImages[size] : shellFolderImages[size];
function shellIcon(id, size) {
  ensureStyle();
  const index = shellIconIds.indexOf(id ?? shellFolderIcon);
  if (!shellIconsAvailable() || index < 0) {
    const image = document.createElement("img");
    image.className = "xp-shell-icon";
    image.alt = "";
    image.width = image.height = size;
    image.src = skinFolderImage(size);
    image.dataset.icon = String(shellFolderIcon);
    return image;
  }
  const icon = document.createElement("span");
  icon.className = `xp-shell-icon xp-shell-${size}`;
  icon.dataset.icon = String(id ?? shellFolderIcon);
  icon.style.backgroundPosition = `${-(index % shellIconColumns) * size}px ${-Math.floor(index / shellIconColumns) * size}px`;
  return icon;
}
