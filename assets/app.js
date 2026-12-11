(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var fmt = function (n) { return Number(n).toLocaleString('zh-TW'); };
  var round1 = function (n) { return Math.round(n * 10) / 10; };
  var MAX_COMPARE = 3;
  var TIER_STEP = 2;

  function months(a, b) {
    if (a.length === 4) a += '-06';
    var x = a.split('-').map(Number), y = b.split('-').map(Number);
    return (y[0] - x[0]) * 12 + (y[1] - x[1]);
  }
  function launchText(l) { return l.length === 4 ? l + ' 年' : l.replace('-', ' 年 ') + ' 月'; }
  function coreText(c) { return c.cores + ' 核 ' + c.threads + ' 緒' + (c.coresNote ? '（' + c.coresNote + '）' : ''); }
  function priceText(c) { return c.price ? 'NT$' + fmt(c.price) : '暫無報價'; }
  function val(c, k) { return c[k] === null || c[k] === undefined ? '—' : Math.round(c[k]); }
  var CLS_TEXT = { hx: '電競・工作站', h: '效能筆電', thin: '輕薄筆電' };

  /* =========================================================
     兩種裝置的設定：桌上型、筆電
     ========================================================= */
  function desktopGen(c) {
    var n = c.name;
    if (c.brand === 'Intel') {
      if (/Plus/.test(n)) return 'u2p';
      if (/Ultra/.test(n)) return 'u2';
      var g = (n.match(/-(\d\d)\d{3}/) || [])[1];
      return 'i' + (g || '12');
    }
    if (/ 9\d{3}/.test(n)) return 'r9000';
    if (/ [78]\d{3}/.test(n)) return 'r7000';
    if (/ 5\d{3}/.test(n)) return 'r5000';
    return 'r3000';
  }

  var DEVICES = {
    desktop: {
      label: '桌上型',
      data: CPUS,
      sources: window.SOURCES || [],
      lead: 'Intel、AMD 桌上型處理器效能天梯。左邊 Intel、右邊 AMD，同一列代表效能相近；也可以切換成排行榜看詳細規格。',
      searchPh: '搜尋型號，例如 9800X3D、14600K',
      brands: ['Intel', 'AMD'],
      hasPrice: true,
      filterAll: '所有腳位',
      filterOptions: [['AM5', 'AMD AM5'], ['AM4', 'AMD AM4'], ['LGA1851', 'Intel LGA1851'], ['LGA1700', 'Intel LGA1700'], ['LGA1200', 'Intel LGA1200']],
      filterKey: function (c) { return c.socket; },
      modes: {
        game:  { label: '遊戲效能',   short: '遊戲',   desc: '依 1080p 高畫質遊戲平均幀數排名，最快 = 100。' },
        multi: { label: '多核心效能', short: '多核心', desc: '依影片轉檔、3D 算圖等全核心工作排名，最快 = 100。' },
        value: { label: 'CP 值',      short: 'CP 值',  desc: '綜合效能（遊戲 60%＋多核心 40%）÷ 原價屋售價，最划算 = 100。暫無台灣報價的型號不列入。' }
      },
      gen: desktopGen,
      short: function (c) { return c.name.replace('Core Ultra ', 'U').replace(' Plus', '+').replace('Core ', '').replace(/^Ryzen \d /, ''); },
      cols: {
        wide: {
          left: [{ head: 'Intel', label: '11 代', of: ['i11'] }, { head: 'Intel', label: '12 代', of: ['i12'] }, { head: 'Intel', label: '13 代', of: ['i13'] },
                 { head: 'Intel', label: '14 代', of: ['i14'] }, { head: 'Intel', label: 'Ultra 200S', of: ['u2'] }, { head: 'Intel', label: 'Ultra 200S Plus', of: ['u2p'] }],
          right: [{ head: 'AMD', label: 'Ryzen 9000', of: ['r9000'] }, { head: 'AMD', label: 'Ryzen 7000／8000', of: ['r7000'] },
                  { head: 'AMD', label: 'Ryzen 5000', of: ['r5000'] }, { head: 'AMD', label: 'Ryzen 3000／2000', of: ['r3000'] }]
        },
        mid: {
          left: [{ head: 'Intel', label: '11／12 代', of: ['i11', 'i12'] }, { head: 'Intel', label: '13／14 代', of: ['i13', 'i14'] }, { head: 'Intel', label: 'Ultra 200S', of: ['u2', 'u2p'] }],
          right: [{ head: 'AMD', label: 'Ryzen 9000', of: ['r9000'] }, { head: 'AMD', label: 'Ryzen 7000／8000', of: ['r7000'] }, { head: 'AMD', label: 'Ryzen 5000／3000', of: ['r5000', 'r3000'] }]
        },
        compact: {
          left: [{ head: 'Intel', label: '', brands: ['Intel'] }],
          right: [{ head: 'AMD', label: '', brands: ['AMD'] }]
        }
      },
      sub: function (c) { return c.cores + ' 核 ' + c.threads + ' 緒 · ' + c.socket + ' · <span class="num">' + priceText(c) + '</span>'; },
      specs: function (c) {
        return [
          ['核心／執行緒', coreText(c)],
          ['最高時脈', c.boost.toFixed(1) + ' GHz'],
          ['TDP', c.tdp + ' W'],
          ['腳位', c.socket],
          ['記憶體', c.mem],
          ['內建顯示', c.igpu ? '有' : '無'],
          ['上市時間', launchText(c.launch)],
          ['參考價', priceText(c) + (c.priceNote ? '・' + c.priceNote : '')],
          ['分數來源', c.est ? '推估（從其他評測換算）' : 'TechPowerUp 基準評測']
        ];
      },
      uses: function (c) {
        var u = [];
        if (c.game >= 90) u.push('2K／4K 高刷新率電競，搭配頂級顯示卡');
        else if (c.game >= 80) u.push('1080p／2K 高刷新率電競');
        else if (c.game >= 60) u.push('1080p 主流遊戲');
        else u.push('文書、上網、輕度遊戲');
        if (c.multi >= 85) u.push('4K 剪片、3D 算圖、多工直播');
        else if (c.multi >= 55) u.push('1080p 剪片、邊玩邊直播');
        if (!c.igpu) u.push('<span class="warn">沒有內建顯示，一定要搭配獨立顯示卡</span>');
        if (c.variants) u.push(c.variants + ' 效能相同，但沒有內建顯示（通常比較便宜）');
        return u;
      },
      extraTitle: '平台搭配',
      extra: function (c) {
        var p = {
          AM5: 'AM5 主機板（B650／B850／X870 等），只支援 DDR5。AMD 承諾延續支援，日後較好升級。',
          AM4: 'AM4 主機板（B550 等），使用 DDR4，整體平台最便宜，但已無新 CPU 可升級。',
          LGA1851: 'LGA1851 主機板（B860／Z890 等），只支援 DDR5。',
          LGA1700: 'LGA1700 主機板（B760／Z790 等），依主機板型號使用 DDR4 或 DDR5，買前要確認。',
          LGA1200: 'LGA1200 主機板（B560／Z590 等），使用 DDR4，平台已停產，適合舊機升級參考。'
        };
        return p[c.socket] || c.socket;
      },
      compareRows: [
        ['遊戲效能', 'game', 'max'],
        ['多核心效能', 'multi', 'max'],
        ['CP 值', 'value', 'max'],
        ['核心／執行緒', coreText],
        ['最高時脈', function (c) { return c.boost.toFixed(1) + ' GHz'; }, 'max', 'boost'],
        ['TDP', function (c) { return c.tdp + ' W'; }],
        ['腳位', function (c) { return c.socket; }],
        ['記憶體', function (c) { return c.mem; }],
        ['內建顯示', function (c) { return c.igpu ? '有' : '無'; }],
        ['參考價', priceText, 'min', 'price']
      ]
    },

    laptop: {
      label: '筆電',
      data: window.LAPTOP_CPUS || [],
      sources: window.LAPTOP_SOURCES || [],
      lead: 'Intel、AMD、Apple、高通筆電處理器效能天梯。左邊 Intel，右邊 AMD、Apple M 與 Snapdragon，同一列代表效能相近。',
      searchPh: '搜尋型號，例如 HX 370、14900HX、M4',
      brands: ['Intel', 'AMD', 'Apple', 'Qualcomm'],
      brandLabel: { Qualcomm: '高通' },
      hasPrice: false,
      filterAll: '所有類型',
      filterOptions: [['hx', '電競・工作站（HX）'], ['h', '效能筆電（H／HS）'], ['thin', '輕薄筆電（U／V 等）']],
      filterKey: function (c) { return c.cls; },
      modes: {
        single: { label: '單核心效能', short: '單核心', desc: 'Geekbench 6 單核心分數，影響日常操作、網頁和遊戲的反應速度，最高 = 100。' },
        multi:  { label: '多核心效能', short: '多核心', desc: 'Geekbench 6 多核心分數，影響剪片、算圖、程式編譯等重度工作，最高 = 100。' }
      },
      gen: function (c) { return c.gen; },
      short: function (c) { return c.short; },
      cols: {
        wide: {
          left: [{ head: 'Intel', label: '12／13 代', of: ['i12', 'i13'] }, { head: 'Intel', label: '14 代／Core U', of: ['i14'] },
                 { head: 'Intel', label: 'Ultra 100', of: ['u1'] }, { head: 'Intel', label: 'Ultra 200', of: ['u2'] }, { head: 'Intel', label: 'Ultra 300', of: ['u3'] }],
          right: [{ head: 'AMD', label: 'Ryzen AI 400', of: ['r4'] }, { head: 'AMD', label: 'AI 300／Max／9000HX', of: ['r9'] },
                  { head: 'AMD', label: 'Ryzen 7000／8000', of: ['r7', 'r8'] }, { head: 'Apple', label: 'M 系列', of: ['m'] }, { head: 'Qualcomm', label: 'Snapdragon X', of: ['sd'] }]
        },
        mid: {
          left: [{ head: 'Intel', label: 'Core i／Core U', of: ['i12', 'i13', 'i14'] }, { head: 'Intel', label: 'Core Ultra', of: ['u1', 'u2', 'u3'] }],
          right: [{ head: 'AMD', label: 'Ryzen AI', of: ['r4', 'r9'] }, { head: 'AMD', label: 'Ryzen 7000／8000', of: ['r7', 'r8'] },
                  { head: 'Apple', label: 'M 系列', of: ['m'] }, { head: 'Qualcomm', label: 'Snapdragon', of: ['sd'] }]
        },
        compact: {
          left: [{ head: 'Intel', label: '', brands: ['Intel'] }],
          right: [{ head: 'AMD／Apple／高通', label: '', brands: ['AMD', 'Apple', 'Qualcomm'] }]
        }
      },
      sub: function (c) { return c.cores + ' 核 ' + c.threads + ' 緒 · ' + c.series + ' · ' + launchText(c.launch); },
      specs: function (c) {
        return [
          ['核心／執行緒', coreText(c)],
          ['最高時脈', c.boost.toFixed(1) + ' GHz'],
          ['基礎功耗', c.tdp ? c.tdp + ' W' : '未公布'],
          ['架構', c.series],
          ['類型', CLS_TEXT[c.cls]],
          ['發表年份', launchText(c.launch)],
          ['Geekbench 6 單核', fmt(c.gs)],
          ['Geekbench 6 多核', fmt(c.gm)]
        ];
      },
      uses: function (c) {
        var u = [];
        if (c.cls === 'hx') u.push('電競筆電、行動工作站（通常較重，插電才能全速）');
        else if (c.cls === 'h') u.push('效能筆電，兼顧遊戲、剪輯與攜帶');
        else u.push('輕薄筆電，重視續航與攜帶');
        if (c.multi >= 75) u.push('4K 剪片、3D 算圖、大型程式編譯');
        else if (c.multi >= 50) u.push('1080p 剪片、程式開發、多工');
        else u.push('文書、上網、影音、線上會議');
        if (c.single >= 85) u.push('單核心很強，日常操作和遊戲反應快');
        if (c.brand === 'Apple') u.push('<span class="warn">只能用 macOS，很多 Windows 遊戲無法執行</span>');
        if (c.brand === 'Qualcomm') u.push('<span class="warn">ARM 架構 Windows，部分舊軟體與遊戲需轉譯或無法執行</span>');
        return u;
      },
      extraTitle: '小提醒',
      extra: function () { return '同一顆筆電 CPU 放在不同筆電裡，功耗設定與散熱不同，實際效能可能差 10～20%。挑筆電時也要看評測裡的實測表現。'; },
      compareRows: [
        ['單核心效能', 'single', 'max'],
        ['多核心效能', 'multi', 'max'],
        ['核心／執行緒', coreText],
        ['最高時脈', function (c) { return c.boost.toFixed(1) + ' GHz'; }, 'max', 'boost'],
        ['基礎功耗', function (c) { return c.tdp ? c.tdp + ' W' : '未公布'; }],
        ['架構', function (c) { return c.series; }],
        ['類型', function (c) { return CLS_TEXT[c.cls]; }],
        ['發表年份', function (c) { return launchText(c.launch); }]
      ]
    }
  };

  /* ---------- 衍生資料 ---------- */
  (function prepDesktop() {
    var d = DEVICES.desktop.data;
    var raw = d.map(function (c) { return c.price ? (c.game * 0.6 + c.multi * 0.4) / c.price : null; });
    var maxRaw = Math.max.apply(null, raw.filter(function (v) { return v !== null; }));
    d.forEach(function (c, i) { c.value = raw[i] === null ? null : Math.round(raw[i] / maxRaw * 100); });
  })();
  (function prepLaptop() {
    var d = DEVICES.laptop.data;
    if (!d.length) return;
    var ms = Math.max.apply(null, d.map(function (c) { return c.gs; }));
    var mm = Math.max.apply(null, d.map(function (c) { return c.gm; }));
    d.forEach(function (c) { c.single = round1(c.gs / ms * 100); c.multi = round1(c.gm / mm * 100); });
  })();

  Object.keys(DEVICES).forEach(function (key) {
    var dev = DEVICES[key];
    dev.rank = {};
    dev.byId = {};
    Object.keys(dev.modes).forEach(function (m) {
      dev.rank[m] = {};
      dev.data.filter(function (c) { return c[m] !== null && c[m] !== undefined; })
        .sort(function (a, b) { return b[m] - a[m] || (a.price || 1e9) - (b.price || 1e9); })
        .forEach(function (c, i) { dev.rank[m][c.id] = i + 1; });
    });
    dev.data.forEach(function (c) {
      dev.byId[c.id] = c;
      c.isValue = !!(dev.rank.value && dev.rank.value[c.id] && dev.rank.value[c.id] <= 3);
      c.isNew = months(c.launch, DATA_UPDATED.slice(0, 7)) <= 12;
    });
  });

  /* ---------- 狀態 ---------- */
  function load(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var state = {
    device: DEVICES[load('cpuDevice', 'desktop')] ? load('cpuDevice', 'desktop') : 'desktop',
    view: load('cpuView', 'tier'),
    q: '', brand: 'all', filter: 'all', price: 0, mode: null, open: {},
    cmpBy: { desktop: [], laptop: [] }
  };
  function D() { return DEVICES[state.device]; }
  function cmp() { return state.cmpBy[state.device]; }
  function modes() { return D().modes; }
  if (!state.mode) state.mode = Object.keys(modes())[0];

  function norm(s) { return String(s).toLowerCase().replace(/[\s\-_+]/g, ''); }

  function list() {
    var dev = D(), m = state.mode, q = norm(state.q);
    return dev.data.filter(function (c) {
      if (state.brand !== 'all' && c.brand !== state.brand) return false;
      if (state.filter !== 'all' && dev.filterKey(c) !== state.filter) return false;
      if (dev.hasPrice && state.price && (!c.price || c.price > state.price)) return false;
      if (c[m] === null || c[m] === undefined) return false;
      if (q && norm(c.brand + c.name + (c.short || '') + (c.variants || '')).indexOf(q) < 0) return false;
      return true;
    }).sort(function (a, b) { return dev.rank[m][a.id] - dev.rank[m][b.id]; });
  }

  function tagsHtml(c) {
    var t = '';
    if (c.isValue) t += '<span class="tag value">CP 值之選</span>';
    if (c.isNew) t += '<span class="tag new">近一年新品</span>';
    if (c.est) t += '<span class="tag est" title="從其他評測換算，可能有幾 % 誤差">推估</span>';
    return t;
  }
  function brandName(b) { var l = D().brandLabel; return (l && l[b]) || b; }

  /* ---------- 排行榜 ---------- */
  function rowHtml(c) {
    var dev = D(), m = state.mode;
    var open = !!state.open[c.id];
    var checked = cmp().indexOf(c.id) >= 0;
    var tags = tagsHtml(c);
    var rank = dev.rank[m][c.id];
    var html =
      '<article class="cpu ' + c.brand.toLowerCase() + (rank <= 3 ? ' r' + rank : '') + (open ? ' is-open' : '') + (checked ? ' is-checked' : '') + '" data-id="' + c.id + '">' +
        '<div class="row">' +
          '<span class="rank">' + rank + '</span>' +
          '<button type="button" class="name-btn" aria-expanded="' + open + '" aria-controls="d-' + c.id + '">' +
            '<span class="name"><span class="bname">' + c.brand + '</span>' + c.name + (c.variants ? '<span class="variant"> / ' + c.variants + '</span>' : '') + '<span class="chev" aria-hidden="true">▶</span></span>' +
            '<span class="sub">' + dev.sub(c) + '</span>' +
            (tags ? '<span class="tags">' + tags + '</span>' : '') +
          '</button>' +
          '<div class="bar" aria-hidden="true"><span style="width:' + c[m] + '%"></span></div>' +
          '<span class="score" aria-label="' + modes()[m].label + ' ' + val(c, m) + ' 分">' + val(c, m) + '</span>' +
          '<label class="cmp"><input type="checkbox" data-cmp="' + c.id + '"' + (checked ? ' checked' : '') + '>比較</label>' +
        '</div>';
    if (open) html += detailHtml(c);
    return html + '</article>';
  }

  function detailHtml(c) {
    var dev = D();
    var meters = Object.keys(dev.modes).map(function (k) {
      return '<div class="meter"><span>' + dev.modes[k].short + '</span>' +
        '<div class="bar"><span style="width:' + (c[k] || 0) + '%"></span></div>' +
        '<b>' + val(c, k) + (dev.rank[k][c.id] ? ' <small>#' + dev.rank[k][c.id] + '</small>' : '') + '</b></div>';
    }).join('');
    var spec = dev.specs(c).map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>'; }).join('');
    return '<div class="detail" id="d-' + c.id + '">' +
      '<div><h4>規格</h4><dl class="specs">' + spec + '</dl></div>' +
      '<div style="display:grid;gap:16px">' +
        '<div><h4>分數與名次</h4><div class="meters">' + meters + '</div></div>' +
        '<div><h4>適合用途</h4><ul class="uses"><li>' + dev.uses(c).join('</li><li>') + '</li></ul></div>' +
        '<div><h4>' + dev.extraTitle + '</h4><p class="plat">' + dev.extra(c) + '</p></div>' +
      '</div>' +
    '</div>';
  }

  /* ---------- 天梯圖 ---------- */
  function layoutOf() { var w = window.innerWidth; return w < 720 ? 'compact' : (w < 1400 ? 'mid' : 'wide'); }

  function chipHtml(c, matched) {
    var dev = D(), m = state.mode;
    var on = cmp().indexOf(c.id) >= 0;
    var title = c.brand + ' ' + c.name + (c.variants ? ' / ' + c.variants : '') + '｜' + modes()[m].label + ' ' + val(c, m) +
      (c.est ? '（推估）' : '') + (dev.hasPrice ? '｜' + priceText(c) : '') + '｜點一下加入比較';
    return '<button type="button" class="chip ' + c.brand.toLowerCase() + (matched ? '' : ' dim') + (on ? ' on' : '') +
      '" data-chip="' + c.id + '" title="' + title + '" aria-pressed="' + on + '">' +
      '<span class="chip-n">' + dev.short(c) + '</span>' +
      '<span class="chip-s">' + (c.est ? '≈' : '') + val(c, m) + '</span></button>';
  }

  function renderTier() {
    var dev = D(), m = state.mode;
    var layout = layoutOf();
    var def = dev.cols[layout];
    var matchedIds = {};
    list().forEach(function (c) { matchedIds[c.id] = true; });
    var cpus = dev.data.filter(function (c) { return c[m] !== null && c[m] !== undefined; });
    var fits = function (col, c) { return col.brands ? col.brands.indexOf(c.brand) >= 0 : col.of.indexOf(dev.gen(c)) >= 0; };

    var tiers = {};
    cpus.forEach(function (c) {
      var t = Math.round(c[m] / TIER_STEP) * TIER_STEP;
      (tiers[t] = tiers[t] || []).push(c);
    });
    var keys = Object.keys(tiers).map(Number).sort(function (a, b) { return b - a; });

    var L = def.left, R = def.right;
    var nL = L.length, nR = R.length, spineCol = nL + 1;
    var compact = layout === 'compact';
    $('tier').style.gridTemplateColumns = 'repeat(' + nL + ', minmax(0, 1fr)) ' + (compact ? '40px' : '52px') + ' repeat(' + nR + ', minmax(0, 1fr))';
    var place = function (row, col, span) { return 'grid-row:' + row + ';grid-column:' + col + (span > 1 ? ' / span ' + span : '') + ';'; };
    var html = '';

    // 品牌標題：連續相同 head 的欄合併
    function heads(cols, start) {
      var out = '', i = 0;
      while (i < cols.length) {
        var j = i;
        while (j + 1 < cols.length && cols[j + 1].head === cols[i].head) j++;
        var h = cols[i].head;
        var cls = /^(Intel|AMD|Apple|Qualcomm)$/.test(h) ? h.toLowerCase() : 'mixed';
        out += '<div class="tier-brand ' + cls + '" style="' + place(1, start + i, j - i + 1) + '">' + brandName(h) + '</div>';
        i = j + 1;
      }
      return out;
    }
    html += heads(L, 1) + heads(R, spineCol + 1);

    var row = 2;
    if (!compact) {
      L.forEach(function (col, i) { html += '<div class="tier-col" style="' + place(2, i + 1) + '">' + col.label + '</div>'; });
      R.forEach(function (col, i) { html += '<div class="tier-col" style="' + place(2, spineCol + 1 + i) + '">' + col.label + '</div>'; });
      row = 3;
    }
    html += '<div class="tier-cap top" style="' + place(row - 1, spineCol) + '">高</div>';
    var first = row;
    function cell(col, inRow, r, c0, side) {
      var cs = inRow.filter(function (c) { return fits(col, c); }).sort(function (a, b) { return b[m] - a[m]; });
      return '<div class="tier-cell ' + side + '" style="' + place(r, c0) + '">' + cs.map(function (c) { return chipHtml(c, matchedIds[c.id]); }).join('') + '</div>';
    }
    keys.forEach(function (t) {
      var inRow = tiers[t];
      L.forEach(function (col, i) { html += cell(col, inRow, row, i + 1, 'left'); });
      R.forEach(function (col, i) { html += cell(col, inRow, row, spineCol + 1 + i, 'right'); });
      html += '<div class="tier-num" style="' + place(row, spineCol) + '">' + t + '</div>';
      row++;
    });
    html = '<div class="tier-spine" style="grid-row:' + first + ' / ' + row + ';grid-column:' + spineCol + ';"></div>' + html;
    html += '<div class="tier-cap bottom" style="' + place(row, spineCol) + '">低</div>';
    $('tier').innerHTML = html;
  }

  /* ---------- 控制項（依裝置更新） ---------- */
  function renderControls() {
    var dev = D();
    $('mode').innerHTML = Object.keys(dev.modes).map(function (k) {
      return '<button type="button" role="tab" data-mode="' + k + '" aria-selected="' + (k === state.mode) + '">' + dev.modes[k].label + '</button>';
    }).join('');
    $('brand').innerHTML = ['all'].concat(dev.brands).map(function (b) {
      return '<button type="button" data-v="' + b + '" aria-pressed="' + (b === state.brand) + '">' + (b === 'all' ? '全部' : brandName(b)) + '</button>';
    }).join('');
    $('socket').innerHTML = '<option value="all">' + dev.filterAll + '</option>' + dev.filterOptions.map(function (o) {
      return '<option value="' + o[0] + '"' + (o[0] === state.filter ? ' selected' : '') + '>' + o[1] + '</option>';
    }).join('');
    $('socket').setAttribute('aria-label', dev.filterAll);
    $('price').hidden = !dev.hasPrice;
    $('q').placeholder = dev.searchPh;
    $('lead').textContent = dev.lead;
    $('total').textContent = dev.data.length;
    $('aboutDesktop').hidden = state.device !== 'desktop';
    $('aboutLaptop').hidden = state.device !== 'laptop';
    $('sources').innerHTML = dev.sources.map(function (s) {
      return '<li><a href="' + s.url + '" target="_blank" rel="noopener nofollow">' + s.label + '</a></li>';
    }).join('');
    Array.prototype.forEach.call($('device').children, function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.device === state.device));
    });
  }

  function render() {
    var items = list();
    var tierView = state.view === 'tier';
    $('tierWrap').hidden = !tierView;
    $('ladder').hidden = tierView;
    if (tierView) renderTier();
    else $('ladder').innerHTML = items.map(rowHtml).join('');
    $('empty').hidden = items.length > 0;
    Array.prototype.forEach.call($('view').children, function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.view === state.view));
    });
    $('modeDesc').textContent = modes()[state.mode].desc;
    Array.prototype.forEach.call($('mode').children, function (b) {
      b.setAttribute('aria-selected', String(b.dataset.mode === state.mode));
    });
    Array.prototype.forEach.call($('brand').children, function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.v === state.brand));
    });
    renderCompareBar();
  }

  function setDevice(key) {
    if (!DEVICES[key] || key === state.device) return;
    state.device = key;
    save('cpuDevice', key);
    state.mode = Object.keys(modes())[0];
    state.brand = 'all'; state.filter = 'all'; state.price = 0; state.open = {};
    $('price').value = '0';
    renderControls();
    render();
  }

  /* ---------- 比較 ---------- */
  function renderCompareBar() {
    var ids = cmp(), n = ids.length, byId = D().byId;
    $('compareBar').hidden = n === 0;
    $('compareChips').innerHTML = ids.map(function (id) {
      return '<button type="button" class="cmp-chip" data-remove="' + id + '">' + byId[id].name + ' <span aria-label="移除">✕</span></button>';
    }).join('');
    $('compareGo').disabled = n < 2;
    $('compareGo').textContent = n < 2 ? '再選 ' + (2 - n) + ' 顆' : '比較 ' + n + ' 顆';
  }

  function toggleCompare(id, on) {
    var ids = cmp(), i = ids.indexOf(id);
    if (on && i < 0) {
      if (ids.length >= MAX_COMPARE) { toast('最多同時比較 ' + MAX_COMPARE + ' 顆'); return false; }
      ids.push(id);
    } else if (!on && i >= 0) {
      ids.splice(i, 1);
    }
    return true;
  }

  function pctText(top, other, key) {
    var d = Math.round((top[key] - other[key]) / top[key] * 100);
    return d <= 0 ? other.name + ' 差不多' : other.name + ' 慢 ' + d + '%';
  }
  function summaryLine(cs, key, label) {
    var s = cs.filter(function (c) { return c[key] !== null && c[key] !== undefined; }).sort(function (a, b) { return b[key] - a[key]; });
    if (!s.length) return '';
    if (s.length === 1 && cs.length > 1) return '<p><b>' + label + '</b>：只有 ' + s[0].name + ' 有台灣報價，無法比較。</p>';
    return '<p><b>' + label + '</b>：' + s[0].name + ' 最強' +
      (s.length > 1 ? '，' + s.slice(1).map(function (o) { return pctText(s[0], o, key); }).join('，') : '') + '。</p>';
  }

  function openCompare() {
    var dev = D();
    var cs = cmp().map(function (id) { return dev.byId[id]; });
    var body = dev.compareRows.map(function (r) {
      var getter = typeof r[1] === 'function' ? r[1] : function (c) { return val(c, r[1]); };
      var key = typeof r[1] === 'string' ? r[1] : r[3];
      var best = null;
      if (r[2] && key) {
        var vals = cs.map(function (c) { return c[key]; }).filter(function (v) { return v !== null && v !== undefined; });
        if (vals.length) best = r[2] === 'max' ? Math.max.apply(null, vals) : Math.min.apply(null, vals);
      }
      return '<tr><th scope="row">' + r[0] + '</th>' + cs.map(function (c) {
        var isBest = best !== null && c[key] === best;
        return '<td class="' + (isBest ? 'best' : '') + '">' + getter(c) + '</td>';
      }).join('') + '</tr>';
    }).join('');
    var head = '<tr><th></th>' + cs.map(function (c) {
      return '<th scope="col"><i style="background:var(--' + c.brand.toLowerCase() + ')"></i>' + c.name + '</th>';
    }).join('') + '</tr>';
    var summary = Object.keys(dev.modes).map(function (k) { return summaryLine(cs, k, dev.modes[k].short); }).join('');
    $('compareBody').innerHTML =
      '<div class="summary">' + summary + '</div>' +
      '<div class="table-scroll"><table class="cmp-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>';
    var dlg = $('compareDlg');
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }

  /* ---------- 小工具 ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 1800);
  }

  /* ---------- 事件 ---------- */
  $('device').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-device]');
    if (b) setDevice(b.dataset.device);
  });
  $('mode').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-mode]');
    if (b) { state.mode = b.dataset.mode; render(); }
  });
  $('brand').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-v]');
    if (b) { state.brand = b.dataset.v; render(); }
  });
  $('socket').addEventListener('change', function (e) { state.filter = e.target.value; render(); });
  $('price').addEventListener('change', function (e) { state.price = Number(e.target.value); render(); });
  $('q').addEventListener('input', function (e) { state.q = e.target.value; render(); });

  $('ladder').addEventListener('click', function (e) {
    var nb = e.target.closest('.name-btn');
    if (nb) {
      var id = nb.closest('.cpu').dataset.id;
      state.open[id] = !state.open[id];
      render();
    }
  });
  $('ladder').addEventListener('change', function (e) {
    var id = e.target.dataset && e.target.dataset.cmp;
    if (!id) return;
    if (!toggleCompare(id, e.target.checked)) e.target.checked = false;
    render();
  });
  $('view').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-view]');
    if (!b) return;
    state.view = b.dataset.view;
    save('cpuView', state.view);
    render();
  });
  $('tier').addEventListener('click', function (e) {
    var b = e.target.closest('[data-chip]');
    if (!b) return;
    var id = b.dataset.chip;
    toggleCompare(id, cmp().indexOf(id) < 0);
    render();
  });
  var lastLayout = layoutOf();
  window.addEventListener('resize', function () {
    if (state.view === 'tier' && layoutOf() !== lastLayout) { lastLayout = layoutOf(); render(); }
  });
  $('compareChips').addEventListener('click', function (e) {
    var b = e.target.closest('[data-remove]');
    if (b) { toggleCompare(b.dataset.remove, false); render(); }
  });
  $('compareClear').addEventListener('click', function () { cmp().length = 0; render(); });
  $('compareGo').addEventListener('click', openCompare);
  $('dlgClose').addEventListener('click', function () { $('compareDlg').close(); });
  $('compareDlg').addEventListener('click', function (e) { if (e.target === this) this.close(); });

  $('themeBtn').addEventListener('click', function () {
    var root = document.documentElement;
    var cur = root.getAttribute('data-theme') ||
      (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    save('theme', next);
  });

  /* ---------- 初始化 ---------- */
  $('updated').textContent = DATA_UPDATED;
  $('updated').setAttribute('datetime', DATA_UPDATED);
  $('sampleNote').hidden = !DATA_IS_SAMPLE;
  $('year').textContent = new Date().getFullYear();
  renderControls();
  render();
})();
