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
  startAtelierWindow: () => startAtelierWindow
});
module.exports = __toCommonJS(stdin_exports);
var import_chunk_6MC7UJFK = require("./core-core-data-package.js");
var import_chunk_4EY5SBXT = require("./core-cast-protocol.js");
var import_chunk_P7N64TNL = require("./shared-groups.js");
var import_chunk_HSBNQD56 = require("./core-local-following-concurrent.js");
var import_chunk_Q5NLT7K5 = require("./shared-ui-window-drag.js");
var import_chunk_VIAU2V6H = require("./core-video-luna-prefs.js");
var import_chunk_4KZSGRNI = require("./core-watch-history-prefs.js");
var import_chunk_3UHBYUZL = require("./core-space-luna-prefs.js");
var import_chunk_V6NA6H3M = require("./shared-ip-location.js");
var import_chunk_GUINEFIU = require("./core-blocker-content-editor.js");
var import_chunk_A4RQWBVQ = require("./shared-shell-icon.js");
var import_chunk_AKDU5LI7 = require("./core-core-bili-endpoints.js");
var import_chunk_CMSEFQFQ = require("./core-core-info-log.js");
var require_can_promise = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/can-promise.js"(exports, module2) {
    module2.exports = function() {
      return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
    };
  }
});
var require_utils = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/utils.js"(exports) {
    var toSJISFunction;
    var CODEWORDS_COUNT = [
      0,
      // Not used
      26,
      44,
      70,
      100,
      134,
      172,
      196,
      242,
      292,
      346,
      404,
      466,
      532,
      581,
      655,
      733,
      815,
      901,
      991,
      1085,
      1156,
      1258,
      1364,
      1474,
      1588,
      1706,
      1828,
      1921,
      2051,
      2185,
      2323,
      2465,
      2611,
      2761,
      2876,
      3034,
      3196,
      3362,
      3532,
      3706
    ];
    exports.getSymbolSize = function getSymbolSize(version) {
      if (!version) throw new Error('"version" cannot be null or undefined');
      if (version < 1 || version > 40) throw new Error('"version" should be in range from 1 to 40');
      return version * 4 + 17;
    };
    exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
      return CODEWORDS_COUNT[version];
    };
    exports.getBCHDigit = function(data) {
      let digit = 0;
      while (data !== 0) {
        digit++;
        data >>>= 1;
      }
      return digit;
    };
    exports.setToSJISFunction = function setToSJISFunction(f) {
      if (typeof f !== "function") {
        throw new Error('"toSJISFunc" is not a valid function.');
      }
      toSJISFunction = f;
    };
    exports.isKanjiModeEnabled = function() {
      return typeof toSJISFunction !== "undefined";
    };
    exports.toSJIS = function toSJIS(kanji) {
      return toSJISFunction(kanji);
    };
  }
});
var require_error_correction_level = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/error-correction-level.js"(exports) {
    exports.L = { bit: 1 };
    exports.M = { bit: 0 };
    exports.Q = { bit: 3 };
    exports.H = { bit: 2 };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "l":
        case "low":
          return exports.L;
        case "m":
        case "medium":
          return exports.M;
        case "q":
        case "quartile":
          return exports.Q;
        case "h":
        case "high":
          return exports.H;
        default:
          throw new Error("Unknown EC Level: " + string);
      }
    }
    exports.isValid = function isValid(level) {
      return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
    };
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});
var require_bit_buffer = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/bit-buffer.js"(exports, module2) {
    function BitBuffer() {
      this.buffer = [];
      this.length = 0;
    }
    BitBuffer.prototype = {
      get: function(index) {
        const bufIndex = Math.floor(index / 8);
        return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
      },
      put: function(num, length) {
        for (let i = 0; i < length; i++) {
          this.putBit((num >>> length - i - 1 & 1) === 1);
        }
      },
      getLengthInBits: function() {
        return this.length;
      },
      putBit: function(bit) {
        const bufIndex = Math.floor(this.length / 8);
        if (this.buffer.length <= bufIndex) {
          this.buffer.push(0);
        }
        if (bit) {
          this.buffer[bufIndex] |= 128 >>> this.length % 8;
        }
        this.length++;
      }
    };
    module2.exports = BitBuffer;
  }
});
var require_bit_matrix = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/bit-matrix.js"(exports, module2) {
    function BitMatrix(size) {
      if (!size || size < 1) {
        throw new Error("BitMatrix size must be defined and greater than 0");
      }
      this.size = size;
      this.data = new Uint8Array(size * size);
      this.reservedBit = new Uint8Array(size * size);
    }
    BitMatrix.prototype.set = function(row, col, value, reserved) {
      const index = row * this.size + col;
      this.data[index] = value;
      if (reserved) this.reservedBit[index] = true;
    };
    BitMatrix.prototype.get = function(row, col) {
      return this.data[row * this.size + col];
    };
    BitMatrix.prototype.xor = function(row, col, value) {
      this.data[row * this.size + col] ^= value;
    };
    BitMatrix.prototype.isReserved = function(row, col) {
      return this.reservedBit[row * this.size + col];
    };
    module2.exports = BitMatrix;
  }
});
var require_alignment_pattern = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/alignment-pattern.js"(exports) {
    var getSymbolSize = require_utils().getSymbolSize;
    exports.getRowColCoords = function getRowColCoords(version) {
      if (version === 1) return [];
      const posCount = Math.floor(version / 7) + 2;
      const size = getSymbolSize(version);
      const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
      const positions = [size - 7];
      for (let i = 1; i < posCount - 1; i++) {
        positions[i] = positions[i - 1] - intervals;
      }
      positions.push(6);
      return positions.reverse();
    };
    exports.getPositions = function getPositions(version) {
      const coords = [];
      const pos = exports.getRowColCoords(version);
      const posLength = pos.length;
      for (let i = 0; i < posLength; i++) {
        for (let j = 0; j < posLength; j++) {
          if (i === 0 && j === 0 || // top-left
          i === 0 && j === posLength - 1 || // bottom-left
          i === posLength - 1 && j === 0) {
            continue;
          }
          coords.push([pos[i], pos[j]]);
        }
      }
      return coords;
    };
  }
});
var require_finder_pattern = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/finder-pattern.js"(exports) {
    var getSymbolSize = require_utils().getSymbolSize;
    var FINDER_PATTERN_SIZE = 7;
    exports.getPositions = function getPositions(version) {
      const size = getSymbolSize(version);
      return [
        // top-left
        [0, 0],
        // top-right
        [size - FINDER_PATTERN_SIZE, 0],
        // bottom-left
        [0, size - FINDER_PATTERN_SIZE]
      ];
    };
  }
});
var require_mask_pattern = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/mask-pattern.js"(exports) {
    exports.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    var PenaltyScores = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    exports.isValid = function isValid(mask) {
      return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
    };
    exports.from = function from(value) {
      return exports.isValid(value) ? parseInt(value, 10) : void 0;
    };
    exports.getPenaltyN1 = function getPenaltyN1(data) {
      const size = data.size;
      let points = 0;
      let sameCountCol = 0;
      let sameCountRow = 0;
      let lastCol = null;
      let lastRow = null;
      for (let row = 0; row < size; row++) {
        sameCountCol = sameCountRow = 0;
        lastCol = lastRow = null;
        for (let col = 0; col < size; col++) {
          let module2 = data.get(row, col);
          if (module2 === lastCol) {
            sameCountCol++;
          } else {
            if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
            lastCol = module2;
            sameCountCol = 1;
          }
          module2 = data.get(col, row);
          if (module2 === lastRow) {
            sameCountRow++;
          } else {
            if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
            lastRow = module2;
            sameCountRow = 1;
          }
        }
        if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
        if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
      }
      return points;
    };
    exports.getPenaltyN2 = function getPenaltyN2(data) {
      const size = data.size;
      let points = 0;
      for (let row = 0; row < size - 1; row++) {
        for (let col = 0; col < size - 1; col++) {
          const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
          if (last === 4 || last === 0) points++;
        }
      }
      return points * PenaltyScores.N2;
    };
    exports.getPenaltyN3 = function getPenaltyN3(data) {
      const size = data.size;
      let points = 0;
      let bitsCol = 0;
      let bitsRow = 0;
      for (let row = 0; row < size; row++) {
        bitsCol = bitsRow = 0;
        for (let col = 0; col < size; col++) {
          bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
          if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
          bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
          if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
        }
      }
      return points * PenaltyScores.N3;
    };
    exports.getPenaltyN4 = function getPenaltyN4(data) {
      let darkCount = 0;
      const modulesCount = data.data.length;
      for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
      const k = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
      return k * PenaltyScores.N4;
    };
    function getMaskAt(maskPattern, i, j) {
      switch (maskPattern) {
        case exports.Patterns.PATTERN000:
          return (i + j) % 2 === 0;
        case exports.Patterns.PATTERN001:
          return i % 2 === 0;
        case exports.Patterns.PATTERN010:
          return j % 3 === 0;
        case exports.Patterns.PATTERN011:
          return (i + j) % 3 === 0;
        case exports.Patterns.PATTERN100:
          return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
        case exports.Patterns.PATTERN101:
          return i * j % 2 + i * j % 3 === 0;
        case exports.Patterns.PATTERN110:
          return (i * j % 2 + i * j % 3) % 2 === 0;
        case exports.Patterns.PATTERN111:
          return (i * j % 3 + (i + j) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + maskPattern);
      }
    }
    exports.applyMask = function applyMask(pattern, data) {
      const size = data.size;
      for (let col = 0; col < size; col++) {
        for (let row = 0; row < size; row++) {
          if (data.isReserved(row, col)) continue;
          data.xor(row, col, getMaskAt(pattern, row, col));
        }
      }
    };
    exports.getBestMask = function getBestMask(data, setupFormatFunc) {
      const numPatterns = Object.keys(exports.Patterns).length;
      let bestPattern = 0;
      let lowerPenalty = Infinity;
      for (let p = 0; p < numPatterns; p++) {
        setupFormatFunc(p);
        exports.applyMask(p, data);
        const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
        exports.applyMask(p, data);
        if (penalty < lowerPenalty) {
          lowerPenalty = penalty;
          bestPattern = p;
        }
      }
      return bestPattern;
    };
  }
});
var require_error_correction_code = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/error-correction-code.js"(exports) {
    var ECLevel = require_error_correction_level();
    var EC_BLOCKS_TABLE = [
      // L  M  Q  H
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      1,
      2,
      2,
      4,
      1,
      2,
      4,
      4,
      2,
      4,
      4,
      4,
      2,
      4,
      6,
      5,
      2,
      4,
      6,
      6,
      2,
      5,
      8,
      8,
      4,
      5,
      8,
      8,
      4,
      5,
      8,
      11,
      4,
      8,
      10,
      11,
      4,
      9,
      12,
      16,
      4,
      9,
      16,
      16,
      6,
      10,
      12,
      18,
      6,
      10,
      17,
      16,
      6,
      11,
      16,
      19,
      6,
      13,
      18,
      21,
      7,
      14,
      21,
      25,
      8,
      16,
      20,
      25,
      8,
      17,
      23,
      25,
      9,
      17,
      23,
      34,
      9,
      18,
      25,
      30,
      10,
      20,
      27,
      32,
      12,
      21,
      29,
      35,
      12,
      23,
      34,
      37,
      12,
      25,
      34,
      40,
      13,
      26,
      35,
      42,
      14,
      28,
      38,
      45,
      15,
      29,
      40,
      48,
      16,
      31,
      43,
      51,
      17,
      33,
      45,
      54,
      18,
      35,
      48,
      57,
      19,
      37,
      51,
      60,
      19,
      38,
      53,
      63,
      20,
      40,
      56,
      66,
      21,
      43,
      59,
      70,
      22,
      45,
      62,
      74,
      24,
      47,
      65,
      77,
      25,
      49,
      68,
      81
    ];
    var EC_CODEWORDS_TABLE = [
      // L  M  Q  H
      7,
      10,
      13,
      17,
      10,
      16,
      22,
      28,
      15,
      26,
      36,
      44,
      20,
      36,
      52,
      64,
      26,
      48,
      72,
      88,
      36,
      64,
      96,
      112,
      40,
      72,
      108,
      130,
      48,
      88,
      132,
      156,
      60,
      110,
      160,
      192,
      72,
      130,
      192,
      224,
      80,
      150,
      224,
      264,
      96,
      176,
      260,
      308,
      104,
      198,
      288,
      352,
      120,
      216,
      320,
      384,
      132,
      240,
      360,
      432,
      144,
      280,
      408,
      480,
      168,
      308,
      448,
      532,
      180,
      338,
      504,
      588,
      196,
      364,
      546,
      650,
      224,
      416,
      600,
      700,
      224,
      442,
      644,
      750,
      252,
      476,
      690,
      816,
      270,
      504,
      750,
      900,
      300,
      560,
      810,
      960,
      312,
      588,
      870,
      1050,
      336,
      644,
      952,
      1110,
      360,
      700,
      1020,
      1200,
      390,
      728,
      1050,
      1260,
      420,
      784,
      1140,
      1350,
      450,
      812,
      1200,
      1440,
      480,
      868,
      1290,
      1530,
      510,
      924,
      1350,
      1620,
      540,
      980,
      1440,
      1710,
      570,
      1036,
      1530,
      1800,
      570,
      1064,
      1590,
      1890,
      600,
      1120,
      1680,
      1980,
      630,
      1204,
      1770,
      2100,
      660,
      1260,
      1860,
      2220,
      720,
      1316,
      1950,
      2310,
      750,
      1372,
      2040,
      2430
    ];
    exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
  }
});
var require_galois_field = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/galois-field.js"(exports) {
    var EXP_TABLE = new Uint8Array(512);
    var LOG_TABLE = new Uint8Array(256);
    (function initTables() {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        EXP_TABLE[i] = x;
        LOG_TABLE[x] = i;
        x <<= 1;
        if (x & 256) {
          x ^= 285;
        }
      }
      for (let i = 255; i < 512; i++) {
        EXP_TABLE[i] = EXP_TABLE[i - 255];
      }
    })();
    exports.log = function log(n) {
      if (n < 1) throw new Error("log(" + n + ")");
      return LOG_TABLE[n];
    };
    exports.exp = function exp(n) {
      return EXP_TABLE[n];
    };
    exports.mul = function mul(x, y) {
      if (x === 0 || y === 0) return 0;
      return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
    };
  }
});
var require_polynomial = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/polynomial.js"(exports) {
    var GF = require_galois_field();
    exports.mul = function mul(p1, p2) {
      const coeff = new Uint8Array(p1.length + p2.length - 1);
      for (let i = 0; i < p1.length; i++) {
        for (let j = 0; j < p2.length; j++) {
          coeff[i + j] ^= GF.mul(p1[i], p2[j]);
        }
      }
      return coeff;
    };
    exports.mod = function mod(divident, divisor) {
      let result = new Uint8Array(divident);
      while (result.length - divisor.length >= 0) {
        const coeff = result[0];
        for (let i = 0; i < divisor.length; i++) {
          result[i] ^= GF.mul(divisor[i], coeff);
        }
        let offset = 0;
        while (offset < result.length && result[offset] === 0) offset++;
        result = result.slice(offset);
      }
      return result;
    };
    exports.generateECPolynomial = function generateECPolynomial(degree) {
      let poly = new Uint8Array([1]);
      for (let i = 0; i < degree; i++) {
        poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
      }
      return poly;
    };
  }
});
var require_reed_solomon_encoder = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports, module2) {
    var Polynomial = require_polynomial();
    function ReedSolomonEncoder(degree) {
      this.genPoly = void 0;
      this.degree = degree;
      if (this.degree) this.initialize(this.degree);
    }
    ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
      this.degree = degree;
      this.genPoly = Polynomial.generateECPolynomial(this.degree);
    };
    ReedSolomonEncoder.prototype.encode = function encode(data) {
      if (!this.genPoly) {
        throw new Error("Encoder not initialized");
      }
      const paddedData = new Uint8Array(data.length + this.degree);
      paddedData.set(data);
      const remainder = Polynomial.mod(paddedData, this.genPoly);
      const start = this.degree - remainder.length;
      if (start > 0) {
        const buff = new Uint8Array(this.degree);
        buff.set(remainder, start);
        return buff;
      }
      return remainder;
    };
    module2.exports = ReedSolomonEncoder;
  }
});
var require_version_check = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/version-check.js"(exports) {
    exports.isValid = function isValid(version) {
      return !isNaN(version) && version >= 1 && version <= 40;
    };
  }
});
var require_regex = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/regex.js"(exports) {
    var numeric = "[0-9]+";
    var alphanumeric = "[A-Z $%*+\\-./:]+";
    var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    kanji = kanji.replace(/u/g, "\\u");
    var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
    exports.KANJI = new RegExp(kanji, "g");
    exports.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
    exports.BYTE = new RegExp(byte, "g");
    exports.NUMERIC = new RegExp(numeric, "g");
    exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
    var TEST_KANJI = new RegExp("^" + kanji + "$");
    var TEST_NUMERIC = new RegExp("^" + numeric + "$");
    var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    exports.testKanji = function testKanji(str) {
      return TEST_KANJI.test(str);
    };
    exports.testNumeric = function testNumeric(str) {
      return TEST_NUMERIC.test(str);
    };
    exports.testAlphanumeric = function testAlphanumeric(str) {
      return TEST_ALPHANUMERIC.test(str);
    };
  }
});
var require_mode = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/mode.js"(exports) {
    var VersionCheck = require_version_check();
    var Regex = require_regex();
    exports.NUMERIC = {
      id: "Numeric",
      bit: 1 << 0,
      ccBits: [10, 12, 14]
    };
    exports.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 1 << 1,
      ccBits: [9, 11, 13]
    };
    exports.BYTE = {
      id: "Byte",
      bit: 1 << 2,
      ccBits: [8, 16, 16]
    };
    exports.KANJI = {
      id: "Kanji",
      bit: 1 << 3,
      ccBits: [8, 10, 12]
    };
    exports.MIXED = {
      bit: -1
    };
    exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
      if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid version: " + version);
      }
      if (version >= 1 && version < 10) return mode.ccBits[0];
      else if (version < 27) return mode.ccBits[1];
      return mode.ccBits[2];
    };
    exports.getBestModeForData = function getBestModeForData(dataStr) {
      if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
      else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
      else if (Regex.testKanji(dataStr)) return exports.KANJI;
      else return exports.BYTE;
    };
    exports.toString = function toString(mode) {
      if (mode && mode.id) return mode.id;
      throw new Error("Invalid mode");
    };
    exports.isValid = function isValid(mode) {
      return mode && mode.bit && mode.ccBits;
    };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "numeric":
          return exports.NUMERIC;
        case "alphanumeric":
          return exports.ALPHANUMERIC;
        case "kanji":
          return exports.KANJI;
        case "byte":
          return exports.BYTE;
        default:
          throw new Error("Unknown mode: " + string);
      }
    }
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});
var require_version = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/version.js"(exports) {
    var Utils = require_utils();
    var ECCode = require_error_correction_code();
    var ECLevel = require_error_correction_level();
    var Mode = require_mode();
    var VersionCheck = require_version_check();
    var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    var G18_BCH = Utils.getBCHDigit(G18);
    function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    function getReservedBitsCount(mode, version) {
      return Mode.getCharCountIndicator(mode, version) + 4;
    }
    function getTotalBitsFromDataArray(segments, version) {
      let totalBits = 0;
      segments.forEach(function(data) {
        const reservedBits = getReservedBitsCount(data.mode, version);
        totalBits += reservedBits + data.getBitsLength();
      });
      return totalBits;
    }
    function getBestVersionForMixedData(segments, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        const length = getTotalBitsFromDataArray(segments, currentVersion);
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    exports.from = function from(value, defaultValue) {
      if (VersionCheck.isValid(value)) {
        return parseInt(value, 10);
      }
      return defaultValue;
    };
    exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid QR Code version");
      }
      if (typeof mode === "undefined") mode = Mode.BYTE;
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (mode === Mode.MIXED) return dataTotalCodewordsBits;
      const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
      switch (mode) {
        case Mode.NUMERIC:
          return Math.floor(usableBits / 10 * 3);
        case Mode.ALPHANUMERIC:
          return Math.floor(usableBits / 11 * 2);
        case Mode.KANJI:
          return Math.floor(usableBits / 13);
        case Mode.BYTE:
        default:
          return Math.floor(usableBits / 8);
      }
    };
    exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
      let seg;
      const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
      if (Array.isArray(data)) {
        if (data.length > 1) {
          return getBestVersionForMixedData(data, ecl);
        }
        if (data.length === 0) {
          return 1;
        }
        seg = data[0];
      } else {
        seg = data;
      }
      return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
    };
    exports.getEncodedBits = function getEncodedBits(version) {
      if (!VersionCheck.isValid(version) || version < 7) {
        throw new Error("Invalid QR Code version");
      }
      let d = version << 12;
      while (Utils.getBCHDigit(d) - G18_BCH >= 0) {
        d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
      }
      return version << 12 | d;
    };
  }
});
var require_format_info = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/format-info.js"(exports) {
    var Utils = require_utils();
    var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    var G15_BCH = Utils.getBCHDigit(G15);
    exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
      const data = errorCorrectionLevel.bit << 3 | mask;
      let d = data << 10;
      while (Utils.getBCHDigit(d) - G15_BCH >= 0) {
        d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
      }
      return (data << 10 | d) ^ G15_MASK;
    };
  }
});
var require_numeric_data = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/numeric-data.js"(exports, module2) {
    var Mode = require_mode();
    function NumericData(data) {
      this.mode = Mode.NUMERIC;
      this.data = data.toString();
    }
    NumericData.getBitsLength = function getBitsLength(length) {
      return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
    };
    NumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    NumericData.prototype.getBitsLength = function getBitsLength() {
      return NumericData.getBitsLength(this.data.length);
    };
    NumericData.prototype.write = function write(bitBuffer) {
      let i, group, value;
      for (i = 0; i + 3 <= this.data.length; i += 3) {
        group = this.data.substr(i, 3);
        value = parseInt(group, 10);
        bitBuffer.put(value, 10);
      }
      const remainingNum = this.data.length - i;
      if (remainingNum > 0) {
        group = this.data.substr(i);
        value = parseInt(group, 10);
        bitBuffer.put(value, remainingNum * 3 + 1);
      }
    };
    module2.exports = NumericData;
  }
});
var require_alphanumeric_data = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/alphanumeric-data.js"(exports, module2) {
    var Mode = require_mode();
    var ALPHA_NUM_CHARS = [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
      " ",
      "$",
      "%",
      "*",
      "+",
      "-",
      ".",
      "/",
      ":"
    ];
    function AlphanumericData(data) {
      this.mode = Mode.ALPHANUMERIC;
      this.data = data;
    }
    AlphanumericData.getBitsLength = function getBitsLength(length) {
      return 11 * Math.floor(length / 2) + 6 * (length % 2);
    };
    AlphanumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    AlphanumericData.prototype.getBitsLength = function getBitsLength() {
      return AlphanumericData.getBitsLength(this.data.length);
    };
    AlphanumericData.prototype.write = function write(bitBuffer) {
      let i;
      for (i = 0; i + 2 <= this.data.length; i += 2) {
        let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
        value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
        bitBuffer.put(value, 11);
      }
      if (this.data.length % 2) {
        bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
      }
    };
    module2.exports = AlphanumericData;
  }
});
var require_byte_data = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/byte-data.js"(exports, module2) {
    var Mode = require_mode();
    function ByteData(data) {
      this.mode = Mode.BYTE;
      if (typeof data === "string") {
        this.data = new TextEncoder().encode(data);
      } else {
        this.data = new Uint8Array(data);
      }
    }
    ByteData.getBitsLength = function getBitsLength(length) {
      return length * 8;
    };
    ByteData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    ByteData.prototype.getBitsLength = function getBitsLength() {
      return ByteData.getBitsLength(this.data.length);
    };
    ByteData.prototype.write = function(bitBuffer) {
      for (let i = 0, l = this.data.length; i < l; i++) {
        bitBuffer.put(this.data[i], 8);
      }
    };
    module2.exports = ByteData;
  }
});
var require_kanji_data = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/kanji-data.js"(exports, module2) {
    var Mode = require_mode();
    var Utils = require_utils();
    function KanjiData(data) {
      this.mode = Mode.KANJI;
      this.data = data;
    }
    KanjiData.getBitsLength = function getBitsLength(length) {
      return length * 13;
    };
    KanjiData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    KanjiData.prototype.getBitsLength = function getBitsLength() {
      return KanjiData.getBitsLength(this.data.length);
    };
    KanjiData.prototype.write = function(bitBuffer) {
      let i;
      for (i = 0; i < this.data.length; i++) {
        let value = Utils.toSJIS(this.data[i]);
        if (value >= 33088 && value <= 40956) {
          value -= 33088;
        } else if (value >= 57408 && value <= 60351) {
          value -= 49472;
        } else {
          throw new Error(
            "Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8"
          );
        }
        value = (value >>> 8 & 255) * 192 + (value & 255);
        bitBuffer.put(value, 13);
      }
    };
    module2.exports = KanjiData;
  }
});
var require_dijkstra = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/dijkstrajs/dijkstra.js"(exports, module2) {
    "use strict";
    var dijkstra = {
      single_source_shortest_paths: function(graph, s, d) {
        var predecessors = {};
        var costs = {};
        costs[s] = 0;
        var open = dijkstra.PriorityQueue.make();
        open.push(s, 0);
        var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
        while (!open.empty()) {
          closest = open.pop();
          u = closest.value;
          cost_of_s_to_u = closest.cost;
          adjacent_nodes = graph[u] || {};
          for (v in adjacent_nodes) {
            if (adjacent_nodes.hasOwnProperty(v)) {
              cost_of_e = adjacent_nodes[v];
              cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
              cost_of_s_to_v = costs[v];
              first_visit = typeof costs[v] === "undefined";
              if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                costs[v] = cost_of_s_to_u_plus_cost_of_e;
                open.push(v, cost_of_s_to_u_plus_cost_of_e);
                predecessors[v] = u;
              }
            }
          }
        }
        if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
          var msg = ["Could not find a path from ", s, " to ", d, "."].join("");
          throw new Error(msg);
        }
        return predecessors;
      },
      extract_shortest_path_from_predecessor_list: function(predecessors, d) {
        var nodes = [];
        var u = d;
        var predecessor;
        while (u) {
          nodes.push(u);
          predecessor = predecessors[u];
          u = predecessors[u];
        }
        nodes.reverse();
        return nodes;
      },
      find_path: function(graph, s, d) {
        var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
        return dijkstra.extract_shortest_path_from_predecessor_list(
          predecessors,
          d
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(opts) {
          var T = dijkstra.PriorityQueue, t = {}, key;
          opts = opts || {};
          for (key in T) {
            if (T.hasOwnProperty(key)) {
              t[key] = T[key];
            }
          }
          t.queue = [];
          t.sorter = opts.sorter || T.default_sorter;
          return t;
        },
        default_sorter: function(a, b) {
          return a.cost - b.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(value, cost) {
          var item = { value, cost };
          this.queue.push(item);
          this.queue.sort(this.sorter);
        },
        /**
         * Return the highest priority element in the queue.
         */
        pop: function() {
          return this.queue.shift();
        },
        empty: function() {
          return this.queue.length === 0;
        }
      }
    };
    if (typeof module2 !== "undefined") {
      module2.exports = dijkstra;
    }
  }
});
var require_segments = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/segments.js"(exports) {
    var Mode = require_mode();
    var NumericData = require_numeric_data();
    var AlphanumericData = require_alphanumeric_data();
    var ByteData = require_byte_data();
    var KanjiData = require_kanji_data();
    var Regex = require_regex();
    var Utils = require_utils();
    var dijkstra = require_dijkstra();
    function getStringByteLength(str) {
      return unescape(encodeURIComponent(str)).length;
    }
    function getSegments(regex, mode, str) {
      const segments = [];
      let result;
      while ((result = regex.exec(str)) !== null) {
        segments.push({
          data: result[0],
          index: result.index,
          mode,
          length: result[0].length
        });
      }
      return segments;
    }
    function getSegmentsFromString(dataStr) {
      const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
      const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
      let byteSegs;
      let kanjiSegs;
      if (Utils.isKanjiModeEnabled()) {
        byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
        kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
      } else {
        byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
        kanjiSegs = [];
      }
      const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
      return segs.sort(function(s1, s2) {
        return s1.index - s2.index;
      }).map(function(obj) {
        return {
          data: obj.data,
          mode: obj.mode,
          length: obj.length
        };
      });
    }
    function getSegmentBitsLength(length, mode) {
      switch (mode) {
        case Mode.NUMERIC:
          return NumericData.getBitsLength(length);
        case Mode.ALPHANUMERIC:
          return AlphanumericData.getBitsLength(length);
        case Mode.KANJI:
          return KanjiData.getBitsLength(length);
        case Mode.BYTE:
          return ByteData.getBitsLength(length);
      }
    }
    function mergeSegments(segs) {
      return segs.reduce(function(acc, curr) {
        const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
        if (prevSeg && prevSeg.mode === curr.mode) {
          acc[acc.length - 1].data += curr.data;
          return acc;
        }
        acc.push(curr);
        return acc;
      }, []);
    }
    function buildNodes(segs) {
      const nodes = [];
      for (let i = 0; i < segs.length; i++) {
        const seg = segs[i];
        switch (seg.mode) {
          case Mode.NUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.ALPHANUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.KANJI:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
            break;
          case Mode.BYTE:
            nodes.push([
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
        }
      }
      return nodes;
    }
    function buildGraph(nodes, version) {
      const table = {};
      const graph = { start: {} };
      let prevNodeIds = ["start"];
      for (let i = 0; i < nodes.length; i++) {
        const nodeGroup = nodes[i];
        const currentNodeIds = [];
        for (let j = 0; j < nodeGroup.length; j++) {
          const node = nodeGroup[j];
          const key = "" + i + j;
          currentNodeIds.push(key);
          table[key] = { node, lastCount: 0 };
          graph[key] = {};
          for (let n = 0; n < prevNodeIds.length; n++) {
            const prevNodeId = prevNodeIds[n];
            if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
              graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
              table[prevNodeId].lastCount += node.length;
            } else {
              if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
              graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
            }
          }
        }
        prevNodeIds = currentNodeIds;
      }
      for (let n = 0; n < prevNodeIds.length; n++) {
        graph[prevNodeIds[n]].end = 0;
      }
      return { map: graph, table };
    }
    function buildSingleSegment(data, modesHint) {
      let mode;
      const bestMode = Mode.getBestModeForData(data);
      mode = Mode.from(modesHint, bestMode);
      if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
        throw new Error('"' + data + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
      }
      if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
        mode = Mode.BYTE;
      }
      switch (mode) {
        case Mode.NUMERIC:
          return new NumericData(data);
        case Mode.ALPHANUMERIC:
          return new AlphanumericData(data);
        case Mode.KANJI:
          return new KanjiData(data);
        case Mode.BYTE:
          return new ByteData(data);
      }
    }
    exports.fromArray = function fromArray(array) {
      return array.reduce(function(acc, seg) {
        if (typeof seg === "string") {
          acc.push(buildSingleSegment(seg, null));
        } else if (seg.data) {
          acc.push(buildSingleSegment(seg.data, seg.mode));
        }
        return acc;
      }, []);
    };
    exports.fromString = function fromString(data, version) {
      const segs = getSegmentsFromString(data, Utils.isKanjiModeEnabled());
      const nodes = buildNodes(segs);
      const graph = buildGraph(nodes, version);
      const path = dijkstra.find_path(graph.map, "start", "end");
      const optimizedSegs = [];
      for (let i = 1; i < path.length - 1; i++) {
        optimizedSegs.push(graph.table[path[i]].node);
      }
      return exports.fromArray(mergeSegments(optimizedSegs));
    };
    exports.rawSplit = function rawSplit(data) {
      return exports.fromArray(
        getSegmentsFromString(data, Utils.isKanjiModeEnabled())
      );
    };
  }
});
var require_qrcode = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/core/qrcode.js"(exports) {
    var Utils = require_utils();
    var ECLevel = require_error_correction_level();
    var BitBuffer = require_bit_buffer();
    var BitMatrix = require_bit_matrix();
    var AlignmentPattern = require_alignment_pattern();
    var FinderPattern = require_finder_pattern();
    var MaskPattern = require_mask_pattern();
    var ECCode = require_error_correction_code();
    var ReedSolomonEncoder = require_reed_solomon_encoder();
    var Version = require_version();
    var FormatInfo = require_format_info();
    var Mode = require_mode();
    var Segments = require_segments();
    function setupFinderPattern(matrix, version) {
      const size = matrix.size;
      const pos = FinderPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -1; r <= 7; r++) {
          if (row + r <= -1 || size <= row + r) continue;
          for (let c = -1; c <= 7; c++) {
            if (col + c <= -1 || size <= col + c) continue;
            if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupTimingPattern(matrix) {
      const size = matrix.size;
      for (let r = 8; r < size - 8; r++) {
        const value = r % 2 === 0;
        matrix.set(r, 6, value, true);
        matrix.set(6, r, value, true);
      }
    }
    function setupAlignmentPattern(matrix, version) {
      const pos = AlignmentPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupVersionInfo(matrix, version) {
      const size = matrix.size;
      const bits = Version.getEncodedBits(version);
      let row, col, mod;
      for (let i = 0; i < 18; i++) {
        row = Math.floor(i / 3);
        col = i % 3 + size - 8 - 3;
        mod = (bits >> i & 1) === 1;
        matrix.set(row, col, mod, true);
        matrix.set(col, row, mod, true);
      }
    }
    function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
      const size = matrix.size;
      const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
      let i, mod;
      for (i = 0; i < 15; i++) {
        mod = (bits >> i & 1) === 1;
        if (i < 6) {
          matrix.set(i, 8, mod, true);
        } else if (i < 8) {
          matrix.set(i + 1, 8, mod, true);
        } else {
          matrix.set(size - 15 + i, 8, mod, true);
        }
        if (i < 8) {
          matrix.set(8, size - i - 1, mod, true);
        } else if (i < 9) {
          matrix.set(8, 15 - i - 1 + 1, mod, true);
        } else {
          matrix.set(8, 15 - i - 1, mod, true);
        }
      }
      matrix.set(size - 8, 8, 1, true);
    }
    function setupData(matrix, data) {
      const size = matrix.size;
      let inc = -1;
      let row = size - 1;
      let bitIndex = 7;
      let byteIndex = 0;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        while (true) {
          for (let c = 0; c < 2; c++) {
            if (!matrix.isReserved(row, col - c)) {
              let dark = false;
              if (byteIndex < data.length) {
                dark = (data[byteIndex] >>> bitIndex & 1) === 1;
              }
              matrix.set(row, col - c, dark);
              bitIndex--;
              if (bitIndex === -1) {
                byteIndex++;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || size <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    }
    function createData(version, errorCorrectionLevel, segments) {
      const buffer = new BitBuffer();
      segments.forEach(function(data) {
        buffer.put(data.mode.bit, 4);
        buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
        data.write(buffer);
      });
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 !== 0) {
        buffer.putBit(0);
      }
      const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
      for (let i = 0; i < remainingByte; i++) {
        buffer.put(i % 2 ? 17 : 236, 8);
      }
      return createCodewords(buffer, version, errorCorrectionLevel);
    }
    function createCodewords(bitBuffer, version, errorCorrectionLevel) {
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewords = totalCodewords - ecTotalCodewords;
      const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
      const blocksInGroup2 = totalCodewords % ecTotalBlocks;
      const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
      const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
      const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
      const rs = new ReedSolomonEncoder(ecCount);
      let offset = 0;
      const dcData = new Array(ecTotalBlocks);
      const ecData = new Array(ecTotalBlocks);
      let maxDataSize = 0;
      const buffer = new Uint8Array(bitBuffer.buffer);
      for (let b = 0; b < ecTotalBlocks; b++) {
        const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
        dcData[b] = buffer.slice(offset, offset + dataSize);
        ecData[b] = rs.encode(dcData[b]);
        offset += dataSize;
        maxDataSize = Math.max(maxDataSize, dataSize);
      }
      const data = new Uint8Array(totalCodewords);
      let index = 0;
      let i, r;
      for (i = 0; i < maxDataSize; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          if (i < dcData[r].length) {
            data[index++] = dcData[r][i];
          }
        }
      }
      for (i = 0; i < ecCount; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          data[index++] = ecData[r][i];
        }
      }
      return data;
    }
    function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
      let segments;
      if (Array.isArray(data)) {
        segments = Segments.fromArray(data);
      } else if (typeof data === "string") {
        let estimatedVersion = version;
        if (!estimatedVersion) {
          const rawSegments = Segments.rawSplit(data);
          estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
        }
        segments = Segments.fromString(data, estimatedVersion || 40);
      } else {
        throw new Error("Invalid data");
      }
      const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
      if (!bestVersion) {
        throw new Error("The amount of data is too big to be stored in a QR Code");
      }
      if (!version) {
        version = bestVersion;
      } else if (version < bestVersion) {
        throw new Error(
          "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
        );
      }
      const dataBits = createData(version, errorCorrectionLevel, segments);
      const moduleCount = Utils.getSymbolSize(version);
      const modules = new BitMatrix(moduleCount);
      setupFinderPattern(modules, version);
      setupTimingPattern(modules);
      setupAlignmentPattern(modules, version);
      setupFormatInfo(modules, errorCorrectionLevel, 0);
      if (version >= 7) {
        setupVersionInfo(modules, version);
      }
      setupData(modules, dataBits);
      if (isNaN(maskPattern)) {
        maskPattern = MaskPattern.getBestMask(
          modules,
          setupFormatInfo.bind(null, modules, errorCorrectionLevel)
        );
      }
      MaskPattern.applyMask(maskPattern, modules);
      setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
      return {
        modules,
        version,
        errorCorrectionLevel,
        maskPattern,
        segments
      };
    }
    exports.create = function create(data, options) {
      if (typeof data === "undefined" || data === "") {
        throw new Error("No input text");
      }
      let errorCorrectionLevel = ECLevel.M;
      let version;
      let mask;
      if (typeof options !== "undefined") {
        errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
        version = Version.from(options.version);
        mask = MaskPattern.from(options.maskPattern);
        if (options.toSJISFunc) {
          Utils.setToSJISFunction(options.toSJISFunc);
        }
      }
      return createSymbol(data, version, errorCorrectionLevel, mask);
    };
  }
});
var require_utils2 = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/renderer/utils.js"(exports) {
    function hex2rgba(hex) {
      if (typeof hex === "number") {
        hex = hex.toString();
      }
      if (typeof hex !== "string") {
        throw new Error("Color should be defined as hex string");
      }
      let hexCode = hex.slice().replace("#", "").split("");
      if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) {
        throw new Error("Invalid hex color: " + hex);
      }
      if (hexCode.length === 3 || hexCode.length === 4) {
        hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
          return [c, c];
        }));
      }
      if (hexCode.length === 6) hexCode.push("F", "F");
      const hexValue = parseInt(hexCode.join(""), 16);
      return {
        r: hexValue >> 24 & 255,
        g: hexValue >> 16 & 255,
        b: hexValue >> 8 & 255,
        a: hexValue & 255,
        hex: "#" + hexCode.slice(0, 6).join("")
      };
    }
    exports.getOptions = function getOptions(options) {
      if (!options) options = {};
      if (!options.color) options.color = {};
      const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
      const width = options.width && options.width >= 21 ? options.width : void 0;
      const scale = options.scale || 4;
      return {
        width,
        scale: width ? 4 : scale,
        margin,
        color: {
          dark: hex2rgba(options.color.dark || "#000000ff"),
          light: hex2rgba(options.color.light || "#ffffffff")
        },
        type: options.type,
        rendererOpts: options.rendererOpts || {}
      };
    };
    exports.getScale = function getScale(qrSize, opts) {
      return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
    };
    exports.getImageWidth = function getImageWidth(qrSize, opts) {
      const scale = exports.getScale(qrSize, opts);
      return Math.floor((qrSize + opts.margin * 2) * scale);
    };
    exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
      const size = qr.modules.size;
      const data = qr.modules.data;
      const scale = exports.getScale(size, opts);
      const symbolSize = Math.floor((size + opts.margin * 2) * scale);
      const scaledMargin = opts.margin * scale;
      const palette = [opts.color.light, opts.color.dark];
      for (let i = 0; i < symbolSize; i++) {
        for (let j = 0; j < symbolSize; j++) {
          let posDst = (i * symbolSize + j) * 4;
          let pxColor = opts.color.light;
          if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
            const iSrc = Math.floor((i - scaledMargin) / scale);
            const jSrc = Math.floor((j - scaledMargin) / scale);
            pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
          }
          imgData[posDst++] = pxColor.r;
          imgData[posDst++] = pxColor.g;
          imgData[posDst++] = pxColor.b;
          imgData[posDst] = pxColor.a;
        }
      }
    };
  }
});
var require_canvas = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/renderer/canvas.js"(exports) {
    var Utils = require_utils2();
    function clearCanvas(ctx, canvas, size) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!canvas.style) canvas.style = {};
      canvas.height = size;
      canvas.width = size;
      canvas.style.height = size + "px";
      canvas.style.width = size + "px";
    }
    function getCanvasElement() {
      try {
        return document.createElement("canvas");
      } catch (e) {
        throw new Error("You need to specify a canvas element");
      }
    }
    exports.render = function render(qrData, canvas, options) {
      let opts = options;
      let canvasEl = canvas;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!canvas) {
        canvasEl = getCanvasElement();
      }
      opts = Utils.getOptions(opts);
      const size = Utils.getImageWidth(qrData.modules.size, opts);
      const ctx = canvasEl.getContext("2d");
      const image = ctx.createImageData(size, size);
      Utils.qrToImageData(image.data, qrData, opts);
      clearCanvas(ctx, canvasEl, size);
      ctx.putImageData(image, 0, 0);
      return canvasEl;
    };
    exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
      let opts = options;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!opts) opts = {};
      const canvasEl = exports.render(qrData, canvas, opts);
      const type = opts.type || "image/png";
      const rendererOpts = opts.rendererOpts || {};
      return canvasEl.toDataURL(type, rendererOpts.quality);
    };
  }
});
var require_svg_tag = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/renderer/svg-tag.js"(exports) {
    var Utils = require_utils2();
    function getColorAttrib(color, attrib) {
      const alpha = color.a / 255;
      const str = attrib + '="' + color.hex + '"';
      return alpha < 1 ? str + " " + attrib + '-opacity="' + alpha.toFixed(2).slice(1) + '"' : str;
    }
    function svgCmd(cmd, x, y) {
      let str = cmd + x;
      if (typeof y !== "undefined") str += " " + y;
      return str;
    }
    function qrToPath(data, size, margin) {
      let path = "";
      let moveBy = 0;
      let newRow = false;
      let lineLength = 0;
      for (let i = 0; i < data.length; i++) {
        const col = Math.floor(i % size);
        const row = Math.floor(i / size);
        if (!col && !newRow) newRow = true;
        if (data[i]) {
          lineLength++;
          if (!(i > 0 && col > 0 && data[i - 1])) {
            path += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
            moveBy = 0;
            newRow = false;
          }
          if (!(col + 1 < size && data[i + 1])) {
            path += svgCmd("h", lineLength);
            lineLength = 0;
          }
        } else {
          moveBy++;
        }
      }
      return path;
    }
    exports.render = function render(qrData, options, cb) {
      const opts = Utils.getOptions(options);
      const size = qrData.modules.size;
      const data = qrData.modules.data;
      const qrcodesize = size + opts.margin * 2;
      const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
      const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data, size, opts.margin) + '"/>';
      const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
      const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
      const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path + "</svg>\n";
      if (typeof cb === "function") {
        cb(null, svgTag);
      }
      return svgTag;
    };
  }
});
var require_browser = (0, import_chunk_CMSEFQFQ.__commonJS)({
  "node_modules/qrcode/lib/browser.js"(exports) {
    var canPromise = require_can_promise();
    var QRCode3 = require_qrcode();
    var CanvasRenderer = require_canvas();
    var SvgRenderer = require_svg_tag();
    function renderCanvas(renderFunc, canvas, text, opts, cb) {
      const args = [].slice.call(arguments, 1);
      const argsNum = args.length;
      const isLastArgCb = typeof args[argsNum - 1] === "function";
      if (!isLastArgCb && !canPromise()) {
        throw new Error("Callback required as last argument");
      }
      if (isLastArgCb) {
        if (argsNum < 2) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 2) {
          cb = text;
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 3) {
          if (canvas.getContext && typeof cb === "undefined") {
            cb = opts;
            opts = void 0;
          } else {
            cb = opts;
            opts = text;
            text = canvas;
            canvas = void 0;
          }
        }
      } else {
        if (argsNum < 1) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 1) {
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 2 && !canvas.getContext) {
          opts = text;
          text = canvas;
          canvas = void 0;
        }
        return new Promise(function(resolve, reject) {
          try {
            const data = QRCode3.create(text, opts);
            resolve(renderFunc(data, canvas, opts));
          } catch (e) {
            reject(e);
          }
        });
      }
      try {
        const data = QRCode3.create(text, opts);
        cb(null, renderFunc(data, canvas, opts));
      } catch (e) {
        cb(e);
      }
    }
    exports.create = QRCode3.create;
    exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
    exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
    exports.toString = renderCanvas.bind(null, function(data, _, opts) {
      return SvgRenderer.render(data, opts);
    });
  }
});
var factories = [];
function registerAtelierPages(factory) {
  factories.push(factory);
}
var active;
function toggleAtelierWindow(section) {
  if (!active?.toggle(section)) openAtelierWindow(section);
}
function openAtelierWindow(initialSection = "following") {
  if (active && document.getElementById(import_chunk_CMSEFQFQ.atelierPanelId)) {
    active.show(initialSection);
    return;
  }
  (0, import_chunk_CMSEFQFQ.ensureLunaTheme)();
  const previousFocus = document.activeElement;
  const events = new AbortController();
  const panel = (0, import_chunk_AKDU5LI7.element)("section");
  panel.id = import_chunk_CMSEFQFQ.atelierPanelId;
  panel.className = "xp-window";
  panel.setAttribute("data-bili-blocker-ui", "");
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "bili-atelier-title");
  let section = initialSection;
  const cleanupPixels = (0, import_chunk_CMSEFQFQ.observeCrispText)(panel);
  const navButtons = /* @__PURE__ */ new Map();
  const status2 = (0, import_chunk_AKDU5LI7.element)("span", "luna-status xp-status-pane");
  status2.setAttribute("role", "status");
  status2.setAttribute("aria-live", "polite");
  const win = {
    element: panel,
    signal: events.signal,
    current: () => section,
    show: (next, user = false) => show(next, user),
    updateStatus,
    isDirty: () => groups.some((group2) => group2.isDirty?.()),
    reload: () => {
      for (const group2 of groups) group2.reload?.();
    }
  };
  const groups = factories.map((factory) => factory(win));
  const groupOf = (id) => groups.find((group2) => group2.pages[id]);
  function updateStatus(message) {
    const current = groupOf(section);
    const source = [current, ...groups].find((group2) => group2?.status && (group2 === current || group2.isDirty?.()));
    status2.textContent = message || source?.status?.() || "";
    status2.dataset.dirty = String(!!source?.isDirty?.());
  }
  let closing = false;
  async function close() {
    if (closing) return;
    closing = true;
    const feedback = (0, import_chunk_CMSEFQFQ.soundTask)();
    if (win.isDirty() && !await (0, import_chunk_AKDU5LI7.atelierConfirm)("\u89C4\u5219\u6216\u540C\u6B65\u8BBE\u7F6E\u5C1A\u672A\u4FDD\u5B58\uFF0C\u786E\u5B9A\u653E\u5F03\u4FEE\u6539\u5E76\u5173\u95ED\u5417\uFF1F")) {
      closing = false;
      feedback.finish("cancel");
      return;
    }
    events.abort();
    for (const group2 of groups) group2.dispose?.();
    cleanupPixels();
    panel.remove();
    active = void 0;
    if (previousFocus?.isConnected) previousFocus.focus();
    feedback.finish("close");
  }
  function save() {
    groupOf(section)?.save?.();
  }
  const caption = (0, import_chunk_AKDU5LI7.element)("header", "luna-caption xp-caption");
  const title = (0, import_chunk_AKDU5LI7.element)("h1", "", "Bili Atelier");
  title.id = "bili-atelier-title";
  const captionActions = (0, import_chunk_AKDU5LI7.element)("div", "luna-caption-actions");
  function captionButton(name, label, action) {
    const node = (0, import_chunk_AKDU5LI7.button)("", action, "luna-caption-button xp-caption-button");
    node.title = label;
    node.setAttribute("aria-label", label);
    node.dataset.kind = name;
    captionActions.appendChild(node);
    return node;
  }
  const minimize = captionButton("minimize", "\u6700\u5C0F\u5316", () => {
    const minimized = panel.dataset.minimized !== "true";
    if (minimized) groupOf(section)?.leave?.();
    panel.dataset.minimized = String(minimized);
    updateWindowPosition();
    minimize.title = minimized ? "\u5C55\u5F00\u7A97\u53E3" : "\u6700\u5C0F\u5316";
    minimize.setAttribute("aria-label", minimize.title);
    (0, import_chunk_CMSEFQFQ.sound)(minimized ? "minimize" : "restore");
  });
  const maximize = captionButton("maximize", "\u6700\u5927\u5316", () => {
    panel.dataset.minimized = "false";
    minimize.title = "\u6700\u5C0F\u5316";
    minimize.setAttribute("aria-label", minimize.title);
    const maximized = panel.dataset.maximized !== "true";
    panel.dataset.maximized = String(maximized);
    updateWindowPosition();
    maximize.title = maximized ? "\u8FD8\u539F\u7A97\u53E3" : "\u6700\u5927\u5316";
    maximize.setAttribute("aria-label", maximize.title);
    maximize.dataset.kind = maximized ? "restore" : "maximize";
    (0, import_chunk_CMSEFQFQ.sound)(maximized ? "maximize" : "restore");
  });
  captionButton("close", "\u5173\u95ED\u7A97\u53E3", close);
  caption.append((0, import_chunk_AKDU5LI7.icon)(import_chunk_CMSEFQFQ.atelierIcons.tv, 16), title, captionActions);
  const updateWindowPosition = (0, import_chunk_Q5NLT7K5.enableWindowDrag)(panel, caption, events.signal);
  const layout = (0, import_chunk_AKDU5LI7.element)("div", "luna-layout");
  const sidebar = (0, import_chunk_AKDU5LI7.element)("div", "luna-sidebar xp-taskpane");
  const group = (0, import_chunk_AKDU5LI7.element)("section", "xp-task-group");
  group.dataset.special = "";
  const groupHead = (0, import_chunk_AKDU5LI7.button)("\u5DE5\u4F5C\u53F0", () => {
    group.toggleAttribute("data-collapsed");
    groupHead.setAttribute("aria-expanded", String(!group.hasAttribute("data-collapsed")));
  }, "xp-task-head");
  groupHead.setAttribute("aria-expanded", "true");
  const nav = (0, import_chunk_AKDU5LI7.element)("nav", "luna-nav xp-task-body");
  nav.setAttribute("aria-label", "Atelier \u529F\u80FD\u76EE\u5F55");
  for (const area of import_chunk_CMSEFQFQ.atelierAreas) {
    const node = (0, import_chunk_AKDU5LI7.button)("", () => show(area.id, true), "luna-nav-button xp-task-link");
    node.append((0, import_chunk_AKDU5LI7.icon)(import_chunk_CMSEFQFQ.atelierIcons[area.id], 16), document.createTextNode(area.label));
    navButtons.set(area.id, node);
    nav.appendChild(node);
  }
  group.append(groupHead, nav);
  sidebar.append(group);
  const main = (0, import_chunk_AKDU5LI7.element)("div", "luna-main");
  const breadcrumb = (0, import_chunk_AKDU5LI7.element)("div", "luna-breadcrumb");
  const address = (0, import_chunk_AKDU5LI7.element)("div", "luna-address");
  breadcrumb.append(document.createTextNode("\u5730\u5740"), address);
  const sectionTabs = (0, import_chunk_AKDU5LI7.element)("nav", "luna-section-tabs xp-tabs");
  sectionTabs.setAttribute("aria-label", "\u5F53\u524D\u680F\u76EE\u5B50\u9875\u9762");
  const content = (0, import_chunk_AKDU5LI7.element)("div", "luna-content");
  const footer = (0, import_chunk_AKDU5LI7.element)("footer", "luna-footer");
  const saveButton = (0, import_chunk_AKDU5LI7.button)("\u4FDD\u5B58\u89C4\u5219", save, "luna-button luna-button-primary xp-default");
  footer.append(saveButton, (0, import_chunk_AKDU5LI7.button)("\u5173\u95ED", close));
  main.append(breadcrumb, sectionTabs, content, footer);
  layout.append(sidebar, main);
  const statusBar = (0, import_chunk_AKDU5LI7.element)("div", "xp-status");
  statusBar.append(status2);
  panel.append(caption, layout, statusBar);
  let drawnClass = "";
  function show(next, user = false) {
    if (user && next !== section) (0, import_chunk_CMSEFQFQ.sound)("folder");
    else if (user && panel.dataset.minimized === "true") (0, import_chunk_CMSEFQFQ.sound)("restore");
    groupOf(section)?.leave?.();
    section = next;
    const owner = groupOf(section), page = owner?.pages[section];
    saveButton.hidden = !(page?.saves && owner?.save);
    panel.dataset.minimized = "false";
    updateWindowPosition();
    minimize.title = "\u6700\u5C0F\u5316";
    minimize.setAttribute("aria-label", minimize.title);
    const area = (0, import_chunk_CMSEFQFQ.areaFor)(section);
    for (const [id, node] of navButtons) {
      if (id === area) node.setAttribute("aria-current", "page");
      else node.removeAttribute("aria-current");
    }
    const label = import_chunk_CMSEFQFQ.atelierAreas.find((item) => item.id === area).label;
    address.replaceChildren((0, import_chunk_AKDU5LI7.icon)(import_chunk_CMSEFQFQ.atelierIcons[area], 16), document.createTextNode("Bili Atelier \u203A " + label));
    const tabs = import_chunk_CMSEFQFQ.atelierTabs[area];
    sectionTabs.replaceChildren();
    sectionTabs.hidden = !tabs.length;
    for (const [id, tabLabel] of tabs) {
      const tab = (0, import_chunk_AKDU5LI7.button)(tabLabel, () => show(id, true), "luna-section-tab xp-tab");
      if (id === section) tab.setAttribute("aria-current", "page");
      sectionTabs.append(tab);
    }
    content.replaceChildren();
    content.classList.toggle("xp-tabpanel", !!tabs.length);
    if (drawnClass) content.classList.remove(drawnClass);
    drawnClass = page?.contentClass ?? "";
    if (drawnClass) content.classList.add(drawnClass);
    page?.draw(content);
    content.scrollTop = 0;
    updateStatus();
  }
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
      event.preventDefault();
      event.stopPropagation();
      if (!saveButton.hidden) save();
    }
  });
  window.addEventListener("beforeunload", (event) => {
    if (win.isDirty()) {
      event.preventDefault();
      event.returnValue = "";
    }
  }, { signal: events.signal });
  active = {
    show: (next) => show(next, true),
    toggle: (next) => {
      if (section !== next || !panel.isConnected) return false;
      minimize.click();
      return true;
    }
  };
  document.body.appendChild(panel);
  show(initialSection);
  navButtons.get((0, import_chunk_CMSEFQFQ.areaFor)(initialSection))?.focus();
  (0, import_chunk_CMSEFQFQ.sound)("open");
}
var categories = [
  { id: "user", label: "\u7528\u6237", description: "\u6309\u7528\u6237\u8EAB\u4EFD\u8FC7\u6EE4\u5185\u5BB9\uFF0C\u767D\u540D\u5355\u4F18\u5148\u4FDD\u7559\u3002", keys: ["precise_uid", "precise_uid_white", "name", "precise_name", "nameCanonical"] },
  { id: "video", label: "\u89C6\u9891", description: "\u6309\u6807\u9898\u8FC7\u6EE4\u4E0D\u60F3\u770B\u5230\u7684\u89C6\u9891", keys: ["title", "titleCanonical"] },
  { id: "comment", label: "\u8BC4\u8BBA", description: "\u6309\u8BC4\u8BBA\u6B63\u6587\u4E2D\u7684\u5173\u952E\u8BCD\u8FC7\u6EE4\u5185\u5BB9\u3002", keys: ["commentOn", "commentOnCanonical"] },
  { id: "dynamic", label: "\u52A8\u6001", description: "\u6309\u52A8\u6001\u6B63\u6587\u4E2D\u7684\u5173\u952E\u8BCD\u8FC7\u6EE4\u5185\u5BB9\u3002", keys: ["dynamic", "dynamicCanonical"] },
  { id: "live", label: "\u76F4\u64AD", description: "\u6309\u76F4\u64AD\u6807\u9898\u3001\u76F4\u64AD\u95F4\u6216\u5206\u533A\u8FC7\u6EE4\u5185\u5BB9\u3002", keys: ["liveTitle", "liveTitleCanonical", "precise_liveRoomId", "precise_partition"] }
];
var modeLabels = {
  precise_uid: "\u7528\u6237 UID",
  precise_uid_white: "UID \u767D\u540D\u5355",
  name: "\u6A21\u7CCA\u7528\u6237\u540D",
  precise_name: "\u7CBE\u786E\u7528\u6237\u540D",
  nameCanonical: "\u6B63\u5219\u7528\u6237\u540D",
  title: "\u6A21\u7CCA\u5339\u914D",
  titleCanonical: "\u6B63\u5219\u5339\u914D",
  commentOn: "\u6A21\u7CCA\u5339\u914D",
  commentOnCanonical: "\u6B63\u5219\u5339\u914D",
  dynamic: "\u6A21\u7CCA\u5339\u914D",
  dynamicCanonical: "\u6B63\u5219\u5339\u914D",
  liveTitle: "\u6A21\u7CCA\u6807\u9898",
  liveTitleCanonical: "\u6B63\u5219\u6807\u9898",
  precise_liveRoomId: "\u76F4\u64AD\u95F4 ID",
  precise_partition: "\u76F4\u64AD\u5206\u533A"
};
function blockerPages(win) {
  const snapshot = (0, import_chunk_GUINEFIU.readRuleSnapshot)();
  const fields = /* @__PURE__ */ new Map();
  const saved = /* @__PURE__ */ new Map();
  let selectedKey = "title";
  const isDirty = () => [...fields].some(([key, field]) => field.value !== saved.get(key));
  for (const rule of import_chunk_GUINEFIU.ruleDefinitions) {
    const field = (0, import_chunk_AKDU5LI7.element)("textarea", "luna-editor");
    field.id = "bili-rule-" + rule.key;
    field.value = (0, import_chunk_GUINEFIU.formatRuleText)(snapshot[rule.key]);
    field.spellcheck = false;
    field.setAttribute("aria-label", rule.label);
    field.addEventListener("input", () => win.updateStatus());
    fields.set(rule.key, field);
    saved.set(rule.key, field.value);
  }
  function syncSavedRules(discardDrafts = false) {
    const current = (0, import_chunk_GUINEFIU.readRuleSnapshot)();
    for (const rule of import_chunk_GUINEFIU.ruleDefinitions) {
      const field = fields.get(rule.key);
      if (discardDrafts || field.value === saved.get(rule.key)) {
        field.value = (0, import_chunk_GUINEFIU.formatRuleText)(current[rule.key]);
        saved.set(rule.key, field.value);
      }
    }
    win.updateStatus();
  }
  function save() {
    const changed = isDirty();
    for (const key of ["titleCanonical", "dynamicCanonical"]) {
      const field = fields.get(key);
      if (field.value === saved.get(key)) continue;
      for (const pattern of (0, import_chunk_GUINEFIU.parseRuleText)(field.value)) {
        try {
          new RegExp(String(pattern), "i");
        } catch {
          (0, import_chunk_CMSEFQFQ.showInfoLog)("\u6B63\u5219\u8868\u8FBE\u5F0F\u65E0\u6548\uFF1A" + pattern, "error");
          return;
        }
      }
    }
    const latest = (0, import_chunk_GUINEFIU.readRuleSnapshot)();
    for (const rule of import_chunk_GUINEFIU.ruleDefinitions) {
      const field = fields.get(rule.key);
      if (field.value === saved.get(rule.key)) continue;
      let next = (0, import_chunk_GUINEFIU.parseRuleText)(field.value, rule.integer);
      if (rule.key === "precise_uid" || rule.key === "precise_name") {
        const identity = (value) => String(value).trim().toLowerCase();
        const baseline = new Set((0, import_chunk_GUINEFIU.parseRuleText)(saved.get(rule.key), rule.integer).map(identity));
        const draft = new Set(next.map(identity));
        const current = latest[rule.key].filter((value) => !baseline.has(identity(value)) || draft.has(identity(value)));
        const present = new Set(current.map(identity));
        next = current.concat(next.filter((value) => !baseline.has(identity(value)) && !present.has(identity(value))));
      }
      (0, import_chunk_GUINEFIU.writeRuleList)(rule.key, next);
    }
    syncSavedRules(true);
    (0, import_chunk_CMSEFQFQ.notifyAtelierDataChanged)();
    (0, import_chunk_CMSEFQFQ.showInfoLog)("\u5DF2\u4FDD\u5B58\u5C4F\u853D\u89C4\u5219", "success");
    if (changed) (0, import_chunk_CMSEFQFQ.sound)("save");
  }
  function rulesPage(category) {
    return {
      contentClass: "luna-rules-content",
      saves: true,
      draw(content) {
        syncSavedRules();
        if (!category.keys.includes(selectedKey)) selectedKey = category.keys[0];
        content.append((0, import_chunk_AKDU5LI7.element)("h2", "", category.label + "\u5C4F\u853D\u89C4\u5219"), (0, import_chunk_AKDU5LI7.element)("p", "luna-description", category.description));
        if (category.id === "video" || category.id === "dynamic") {
          const scope = category.id;
          content.append((0, import_chunk_AKDU5LI7.button)("\u7BA1\u7406\u5185\u5BB9\u89C4\u5219", () => (0, import_chunk_GUINEFIU.manageContentRules)(scope)));
        }
        const tabs = (0, import_chunk_AKDU5LI7.element)("div", "luna-rule-tabs");
        tabs.setAttribute("role", "tablist");
        tabs.setAttribute("aria-label", category.label + "\u5339\u914D\u65B9\u5F0F");
        const editorHost = (0, import_chunk_AKDU5LI7.element)("div", "luna-editor-host");
        editorHost.setAttribute("role", "tabpanel");
        editorHost.id = "bili-atelier-rule-editor";
        const modeButtons = /* @__PURE__ */ new Map();
        function selectMode(key, user = false) {
          if (user && selectedKey !== key) (0, import_chunk_CMSEFQFQ.sound)("select");
          selectedKey = key;
          for (const [mode, node] of modeButtons) {
            node.setAttribute("aria-selected", String(mode === key));
            node.tabIndex = mode === key ? 0 : -1;
          }
          editorHost.setAttribute("aria-labelledby", "bili-atelier-mode-" + key);
          editorHost.replaceChildren(fields.get(key));
        }
        for (const key of category.keys) {
          const tab = (0, import_chunk_AKDU5LI7.button)(modeLabels[key], () => selectMode(key, true), "luna-rule-tab");
          const mark = (0, import_chunk_AKDU5LI7.element)("span", "luna-radio");
          mark.setAttribute("aria-hidden", "true");
          tab.prepend(mark);
          tab.id = "bili-atelier-mode-" + key;
          tab.setAttribute("role", "tab");
          tab.setAttribute("aria-controls", editorHost.id);
          tab.addEventListener("keydown", (event) => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
            event.preventDefault();
            const index = category.keys.indexOf(key);
            const next = event.key === "Home" ? 0 : event.key === "End" ? category.keys.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + category.keys.length) % category.keys.length;
            selectMode(category.keys[next], true);
            modeButtons.get(category.keys[next]).focus();
          });
          modeButtons.set(key, tab);
          tabs.appendChild(tab);
        }
        selectMode(selectedKey);
        content.append(tabs, editorHost, (0, import_chunk_AKDU5LI7.element)("p", "luna-hint", "\u6BCF\u884C\u4E00\u6761\u89C4\u5219"));
      }
    };
  }
  let history;
  function refreshHistory() {
    if (history?.isConnected) (0, import_chunk_GUINEFIU.renderHistoryPanel)(history, () => {
      syncSavedRules();
      (0, import_chunk_CMSEFQFQ.notifyAtelierDataChanged)();
    });
  }
  window.addEventListener("atelier-sync-applied", () => syncSavedRules(), { signal: win.signal });
  document.addEventListener(import_chunk_AKDU5LI7.historyChangedEvent, () => {
    if (win.current() === "history") refreshHistory();
  }, { signal: win.signal });
  return {
    pages: {
      ...Object.fromEntries(categories.map((category) => [category.id, rulesPage(category)])),
      history: {
        draw(content) {
          history = (0, import_chunk_AKDU5LI7.element)("div", "luna-history");
          content.append((0, import_chunk_AKDU5LI7.element)("h2", "", "\u5C4F\u853D\u5386\u53F2"), (0, import_chunk_AKDU5LI7.element)("p", "luna-description", "\u67E5\u770B\u5DF2\u9690\u85CF\u7684\u5185\u5BB9\uFF0C\u4E5F\u53EF\u4EE5\u89E3\u9664\u5BF9\u5E94\u7684\u5C4F\u853D\u89C4\u5219\u3002"), history);
          refreshHistory();
        }
      }
    },
    status() {
      if (!isDirty() && !categories.some((category) => category.id === win.current())) return "";
      const count = [...fields].reduce((sum, [key, field]) => sum + (0, import_chunk_GUINEFIU.parseRuleText)(field.value, import_chunk_GUINEFIU.ruleDefinitions.find((rule) => rule.key === key)?.integer).length, 0);
      return count + " \u6761\u89C4\u5219 \xB7 " + (isDirty() ? "\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539" : "\u5DF2\u4FDD\u5B58");
    },
    isDirty,
    save,
    reload: () => syncSavedRules(true)
  };
}
function mountCastPanel() {
  const host = document.createElement("div");
  host.className = "luna-cast-settings";
  const root = host.attachShadow({ mode: "closed" });
  root.innerHTML = `<style>
    ${import_chunk_CMSEFQFQ.sharedControlCss}
    ${(0, import_chunk_CMSEFQFQ.xpFieldCss)("input,textarea,select")}
    ${(0, import_chunk_CMSEFQFQ.xpSelectCss)("select")}
    :host { display:block; color:var(--xp-ink); ${import_chunk_CMSEFQFQ.xpFont}; }
    * { box-sizing:border-box; }
    .stack { display:flex; flex-direction:column; gap:10px; }
    .box { border:1px solid var(--xp-line); background:var(--xp-window); padding:10px; display:flex; flex-direction:column; gap:8px; }
    .box h3 { margin:0; font-size:13px; font-weight:bold; color:var(--xp-group-text,var(--xp-ink)); }
    .hint { color:var(--xp-muted); line-height:1.55; margin:0; }
    .row { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
    .grid { display:grid; grid-template-columns:108px 1fr; gap:8px; align-items:center; }
    textarea { width:100%; min-height:74px; resize:vertical; font-family:monospace; }
    input[type="text"], input[type="password"], select { width:100%; }
    .status { padding:6px 8px; border:1px solid var(--xp-line); background:var(--xp-face); line-height:1.5; }
    .status.ok { border-color:#15803d; color:#15803d; }
    .status.err { border-color:var(--xp-danger,#b91c1c); color:var(--xp-danger,#b91c1c); }
  </style>
  <div class="stack">
    <div class="box">
      <h3>\u5FEB\u901F\u7C98\u8D34\u624B\u673A\u7AEF\u914D\u5BF9\u914D\u7F6E</h3>
      <p class="hint">\u5728 Android \u7AEF PiliPlus \u6253\u5F00\u300C\u8BBE\u7F6E \u203A Atelier \u203A \u6295\u5C4F\u4E0E\u7F51\u9875\u7AEF\u6865\u63A5\u300D\uFF0C\u5F00\u542F\u5F00\u5173\u5E76\u70B9\u51FB\u300C\u590D\u5236\u914D\u5BF9 JSON\u300D\u6216\u300C\u590D\u5236\u914D\u5BF9\u94FE\u63A5\u300D\uFF0C\u7C98\u8D34\u5230\u4E0B\u65B9\u5373\u53EF\u5B8C\u6210\u914D\u5BF9\u3002\u7F51\u9875\u7AEF\u4EC5\u5411\u624B\u673A\u5C40\u57DF\u7F51\u6865\u63A5\u53D1\u9001\u89C6\u9891\u7F16\u53F7\u4E0E\u9065\u63A7\u6307\u4EE4\uFF0C\u7EDD\u4E0D\u53D1\u9001\u4EFB\u4F55 B \u7AD9 Cookie\u3002</p>
      <textarea id="paste" placeholder='{"schema":"bili-atelier-cast-bridge","version":1,"url":"http://192.168.42.151:49321","token":"..."}'></textarea>
      <div class="row">
        <button id="parse-save" type="button">\u89E3\u6790\u5E76\u4FDD\u5B58\u914D\u5BF9</button>
        <button id="open-remote" type="button">\u6253\u5F00\u6295\u5C4F\u9065\u63A7\u5668</button>
      </div>
    </div>

    <div class="box">
      <h3>\u624B\u52A8\u7F16\u8F91\u6865\u63A5\u53C2\u6570</h3>
      <div class="grid">
        <label for="url">\u624B\u673A\u6865\u63A5\u5730\u5740</label>
        <input id="url" type="text" placeholder="http://192.168.42.151:49321" />
        <label for="token">\u6865\u63A5\u5BC6\u94A5</label>
        <input id="token" type="password" placeholder="\u624B\u673A\u7AEF\u751F\u6210\u7684\u968F\u673A\u5BC6\u94A5" autocomplete="off" />
        <label for="name">\u624B\u673A\u5907\u6CE8\u540D</label>
        <input id="name" type="text" placeholder="\u4F8B\u5982\uFF1AOPPO Find N5\uFF08\u9009\u586B\uFF09" />
        <label for="protocol">\u9ED8\u8BA4\u534F\u8BAE\u504F\u597D</label>
        <select id="protocol">
          <option value="auto">\u81EA\u52A8\uFF08\u4F18\u5148\u54D4\u54E9\u5FC5\u8FDE/\u4E91\u89C6\u542C\u5C0F\u7535\u89C6\uFF0C\u5931\u8D25\u81EA\u52A8\u56DE\u9000 DLNA\uFF09</option>
          <option value="nva">\u4EC5\u54D4\u54E9\u5FC5\u8FDE\uFF08\u652F\u6301\u7535\u89C6\u539F\u751F\u5F39\u5E55\u3001\u500D\u901F\uFF09</option>
          <option value="dlna">\u4EC5\u6807\u51C6 DLNA\uFF08\u5F53\u8D1D / \u4E50\u64AD / Kodi / \u7D22\u5C3C\u5185\u7F6E\uFF09</option>
        </select>
      </div>
      <div class="row">
        <button id="save-manual" type="button">\u4FDD\u5B58\u8BBE\u7F6E</button>
        <button id="test" type="button">\u6D4B\u8BD5\u8FDE\u63A5</button>
        <button id="clear" type="button">\u6E05\u9664\u914D\u5BF9</button>
      </div>
      <div id="status" class="status">\u5C1A\u672A\u6D4B\u8BD5\u8FDE\u63A5</div>
      <p class="hint">\u6CB9\u7334\u6388\u6743\u8BF4\u660E\uFF1A\u811A\u672C\u5DF2\u9ED8\u8BA4\u9884\u586B\u5E76\u6388\u6743 <code>192.168.42.151</code>\uFF08\u4E14\u4E0D\u7533\u8BF7 <code>@connect *</code>\uFF0C\u4E25\u683C\u62D2\u7EDD\u516C\u7F51\u5730\u5740\uFF09\u3002\u82E5\u66F4\u6362\u5176\u4ED6\u624B\u673A\u5C40\u57DF\u7F51 IP \u9047\u6CB9\u7334\u62E6\u622A\uFF0C\u8BF7\u5148\u5728\u6CB9\u7334\u300C\u8BBE\u7F6E \u203A \u901A\u7528 \u203A \u914D\u7F6E\u6A21\u5F0F\u300D\u5207\u5230\u300C\u9AD8\u7EA7\u300D\uFF0C\u518D\u5230\u300C\u5DF2\u5B89\u88C5\u811A\u672C \u203A Bili Atelier \u203A \u7F16\u8F91 \u203A \u8BBE\u7F6E \u203A XHR \u5B89\u5168 \u203A \u7528\u6237\u57DF\u540D\u767D\u540D\u5355\u300D\u6DFB\u52A0\u5BF9\u5E94 IP\u3002</p>
    </div>
  </div>`;
  const pasteEl = root.getElementById("paste");
  const urlEl = root.getElementById("url");
  const tokenEl = root.getElementById("token");
  const nameEl = root.getElementById("name");
  const protocolEl = root.getElementById("protocol");
  const statusEl = root.getElementById("status");
  const setStatus = (msg, tone = "") => {
    statusEl.textContent = msg;
    statusEl.className = tone ? `status ${tone}` : "status";
  };
  let savedSnapshot = "";
  const fieldValues = () => ({
    url: urlEl.value.trim(),
    token: tokenEl.value.trim(),
    name: nameEl.value.trim(),
    protocol: protocolEl.value
  });
  const loadFromStorage = () => {
    const cfg = (0, import_chunk_4EY5SBXT.getBridgeConfig)();
    const prefs = (0, import_chunk_4EY5SBXT.getCastPrefs)();
    urlEl.value = cfg?.url ?? import_chunk_4EY5SBXT.DEFAULT_CAST_BRIDGE_URL;
    tokenEl.value = cfg?.token ?? "";
    nameEl.value = cfg?.deviceName ?? "";
    protocolEl.value = prefs.preferredProtocol;
    savedSnapshot = JSON.stringify(fieldValues());
    setStatus(
      cfg ? `\u5F53\u524D\u5DF2\u914D\u5BF9\uFF1A${cfg.deviceName ? `${cfg.deviceName} (${cfg.url})` : cfg.url}` : `\u5C1A\u672A\u914D\u5BF9\u624B\u673A\u6295\u5C4F\u6865\u63A5\uFF08\u9ED8\u8BA4\u5730\u5740 ${import_chunk_4EY5SBXT.DEFAULT_CAST_BRIDGE_URL}\uFF0C\u7C98\u8D34 JSON \u6216\u586B\u5165\u5BC6\u94A5\u5373\u53EF\uFF09`
    );
  };
  root.getElementById("parse-save").addEventListener("click", () => {
    const raw = pasteEl.value.trim();
    if (!raw) {
      setStatus("\u8BF7\u5148\u7C98\u8D34\u624B\u673A\u7AEF\u590D\u5236\u7684\u914D\u5BF9 JSON \u6216\u94FE\u63A5", "err");
      return;
    }
    try {
      const cfg = (0, import_chunk_4EY5SBXT.saveBridgeConfig)(raw);
      pasteEl.value = "";
      loadFromStorage();
      setStatus(`\u914D\u5BF9\u5DF2\u4FDD\u5B58\uFF1A${cfg.url}`, "ok");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : String(err), "err");
    }
  });
  root.getElementById("open-remote").addEventListener("click", () => {
    window.dispatchEvent(new CustomEvent("atelier-open-cast"));
  });
  root.getElementById("save-manual").addEventListener("click", () => {
    try {
      (0, import_chunk_4EY5SBXT.saveCastPrefs)({ preferredProtocol: protocolEl.value });
      const rawUrl = urlEl.value.trim();
      const rawToken = tokenEl.value.trim();
      if (rawToken || rawUrl && rawUrl !== import_chunk_4EY5SBXT.DEFAULT_CAST_BRIDGE_URL) {
        const cfg = (0, import_chunk_4EY5SBXT.saveBridgeConfig)({
          schema: import_chunk_4EY5SBXT.CAST_BRIDGE_SCHEMA,
          version: import_chunk_4EY5SBXT.CAST_BRIDGE_VERSION,
          url: rawUrl || import_chunk_4EY5SBXT.DEFAULT_CAST_BRIDGE_URL,
          token: rawToken,
          ...nameEl.value.trim() ? { deviceName: nameEl.value.trim() } : {}
        });
        savedSnapshot = JSON.stringify(fieldValues());
        setStatus(`\u5DF2\u4FDD\u5B58\u914D\u7F6E\uFF1A${cfg.url}`, "ok");
      } else {
        savedSnapshot = JSON.stringify(fieldValues());
        setStatus("\u5DF2\u4FDD\u5B58\u9ED8\u8BA4\u534F\u8BAE\u504F\u597D", "ok");
      }
    } catch (err) {
      setStatus(err instanceof Error ? err.message : String(err), "err");
    }
  });
  root.getElementById("test").addEventListener("click", async () => {
    const feedback = (0, import_chunk_CMSEFQFQ.soundTask)("start", () => host.isConnected);
    try {
      const cfg = (0, import_chunk_4EY5SBXT.parseCastBridgeConfig)({
        schema: import_chunk_4EY5SBXT.CAST_BRIDGE_SCHEMA,
        version: import_chunk_4EY5SBXT.CAST_BRIDGE_VERSION,
        url: urlEl.value.trim(),
        token: tokenEl.value.trim(),
        ...nameEl.value.trim() ? { deviceName: nameEl.value.trim() } : {}
      });
      setStatus(`\u6B63\u5728\u6D4B\u8BD5\u8FDE\u63A5 ${cfg.url} \u2026`);
      const health = await (0, import_chunk_4EY5SBXT.checkBridgeHealth)(cfg);
      setStatus(
        `\u8FDE\u63A5\u6210\u529F\uFF1A${health.deviceName}\uFF08\u7AEF\u53E3 ${health.port}${health.activeSession ? "\uFF0C\u5F53\u524D\u6709\u8FDB\u884C\u4E2D\u7684\u6295\u5C4F" : ""}\uFF09`,
        "ok"
      );
      feedback.finish("complete");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : String(err), "err");
      feedback.finish("error");
    }
  });
  root.getElementById("clear").addEventListener("click", () => {
    (0, import_chunk_4EY5SBXT.clearBridgeConfig)();
    loadFromStorage();
    setStatus("\u5DF2\u6E05\u9664\u624B\u673A\u6295\u5C4F\u914D\u5BF9\u914D\u7F6E");
  });
  const cleanupCrisp = (0, import_chunk_CMSEFQFQ.observeCrispText)(root);
  loadFromStorage();
  window.addEventListener(import_chunk_4EY5SBXT.castConfigChanged, loadFromStorage);
  return {
    host,
    isDirty: () => savedSnapshot !== JSON.stringify(fieldValues()),
    hideSecrets() {
      tokenEl.type = "password";
    },
    dispose() {
      cleanupCrisp();
      window.removeEventListener(import_chunk_4EY5SBXT.castConfigChanged, loadFromStorage);
      host.remove();
    }
  };
}
function castPages() {
  let panel;
  return {
    pages: {
      cast: {
        draw: (content) => {
          panel ??= mountCastPanel();
          content.append(panel.host);
        }
      }
    },
    isDirty: () => Boolean(panel?.isDirty()),
    leave: () => panel?.hideSecrets(),
    dispose: () => panel?.dispose()
  };
}
var panelId = "atelier-local-following-panel";
function localFollowElement(tag, className = "", text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}
function button2(label, action, className = "lf-button") {
  const node = localFollowElement("button", className, label);
  node.type = "button";
  node.addEventListener("click", () => {
    try {
      (0, import_chunk_CMSEFQFQ.sound)("click");
      action();
    } catch (error) {
      reportLocalFollowError(error);
    }
  });
  return node;
}
function reportLocalFollowError(error) {
  const status2 = document.querySelector(`#${panelId} .lf-footer`);
  if (status2) status2.textContent = error instanceof Error ? error.message : "\u672C\u5730\u5173\u6CE8\u64CD\u4F5C\u5931\u8D25";
  (0, import_chunk_CMSEFQFQ.sound)("error");
}
function checkbox(label, checked, action) {
  const wrapper = localFollowElement("label", "lf-check");
  const input = localFollowElement("input");
  input.type = "checkbox";
  input.checked = checked;
  input.addEventListener("change", () => {
    try {
      action(input.checked);
      (0, import_chunk_CMSEFQFQ.sound)("select");
    } catch (error) {
      input.checked = !input.checked;
      reportLocalFollowError(error);
    }
  });
  wrapper.append(input, document.createTextNode(label));
  return { wrapper, input };
}
function ensureLocalFollowTheme() {
  (0, import_chunk_CMSEFQFQ.ensureLunaTheme)();
  if (document.getElementById("atelier-local-following-style")) return;
  const style = document.createElement("style");
  style.id = "atelier-local-following-style";
  const id = "#" + panelId;
  (0, import_chunk_CMSEFQFQ.setZoomedCss)(style, `
#bili-atelier-blocker-panel .luna-following-content{display:flex;padding:8px;overflow:hidden}
${id}{display:flex;flex-direction:column;width:100%;height:100%;min-height:0;min-width:0;color:var(--xp-ink);${import_chunk_CMSEFQFQ.xpFont}}
${id} *{box-sizing:border-box}${id} [hidden]{display:none!important}
${id} .lf-layout{display:flex;flex-direction:column;gap:6px;flex:1;min-height:0}
${id} .lf-sidebar{flex-shrink:0;max-height:160px;overflow:auto}
${id} .lf-nav{display:flex;gap:3px;overflow:auto;padding-bottom:3px}
${id} .lf-group-button{flex-shrink:0;white-space:nowrap}
${id} .lf-group-button[aria-current=page]{border-image-source:var(--xp-button-pressed,var(--xp-button-2));background:var(--xp-fallback,var(--xp-pressed-bg));color:var(--xp-pressed-ink)}
html[data-atelier-skin=aero] ${id} .lf-group-button[aria-current=page]{background:var(--xp-pressed-bg);border-color:var(--xp-pressed-border);border-image-source:none;color:var(--xp-pressed-ink);box-shadow:inset 0 1px 2px rgba(0,0,0,0.24)}
${id} .lf-groups-open{margin-top:3px}
${id} .lf-main{display:flex;flex-direction:column;min-width:0;min-height:0;flex:1;overflow:auto}
${id} .lf-main>:not(.lf-directory){flex-shrink:0}
${id} .lf-row{display:flex;gap:5px;align-items:center;flex-wrap:wrap;margin-bottom:6px}
${id} :is(input:not([type=checkbox]),select){min-height:21px;min-width:0}
${id} .lf-row input[type=search],${id} .lf-add input{flex:1;min-width:120px}
${id} .lf-directory{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-content:start;gap:2px;background:var(--xp-window);border:1px solid var(--xp-edge);padding:4px;overflow:auto;min-height:100px;flex:1 0 100px}
${id} .lf-tile{position:relative;border:1px solid transparent;padding:5px;min-width:0}
${id} .lf-tile[data-selected=true]{background:var(--xp-highlight);color:var(--xp-highlight-ink)}${id} .lf-tile[data-selected=true] :is(.lf-account,.lf-meta){color:inherit}
${id} .lf-account{display:flex;gap:7px;color:var(--atelier-ink);text-decoration:none;min-width:0;align-items:center;min-height:40px}
${id} .lf-face{height:32px;width:32px;object-fit:cover;flex:none;border:1px solid var(--atelier-edge);image-rendering:auto}
${id} .lf-name{min-width:0;overflow-wrap:anywhere;padding-right:18px;font-weight:bold}
${id} .lf-select{position:absolute;right:4px;top:4px}
${id} .lf-meta{display:block;color:var(--xp-muted);overflow-wrap:anywhere;margin-top:2px}
${id} .lf-check{display:inline-flex;gap:5px;align-items:center;min-height:26px}
${id} .lf-options{display:flex;gap:5px 12px;flex-wrap:wrap;padding:4px 0}
${id} .lf-footer{padding:6px;border-top:1px solid var(--atelier-edge);color:var(--atelier-muted);flex-shrink:0;overflow-wrap:anywhere}
${id} .lf-empty{grid-column:1/-1;padding:16px 8px;color:var(--atelier-muted)}
${id} details{margin-bottom:5px}${id} summary{cursor:pointer;padding:3px}
@media(max-width:420px){${id} .lf-directory{grid-template-columns:minmax(0,1fr)}}
`);
  (document.head || document.documentElement).appendChild(style);
}
function mountLocalFollowingPanel() {
  ensureLocalFollowTheme();
  const events = new AbortController(), reads = new AbortController();
  const panel = localFollowElement("section");
  panel.id = panelId;
  panel.setAttribute("data-bili-blocker-ui", "");
  panel.setAttribute("aria-label", "\u672C\u5730\u5173\u6CE8");
  const prefs = (0, import_chunk_GUINEFIU.readLocalFollowPreferences)();
  let groupId = "all", sort = ["name", "added", "viewed", "updated"].includes(prefs?.sort) ? prefs.sort : "name";
  let ascending = typeof prefs?.ascending === "boolean" ? prefs.ascending : sort === "name";
  const storedTypes = Array.isArray(prefs?.types) ? prefs.types.filter((kind) => Object.prototype.hasOwnProperty.call(import_chunk_HSBNQD56.localFollowUpdateTypes, kind)) : [];
  let types = storedTypes.length ? [...new Set(storedTypes)] : ["video"];
  const selected = /* @__PURE__ */ new Set();
  const footer = localFollowElement("div", "lf-footer", "\u672C\u5730\u76EE\u5F55\u4E0E\u5E73\u53F0\u5173\u6CE8\u5206\u522B\u7BA1\u7406");
  footer.setAttribute("role", "status");
  const close = () => {
    checker.cancel();
    reads.abort();
    events.abort();
    panel.remove();
  };
  const layout = localFollowElement("div", "lf-layout"), sidebar = localFollowElement("aside", "lf-sidebar"), nav = localFollowElement("nav", "lf-nav");
  nav.setAttribute("aria-label", "\u672C\u5730\u5206\u7EC4");
  sidebar.append(nav, button2("\u5206\u7EC4\u7BA1\u7406", () => (0, import_chunk_P7N64TNL.openLocalFollowGroups)({ group: groupId === "all" || groupId === "ungrouped" ? void 0 : groupId }), "lf-button lf-groups-open"));
  const main = localFollowElement("div", "lf-main"), addRow = localFollowElement("form", "lf-row lf-add");
  const input = localFollowElement("input");
  input.placeholder = "\u7C98\u8D34 UID \u6216\u4E2A\u4EBA\u4E3B\u9875\u94FE\u63A5";
  input.setAttribute("aria-label", "\u6DFB\u52A0\u8D26\u53F7 UID \u6216\u94FE\u63A5");
  const add = button2("\u6DFB\u52A0\u672C\u5730\u5173\u6CE8", () => {
    void addProfile();
  });
  async function addProfile() {
    const feedback = (0, import_chunk_CMSEFQFQ.soundTask)(void 0, panel);
    const uid = (0, import_chunk_GUINEFIU.parseLocalFollowInput)(input.value);
    if (!uid) {
      footer.textContent = "\u8BF7\u8F93\u5165\u6709\u6548\u7684 UID \u6216 space.bilibili.com \u4E3B\u9875\u94FE\u63A5";
      feedback.finish("warning");
      return;
    }
    add.disabled = true;
    footer.textContent = "\u6B63\u5728\u9A8C\u8BC1\u8D26\u53F7\u8D44\u6599\u2026";
    try {
      const profile = await new import_chunk_GUINEFIU.LocalFollowApi().profile(uid, reads.signal);
      if (reads.signal.aborted) return;
      const was = JSON.stringify((0, import_chunk_GUINEFIU.localFollowSnapshot)());
      (0, import_chunk_GUINEFIU.addLocalFollow)(profile);
      (0, import_chunk_GUINEFIU.writeLocalFollowCache)(uid, profile);
      input.value = "";
      footer.textContent = `\u5DF2\u4FDD\u5B58 ${profile.name}`;
      if (was !== JSON.stringify((0, import_chunk_GUINEFIU.localFollowSnapshot)())) feedback.finish("success");
    } catch (error) {
      if (!reads.signal.aborted) {
        footer.textContent = error instanceof Error ? error.message : "\u6DFB\u52A0\u5931\u8D25";
        feedback.finish("error");
      }
    } finally {
      add.disabled = false;
    }
  }
  addRow.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!add.disabled) void addProfile();
  });
  addRow.append(input, add);
  const toolbar = localFollowElement("div", "lf-row"), search = localFollowElement("input");
  search.type = "search";
  search.placeholder = "\u641C\u7D22\u6635\u79F0\u6216 UID";
  search.setAttribute("aria-label", "\u641C\u7D22\u672C\u5730\u5173\u6CE8");
  const sortSelect = localFollowElement("select");
  sortSelect.setAttribute("aria-label", "\u6392\u5E8F\u65B9\u5F0F");
  for (const [value, text] of [["name", "\u6309\u540D\u5B57\uFF0F\u62FC\u97F3"], ["added", "\u6309\u6DFB\u52A0\u65F6\u95F4"], ["viewed", "\u6309\u6700\u8FD1\u67E5\u770B"], ["updated", "\u6309\u5DF2\u83B7\u53D6\u66F4\u65B0\u65F6\u95F4"]]) {
    const option = localFollowElement("option", "", text);
    option.value = value;
    sortSelect.append(option);
  }
  sortSelect.value = sort;
  const direction = button2(ascending ? "\u5347\u5E8F" : "\u964D\u5E8F", () => {
    ascending = !ascending;
    direction.textContent = ascending ? "\u5347\u5E8F" : "\u964D\u5E8F";
    savePrefs();
    render();
  });
  sortSelect.addEventListener("change", () => {
    sort = sortSelect.value;
    ascending = sort === "name";
    direction.textContent = ascending ? "\u5347\u5E8F" : "\u964D\u5E8F";
    savePrefs();
    render();
    (0, import_chunk_CMSEFQFQ.sound)("select");
  });
  search.addEventListener("input", render);
  toolbar.append(search, sortSelect, direction);
  const typeDetails = localFollowElement("details"), typeList = localFollowElement("div", "lf-options");
  typeDetails.append(localFollowElement("summary", "", "\u54EA\u4E9B\u5185\u5BB9\u7B97\u66F4\u65B0"), typeList);
  for (const [kind, label] of Object.entries(import_chunk_HSBNQD56.localFollowUpdateTypes)) {
    const control = checkbox(label, types.includes(kind), (checked) => {
      if (!checked && types.length === 1) {
        control.input.checked = true;
        footer.textContent = "\u81F3\u5C11\u4FDD\u7559\u4E00\u79CD\u66F4\u65B0\u7C7B\u578B";
        (0, import_chunk_CMSEFQFQ.sound)("warning");
        return;
      }
      types = checked ? [...types, kind] : types.filter((value) => value !== kind);
      savePrefs();
      renderDirectory();
    });
    typeList.append(control.wrapper);
  }
  async function check(uids) {
    const feedback = (0, import_chunk_CMSEFQFQ.soundTask)("start", panel);
    try {
      const result = await checker.check(uids);
      if (result === "success") feedback.finish("complete");
      else if (result === "partial") feedback.finish("warning");
      else if (result === "error") feedback.finish("error");
      else feedback.cancel();
    } catch (error) {
      footer.textContent = error instanceof Error ? error.message : "\u68C0\u67E5\u5931\u8D25";
      feedback.finish("error");
    }
  }
  const actions = localFollowElement("div", "lf-row"), checkChosen = button2("\u68C0\u67E5\u9009\u4E2D", () => void check([...selected]));
  const checkGroup = button2("\u68C0\u67E5\u6574\u7EC4", () => void check(inGroup().map((account) => account.uid)));
  const cancel = button2("\u53D6\u6D88\u68C0\u67E5", () => {
    checker.cancel();
    (0, import_chunk_CMSEFQFQ.sound)("cancel");
  });
  const all = button2("\u9009\u62E9\u5F53\u524D\u7ED3\u679C", () => {
    for (const account of visible()) selected.add(account.uid);
    renderDirectory();
  });
  const none = button2("\u53D6\u6D88\u9009\u62E9", () => {
    selected.clear();
    renderDirectory();
  });
  const remove = button2("\u79FB\u9664\u9009\u4E2D\u672C\u5730\u5173\u6CE8", () => {
    mutate(() => (0, import_chunk_GUINEFIU.removeLocalFollows)([...selected]), "delete");
    selected.clear();
    render();
  });
  actions.append(all, none, checkChosen, checkGroup, cancel, remove);
  const directory = localFollowElement("div", "lf-directory");
  directory.setAttribute("aria-label", "\u672C\u5730\u5173\u6CE8\u76EE\u5F55");
  const checker = new import_chunk_HSBNQD56.LocalFollowChecker(void 0, (state) => {
    checkChosen.disabled = state.running || !selected.size;
    checkGroup.disabled = state.running || !inGroup().length;
    cancel.disabled = !state.running;
    footer.textContent = state.running ? `\u6B63\u5728\u68C0\u67E5 ${state.completed + state.failed + 1}/${state.total}\uFF1B\u6210\u529F ${state.completed}\uFF0C\u5931\u8D25 ${state.failed}` : state.message;
  });
  function savePrefs() {
    (0, import_chunk_GUINEFIU.writeLocalFollowPreferences)({ sort, ascending, types });
  }
  function mutate(action, cue) {
    const before = JSON.stringify((0, import_chunk_GUINEFIU.localFollowSnapshot)());
    action();
    if (before !== JSON.stringify((0, import_chunk_GUINEFIU.localFollowSnapshot)())) (0, import_chunk_CMSEFQFQ.sound)(cue);
  }
  function inGroup() {
    return (0, import_chunk_GUINEFIU.localFollowSnapshot)().accounts.filter((account) => groupId === "all" || (groupId === "ungrouped" ? account.groupIds.length === 0 : account.groupIds.includes(groupId)));
  }
  function visible() {
    return (0, import_chunk_HSBNQD56.sortLocalFollows)(inGroup(), sort, ascending, types, search.value);
  }
  function date(value) {
    return value ? new Date(value).toLocaleString() : "\u65F6\u95F4\u672A\u77E5";
  }
  function groupLabel(group) {
    const peers = (0, import_chunk_GUINEFIU.localFollowSnapshot)().groups.filter((other) => other.name === group.name && other.id !== group.id);
    if (!peers.length) return group.name;
    let length = 8;
    while (peers.some((other) => other.id.slice(0, length) === group.id.slice(0, length))) length++;
    return `${group.name} \xB7 ${group.id.slice(0, length)}`;
  }
  function renderDirectory() {
    const focusId = panel.contains(document.activeElement) ? document.activeElement?.id : "";
    const snapshot = (0, import_chunk_GUINEFIU.localFollowSnapshot)();
    for (const uid of selected) if (!snapshot.accounts.some((account) => account.uid === uid)) selected.delete(uid);
    directory.replaceChildren();
    const accounts = visible();
    for (const account of accounts) {
      const cache = (0, import_chunk_GUINEFIU.readLocalFollowCache)(account.uid), name = cache.name || account.name || "\u672A\u547D\u540D\u8D26\u53F7";
      const tile = localFollowElement("div", "lf-tile");
      tile.dataset.selected = String(selected.has(account.uid));
      const link = localFollowElement("a", "lf-account");
      link.href = `https://space.bilibili.com/${account.uid}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.id = "lf-account-" + account.uid;
      link.addEventListener("click", () => {
        (0, import_chunk_GUINEFIU.recordLocalFollowVisit)(account.uid);
        (0, import_chunk_CMSEFQFQ.sound)("folder");
      });
      const face = localFollowElement("img", "lf-face");
      face.alt = "";
      face.loading = "lazy";
      face.referrerPolicy = "no-referrer";
      face.src = cache.face || account.face || import_chunk_CMSEFQFQ.atelierIcons.app;
      face.addEventListener("error", () => {
        face.src = import_chunk_CMSEFQFQ.atelierIcons.app;
      }, { once: true });
      link.append(face, localFollowElement("span", "lf-name", name));
      const select = checkbox(`\u9009\u62E9 ${name}`, selected.has(account.uid), (checked) => {
        if (checked) selected.add(account.uid);
        else selected.delete(account.uid);
        renderDirectory();
      });
      select.input.className = "lf-select";
      select.input.setAttribute("aria-label", `\u9009\u62E9 ${name}`);
      select.input.id = "lf-select-" + account.uid;
      tile.append(link, select.input);
      const time = sort === "viewed" ? `\u6700\u8FD1\u67E5\u770B\uFF1A${date(cache.viewedAt)}` : sort === "added" ? `\u6DFB\u52A0\u4E8E\uFF1A${date(account.addedAt)}` : `\u5DF2\u83B7\u53D6\u66F4\u65B0\uFF1A${date((0, import_chunk_HSBNQD56.latestLocalFollowUpdate)(cache, types))}`;
      tile.append(localFollowElement("span", "lf-meta", time));
      if (account.groupIds.length) tile.append(localFollowElement("span", "lf-meta", account.groupIds.map((id) => snapshot.groups.find((group) => group.id === id)).filter(Boolean).map(groupLabel).join("\u3001")));
      if (cache.checkError) tile.append(localFollowElement("span", "lf-meta", `\u4E0A\u6B21\u68C0\u67E5\u5931\u8D25\uFF1A${cache.checkError}`));
      directory.append(tile);
    }
    if (!accounts.length) directory.append(localFollowElement("p", "lf-empty", "\u6CA1\u6709\u5339\u914D\u7684\u672C\u5730\u5173\u6CE8\u3002\u53EF\u4ECE\u4E3B\u9875\u6DFB\u52A0\uFF0C\u6216\u5728\u4E0A\u65B9\u7C98\u8D34\u8D26\u53F7\u94FE\u63A5\u3002"));
    remove.disabled = none.disabled = !selected.size;
    checkChosen.disabled = checker.state.running || !selected.size;
    checkGroup.disabled = checker.state.running || !inGroup().length;
    cancel.disabled = !checker.state.running;
    if (focusId) document.getElementById(focusId)?.focus();
  }
  function render() {
    const focusId = panel.contains(document.activeElement) ? document.activeElement?.id : "";
    const snapshot = (0, import_chunk_GUINEFIU.localFollowSnapshot)();
    if (groupId !== "all" && groupId !== "ungrouped" && !snapshot.groups.some((group) => group.id === groupId)) groupId = "ungrouped";
    nav.replaceChildren();
    for (const [id, label] of [["all", "\u5168\u90E8\u672C\u5730\u5173\u6CE8"], ["ungrouped", "\u672A\u5206\u7EC4"], ...snapshot.groups.map((group) => [group.id, groupLabel(group)])]) {
      const node = button2(label, () => {
        if (groupId !== id) (0, import_chunk_CMSEFQFQ.sound)("folder");
        groupId = id;
        render();
      }, "lf-button lf-group-button");
      node.setAttribute("aria-current", id === groupId ? "page" : "false");
      nav.append(node);
      node.id = "lf-group-" + id;
    }
    renderDirectory();
    if (focusId) document.getElementById(focusId)?.focus();
  }
  main.append(addRow, toolbar, typeDetails, actions, directory);
  layout.append(sidebar, main);
  panel.append(layout, footer);
  window.addEventListener(import_chunk_GUINEFIU.localFollowChangedEvent, render, { signal: events.signal });
  for (const summary of panel.querySelectorAll("summary")) summary.addEventListener("click", () => (0, import_chunk_CMSEFQFQ.sound)("menu"));
  window.addEventListener("pagehide", () => close(), { signal: events.signal, once: true });
  render();
  return { host: panel, dispose: close };
}
function followingPages() {
  let panel;
  return {
    pages: { following: { contentClass: "luna-following-content", draw: (content) => {
      panel ??= mountLocalFollowingPanel();
      content.append(panel.host);
    } } },
    dispose: () => panel?.dispose()
  };
}
function auditionItems(skin) {
  if (skin === "aero") {
    const clip = import_chunk_CMSEFQFQ.aeroSoundClips[0];
    const sec = (clip.durationMs / 1e3).toFixed(2);
    return [
      { id: clip.id, key: "win7nav:navigation", label: `${clip.name}\uFF08\u5BFC\u822A / \u7A97\u53E3 / \u6298\u53E0\uFF09 \xB7 ${sec} \u79D2`, category: "navigation", scale: 1 },
      { id: clip.id, key: "win7nav:controls", label: `${clip.name}\uFF08\u6309\u94AE / \u83DC\u5355 / \u9009\u62E9\uFF0C\u67D4\u548C\uFF09 \xB7 ${sec} \u79D2`, category: "controls", scale: import_chunk_CMSEFQFQ.aeroControlScale }
    ];
  }
  const meta = {
    xpstart: { action: "\u5BFC\u822A / \u5207\u9875 / \u5206\u7EC4", category: "navigation" },
    xpmenu: { action: "\u6309\u94AE / \u83DC\u5355 / \u9009\u62E9", category: "controls" },
    xprestor: { action: "\u5F00\u7A97 / \u5C55\u5F00 / \u8FD8\u539F", category: "navigation" },
    xpmin: { action: "\u5173\u7A97 / \u6298\u53E0 / \u6700\u5C0F\u5316", category: "navigation" }
  };
  const byId = new Map(import_chunk_CMSEFQFQ.catalog_default.sounds.map((clip) => [clip.id, clip]));
  return ["xpstart", "xpmenu", "xprestor", "xpmin"].map((id) => byId.get(id)).filter((clip) => !!clip).map((clip) => ({
    id: clip.id,
    key: `${clip.id}:${meta[clip.id].category}`,
    label: `${clip.name}\uFF08${meta[clip.id].action}\uFF09 \xB7 ${(clip.durationMs / 1e3).toFixed(2)} \u79D2`,
    category: meta[clip.id].category,
    scale: 1
  }));
}
function mountSoundPanel() {
  const host = document.createElement("div");
  host.className = "luna-sounds";
  const heading = document.createElement("h2");
  heading.textContent = "\u97F3\u6548";
  const intro = document.createElement("p");
  intro.className = "luna-description";
  host.append(heading, intro);
  let prefs = (0, import_chunk_CMSEFQFQ.readSoundPreferences)();
  const events = new AbortController();
  const controls = [];
  const status2 = document.createElement("p");
  status2.className = "luna-sound-status";
  status2.setAttribute("role", "status");
  status2.setAttribute("aria-live", "polite");
  const save = () => (0, import_chunk_CMSEFQFQ.writeSoundPreferences)(prefs);
  const makeButton = (label, run, className = "luna-button") => {
    const node = document.createElement("button");
    node.type = "button";
    node.className = className;
    node.textContent = label;
    node.addEventListener("click", () => {
      run();
      status2.textContent = (0, import_chunk_CMSEFQFQ.soundPlaybackStatus)();
    });
    return node;
  };
  const volumeGroup = document.createElement("section");
  volumeGroup.className = "xp-groupbox luna-sound-group";
  const volumeTitle = document.createElement("h3");
  volumeTitle.textContent = "\u97F3\u91CF\u4E0E\u5206\u7C7B";
  volumeGroup.append(volumeTitle);
  function addVolumeRow(name, category) {
    const line = document.createElement("div");
    line.className = category ? "luna-sound-row luna-sound-row-sub" : "luna-sound-row luna-sound-row-master";
    const values = () => category ? prefs.categories[category] : prefs;
    const label = document.createElement("label");
    label.className = "atelier-interface-check luna-sound-toggle";
    const enabled = document.createElement("input");
    enabled.type = "checkbox";
    enabled.setAttribute("aria-label", name + "\u5F00\u5173");
    const nameText = document.createElement("span");
    nameText.textContent = name;
    label.append(enabled, nameText);
    enabled.addEventListener("change", () => {
      values().enabled = enabled.checked;
      save();
      (0, import_chunk_CMSEFQFQ.sound)("select");
    });
    const volume = document.createElement("input");
    volume.type = "range";
    volume.className = "luna-sound-range";
    volume.min = "0";
    volume.max = "100";
    volume.step = "1";
    volume.setAttribute("aria-label", name + "\u97F3\u91CF");
    const output = document.createElement("output");
    output.className = "luna-sound-output";
    volume.addEventListener("input", () => {
      values().volume = Number(volume.value) / 100;
      output.value = volume.value + "%";
      save();
    });
    volume.addEventListener("change", () => (0, import_chunk_CMSEFQFQ.sound)("select"));
    line.append(label, volume, output);
    let sampleBtn;
    if (category) {
      sampleBtn = makeButton("\u8BD5\u542C", () => {
        const aero = (0, import_chunk_CMSEFQFQ.activeSkinDriver)()?.id === "aero";
        if (aero) (0, import_chunk_CMSEFQFQ.previewSound)("win7nav", category, category === "controls" ? import_chunk_CMSEFQFQ.aeroControlScale : 1);
        else (0, import_chunk_CMSEFQFQ.previewSound)(import_chunk_CMSEFQFQ.catalog_default.categories.find((item) => item.id === category).sample, category);
      }, "luna-button luna-sound-try");
      sampleBtn.setAttribute("aria-label", "\u8BD5\u542C" + name);
      line.append(sampleBtn);
    }
    controls.push(() => {
      const current = values();
      const active2 = category ? prefs.enabled && current.enabled : prefs.enabled;
      enabled.checked = current.enabled;
      volume.value = String(Math.round(current.volume * 100));
      output.value = volume.value + "%";
      volume.disabled = !active2;
      if (sampleBtn) sampleBtn.disabled = !active2 || prefs.volume === 0 || current.volume === 0;
      line.setAttribute("data-disabled", category && !prefs.enabled ? "true" : "false");
    });
    volumeGroup.append(line);
  }
  addVolumeRow("\u603B\u97F3\u6548");
  for (const category of import_chunk_CMSEFQFQ.catalog_default.categories) addVolumeRow(category.name, category.id);
  host.append(volumeGroup);
  const auditionGroup = document.createElement("section");
  auditionGroup.className = "xp-groupbox luna-sound-group";
  const auditionTitle = document.createElement("h3");
  auditionTitle.textContent = "\u4EA4\u4E92\u58F0\u97F3\u8BD5\u542C";
  const auditionList = document.createElement("div");
  auditionList.className = "luna-sound-audition";
  const auditionFooter = document.createElement("div");
  auditionFooter.className = "luna-sound-audition-footer";
  const stopBtn = makeButton("\u505C\u6B62\u8BD5\u542C", () => {
    (0, import_chunk_CMSEFQFQ.stopSoundPreview)();
    (0, import_chunk_CMSEFQFQ.sound)("cancel");
  });
  const auditionHint = document.createElement("span");
  auditionHint.className = "luna-hint";
  auditionHint.textContent = "\u8BD5\u542C\u9075\u5B88\u4E0A\u65B9\u5F00\u5173\u3001\u97F3\u91CF\u4E0E\u5A92\u4F53\u907F\u8BA9\u3002";
  auditionFooter.append(stopBtn, auditionHint);
  auditionGroup.append(auditionTitle, auditionList, auditionFooter);
  host.append(auditionGroup);
  const auditionButtons = [];
  let lastSkin = "";
  const syncSkinSection = () => {
    const skin = (0, import_chunk_CMSEFQFQ.activeSkinDriver)()?.id === "aero" ? "aero" : "xp";
    if (skin === lastSkin) return;
    lastSkin = skin;
    intro.textContent = skin === "aero" ? "\u8F7B\u67D4\u7684 Windows 7 Aero \u4EA4\u4E92\u58F0\u97F3\u3002\u901A\u77E5\u548C\u64CD\u4F5C\u7ED3\u679C\u59CB\u7EC8\u9759\u97F3\uFF0C\u504F\u597D\u4FDD\u5B58\u5728\u672C\u673A\u3002" : "\u8F7B\u67D4\u7684 Windows XP \u4EA4\u4E92\u58F0\u97F3\u3002\u901A\u77E5\u548C\u64CD\u4F5C\u7ED3\u679C\u59CB\u7EC8\u9759\u97F3\uFF0C\u504F\u597D\u4FDD\u5B58\u5728\u672C\u673A\u3002";
    auditionButtons.length = 0;
    const rows = auditionItems(skin).map((item) => {
      const row = document.createElement("div");
      row.className = "luna-sound-audition-row";
      const text = document.createElement("span");
      text.className = "luna-sound-audition-label";
      text.textContent = item.label;
      const playBtn = makeButton("\u8BD5\u542C", () => (0, import_chunk_CMSEFQFQ.previewSound)(item.id, item.category, item.scale ?? 1), "luna-button luna-sound-try");
      playBtn.setAttribute("data-sound-preview", item.key);
      playBtn.setAttribute("aria-label", "\u8BD5\u542C " + item.label);
      auditionButtons.push({ btn: playBtn, category: item.category });
      row.append(text, playBtn);
      return row;
    });
    auditionList.replaceChildren(...rows);
  };
  controls.push(() => {
    for (const { btn, category } of auditionButtons) {
      const cat = prefs.categories[category];
      btn.disabled = !prefs.enabled || !cat.enabled || prefs.volume === 0 || cat.volume === 0;
    }
  });
  const quiet = document.createElement("p");
  quiet.className = "luna-hint";
  quiet.textContent = "\u5F53\u524D\u9875\u6216\u811A\u672C\u8986\u76D6\u7684 B \u7AD9\u6807\u7B7E\u64AD\u653E\u5A92\u4F53\u65F6\uFF08\u542B\u9759\u97F3\u89C6\u9891\uFF09\uFF0C\u754C\u9762\u97F3\u6548\u81EA\u52A8\u9759\u97F3\u4E14\u4E0D\u8865\u64AD\u3002";
  host.append(status2, quiet);
  const refresh = () => {
    prefs = (0, import_chunk_CMSEFQFQ.readSoundPreferences)();
    syncSkinSection();
    controls.forEach((update) => update());
    status2.textContent = (0, import_chunk_CMSEFQFQ.soundPlaybackStatus)();
  };
  window.addEventListener(import_chunk_CMSEFQFQ.soundPreferencesChanged, refresh, { signal: events.signal });
  window.addEventListener(import_chunk_CMSEFQFQ.skinDriverChanged, () => {
    (0, import_chunk_CMSEFQFQ.stopSoundPreview)();
    refresh();
  }, { signal: events.signal });
  refresh();
  return { host, dispose() {
    events.abort();
    (0, import_chunk_CMSEFQFQ.stopSoundPreview)();
    host.remove();
  } };
}
function soundPages() {
  let panel;
  return {
    pages: { sounds: { draw: (content) => {
      panel ??= mountSoundPanel();
      content.append(panel.host);
    } } },
    leave: import_chunk_CMSEFQFQ.stopSoundPreview,
    dispose: () => panel?.dispose()
  };
}
var import_qrcode = (0, import_chunk_CMSEFQFQ.__toESM)(require_browser(), 1);
function mountSyncPanel() {
  const host = document.createElement("div");
  host.className = "luna-sync";
  const root = host.attachShadow({ mode: "closed" });
  root.innerHTML = `<style>
    ${import_chunk_CMSEFQFQ.sharedControlCss}
    ${(0, import_chunk_CMSEFQFQ.xpFieldCss)("input,select")}
    ${(0, import_chunk_CMSEFQFQ.xpSelectCss)("select")}
    :host { display:block; color:var(--xp-ink); ${import_chunk_CMSEFQFQ.xpFont}; }
    * { box-sizing:border-box; }
    h2 { font:inherit; font-weight:bold; margin:0 0 12px; }
    h3 { font:inherit; font-weight:normal; color:var(--xp-group-text); margin:0 0 10px; }
    p { margin:0 0 16px; }
    .hint { color:var(--xp-muted); }
    section { border-top:1px solid var(--xp-line); padding:12px 0; }
    .fields { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px 18px; }
    label { display:block; min-width:0; }
    input { display:block; width:100%; margin:4px 0 0; }
    .interval-row { display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin:0 0 12px; }
    .interval-row label { display:inline-flex; align-items:center; gap:6px; margin:0; }
    .interval-row select { min-width:116px; }
    [role=status] { white-space:pre-wrap; overflow-wrap:anywhere; background:var(--xp-window); border:1px solid var(--xp-edge); padding:6px 8px; margin:12px 0; }
    .actions { display:flex; gap:6px; flex-wrap:wrap; }
    .actions .atelier-control { min-width:75px; }
    .qr:not(:empty), .backups:not(:empty) { border:1px solid var(--xp-edge); padding:10px 12px; margin-top:12px; background:var(--xp-window); }
    .backup-row { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 0; border-top:1px solid var(--xp-line); flex-wrap:wrap; }
    .backup-row:first-child { border-top:none; padding-top:0; }
    .backup-meta { flex:1 1 200px; min-width:0; }
    .backup-mode { margin:0 0 8px; display:flex; gap:14px; flex-wrap:wrap; }
    .backup-mode label { display:inline-flex; align-items:center; gap:4px; }
    .backup-mode input { width:auto; margin:0; }
    canvas { display:block; max-width:100%; height:auto!important; margin-bottom:12px; }
    @media(max-width:850px) { .fields { grid-template-columns:minmax(0,1fr); } h2 { font-size:1.4em; } }
  </style>
  <h2>PC / Android \u540C\u6B65</h2>
  <p class="hint">\u901A\u8FC7 Backblaze B2 \u540C\u6B65\u5DF2\u770B\u6807\u8BB0\u3001UID\uFF0F\u7CBE\u786E\u7528\u6237\u540D\u9ED1\u540D\u5355\uFF0C\u4EE5\u53CA\u672C\u5730\u5173\u6CE8\u548C\u5206\u7EC4\u3002\u91C7\u7528 22h \u4EE4\u724C\u7F13\u5B58\u3001\u8BFB\u5199\u5206\u79BB\u3001\u5207\u56DE\u5524\u9192\u62C9\u53D6\u4E0E\u7A7A\u95F2\u505C\u8F6C\uFF0C\u5E76\u6BCF\u65E5\u81EA\u52A8\u4FDD\u5B58\u4E91\u7AEF\u5FEB\u7167\u3002</p>
  <section><h3>\u8FDE\u63A5\u8BBE\u7F6E</h3><div class="fields"></div>
  <p class="hint" style="margin-top:12px">\u4E24\u7AEF\u4F7F\u7528\u540C\u4E00 Bucket \u548C\u540C\u6B65\u76EE\u5F55\u3002\u9996\u6B21\u5408\u5E76\u540E\u4E0D\u80FD\u66F4\u6362\u8FD9\u4E24\u9879\uFF1B\u540C\u4E00\u7A7A\u95F4\u5185\u53EF\u66F4\u65B0\u5BC6\u94A5\u3002\u53EA\u9700 listFiles\u3001readFiles\u3001writeFiles \u6743\u9650\u3002</p>
  <div class="actions settings"></div></section>
  <section><h3>\u540C\u6B65\u72B6\u6001\u4E0E\u7528\u91CF</h3>
  <div class="interval-row"><label>\u6D3B\u8DC3\u5B9A\u671F\u62C9\u53D6\u95F4\u9694<select class="pull-interval"></select></label><span class="hint">\u7ACB\u5373\u751F\u6548\uFF0C\u8DE8\u6807\u7B7E\u9875\u5171\u4EAB\uFF08\u9ED8\u8BA4 ${import_chunk_6MC7UJFK.DEFAULT_PULL_INTERVAL_MINUTES} \u5206\u949F\uFF1B\u7A7A\u95F2 5 \u5206\u949F\u6682\u505C\u8F6E\u8BE2\uFF0C\u5207\u56DE\u9875\u9762 20 \u79D2\u5E95\u7EBF\u5524\u9192\uFF09</span></div>
  <p role="status" aria-live="polite"></p><div class="actions controls"></div>
  <p class="hint" style="margin-top:12px">\u672C\u5730\u6539\u52A8\u7ECF 5 \u79D2\u9632\u6296\uFF08\u8FDE\u7EED\u64CD\u4F5C\u6700\u957F 15 \u79D2\uFF09\u76F4\u63A5\u63A8\u9001\uFF080 Class C\uFF09\uFF1B\u5207\u56DE/\u805A\u7126/\u65B0\u5F00\u9875\u53EA\u8981\u8DDD\u4E0A\u6B21\u62C9\u53D6\u6EE1 20 \u79D2\u5C31\u4F1A\u7ACB\u523B\u62C9\u53D6\u3002\u968F\u65F6\u53EF\u70B9\u201C\u7ACB\u5373\u540C\u6B65\u201D\u6216\u5728\u60AC\u6D6E\u7535\u89C6\u83DC\u5355\u4E2D\u4E00\u952E\u540C\u6B65\u3002</p></section>
  <section><h3>\u4E91\u7AEF\u5FEB\u7167\u4E0E\u624B\u673A\u914D\u7F6E</h3><div class="actions transfer"></div><div class="backups"></div><div class="qr"></div></section>`;
  const fields = /* @__PURE__ */ new Map();
  const cleanupPixels = (0, import_chunk_CMSEFQFQ.observeCrispText)(root);
  const c = (0, import_chunk_6MC7UJFK.getConfig)();
  for (const [key, label, value] of [["keyId", "Key ID", c?.keyId || ""], ["applicationKey", "\u5E94\u7528\u5BC6\u94A5", c?.applicationKey || ""], ["bucketId", "Bucket ID", c?.bucketId || ""], ["prefix", "\u540C\u6B65\u76EE\u5F55", c?.prefix || "atelier/"]]) {
    const row = document.createElement("label");
    row.textContent = label;
    const input = document.createElement("input");
    input.name = key;
    input.type = key === "applicationKey" ? "password" : "text";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.value = value;
    input.addEventListener("input", () => hideSecrets());
    fields.set(key, input);
    row.append(input);
    root.querySelector(".fields").append(row);
  }
  const fieldValues = () => Object.fromEntries([...fields].map(([k, v]) => [k, v.value.trim()]));
  let saved = JSON.stringify(fieldValues());
  let message = "";
  let disposed = false;
  let qrGeneration = 0;
  let restoreMode = "sync-all";
  function hideSecrets() {
    qrGeneration++;
    root.querySelector(".qr").replaceChildren();
  }
  const pullSelect = root.querySelector(".pull-interval");
  const syncPullOptions = (current) => {
    const values = import_chunk_6MC7UJFK.PULL_INTERVAL_OPTIONS.includes(current) ? [...import_chunk_6MC7UJFK.PULL_INTERVAL_OPTIONS] : [...import_chunk_6MC7UJFK.PULL_INTERVAL_OPTIONS, current].sort((a, b) => a - b);
    const existing = [...pullSelect.options].map((o) => Number(o.value));
    if (existing.length !== values.length || existing.some((v, i) => v !== values[i])) {
      pullSelect.replaceChildren(...values.map((minutes) => {
        const option = document.createElement("option");
        option.value = String(minutes);
        option.textContent = minutes === import_chunk_6MC7UJFK.DEFAULT_PULL_INTERVAL_MINUTES ? `${minutes} \u5206\u949F\uFF08\u9ED8\u8BA4\uFF09` : `${minutes} \u5206\u949F`;
        return option;
      }));
    }
    pullSelect.value = String(current);
  };
  syncPullOptions((0, import_chunk_6MC7UJFK.getPullIntervalMinutes)());
  pullSelect.addEventListener("change", () => {
    const feedback = (0, import_chunk_CMSEFQFQ.soundTask)(void 0, () => !disposed && host.isConnected && !host.closest('[data-minimized="true"]'));
    const next = (0, import_chunk_6MC7UJFK.setPullIntervalMinutes)(Number(pullSelect.value));
    message = `\u81EA\u52A8\u62C9\u53D6\u95F4\u9694\u5DF2\u8BBE\u4E3A ${next} \u5206\u949F`;
    feedback.finish("select");
    render();
  });
  const render = () => {
    if (disposed) return;
    const s = (0, import_chunk_6MC7UJFK.status)();
    syncPullOptions(s.pullIntervalMinutes);
    const pullText = s.lastPullAt ? new Date(s.lastPullAt).toLocaleString() : "\u5C1A\u672A\u62C9\u53D6";
    const pushText = s.lastPushAt ? new Date(s.lastPushAt).toLocaleString() : "\u5C1A\u672A\u63A8\u9001";
    const usageText = `\u4ECA\u65E5 B2 \u8C03\u7528\uFF08UTC ${s.usage.date}\uFF09\uFF1AClass C ${s.usage.classC}/${s.dailyAutoClassCLimit} \xB7 Class B ${s.usage.classB} \xB7 Class A ${s.usage.classA}${s.budgetExceeded ? "\uFF08\u5DF2\u89E6\u53D1\u81EA\u52A8\u540C\u6B65\u4FDD\u62A4\uFF09" : ""}`;
    const backupText = s.lastBackupDate ? ` \xB7 \u6700\u8FD1\u6BCF\u65E5\u5FEB\u7167\uFF1A${s.lastBackupDate}` : "";
    const diagParts = [];
    if (s.idlePaused) diagParts.push("\u7A7A\u95F2\u6682\u505C\u5B9A\u671F\u8F6E\u8BE2\uFF08\u64CD\u4F5C\u9875\u9762\u540E\u6062\u590D\uFF09");
    else if (s.lastNote) diagParts.push(s.lastNote);
    if (s.retryAfter > Date.now()) diagParts.push(`\u81EA\u52A8\u91CD\u8BD5\uFF1A${new Date(s.retryAfter).toLocaleTimeString()}`);
    const diagText = diagParts.length ? `
\u8C03\u5EA6\u72B6\u6001\uFF1A${diagParts.join(" \xB7 ")}` : "";
    root.querySelector('[role="status"]').textContent = `${(0, import_chunk_6MC7UJFK.paused)() ? "\u5DF2\u6682\u505C" : "\u5DF2\u542F\u7528"} \xB7 ${s.busy ? "\u540C\u6B65\u4E2D" : `\u5F85\u4E0A\u4F20 ${s.pending} \u6761\u64CD\u4F5C`} \xB7 \u6D3B\u8DC3\u62C9\u53D6\u6BCF ${s.pullIntervalMinutes} \u5206\u949F\uFF08\u5207\u56DE ${s.wakePullCooldownSeconds} \u79D2\u5E95\u7EBF\uFF09
\u6700\u8FD1\u62C9\u53D6\uFF1A${pullText} \xB7 \u6700\u8FD1\u63A8\u9001\uFF1A${pushText}${backupText}
${usageText}${diagText}${s.error ? `
${s.error}` : ""}${message ? `
${message}` : ""}`;
  };
  const config = () => (0, import_chunk_6MC7UJFK.parseConfig)({ schema: "bili-atelier-b2-config", version: 1, ...fieldValues() });
  const action = (group, label, run, primary = false, done = "success", long = false) => {
    const button3 = document.createElement("button");
    button3.type = "button";
    button3.textContent = label;
    button3.className = "atelier-control";
    if (primary) button3.classList.add("xp-default");
    button3.onclick = async () => {
      const feedback = (0, import_chunk_CMSEFQFQ.soundTask)(long ? "start" : void 0, () => !disposed && host.isConnected && !host.closest('[data-minimized="true"]'));
      button3.disabled = true;
      message = "";
      try {
        const result = await run();
        if (result === "skipped") {
          message = "\u672C\u6B21\u6CA1\u6709\u5F00\u59CB\u65B0\u7684\u540C\u6B65\uFF0C\u8BF7\u68C0\u67E5\u8FDE\u63A5\u8BBE\u7F6E\u548C\u5F53\u524D\u72B6\u6001\u3002";
          feedback.finish("warning");
        } else feedback.finish(result === "error" ? "error" : result === "cancelled" ? "cancel" : done);
      } catch (e) {
        message = e instanceof Error ? e.message : "\u64CD\u4F5C\u5931\u8D25";
        feedback.finish("error");
      } finally {
        button3.disabled = false;
        render();
      }
    };
    root.querySelector("." + group).append(button3);
  };
  const kindLabel = (kind) => kind === "daily" ? "\u6BCF\u65E5\u5FEB\u7167" : kind === "manual" ? "\u624B\u52A8\u5907\u4EFD" : "\u6062\u590D\u524D\u5FEB\u7167";
  function renderBackups(list) {
    const box = root.querySelector(".backups");
    box.replaceChildren();
    if (!list.length) {
      const empty = document.createElement("p");
      empty.className = "hint";
      empty.style.margin = "0";
      empty.textContent = "\u4E91\u7AEF\u6682\u65E0\u5FEB\u7167\u5907\u4EFD\u3002\u70B9\u51FB\u201C\u7ACB\u5373\u5907\u4EFD\u5230 B2\u201D\u53EF\u7ACB\u5373\u521B\u5EFA\u3002";
      box.append(empty);
      return;
    }
    const modeRow = document.createElement("div");
    modeRow.className = "backup-mode";
    for (const [val, label] of [["sync-all", "\u6062\u590D\u5E76\u540C\u6B65\u5230\u6240\u6709\u8BBE\u5907\uFF08\u63A8\u8350\uFF09"], ["local-pause", "\u4EC5\u6062\u590D\u672C\u673A\u5E76\u6682\u505C\u540C\u6B65"]]) {
      const item = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "atelier-restore-mode";
      radio.value = val;
      radio.checked = restoreMode === val;
      radio.onchange = () => {
        if (radio.checked) restoreMode = val;
      };
      item.append(radio, document.createTextNode(label));
      modeRow.append(item);
    }
    box.append(modeRow);
    for (const item of list.slice(0, 30)) {
      const row = document.createElement("div");
      row.className = "backup-row";
      const meta = document.createElement("span");
      meta.className = "backup-meta";
      const sizeKb = item.size > 0 ? ` \xB7 ${(item.size / 1024).toFixed(1)} KB` : "";
      meta.textContent = `[${item.platform.toUpperCase()}] ${kindLabel(item.kind)} \xB7 ${item.stamp}${sizeKb}`;
      const buttons = document.createElement("span");
      buttons.className = "actions";
      const restoreBtn = document.createElement("button");
      restoreBtn.type = "button";
      restoreBtn.className = "atelier-control";
      restoreBtn.textContent = "\u6062\u590D";
      restoreBtn.onclick = async () => {
        const modeHint = restoreMode === "sync-all" ? "\u6062\u590D\u540E\u5C06\u4F5C\u4E3A\u65B0\u64CD\u4F5C\u540C\u6B65\u5230\u6240\u6709\u8BBE\u5907" : "\u6062\u590D\u524D\u4F1A\u6682\u505C\u540C\u6B65\uFF0C\u4EC5\u4F5C\u7528\u4E8E\u672C\u673A";
        if (!await (0, import_chunk_AKDU5LI7.atelierConfirm)(`\u786E\u5B9A\u6062\u590D ${item.shortName}\uFF1F
\u7CFB\u7EDF\u4F1A\u5148\u81EA\u52A8\u4FDD\u5B58\u4E00\u4EFD\u201C\u6062\u590D\u524D\u5FEB\u7167\u201D\u3002${modeHint}\u3002`)) return;
        restoreBtn.disabled = true;
        message = "";
        try {
          await (0, import_chunk_6MC7UJFK.restoreFromCloudBackup)(item.fileId, restoreMode);
          message = restoreMode === "sync-all" ? `\u5DF2\u6062\u590D ${item.shortName} \u5E76\u63A8\u9001\u540C\u6B65\u3002` : `\u5DF2\u5728\u672C\u5730\u6062\u590D ${item.shortName}\uFF0C\u540C\u6B65\u5DF2\u6682\u505C\u3002`;
        } catch (e) {
          message = e instanceof Error ? e.message : "\u6062\u590D\u5931\u8D25";
        } finally {
          restoreBtn.disabled = false;
          render();
        }
      };
      const downloadBtn = document.createElement("button");
      downloadBtn.type = "button";
      downloadBtn.className = "atelier-control";
      downloadBtn.textContent = "\u4E0B\u8F7D JSON";
      downloadBtn.onclick = async () => {
        downloadBtn.disabled = true;
        message = "";
        try {
          const snapshot = await (0, import_chunk_6MC7UJFK.downloadCloudBackup)(item.fileId);
          const url = URL.createObjectURL(new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" }));
          const a = document.createElement("a");
          a.href = url;
          a.download = item.shortName;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1e3);
          message = `\u5DF2\u4E0B\u8F7D ${item.shortName}`;
        } catch (e) {
          message = e instanceof Error ? e.message : "\u4E0B\u8F7D\u5931\u8D25";
        } finally {
          downloadBtn.disabled = false;
          render();
        }
      };
      buttons.append(restoreBtn, downloadBtn);
      row.append(meta, buttons);
      box.append(row);
    }
  }
  action("settings", "\u6D4B\u8BD5\u8FDE\u63A5", async () => {
    await (0, import_chunk_6MC7UJFK.testConnection)(config());
    message = "\u8BA4\u8BC1\u3001\u76EE\u5F55\u8BFB\u53D6\u53CA\u6743\u9650\u68C0\u67E5\u901A\u8FC7\uFF1B\u9996\u6B21\u540C\u6B65\u5C06\u9A8C\u8BC1\u4E0A\u4F20\u3002";
  }, false, "success", true);
  action("settings", "\u4FDD\u5B58\u5E76\u542F\u7528", () => {
    (0, import_chunk_6MC7UJFK.saveConfig)(config());
    saved = JSON.stringify(fieldValues());
    (0, import_chunk_6MC7UJFK.setPaused)(false);
  }, true);
  action("controls", "\u6682\u505C\u540C\u6B65", () => (0, import_chunk_6MC7UJFK.setPaused)(true), false, "select");
  action("controls", "\u7ACB\u5373\u540C\u6B65", () => {
    if ((0, import_chunk_6MC7UJFK.paused)()) throw new Error("\u8BF7\u5148\u4FDD\u5B58\u5E76\u542F\u7528\u540C\u6B65");
    return (0, import_chunk_6MC7UJFK.synchronize)(true);
  }, false, "complete", true);
  action("transfer", "\u7ACB\u5373\u5907\u4EFD\u5230 B2", async () => {
    const path = await (0, import_chunk_6MC7UJFK.createCloudBackupNow)();
    message = `\u5DF2\u4E0A\u4F20\u4E91\u7AEF\u5FEB\u7167\uFF1A${path}`;
  }, false, "complete", true);
  action("transfer", "\u67E5\u770B\u4E91\u7AEF\u5907\u4EFD", async () => {
    const box = root.querySelector(".backups");
    if (box.childNodes.length) {
      box.replaceChildren();
      return;
    }
    const list = await (0, import_chunk_6MC7UJFK.fetchCloudBackups)(true);
    if (!disposed) renderBackups(list);
  }, false, "menu", true);
  action("transfer", "\u4E0B\u8F7D\u5B8C\u6574\u672C\u5730\u5907\u4EFD", import_chunk_6MC7UJFK.downloadFullLocalBackup);
  action("transfer", "\u4E0B\u8F7D\u9996\u6B21\u5907\u4EFD", import_chunk_6MC7UJFK.downloadBackup);
  action("transfer", "\u4E0B\u8F7D\u672C\u5730\u5173\u6CE8\u9996\u6B21\u5907\u4EFD", import_chunk_6MC7UJFK.downloadLocalFollowBackup);
  action("transfer", "\u663E\u793A\u914D\u7F6E\u4E8C\u7EF4\u7801", async () => {
    const qr = root.querySelector(".qr");
    if (qr.childNodes.length) {
      hideSecrets();
      return;
    }
    const generation = ++qrGeneration;
    const text = JSON.stringify(config());
    const hint = document.createElement("p");
    hint.className = "hint";
    hint.textContent = "\u4E8C\u7EF4\u7801\u5305\u542B\u8BBF\u95EE\u5BC6\u94A5\uFF0C\u8BF7\u52FF\u5206\u4EAB\u3002\u518D\u6B21\u70B9\u51FB\u53EF\u9690\u85CF\u3002\u624B\u673A\u53EF\u626B\u7801\u590D\u5236\u6587\u672C\uFF0C\u5728\u4E91\u540C\u6B65\u8BBE\u7F6E\u4E2D\u7C98\u8D34\u5BFC\u5165\u3002";
    const canvas = document.createElement("canvas");
    await import_qrcode.default.toCanvas(canvas, text, { width: 320, errorCorrectionLevel: "M" });
    if (disposed || generation !== qrGeneration) return;
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "atelier-control";
    copy.textContent = "\u590D\u5236\u914D\u7F6E\u6587\u672C";
    copy.onclick = async () => {
      const feedback = (0, import_chunk_CMSEFQFQ.soundTask)(void 0, () => !disposed && copy.isConnected && host.isConnected);
      try {
        await navigator.clipboard.writeText(text);
        message = "\u914D\u7F6E\u6587\u672C\u5DF2\u590D\u5236";
        feedback.finish("success");
      } catch {
        message = "\u65E0\u6CD5\u8BBF\u95EE\u526A\u8D34\u677F\uFF0C\u8BF7\u4F7F\u7528\u4E8C\u7EF4\u7801";
        feedback.finish("warning");
      }
      render();
    };
    qr.append(hint, canvas, copy);
  }, false, "menu");
  render();
  window.addEventListener("atelier-sync-status", render);
  return {
    host,
    isDirty: () => saved !== JSON.stringify(fieldValues()),
    hideSecrets,
    dispose() {
      disposed = true;
      cleanupPixels();
      hideSecrets();
      window.removeEventListener("atelier-sync-status", render);
      host.remove();
    }
  };
}
function syncPages() {
  let panel;
  return {
    pages: { sync: { draw: (content) => {
      panel ??= mountSyncPanel();
      content.append(panel.host);
    } } },
    isDirty: () => !!panel?.isDirty(),
    leave: () => panel?.hideSecrets(),
    dispose: () => panel?.dispose()
  };
}
function appearancePage() {
  const page = (0, import_chunk_AKDU5LI7.element)("div", "atelier-appearance");
  const group = (title, ...children) => {
    const box = (0, import_chunk_AKDU5LI7.element)("section", "xp-groupbox atelier-appearance-group");
    box.append((0, import_chunk_AKDU5LI7.element)("h3", "", title), ...children);
    return box;
  };
  const preview = (0, import_chunk_AKDU5LI7.element)("div", "atelier-appearance-preview");
  preview.setAttribute("aria-hidden", "true");
  const sample = (className, title, inactive, kinds, body) => {
    const frame = (0, import_chunk_AKDU5LI7.element)("div", "xp-window " + className);
    if (inactive) frame.dataset.inactive = "";
    const caption = (0, import_chunk_AKDU5LI7.element)("div", "xp-caption");
    caption.append((0, import_chunk_AKDU5LI7.element)("span", "xp-caption-title", title));
    for (const kind of kinds) {
      const control = (0, import_chunk_AKDU5LI7.element)("span", "xp-caption-button");
      control.dataset.kind = kind;
      caption.append(control);
    }
    const content = (0, import_chunk_AKDU5LI7.element)("div", "preview-body");
    content.append(...body);
    frame.append(caption, content);
    return frame;
  };
  preview.append(
    sample("preview-inactive", "\u975E\u6D3B\u52A8\u7A97\u53E3", true, ["minimize", "maximize", "close"], []),
    sample("preview-active", "\u6D3B\u52A8\u7A97\u53E3", false, ["minimize", "maximize", "close"], [(0, import_chunk_AKDU5LI7.element)("span", "", "\u7A97\u53E3\u6587\u5B57")]),
    sample("preview-message", "\u6D88\u606F\u6846", false, ["close"], [(0, import_chunk_AKDU5LI7.element)("span", "", "\u6D88\u606F\u6587\u5B57"), (0, import_chunk_AKDU5LI7.element)("span", "xp-button", "\u786E\u5B9A")])
  );
  const row = (label, control) => {
    const line = (0, import_chunk_AKDU5LI7.element)("label", "atelier-appearance-row");
    line.append((0, import_chunk_AKDU5LI7.element)("span", "", label), control);
    return line;
  };
  const choice = (options, value, change) => {
    const node = (0, import_chunk_AKDU5LI7.element)("select");
    for (const [key, text] of options) {
      const option = (0, import_chunk_AKDU5LI7.element)("option", "", text);
      option.value = key;
      node.append(option);
    }
    node.value = value;
    node.addEventListener("change", () => {
      change(node.value);
      (0, import_chunk_CMSEFQFQ.sound)("select");
    });
    return node;
  };
  const skinToggle = (0, import_chunk_AKDU5LI7.element)("div", "atelier-skin-toggle");
  skinToggle.setAttribute("role", "radiogroup");
  skinToggle.setAttribute("aria-label", "\u4E3B\u9898\u98CE\u683C");
  const skinChoices = [
    { id: "xp", title: "Windows XP", subtitle: "(Luna)" },
    { id: "aero", title: "Windows 7", subtitle: "(Aero)" }
  ];
  const skinButtons = {};
  const chooseSkin = (id, focus = false) => {
    if (focus) skinButtons[id].focus();
    if ((0, import_chunk_CMSEFQFQ.readUiPreferences)().skin === id) return;
    (0, import_chunk_CMSEFQFQ.saveUiPreferences)({ skin: id });
    (0, import_chunk_CMSEFQFQ.sound)("select");
  };
  for (const item of skinChoices) {
    const btn = (0, import_chunk_AKDU5LI7.element)("button", "atelier-skin-option");
    btn.type = "button";
    btn.setAttribute("role", "radio");
    btn.dataset.skin = item.id;
    const icon2 = (0, import_chunk_CMSEFQFQ.bindFixedSkinIcon)((0, import_chunk_AKDU5LI7.element)("img", "atelier-skin-option-icon"), "data", item.id);
    icon2.alt = "";
    icon2.width = 24;
    icon2.height = 24;
    icon2.draggable = false;
    const text = (0, import_chunk_AKDU5LI7.element)("span", "atelier-skin-option-text");
    text.append((0, import_chunk_AKDU5LI7.element)("strong", "", `${item.title} `), (0, import_chunk_AKDU5LI7.element)("span", "atelier-skin-option-sub", item.subtitle));
    btn.append(icon2, text);
    btn.addEventListener("click", () => chooseSkin(item.id));
    btn.addEventListener("keydown", (event) => {
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
        event.preventDefault();
        chooseSkin(item.id === "xp" ? "aero" : "xp", true);
      }
    });
    skinButtons[item.id] = btn;
    skinToggle.append(btn);
  }
  const controls = (0, import_chunk_AKDU5LI7.element)("div", "atelier-appearance-controls");
  const renderControls = () => {
    const prefs = (0, import_chunk_CMSEFQFQ.readUiPreferences)();
    for (const id of ["xp", "aero"]) {
      const selected = prefs.skin === id;
      skinButtons[id].setAttribute("aria-checked", String(selected));
      skinButtons[id].tabIndex = selected ? 0 : -1;
    }
    const schemeOptions = prefs.skin === "aero" ? Object.entries(import_chunk_CMSEFQFQ.aeroSchemeNames) : Object.entries(import_chunk_CMSEFQFQ.lunaSchemeNames);
    const schemeValue = prefs.skin === "aero" ? prefs.aeroScheme : prefs.scheme;
    const extra = prefs.skin === "aero" ? [aeroGlassRow(prefs.aeroGlass), (0, import_chunk_AKDU5LI7.element)("p", "luna-hint", "\u4EC5\u9876\u5C42\u6D6E\u52A8\u7A97\u53E3\u4E0E\u9876\u680F\u542F\u7528\u5B9E\u65F6\u6BDB\u73BB\u7483\uFF0C\u5173\u95ED\u540E\u6539\u4E3A\u4E0D\u900F\u660E\u7740\u8272\u73BB\u7483\u4EE5\u964D\u4F4E\u663E\u5361\u5F00\u9500\u3002")] : [pixelScaleRow(choice), (0, import_chunk_AKDU5LI7.element)("p", "luna-hint", "\u6574\u6570\u500D\u65F6\uFF0CXP \u7684\u6BCF\u4E2A\u50CF\u7D20\u90FD\u753B\u6210\u540C\u6837\u5927\u5C0F\u7684\u65B9\u5757\u3002")];
    controls.replaceChildren(
      row("\u8272\u5F69\u65B9\u6848(C):", choice(schemeOptions, schemeValue, (value) => (0, import_chunk_CMSEFQFQ.saveUiPreferences)(prefs.skin === "aero" ? { aeroScheme: value } : { scheme: value }))),
      row("\u660E\u6697(D):", choice([["page", "\u8DDF\u968F\u7F51\u9875"], ["light", "\u6D45\u8272"], ["dark", "\u6DF1\u8272"]], prefs.theme, (value) => {
        if (value === "light" || value === "dark") void (0, import_chunk_AKDU5LI7.switchNightMode)(value, { modal: true });
        else (0, import_chunk_CMSEFQFQ.saveUiPreferences)({ theme: value });
      })),
      ...extra
    );
  };
  let lastKey = "";
  const syncControls = () => {
    if (lastKey && !controls.isConnected) {
      window.removeEventListener(import_chunk_CMSEFQFQ.appearanceChanged, syncControls);
      return;
    }
    const p = (0, import_chunk_CMSEFQFQ.readUiPreferences)(), nextKey = `${p.skin}|${p.scheme}|${p.aeroScheme}|${p.aeroGlass}|${p.theme}`;
    if (nextKey === lastKey) return;
    lastKey = nextKey;
    renderControls();
  };
  syncControls();
  window.addEventListener(import_chunk_CMSEFQFQ.appearanceChanged, syncControls);
  const layout = (0, import_chunk_AKDU5LI7.element)("div", "atelier-appearance-layout");
  layout.append(group("\u7A97\u53E3\u9884\u89C8", preview), group("\u4E3B\u9898\u4E0E\u6E32\u67D3", skinToggle, controls));
  page.append((0, import_chunk_AKDU5LI7.element)("h2", "", "\u5916\u89C2"), layout);
  return page;
}
function aeroGlassRow(enabled) {
  const line = (0, import_chunk_AKDU5LI7.element)("label", "atelier-interface-check");
  const box = (0, import_chunk_AKDU5LI7.element)("input");
  box.type = "checkbox";
  box.checked = enabled;
  box.dataset.aeroGlassToggle = "true";
  box.addEventListener("change", () => {
    (0, import_chunk_CMSEFQFQ.saveUiPreferences)({ aeroGlass: box.checked });
    (0, import_chunk_CMSEFQFQ.sound)("select");
  });
  line.append(box, (0, import_chunk_AKDU5LI7.element)("span", "", "\u542F\u7528\u900F\u660E\u6548\u679C(E)"));
  return line;
}
function pixelScaleRow(choice) {
  const line = (0, import_chunk_AKDU5LI7.element)("label", "atelier-appearance-row");
  const draw = () => {
    const dpr = (0, import_chunk_CMSEFQFQ.screenRatio)(), options = [["", (0, import_chunk_CMSEFQFQ.pixelScaleLabel)(null, dpr)], ...(0, import_chunk_CMSEFQFQ.pixelScales)(dpr).map((scale2) => [String(scale2), (0, import_chunk_CMSEFQFQ.pixelScaleLabel)(scale2, dpr)])];
    line.replaceChildren((0, import_chunk_AKDU5LI7.element)("span", "", "\u50CF\u7D20\u5927\u5C0F(P):"), choice(options, String((0, import_chunk_CMSEFQFQ.readPixelScale)(dpr) ?? ""), (value) => (0, import_chunk_CMSEFQFQ.savePixelScale)(value ? Number(value) : null, dpr)));
  };
  draw();
  let ratio = (0, import_chunk_CMSEFQFQ.screenRatio)(), scale = (0, import_chunk_CMSEFQFQ.readPixelScale)(ratio);
  const redraw = () => {
    if (!line.isConnected) {
      window.removeEventListener("resize", redraw);
      return;
    }
    if ((0, import_chunk_CMSEFQFQ.screenRatio)() === ratio && (0, import_chunk_CMSEFQFQ.readPixelScale)(ratio) === scale) return;
    ratio = (0, import_chunk_CMSEFQFQ.screenRatio)();
    scale = (0, import_chunk_CMSEFQFQ.readPixelScale)(ratio);
    draw();
  };
  window.addEventListener("resize", redraw);
  return line;
}
var appearancePages = () => ({ pages: { settings: { draw: (content) => content.append(appearancePage()) } } });
var dated = (stem) => stem + "-" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json";
function dataPages(win) {
  function dataGroup(title, hint, actions) {
    const group = (0, import_chunk_AKDU5LI7.element)("section", "luna-data-group xp-groupbox");
    const row = (0, import_chunk_AKDU5LI7.element)("div", "luna-button-row");
    row.append(...actions);
    group.append((0, import_chunk_AKDU5LI7.element)("h3", "", title), (0, import_chunk_AKDU5LI7.element)("p", "luna-hint", hint), row);
    return group;
  }
  function downloadViewed() {
    const data = (0, import_chunk_6MC7UJFK.exportViewedDataPackage)();
    (0, import_chunk_AKDU5LI7.downloadJson)(data, dated("bili-atelier-viewed"));
    (0, import_chunk_CMSEFQFQ.showInfoLog)("\u5DF2\u751F\u6210 " + data.viewed.items.length + " \u6761\u5DF2\u770B\u8BB0\u5F55\u7684\u4E0B\u8F7D\u6587\u4EF6", "success");
    (0, import_chunk_CMSEFQFQ.sound)("success");
  }
  async function importText(text, mode) {
    if (win.isDirty() && !await (0, import_chunk_AKDU5LI7.atelierConfirm)("\u5BFC\u5165\u4F1A\u91CD\u65B0\u8F7D\u5165\u89C4\u5219\u5E76\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u3002\u7EE7\u7EED\u5417\uFF1F")) return false;
    if (mode === "overwrite" && !await (0, import_chunk_AKDU5LI7.atelierConfirm)("\u8986\u76D6\u5BFC\u5165\u4F1A\u66FF\u6362\u5DF2\u770B\u8BB0\u5F55\u548C\u5BF9\u5E94\u5C4F\u853D\u89C4\u5219\u3002\u786E\u5B9A\u7EE7\u7EED\u5417\uFF1F")) return false;
    if (!win.element.isConnected) return false;
    const parsed = JSON.parse(text);
    let summary = "";
    if (parsed && typeof parsed === "object" && parsed.schema === import_chunk_6MC7UJFK.backupSchema) {
      if (mode === "append") throw new Error("\u5B8C\u6574\u5FEB\u7167\u5907\u4EFD\uFF08bili-atelier-backup\uFF09\u8BF7\u4F7F\u7528\u201C\u8986\u76D6\u5BFC\u5165\u201D\u6062\u590D");
      const snapshot = (0, import_chunk_6MC7UJFK.parseBackupSnapshot)(parsed);
      (0, import_chunk_6MC7UJFK.applyBackupSnapshotToPc)(snapshot);
      summary = `\u5DF2\u6062\u590D\u5B8C\u6574\u5907\u4EFD\uFF08${snapshot.platform.toUpperCase()} \xB7 ${snapshot.createdAt.slice(0, 10)}\uFF09\uFF1A\u5DF2\u770B ${snapshot.data.viewed.items.length} \u6761\u3001\u672C\u5730\u5173\u6CE8 ${snapshot.data.localFollowing.accounts.length} \u4EBA`;
    } else {
      const result = (0, import_chunk_6MC7UJFK.importAtelierDataInput)(parsed, mode);
      summary = result.res;
    }
    win.reload();
    (0, import_chunk_CMSEFQFQ.notifyAtelierDataChanged)();
    win.updateStatus(summary);
    (0, import_chunk_CMSEFQFQ.showInfoLog)(summary + "\uFF1B\u5DF2\u770B\u72B6\u6001\u53EF\u80FD\u9700\u8981\u5237\u65B0\u9875\u9762\u540E\u5B8C\u5168\u751F\u6548\u3002", "success", 5200);
    return true;
  }
  async function pasteImport(mode) {
    const feedback = (0, import_chunk_CMSEFQFQ.soundTask)(void 0, win.element);
    const text = await (0, import_chunk_AKDU5LI7.atelierPrompt)("\u7C98\u8D34\u7EDF\u4E00\u6570\u636E JSON\uFF0C\u4E5F\u517C\u5BB9\u65E7\u5C4F\u853D/\u5DF2\u770B JSON");
    if (!text) {
      feedback.finish("cancel");
      return;
    }
    try {
      feedback.finish(await importText(text, mode) ? "success" : "cancel");
    } catch (error) {
      void (0, import_chunk_AKDU5LI7.atelierAlert)("\u5BFC\u5165\u5931\u8D25\uFF1A" + String(error));
      feedback.finish("error");
    }
  }
  function fileImport(label, mode) {
    const input = (0, import_chunk_AKDU5LI7.element)("input");
    input.type = "file";
    input.accept = ".txt,.json,application/json,text/plain";
    input.hidden = true;
    input.addEventListener("change", async () => {
      const feedback = (0, import_chunk_CMSEFQFQ.soundTask)("start", win.element);
      const file = input.files?.[0];
      input.value = "";
      if (!file) return;
      try {
        const text = await file.text();
        if (win.element.isConnected) feedback.finish(await importText(text, mode) ? "success" : "cancel");
      } catch (error) {
        void (0, import_chunk_AKDU5LI7.atelierAlert)("\u5BFC\u5165\u5931\u8D25\uFF1A" + String(error));
        feedback.finish("error");
      }
    });
    const wrapper = (0, import_chunk_AKDU5LI7.element)("span");
    wrapper.append((0, import_chunk_AKDU5LI7.button)(label, () => input.click()), input);
    return wrapper;
  }
  window.addEventListener("atelier-sync-applied", () => {
    if (win.current() === "viewed") win.show("viewed");
  }, { signal: win.signal });
  return {
    pages: {
      viewed: {
        draw(content) {
          const snapshot = (0, import_chunk_AKDU5LI7.readViewedStorage)();
          content.append(
            (0, import_chunk_AKDU5LI7.element)("h2", "", "\u5DF2\u770B\u6807\u8BB0"),
            (0, import_chunk_AKDU5LI7.element)("p", "luna-description", "\u7EE7\u7EED\u4F7F\u7528\u89C6\u9891\u5361\u7247\u4E0A\u7684\u5DF2\u770B\u6309\u94AE\u7BA1\u7406\u89C2\u770B\u72B6\u6001\u3002"),
            (0, import_chunk_AKDU5LI7.element)("p", "", "\u5DF2\u4FDD\u5B58 " + snapshot.items.length + " \u6761\u5DF2\u770B\u8BB0\u5F55")
          );
          const list = (0, import_chunk_AKDU5LI7.element)("pre", "luna-viewed-list", snapshot.items.length ? snapshot.items.slice(0, 100).join("\n") : "\u8FD8\u6CA1\u6709\u5DF2\u770B\u8BB0\u5F55\u3002\u6807\u8BB0\u89C6\u9891\u540E\uFF0C\u8BB0\u5F55\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002");
          list.setAttribute("aria-label", "\u5DF2\u770B\u89C6\u9891 ID");
          content.append(list);
          if (snapshot.items.length > 100) content.append((0, import_chunk_AKDU5LI7.element)("p", "luna-hint", "\u6B64\u5904\u9884\u89C8\u524D 100 \u6761\uFF1B\u5BFC\u51FA\u6587\u4EF6\u5305\u542B\u5168\u90E8\u8BB0\u5F55\u3002"));
          content.append(dataGroup("\u6570\u636E\u5907\u4EFD", "\u53EF\u5C06\u5DF2\u770B\u8BB0\u5F55\u4E0B\u8F7D\u5230\u624B\u673A\uFF0C\u6216\u8FDB\u5165\u6570\u636E\u7BA1\u7406\u5BFC\u5165\u5DF2\u6709\u8BB0\u5F55\u3002", [
            (0, import_chunk_AKDU5LI7.button)("\u4E0B\u8F7D\u5DF2\u770B JSON\uFF08\u624B\u673A\u5BFC\u5165\uFF09", downloadViewed),
            (0, import_chunk_AKDU5LI7.button)("\u5BFC\u5165\u5DF2\u770B\u8BB0\u5F55\u2026", () => win.show("data", true)),
            (0, import_chunk_AKDU5LI7.button)("\u5237\u65B0\u8BB0\u5F55", () => win.show("viewed", true))
          ]));
        }
      },
      data: {
        draw(content) {
          content.append((0, import_chunk_AKDU5LI7.element)("h2", "", "\u6570\u636E\u7BA1\u7406"), (0, import_chunk_AKDU5LI7.element)("p", "luna-description", "\u5907\u4EFD\u4F60\u7684\u5DF2\u770B\u8BB0\u5F55\u548C\u5C4F\u853D\u89C4\u5219\uFF0C\u4E5F\u53EF\u5BFC\u5165\u5230\u624B\u673A\u3002"));
          content.append(dataGroup("\u5BFC\u51FA\u4E0E\u624B\u673A\u5BFC\u5165", "\u5BFC\u51FA\u5F53\u524D\u5DF2\u4FDD\u5B58\u7684\u6570\u636E\uFF1B\u4FEE\u6539\u89C4\u5219\u540E\u8BF7\u5148\u4FDD\u5B58\u3002", [
            (0, import_chunk_AKDU5LI7.button)("\u4E0B\u8F7D\u5DF2\u770B JSON\uFF08\u624B\u673A\u5BFC\u5165\uFF09", downloadViewed),
            (0, import_chunk_AKDU5LI7.button)("\u4E0B\u8F7D\u5B8C\u6574\u5FEB\u7167 JSON\uFF08\u542B\u672C\u5730\u5173\u6CE8\u4E0E\u8BBE\u7F6E\uFF09", async () => {
              const snapshot = await (0, import_chunk_6MC7UJFK.buildPcBackupSnapshot)("manual");
              (0, import_chunk_AKDU5LI7.downloadJson)(snapshot, dated("bili-atelier-backup"));
              (0, import_chunk_CMSEFQFQ.showInfoLog)("\u5DF2\u4E0B\u8F7D\u5B8C\u6574\u5FEB\u7167 JSON\uFF08\u542B\u5DF2\u770B\u3001\u5C4F\u853D\u89C4\u5219\u3001\u672C\u5730\u5173\u6CE8\u548C\u754C\u9762\u8BBE\u7F6E\uFF09", "success");
              (0, import_chunk_CMSEFQFQ.sound)("success");
            }),
            (0, import_chunk_AKDU5LI7.button)("\u4E0B\u8F7D\u7EDF\u4E00 JSON\uFF08\u624B\u673A\u5BFC\u5165\uFF09", () => {
              (0, import_chunk_AKDU5LI7.downloadJson)((0, import_chunk_6MC7UJFK.exportAtelierDataPackage)(), dated("bili-atelier-data"));
              (0, import_chunk_CMSEFQFQ.showInfoLog)("\u5DF2\u4E0B\u8F7D\u7EDF\u4E00 JSON\uFF08\u542B\u5DF2\u770B\u548C\u5C4F\u853D\u89C4\u5219\uFF09", "success");
              (0, import_chunk_CMSEFQFQ.sound)("success");
            }),
            (0, import_chunk_AKDU5LI7.button)("\u5BFC\u51FA\u7EDF\u4E00 JSON", async () => {
              const feedback = (0, import_chunk_CMSEFQFQ.soundTask)(void 0, win.element);
              const json = JSON.stringify((0, import_chunk_6MC7UJFK.exportAtelierDataPackage)(), null, 2);
              let copied = false;
              try {
                if (navigator.clipboard?.writeText) {
                  await navigator.clipboard.writeText(json);
                  copied = true;
                }
              } catch {
              }
              await (0, import_chunk_AKDU5LI7.atelierPrompt)(copied ? "\u7EDF\u4E00\u6570\u636E JSON\uFF08\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F\uFF09" : "\u7EDF\u4E00\u6570\u636E JSON\uFF08\u8BF7\u624B\u52A8\u590D\u5236\uFF09", json, true);
              (0, import_chunk_CMSEFQFQ.showInfoLog)("\u5DF2\u5BFC\u51FA\u7EDF\u4E00 JSON", "success");
              feedback.finish("success");
            })
          ]));
          content.append(dataGroup("\u8FFD\u52A0\u5BFC\u5165", "\u5408\u5E76\u5E76\u53BB\u91CD\uFF0C\u4FDD\u7559\u5DF2\u6709\u8BB0\u5F55\u3002\u517C\u5BB9\u65E7\u5C4F\u853D / \u5DF2\u770B JSON\u3002", [
            (0, import_chunk_AKDU5LI7.button)("\u8FFD\u52A0\u5BFC\u5165\u7EDF\u4E00 JSON", () => pasteImport("append")),
            fileImport("\u4ECE\u6587\u4EF6\u8FFD\u52A0\u5BFC\u5165", "append")
          ]));
          content.append(dataGroup("\u8986\u76D6\u5BFC\u5165", "\u66FF\u6362\u5DF2\u770B\u8BB0\u5F55\u53CA\u5BFC\u5165\u6587\u4EF6\u4E2D\u7684\u89C4\u5219\u3002\u64CD\u4F5C\u524D\u4F1A\u518D\u6B21\u786E\u8BA4\u3002", [
            (0, import_chunk_AKDU5LI7.button)("\u8986\u76D6\u5BFC\u5165\u7EDF\u4E00 JSON", () => pasteImport("overwrite")),
            fileImport("\u4ECE\u6587\u4EF6\u8986\u76D6\u5BFC\u5165", "overwrite")
          ]));
        }
      }
    }
  };
}
var import_qrcode2 = (0, import_chunk_CMSEFQFQ.__toESM)(require_browser(), 1);
var QR_LIFETIME_SECONDS = 180;
function openAppAuthDialog() {
  return new Promise((resolve) => {
    (0, import_chunk_CMSEFQFQ.ensureLunaTheme)();
    const before = document.activeElement;
    const dialog = document.createElement("dialog");
    dialog.className = "atelier-dialog xp-window atelier-ip-auth-dialog";
    dialog.setAttribute("data-bili-blocker-ui", "");
    const caption = document.createElement("header");
    caption.className = "xp-caption";
    const heading = document.createElement("h2");
    heading.id = "atelier-ip-auth-title";
    heading.textContent = "\u79FB\u52A8\u7AEF\u5C5E\u5730\u6388\u6743";
    const dismiss = document.createElement("button");
    dismiss.type = "button";
    dismiss.className = "xp-caption-button";
    dismiss.dataset.kind = "close";
    dismiss.setAttribute("aria-label", "\u5173\u95ED");
    dismiss.title = "\u5173\u95ED";
    caption.append(heading, dismiss);
    dialog.setAttribute("aria-labelledby", heading.id);
    const body = document.createElement("div");
    body.className = "atelier-dialog-body atelier-ip-auth-body";
    const intro = document.createElement("p");
    intro.textContent = "\u4F7F\u7528\u624B\u673A\u54D4\u54E9\u54D4\u54E9 App \u626B\u63CF\u4E0B\u65B9\u4E8C\u7EF4\u7801\u786E\u8BA4\u6388\u6743\uFF0C\u4EE5\u83B7\u53D6 UP \u7A7A\u95F4\u4E0E\u7528\u6237\u7684\u5E38\u9A7B IP \u5C5E\u5730\u3002\u51ED\u8BC1\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u672C\u5730\u6C99\u7BB1\uFF0C\u4E0D\u53C2\u4E0E\u5BFC\u51FA\u6216\u4E91\u540C\u6B65\u3002";
    const qrBox = document.createElement("div");
    qrBox.className = "atelier-ip-qr-box";
    const qrImg = document.createElement("img");
    qrImg.className = "atelier-ip-qr-img";
    qrImg.alt = "\u79FB\u52A8\u7AEF\u5C5E\u5730\u6388\u6743\u4E8C\u7EF4\u7801";
    qrImg.width = 164;
    qrImg.height = 164;
    qrImg.hidden = true;
    qrBox.append(qrImg);
    const status2 = document.createElement("p");
    status2.className = "atelier-ip-qr-status";
    status2.setAttribute("role", "status");
    status2.setAttribute("aria-live", "polite");
    body.append(intro, qrBox, status2);
    const actions = document.createElement("div");
    actions.className = "atelier-dialog-actions";
    const refreshBtn = document.createElement("button");
    refreshBtn.type = "button";
    refreshBtn.className = "atelier-control";
    refreshBtn.textContent = "\u5237\u65B0\u4E8C\u7EF4\u7801";
    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "atelier-control";
    cancelBtn.textContent = "\u53D6\u6D88";
    actions.append(refreshBtn, cancelBtn);
    dialog.append(caption, body, actions);
    const cleanupPixels = (0, import_chunk_CMSEFQFQ.observeCrispText)(dialog);
    let settled = false;
    let roundAbort = null;
    let pollTimer = 0;
    const stopRound = () => {
      if (pollTimer) {
        window.clearInterval(pollTimer);
        pollTimer = 0;
      }
      roundAbort?.abort();
      roundAbort = null;
    };
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      stopRound();
      cleanupPixels();
      dialog.remove();
      if (before?.isConnected) before.focus();
      resolve(ok);
    };
    const startRound = async () => {
      stopRound();
      if (settled) return;
      if (!(0, import_chunk_V6NA6H3M.hasAppRequestSupport)()) {
        qrImg.hidden = true;
        status2.textContent = "\u5F53\u524D\u73AF\u5883\u672A\u63D0\u4F9B GM_xmlhttpRequest\uFF0C\u8BF7\u5728 Tampermonkey \u811A\u672C\u73AF\u5883\u4E2D\u6388\u6743\u3002";
        return;
      }
      const controller = new AbortController();
      roundAbort = controller;
      refreshBtn.disabled = true;
      qrImg.hidden = true;
      status2.textContent = "\u6B63\u5728\u83B7\u53D6\u6388\u6743\u4E8C\u7EF4\u7801\u2026";
      try {
        const { authCode, url } = await (0, import_chunk_V6NA6H3M.requestTvQrCode)(controller.signal);
        if (controller.signal.aborted || settled) return;
        const svg = await import_qrcode2.default.toString(url, { type: "svg", width: 164, margin: 1, errorCorrectionLevel: "M" });
        if (controller.signal.aborted || settled) return;
        qrImg.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
        qrImg.hidden = false;
        refreshBtn.disabled = false;
        let left = QR_LIFETIME_SECONDS;
        let polling = false;
        let hint = "\u8BF7\u4F7F\u7528\u624B\u673A\u54D4\u54E9\u54D4\u54E9 App \u626B\u7801";
        status2.textContent = `${hint}\uFF08${left}s\uFF09`;
        pollTimer = window.setInterval(() => {
          if (controller.signal.aborted || settled) return;
          left -= 1;
          if (left <= 0) {
            stopRound();
            status2.textContent = "\u4E8C\u7EF4\u7801\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u70B9\u51FB\u300C\u5237\u65B0\u4E8C\u7EF4\u7801\u300D";
            return;
          }
          status2.textContent = `${hint}\uFF08${left}s\uFF09`;
          if (polling || left % 2 !== 0) return;
          polling = true;
          (0, import_chunk_V6NA6H3M.pollTvQrCode)(authCode, controller.signal).then((res) => {
            polling = false;
            if (controller.signal.aborted || settled) return;
            if (res.done) {
              (0, import_chunk_CMSEFQFQ.sound)("select");
              (0, import_chunk_CMSEFQFQ.showInfoLog)(res.mid ? `\u79FB\u52A8\u7AEF\u5C5E\u5730\u6388\u6743\u6210\u529F\uFF08UID ${res.mid}\uFF09` : "\u79FB\u52A8\u7AEF\u5C5E\u5730\u6388\u6743\u6210\u529F", "success");
              finish(true);
              return;
            }
            if (res.expired) {
              stopRound();
              status2.textContent = res.message || "\u4E8C\u7EF4\u7801\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u70B9\u51FB\u5237\u65B0";
              return;
            }
            hint = res.message || hint;
            status2.textContent = `${hint}\uFF08${left}s\uFF09`;
          }, () => {
            polling = false;
          });
        }, 1e3);
      } catch (error) {
        if (controller.signal.aborted || settled) return;
        refreshBtn.disabled = false;
        status2.textContent = error instanceof Error ? error.message : "\u83B7\u53D6\u6388\u6743\u4E8C\u7EF4\u7801\u5931\u8D25";
      }
    };
    refreshBtn.addEventListener("click", () => {
      (0, import_chunk_CMSEFQFQ.sound)("click");
      void startRound();
    });
    dismiss.addEventListener("click", () => {
      (0, import_chunk_CMSEFQFQ.sound)("click");
      finish(false);
    });
    cancelBtn.addEventListener("click", () => {
      (0, import_chunk_CMSEFQFQ.sound)("click");
      finish(false);
    });
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      finish(false);
    });
    dialog.addEventListener("keydown", (event) => {
      event.stopPropagation();
      if (event.key === "Escape") {
        event.preventDefault();
        finish(false);
      }
    });
    document.body.append(dialog);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    cancelBtn.focus();
    void startRound();
  });
}
var pageSwitchChanged = "atelier-page-switch-changed";
function switchPage(here, luna, remember) {
  const mode = here ? (0, import_chunk_AKDU5LI7.currentPageMode)() : null;
  if (mode) mode.setNative(!luna);
  else remember(luna);
}
function interfacePage(signal) {
  const page = (0, import_chunk_AKDU5LI7.element)("div", "atelier-interface");
  const syncs = [];
  const paint = () => {
    for (const update of syncs) update();
  };
  const sync = () => {
    if (page.isConnected) paint();
  };
  const group = (title, ...rows) => {
    const box = (0, import_chunk_AKDU5LI7.element)("section", "xp-groupbox atelier-interface-group");
    const head = (0, import_chunk_AKDU5LI7.element)("h3", "", typeof title === "string" ? title : title());
    if (typeof title === "function") syncs.push(() => {
      head.textContent = title();
    });
    box.append(head, ...rows);
    return box;
  };
  const check = (text, read, write) => {
    const line = (0, import_chunk_AKDU5LI7.element)("label", "atelier-interface-check");
    const box = (0, import_chunk_AKDU5LI7.element)("input");
    box.type = "checkbox";
    box.addEventListener("change", () => {
      (0, import_chunk_CMSEFQFQ.sound)("select");
      write(box.checked);
      sync();
    });
    const label = (0, import_chunk_AKDU5LI7.element)("span", "", typeof text === "string" ? text : text());
    line.append(box, label);
    syncs.push(() => {
      box.checked = read();
      if (typeof text === "function") label.textContent = text();
    });
    return line;
  };
  const opacity = (name, read, write, enabled) => {
    const line = (0, import_chunk_AKDU5LI7.element)("label", "atelier-interface-slider");
    const range = (0, import_chunk_AKDU5LI7.element)("input"), output = (0, import_chunk_AKDU5LI7.element)("output");
    range.type = "range";
    range.min = "10";
    range.max = "100";
    range.step = "5";
    range.setAttribute("aria-label", name);
    range.addEventListener("input", () => {
      output.value = range.value + "%";
      write(Number(range.value) / 100);
    });
    range.addEventListener("change", () => (0, import_chunk_CMSEFQFQ.sound)("select"));
    line.append((0, import_chunk_AKDU5LI7.element)("span", "", "\u4E0D\u900F\u660E\u5EA6(O):"), range, output);
    syncs.push(() => {
      range.value = String(Math.round(read() * 100));
      output.value = range.value + "%";
      range.disabled = !enabled();
      line.toggleAttribute("data-disabled", range.disabled);
    });
    return line;
  };
  const skinLabel = () => ((0, import_chunk_CMSEFQFQ.activeSkinDriver)()?.id ?? (0, import_chunk_CMSEFQFQ.readUiPreferences)().skin) === "aero" ? "Aero" : "Luna";
  const feedWho = (0, import_chunk_P7N64TNL.localFeedIdentity)() === "guest" ? "\u672A\u767B\u5F55\u65F6" : "\u5F53\u524D\u8D26\u53F7";
  const fontRow = (0, import_chunk_AKDU5LI7.element)("label", "atelier-appearance-row"), font = (0, import_chunk_AKDU5LI7.element)("select");
  font.append(new Option("\u50CF\u7D20\u5B57\u4F53\uFF08XP \u5B8B\u4F53\uFF09", "pixel"), new Option("\u539F\u751F\u5B57\u4F53", "native"));
  font.addEventListener("change", () => {
    (0, import_chunk_CMSEFQFQ.sound)("select");
    (0, import_chunk_CMSEFQFQ.saveInterfacePrefs)({ danmakuFont: font.value === "native" ? "native" : "pixel" });
  });
  fontRow.append((0, import_chunk_AKDU5LI7.element)("span", "", "\u5F39\u5E55\u5B57\u4F53"), font);
  syncs.push(() => {
    font.value = (0, import_chunk_CMSEFQFQ.readInterfacePrefs)().danmakuFont;
  });
  const launcherRow = (0, import_chunk_AKDU5LI7.element)("div", "atelier-interface-action");
  launcherRow.append(
    (0, import_chunk_AKDU5LI7.button)("\u91CD\u7F6E\u7535\u89C6\u5165\u53E3\u4F4D\u7F6E", () => {
      (0, import_chunk_CMSEFQFQ.saveLauncherPos)(import_chunk_CMSEFQFQ.defaultLauncherPos);
      window.dispatchEvent(new Event("atelier-reset-launcher"));
    }),
    (0, import_chunk_AKDU5LI7.element)("span", "luna-hint", "\u5C06\u5F53\u524D\u4E3B\u9898\u4E0B\u7684\u60AC\u6D6E\u7535\u89C6\u6309\u94AE\u6062\u590D\u5230\u53F3\u4FA7\u9ED8\u8BA4\u4F4D\u7F6E\u3002")
  );
  const authRow = (0, import_chunk_AKDU5LI7.element)("div", "atelier-ip-auth");
  const authStatus = (0, import_chunk_AKDU5LI7.element)("span", "atelier-ip-auth-status");
  const authActions = (0, import_chunk_AKDU5LI7.element)("div", "atelier-ip-auth-actions");
  const authBtn = (0, import_chunk_AKDU5LI7.button)("\u626B\u7801\u6388\u6743\u2026", () => {
    void openAppAuthDialog().then(() => sync());
  }, "atelier-control");
  const clearBtn = (0, import_chunk_AKDU5LI7.button)("\u6E05\u9664\u6388\u6743", () => {
    void (0, import_chunk_AKDU5LI7.atelierConfirm)("\u786E\u5B9A\u6E05\u9664\u5F53\u524D\u6D4F\u89C8\u5668\u4FDD\u5B58\u7684\u79FB\u52A8\u7AEF\u5C5E\u5730\u6388\u6743\u5417\uFF1F", "\u6E05\u9664\u5C5E\u5730\u6388\u6743").then((ok) => {
      if (ok) {
        (0, import_chunk_V6NA6H3M.clearAppAuth)();
        sync();
      }
    });
  }, "atelier-control");
  authActions.append(authBtn, clearBtn);
  authRow.append(authStatus, authActions);
  syncs.push(() => {
    const auth = (0, import_chunk_V6NA6H3M.readAppAuth)();
    authStatus.textContent = auth.status === "active" ? `\u79FB\u52A8\u7AEF\u5C5E\u5730\u6388\u6743\uFF1A\u5DF2\u6388\u6743${auth.mid ? `\uFF08UID ${auth.mid}\uFF09` : ""}` : auth.status === "expired" ? "\u79FB\u52A8\u7AEF\u5C5E\u5730\u6388\u6743\uFF1A\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u626B\u7801" : "\u79FB\u52A8\u7AEF\u5C5E\u5730\u6388\u6743\uFF1A\u672A\u6388\u6743\uFF08\u4EC5\u663E\u793A\u8BC4\u8BBA\u4E0E\u89C6\u9891\u53D1\u5E03\u5C5E\u5730\uFF09";
    authBtn.textContent = auth.status === "none" ? "\u626B\u7801\u6388\u6743\u2026" : "\u91CD\u65B0\u626B\u7801\u2026";
    clearBtn.hidden = auth.status === "none";
    const ipOn = (0, import_chunk_CMSEFQFQ.readInterfacePrefs)().ipLocation;
    authRow.toggleAttribute("data-disabled", !ipOn);
    authBtn.disabled = !ipOn;
  });
  const grid = (0, import_chunk_AKDU5LI7.element)("div", "atelier-interface-grid");
  const leftCol = (0, import_chunk_AKDU5LI7.element)("div", "atelier-interface-col");
  const rightCol = (0, import_chunk_AKDU5LI7.element)("div", "atelier-interface-col");
  leftCol.append(
    group(
      () => `${skinLabel()} \u9875\u9762`,
      check(() => `\u89C6\u9891\u64AD\u653E\u9875\u4F7F\u7528 ${skinLabel()} \u754C\u9762`, import_chunk_VIAU2V6H.videoLunaEnabled, (on) => switchPage((0, import_chunk_VIAU2V6H.isLunaVideoLocation)(), on, import_chunk_VIAU2V6H.setVideoLunaEnabled)),
      check(() => `\u89C2\u770B\u5386\u53F2\u4F7F\u7528 ${skinLabel()} \u754C\u9762`, import_chunk_4KZSGRNI.historyLunaEnabled, (on) => switchPage((0, import_chunk_4KZSGRNI.isHistoryLocation)(), on, import_chunk_4KZSGRNI.setHistoryLunaEnabled)),
      check(() => `UP \u7A7A\u95F4\u4F7F\u7528 ${skinLabel()} \u754C\u9762`, import_chunk_3UHBYUZL.spaceLunaEnabled, (on) => switchPage(!!(0, import_chunk_3UHBYUZL.spaceRoute)(), on, import_chunk_3UHBYUZL.setSpaceLunaEnabled)),
      check(() => `\u52A8\u6001\u9875\u4F7F\u7528 ${skinLabel()} \u754C\u9762\uFF08${feedWho}\uFF09`, import_chunk_P7N64TNL.localFeedLuna, (on) => switchPage(location.hostname === "t.bilibili.com", on, import_chunk_P7N64TNL.setLocalFeedLuna)),
      (0, import_chunk_AKDU5LI7.element)("p", "luna-hint", "\u5173\u95ED\u540E\u663E\u793A B \u7AD9\u539F\u6765\u7684\u9875\u9762\u3002\u6B63\u5728\u770B\u7684\u5C31\u662F\u8FD9\u4E2A\u9875\u9762\u65F6\uFF0C\u4F1A\u50CF\u7535\u89C6\u83DC\u5355\u7684\u300C\u539F\u751F\u9875\u9762\u300D\u4E00\u6837\u5237\u65B0\u3002")
    ),
    group(
      "\u9876\u680F\u4E0E\u60AC\u6D6E\u5165\u53E3",
      check("\u6298\u53E0\u9876\u680F\u540E\uFF0C\u5728\u53F3\u680F\u9876\u90E8\u663E\u793A\u7D27\u51D1\u5DE5\u5177\u680F\uFF08\u64AD\u653E\u9875\u3001\u52A8\u6001\u9875\u548C UP \u7A7A\u95F4\uFF09", () => (0, import_chunk_CMSEFQFQ.readInterfacePrefs)().compactBar, (on) => (0, import_chunk_CMSEFQFQ.saveInterfacePrefs)({ compactBar: on })),
      launcherRow
    ),
    group(
      "\u5DF2\u770B",
      check("\u5DF2\u770B\u89C6\u9891\u7684\u5C01\u9762\u53D8\u6DE1", () => (0, import_chunk_CMSEFQFQ.readInterfacePrefs)().viewedDim, (on) => (0, import_chunk_CMSEFQFQ.saveInterfacePrefs)({ viewedDim: on })),
      opacity("\u5DF2\u770B\u5C01\u9762\u4E0D\u900F\u660E\u5EA6", () => (0, import_chunk_CMSEFQFQ.readInterfacePrefs)().viewedOpacity, (share) => (0, import_chunk_CMSEFQFQ.saveInterfacePrefs)({ viewedOpacity: share }), () => (0, import_chunk_CMSEFQFQ.readInterfacePrefs)().viewedDim)
    )
  );
  rightCol.append(
    group(
      "\u89C6\u9891\u64AD\u653E",
      fontRow,
      check("\u8FDB\u5165\u89C6\u9891\u65F6\u663E\u793A\u5C01\u9762\uFF08\u6307\u5411\u753B\u9762\u65F6\u663E\u793A\u9996\u5E27\uFF0C\u5F00\u59CB\u64AD\u653E\u540E\u4E0D\u518D\u663E\u793A\uFF09", import_chunk_VIAU2V6H.videoCoverEnabled, import_chunk_VIAU2V6H.setVideoCoverEnabled),
      check("\u60AC\u505C\u8FDB\u5EA6\u6761\u663E\u793A\u7F29\u7565\u56FE\uFF08\u548C\u64AD\u653E\u5668\u72B6\u6001\u680F\u300C\u663E\u793A\u300D\u83DC\u5355\u91CC\u662F\u540C\u4E00\u4E2A\u8BBE\u7F6E\uFF09", import_chunk_VIAU2V6H.seekPreviewShown, import_chunk_VIAU2V6H.setSeekPreviewShown),
      check("\u663E\u793A\u9AD8\u80FD\u8FDB\u5EA6\u6761\uFF08\u548C\u64AD\u653E\u5668\u72B6\u6001\u680F\u300C\u663E\u793A\u300D\u83DC\u5355\u91CC\u662F\u540C\u4E00\u4E2A\u8BBE\u7F6E\uFF09", import_chunk_VIAU2V6H.pbpShown, import_chunk_VIAU2V6H.setPbpShown),
      opacity("\u9AD8\u80FD\u8FDB\u5EA6\u6761\u4E0D\u900F\u660E\u5EA6", () => (0, import_chunk_CMSEFQFQ.readInterfacePrefs)().pbpOpacity, (share) => (0, import_chunk_CMSEFQFQ.saveInterfacePrefs)({ pbpOpacity: share }), import_chunk_VIAU2V6H.pbpShown)
    ),
    group(
      "\u8BC4\u8BBA\u4E0E\u52A8\u6001",
      check("\u60AC\u505C\u5934\u50CF\u548C\u540D\u5B57\u65F6\u663E\u793A\u7528\u6237\u5361\u7247", () => (0, import_chunk_CMSEFQFQ.readInterfacePrefs)().userCard, (on) => (0, import_chunk_CMSEFQFQ.saveInterfacePrefs)({ userCard: on })),
      check("\u8BC4\u8BBA\u533A\u548C\u52A8\u6001\u7684\u56FE\u7247\u5728\u9875\u5185\u6253\u5F00\uFF08\u5173\u95ED\u540E\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\uFF09", () => (0, import_chunk_CMSEFQFQ.readInterfacePrefs)().pictureWindow, (on) => (0, import_chunk_CMSEFQFQ.saveInterfacePrefs)({ pictureWindow: on })),
      check("\u56DE\u590D\u6570\u540E\u663E\u793A\u672C\u5730\u9690\u85CF\u6570\uFF08\u5DF2\u52A0\u8F7D\u7684\u8BC4\u8BBA\u4E2D\u88AB\u672C\u5730\u9ED1\u540D\u5355\u9690\u85CF\u4E86\u51E0\u6761\uFF09", () => (0, import_chunk_CMSEFQFQ.readUiPreferences)().hiddenCount, (on) => (0, import_chunk_CMSEFQFQ.saveUiPreferences)({ hiddenCount: on }))
    ),
    group(
      "IP \u5C5E\u5730",
      check("\u663E\u793A IP \u5C5E\u5730\uFF08\u8BC4\u8BBA\u533A\u3001\u64AD\u653E\u9875\u3001UP \u7A7A\u95F4\u4E0E\u7528\u6237\u5361\u7247\uFF1BB \u7AD9\u539F\u6765\u7684\u8BC4\u8BBA\u533A\u8981\u5237\u65B0\u540E\u751F\u6548\uFF09", () => (0, import_chunk_CMSEFQFQ.readInterfacePrefs)().ipLocation, (on) => (0, import_chunk_CMSEFQFQ.saveInterfacePrefs)({ ipLocation: on })),
      authRow,
      (0, import_chunk_AKDU5LI7.element)("p", "luna-hint", "\u626B\u7801\u6388\u6743\u540E\u53EF\u8BFB\u53D6 UP \u7A7A\u95F4\u4E0E\u7528\u6237\u7684\u5E38\u9A7B\u5C5E\u5730\uFF08\u6309 UID \u7F13\u5B58 30 \u5206\u949F\uFF09\uFF1B\u5173\u95ED\u5F00\u5173\u65F6\u505C\u53D1\u5168\u90E8\u5C5E\u5730\u8BF7\u6C42\u3002")
    )
  );
  grid.append(leftCol, rightCol);
  page.append(
    (0, import_chunk_AKDU5LI7.element)("h2", "", "\u754C\u9762"),
    grid,
    (0, import_chunk_AKDU5LI7.element)("p", "luna-hint", "\u8FD9\u4E9B\u8BBE\u7F6E\u53EA\u4FDD\u5B58\u5728\u8FD9\u53F0\u6D4F\u89C8\u5668\u91CC\uFF0C\u4E0D\u53C2\u4E0E\u540C\u6B65\uFF1B\u9664\u4E86 B \u7AD9\u539F\u6765\u8BC4\u8BBA\u533A\u7684 IP \u5C5E\u5730\uFF0C\u6539\u52A8\u5728\u5DF2\u6253\u5F00\u7684\u9875\u9762\u4E0A\u7ACB\u5373\u751F\u6548\u3002")
  );
  paint();
  for (const key of [import_chunk_VIAU2V6H.videoLunaKey, import_chunk_4KZSGRNI.historyLunaKey, import_chunk_3UHBYUZL.spaceLunaKey, (0, import_chunk_P7N64TNL.localFeedPrefsKey)()]) (0, import_chunk_CMSEFQFQ.relayRemoteChanges)(key, pageSwitchChanged);
  (0, import_chunk_CMSEFQFQ.relayRemoteChanges)(import_chunk_VIAU2V6H.seekPreviewKey, import_chunk_VIAU2V6H.seekPreviewChanged);
  for (const event of [import_chunk_CMSEFQFQ.interfaceChanged, import_chunk_CMSEFQFQ.appearanceChanged, import_chunk_CMSEFQFQ.skinDriverChanged, import_chunk_VIAU2V6H.pbpShownChanged, import_chunk_VIAU2V6H.seekPreviewChanged, import_chunk_VIAU2V6H.videoCoverChanged, import_chunk_AKDU5LI7.pageModeChanged, pageSwitchChanged, import_chunk_V6NA6H3M.appAuthChanged]) window.addEventListener(event, sync, { signal });
  return page;
}
function interfacePages(win) {
  let drawn = null;
  const drop = () => {
    drawn?.abort();
    drawn = null;
  };
  win.signal.addEventListener("abort", drop);
  return {
    pages: { interface: { draw: (content) => {
      drop();
      drawn = new AbortController();
      content.append(interfacePage(drawn.signal));
    } } },
    dispose: drop
  };
}
var started = false;
function startAtelierWindow() {
  if (started) return;
  started = true;
  for (const factory of [followingPages, dataPages, blockerPages, syncPages, appearancePages, interfacePages, soundPages, castPages]) registerAtelierPages(factory);
  (0, import_chunk_CMSEFQFQ.registerAtelierNavigation)({ open: openAtelierWindow, toggle: toggleAtelierWindow });
}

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
