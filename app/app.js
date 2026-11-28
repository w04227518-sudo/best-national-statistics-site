// Korea in Numbers — all interaction, hand-written. No libraries, no network.
// Every number comes from data.js; charts are drawn as inline SVG.

(function () {
  'use strict';

  var NAVY = '#16263f';
  var RED = '#b3312a';
  var GREY = '#8a94a6';
  var GREEN = '#2e7d4f';

  // ---------- small helpers ----------
  function $(id) { return document.getElementById(id); }
  function commas(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  // Display formatting per indicator key (used in the Explore table).
  var FORMATS = {
    population: function (v) { return (v / 1e6).toFixed(2) + 'M'; },
    tfr: function (v) { return v.toFixed(2); },
    gdpUsd: function (v) { return '$' + (v / 1e9).toFixed(1) + 'B'; },
    gdpPc: function (v) { return '$' + commas(v); },
    gdpGrowth: function (v) { return v.toFixed(1) + '%'; },
    cpi: function (v) { return v.toFixed(2) + '%'; },
    aged65: function (v) { return v.toFixed(2) + '%'; },
    under15: function (v) { return v.toFixed(2) + '%'; },
    workingAge: function (v) { return v.toFixed(2) + '%'; },
    exportsGs: function (v) { return '$' + (v / 1e9).toFixed(1) + 'B'; },
    importsGs: function (v) { return '$' + (v / 1e9).toFixed(1) + 'B'; },
    servicesShare: function (v) { return v.toFixed(2) + '%'; },
    industryShare: function (v) { return v.toFixed(2) + '%'; },
    agriShare: function (v) { return v.toFixed(2) + '%'; },
    unempWb: function (v) { return v.toFixed(2) + '%'; },
  };

  // ---------- routing ----------
  var PAGES = ['overview', 'people', 'economy', 'regions', 'explore', 'sources'];
  function currentPage() {
    var h = (location.hash || '#overview').slice(1).split('?')[0];
    return PAGES.indexOf(h) >= 0 ? h : 'overview';
  }
  function showPage() {
    var page = currentPage();
    PAGES.forEach(function (p) { $('page-' + p).hidden = (p !== page); });
    var links = document.querySelectorAll('#mainNav a');
    links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-page') === page); });
    $('mainNav').classList.remove('open');
    $('menuBtn').setAttribute('aria-expanded', 'false');
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', showPage);
  $('menuBtn').addEventListener('click', function () {
    var nav = $('mainNav');
    var open = nav.classList.toggle('open');
    $('menuBtn').setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // ---------- SVG helpers ----------
  function svgOpen(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img">'; }
  function sparkline(values, w, h, color) {
    w = w || 200; h = h || 36;
    var min = Math.min.apply(null, values), max = Math.max.apply(null, values);
    if (max === min) { max = min + 1; }
    var pad = 3, x0 = 2, x1 = w - 2;
    var pts = values.map(function (v, i) {
      var x = x0 + (i * (x1 - x0)) / (values.length - 1);
      var y = pad + (1 - (v - min) / (max - min)) * (h - pad * 2);
      return x.toFixed(1) + ',' + y.toFixed(1);
    });
    return svgOpen(w, h) + '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<circle cx="' + pts[pts.length - 1].split(',')[0] + '" cy="' + pts[pts.length - 1].split(',')[1] + '" r="3" fill="' + color + '"/></svg>';
  }
  function lineChart(points, opts) {
    // points: [{year, value}], opts: {w,h,ylabel,format}
    var w = opts.w || 960, h = opts.h || 300, padL = 56, padR = 24, padT = 18, padB = 34;
    var vals = points.map(function (p) { return p.value; });
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    var span = max - min || 1;
    min -= span * 0.15; max += span * 0.15;
    var x = function (i) { return padL + (i * (w - padL - padR)) / (points.length - 1); };
    var y = function (v) { return padT + (1 - (v - min) / (max - min)) * (h - padT - padB); };
    var s = svgOpen(w, h);
    var ticks = 4;
    for (var t = 0; t <= ticks; t++) {
      var tv = min + ((max - min) * t) / ticks, ty = y(tv);
      s += '<line x1="' + padL + '" y1="' + ty.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + ty.toFixed(1) + '" stroke="#e3ddd0" stroke-width="1"/>';
      s += '<text x="' + (padL - 8) + '" y="' + (ty + 4).toFixed(1) + '" text-anchor="end" font-size="12" fill="#5c6675">' + opts.format(tv) + '</text>';
    }
    var pts = points.map(function (p, i) { return x(i).toFixed(1) + ',' + y(p.value).toFixed(1); });
    s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + RED + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
    points.forEach(function (p, i) {
      s += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p.value).toFixed(1) + '" r="4" fill="#fff" stroke="' + RED + '" stroke-width="2"/>';
      s += '<text x="' + x(i).toFixed(1) + '" y="' + (y(p.value) - 10).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + NAVY + '">' + opts.format(p.value) + '</text>';
      s += '<text x="' + x(i).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="12" fill="#5c6675">' + p.year + '</text>';
    });
    return s + '</svg>';
  }
  function barChart(points, opts) {
    // vertical bars; points: [{year, value}]
    var w = opts.w || 960, h = opts.h || 300, padL = 56, padR = 24, padT = 26, padB = 34;
    var vals = points.map(function (p) { return p.value; });
    var min = Math.min(0, Math.min.apply(null, vals)), max = Math.max.apply(null, vals);
    var span = max - min || 1;
    var y = function (v) { return padT + (1 - (v - min) / span) * (h - padT - padB); };
    var y0 = y(0);
    var slot = (w - padL - padR) / points.length, bw = Math.min(64, slot * 0.6);
    var s = svgOpen(w, h);
    s += '<line x1="' + padL + '" y1="' + y0.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y0.toFixed(1) + '" stroke="#c9c2b2" stroke-width="1.5"/>';
    points.forEach(function (p, i) {
      var bx = padL + i * slot + (slot - bw) / 2;
      var by = Math.min(y(p.value), y0), bh = Math.abs(y(p.value) - y0);
      var col = p.value < 0 ? RED : NAVY;
      s += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(bh, 2).toFixed(1) + '" fill="' + col + '" rx="2"/>';
      // Negative bars hang below the zero line, so their label sits just
      // above the line instead of colliding with the year label below.
      var ly = p.value < 0 ? y0 - 8 : y(p.value) - 8;
      s += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + NAVY + '">' + opts.format(p.value) + '</text>';
      s += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="12" fill="#5c6675">' + p.year + '</text>';
    });
    return s + '</svg>';
  }
  function hbarChart(items, opts) {
    // items: [{label, value, format}], horizontal bars
    var w = opts.w || 960, rowH = opts.rowH || 44, labelW = opts.labelW || 150;
    var h = items.length * rowH + 16;
    var max = Math.max.apply(null, items.map(function (i) { return i.value; }));
    var s = svgOpen(w, h);
    items.forEach(function (it, i) {
      var y = 8 + i * rowH;
      var bw = (it.value / max) * (w - labelW - 150);
      s += '<text x="0" y="' + (y + 22) + '" font-size="13" font-weight="600" fill="' + NAVY + '">' + esc(it.label) + '</text>';
      s += '<rect x="' + labelW + '" y="' + (y + 6) + '" width="' + Math.max(bw, 2).toFixed(1) + '" height="22" fill="' + (opts.color || NAVY) + '" rx="3"/>';
      s += '<text x="' + (labelW + bw + 10).toFixed(1) + '" y="' + (y + 22) + '" font-size="13" font-weight="700" fill="' + NAVY + '">' + esc(it.format(it.value)) + '</text>';
    });
    return s + '</svg>';
  }

  // ---------- KPI cards ----------
  function renderKpi() {
    var grid = $('kpiGrid');
    grid.innerHTML = KPI.map(function (k) {
      var series = SERIES[k.spark];
      var sparkVals = k.spark === 'gdpUsd'
        ? series.values.map(function (v) { return v / 1e9; })
        : series.values.slice();
      return '<button type="button" class="kpi" data-target="' + k.target + '" data-chart="' + k.targetChart + '">' +
        '<span class="kpi-label">' + esc(k.label) + '</span>' +
        '<span class="kpi-value">' + esc(k.value) + '</span>' +
        '<span class="kpi-sub">' + esc(k.sub) + '</span>' +
        '<span class="kpi-spark">' + sparkline(sparkVals, 200, 36, RED) + '</span>' +
        '<span class="kpi-source">' + esc(k.sparkNote) + ' · ' + esc(k.source) + '</span>' +
        '</button>';
    }).join('');
    grid.querySelectorAll('.kpi').forEach(function (btn) {
      btn.addEventListener('click', function () {
        location.hash = '#' + btn.getAttribute('data-target');
        setTimeout(function () {
          var el = $(btn.getAttribute('data-chart'));
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      });
    });
  }

  // ---------- population chart with range buttons ----------
  var popRange = 'all';
  function renderPopChart() {
    var pts = POP_HISTORY.filter(function (p) {
      if (popRange === '2000') return p.year >= 2000;
      if (popRange === '2010') return p.year >= 2010;
      return true;
    });
    $('popChartBox').innerHTML = lineChart(pts, { format: function (v) { return v.toFixed(1) + 'M'; } });
    document.querySelectorAll('.range-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-range') === popRange);
    });
  }
  document.querySelectorAll('.range-btn').forEach(function (b) {
    b.addEventListener('click', function () { popRange = b.getAttribute('data-range'); renderPopChart(); });
  });

  // ---------- other charts ----------
  function renderPeopleCharts() {
    $('tfrChartBox').innerHTML = lineChart(TFR_HISTORY, { format: function (v) { return v.toFixed(2); } });
    $('ageChartBox').innerHTML = hbarChart(AGE_STRUCTURE.map(function (a) {
      return { label: a.group, value: a.share, format: function (v) { return v.toFixed(1) + '% (' + a.persons + ')'; } };
    }), { color: RED });
  }
  function renderEconomyCharts() {
    var growthPts = YEARS.map(function (y, i) { return { year: y, value: SERIES.gdpGrowth.values[i] }; });
    $('growthChartBox').innerHTML = barChart(growthPts, { format: function (v) { return v.toFixed(1) + '%'; } });
    $('industryChartBox').innerHTML = hbarChart(INDUSTRY.map(function (s) {
      return { label: s.sector, value: s.share, format: function (v) { return v.toFixed(1) + '% of GDP'; } };
    }), { color: NAVY });
  }
  function renderRegionChart() {
    var sorted = REGIONS.slice().sort(function (a, b) { return b.population - a.population; });
    $('regionChartBox').innerHTML = hbarChart(sorted.map(function (r) {
      return { label: r.name, value: r.population / 1e6, format: function (v) { return v.toFixed(2) + 'M'; } };
    }), { color: NAVY });
  }

  // ---------- regions table ----------
  var TOTAL_POP = 51810000; // 2024 census, 1 Nov 2024
  var regionSortKey = 'population', regionSortDir = -1;
  function renderRegionTable() {
    var rows = REGIONS.slice().sort(function (a, b) {
      var ka = regionSortKey === 'share' ? a.population : a[regionSortKey];
      var kb = regionSortKey === 'share' ? b.population : b[regionSortKey];
      if (typeof ka === 'string') return regionSortDir * ka.localeCompare(kb);
      return regionSortDir * (ka - kb);
    });
    $('regionTableBody').innerHTML = rows.map(function (r) {
      var share = (r.population / TOTAL_POP * 100).toFixed(1) + '%';
      var g = (r.grdpGrowth > 0 ? '+' : '') + r.grdpGrowth.toFixed(1) + '%';
      return '<tr data-region="' + esc(r.name) + '"><td>' + esc(r.name) + '</td>' +
        '<td class="num">' + commas(r.population) + '</td>' +
        '<td class="num">' + share + '</td>' +
        '<td class="num">' + g + '</td></tr>';
    }).join('');
    $('regionTableBody').querySelectorAll('tr').forEach(function (tr) {
      tr.addEventListener('click', function () { selectRegion(tr.getAttribute('data-region')); });
    });
  }
  function selectRegion(name) {
    var r = REGIONS.filter(function (x) { return x.name === name; })[0];
    if (!r) return;
    $('regionTableBody').querySelectorAll('tr').forEach(function (tr) {
      tr.classList.toggle('selected', tr.getAttribute('data-region') === name);
    });
    var share = (r.population / TOTAL_POP * 100).toFixed(1);
    var g = (r.grdpGrowth > 0 ? '+' : '') + r.grdpGrowth.toFixed(1) + '%';
    var html = '<h3>' + esc(r.name) + '</h3>' +
      '<p><strong>Population:</strong> ' + commas(r.population) + ' (' + share + '% of Korea, Dec 2024, resident registration).</p>' +
      '<p><strong>Real GRDP growth 2024:</strong> ' + g + ' (chained 2020 prices).</p>';
    if (r.grdp && r.grdp !== '—') {
      html += '<p><strong>GRDP 2024:</strong> ' + esc(r.grdp) + ' at current prices — the largest of any region.</p>';
    }
    if (r.name === 'Seoul') {
      html += '<p>Seoul’s population is falling while Gyeonggi’s grows — the capital area keeps spreading outward. Seoul’s fertility rate (0.58 in 2024) is the lowest of any region.</p>';
    }
    if (r.name === 'Gyeonggi-do') {
      html += '<p>Gyeonggi surrounds Seoul and holds more people than the capital itself. Its GRDP of 651.4 trillion won is the largest of any region, and its real growth (3.6%) was the fastest in 2024.</p>';
    }
    var detail = $('regionDetail');
    detail.innerHTML = html;
    detail.classList.add('show');
  }
  document.querySelectorAll('#regionTable th').forEach(function (th) {
    th.addEventListener('click', function () {
      var key = th.getAttribute('data-sort');
      if (regionSortKey === key) regionSortDir = -regionSortDir;
      else { regionSortKey = key; regionSortDir = key === 'name' ? 1 : -1; }
      renderRegionTable();
    });
  });

  // ---------- explore table ----------
  // Short display labels for the Explore table (the CSV keeps the full
  // official indicator names).
  var SHORT_LABELS = {
    agriShare: 'Agriculture, forestry & fishing',
    exportsGs: 'Exports, goods & services',
    importsGs: 'Imports, goods & services',
    servicesShare: 'Services value added',
    industryShare: 'Industry value added',
    aged65: 'Population 65+',
    under15: 'Population 0–14',
    workingAge: 'Population 15–64',
    cpi: 'Consumer prices',
    tfr: 'Fertility rate',
  };
  var EXPLORE_KEYS = ['population', 'tfr', 'gdpUsd', 'gdpPc', 'gdpGrowth', 'cpi', 'aged65', 'under15', 'workingAge', 'exportsGs', 'importsGs', 'servicesShare', 'industryShare', 'agriShare'];
  var exploreSortKey = 'label', exploreSortDir = 1, exploreQuery = '';
  function exploreRows() {
    var rows = EXPLORE_KEYS.map(function (key) {
      var s = SERIES[key];
      var row = { key: key, label: (SHORT_LABELS[key] || s.label) + ' (' + s.unit + ')', source: s.source };
      YEARS.forEach(function (y, i) { row['v' + y] = s.values[i]; });
      return row;
    });
    if (exploreQuery) {
      var q = exploreQuery.toLowerCase();
      rows = rows.filter(function (r) { return (r.label + ' ' + r.source).toLowerCase().indexOf(q) >= 0; });
    }
    rows.sort(function (a, b) {
      var ka = a[exploreSortKey], kb = b[exploreSortKey];
      if (typeof ka === 'string') return exploreSortDir * ka.localeCompare(kb);
      return exploreSortDir * (ka - kb);
    });
    return rows;
  }
  function renderExplore() {
    var rows = exploreRows();
    $('exploreTableBody').innerHTML = rows.map(function (r) {
      var cells = YEARS.map(function (y) {
        return '<td class="num">' + esc(FORMATS[r.key](r['v' + y])) + '</td>';
      }).join('');
      return '<tr><td>' + esc(r.label) + '</td>' + cells + '<td>' + esc(r.source) + '</td></tr>';
    }).join('');
    $('exploreCount').textContent = rows.length + ' of ' + EXPLORE_KEYS.length + ' indicators';
  }
  $('exploreSearch').addEventListener('input', function (e) {
    exploreQuery = e.target.value.trim();
    renderExplore();
  });
  document.querySelectorAll('#exploreTable th').forEach(function (th) {
    th.addEventListener('click', function () {
      var key = th.getAttribute('data-sort');
      if (exploreSortKey === key) exploreSortDir = -exploreSortDir;
      else { exploreSortKey = key; exploreSortDir = (key === 'label' || key === 'source') ? 1 : -1; }
      renderExplore();
    });
  });
  $('csvBtn').addEventListener('click', function () {
    var rows = exploreRows();
    var lines = ['Indicator,Unit,2019,2020,2021,2022,2023,2024,Source'];
    rows.forEach(function (r) {
      var s = SERIES[r.key];
      var vals = YEARS.map(function (y, i) { return s.values[i]; }).join(',');
      lines.push('"' + s.label.replace(/"/g, '""') + '","' + s.unit + '",' + vals + ',"' + s.source + '"');
    });
    var blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'korea-in-numbers-indicators-2019-2024.csv';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  });

  // ---------- releases & sources ----------
  function renderReleases() {
    $('releaseList').innerHTML = RELEASES.map(function (r) {
      return '<li><span class="rel-date">' + esc(r.date) + '</span><br>' +
        '<span class="rel-title">' + esc(r.title) + '</span><br>' +
        '<span class="rel-note">' + esc(r.note) + '</span></li>';
    }).join('');
  }
  function renderSources() {
    $('sourceList').innerHTML = SOURCES.map(function (s) {
      return '<li><span class="src-what">' + esc(s.what) + '</span> — ' + esc(s.who) +
        ', <em>' + esc(s.pub) + '</em><br><span class="src-note">' + esc(s.note) + '</span></li>';
    }).join('');
  }

  // ---------- boot ----------
  renderKpi();
  renderPopChart();
  renderPeopleCharts();
  renderEconomyCharts();
  renderRegionChart();
  renderRegionTable();
  renderExplore();
  renderReleases();
  renderSources();
  showPage();
})();
