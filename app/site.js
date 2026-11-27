// Site behaviour: the year picker, the charts, the sortable tables, the
// region filter and the search box. Nothing here fetches anything: every
// number comes from data.js, and picking a year re-renders the figures on
// the page from that same data, so the page can never disagree with itself.

var Site = {
  year: NSO.latestYear,

  init: function () {
    var picker = document.getElementById('year-picker');
    if (picker) {
      NSO.years.forEach(function (y) {
        var opt = document.createElement('option');
        opt.value = y; opt.textContent = y;
        if (y === NSO.latestYear) opt.selected = true;
        picker.appendChild(opt);
      });
      picker.addEventListener('change', function () {
        Site.year = Number(picker.value);
        Site.render();
      });
    }
    Site.render();
    Site.makeTablesSortable();
    Site.wireRegionFilter();
    Site.wireSearch();
  },

  // Fill every [data-kpi] card and [data-chart] box for the chosen year.
  render: function () {
    var year = Site.year;
    document.querySelectorAll('[data-year-label]').forEach(function (el) {
      el.textContent = year;
    });
    document.querySelectorAll('[data-kpi]').forEach(function (el) {
      var key = el.getAttribute('data-kpi');
      var v = NSO.value(key, year);
      var num = el.querySelector('.kpi-value');
      if (num) num.textContent = v === null ? '—' : NSO.format(v, NSO.series[key].decimals);
      var ch = el.querySelector('.kpi-change');
      if (ch) {
        var s = NSO.series[key];
        if (s.changeSuffix) {
          var i = NSO.years.indexOf(year);
          var dv = (i <= 0 || s.values[i] === null || s.values[i - 1] === null) ? null : s.values[i] - s.values[i - 1];
          ch.textContent = dv === null ? 'first year of the series' : (dv >= 0 ? '+' : '') + NSO.format(dv, 1) + ' ' + s.changeSuffix + ' on ' + (year - 1);
        } else {
          var d = NSO.change(key, year);
          ch.textContent = d === null ? 'first year of the series' : (d >= 0 ? '+' : '') + NSO.format(d, 1) + '% on ' + (year - 1);
        }
      }
    });
    document.querySelectorAll('[data-gdp-head]').forEach(function (el) {
      el.textContent = NSO.format(NSO.gdpPerHead(year), 0) + ' ALD';
    });
    document.querySelectorAll('[data-chart]').forEach(function (el) {
      var kind = el.getAttribute('data-chart');
      var key = el.getAttribute('data-series');
      if (kind === 'line') lineChart(el, key, { highlightYear: year });
      if (kind === 'bar') barChart(el, key, { highlightYear: year });
      if (kind === 'donut') {
        donutChart(el, NSO.sectors2025.map(function (s, i) {
          return { name: s.name, share: s.share, note: s.note, color: ['#0f4c4c', '#e8a33d', '#7fa88f'][i] };
        }), { label: 'Employment by sector, 2025' });
      }
      if (kind === 'regions') regionBars(el);
    });
    document.querySelectorAll('[data-trade-balance]').forEach(function (el) {
      var bal = NSO.value('exports', year) - NSO.value('imports', year);
      el.textContent = (bal >= 0 ? '+' : '−') + NSO.format(Math.abs(bal), 1) + ' billion ALD';
    });
  },

  // Click a table header to sort that column; click again to reverse it.
  makeTablesSortable: function () {
    document.querySelectorAll('table.sortable').forEach(function (table) {
      var ths = table.querySelectorAll('thead th');
      ths.forEach(function (th, col) {
        th.setAttribute('tabindex', '0');
        th.addEventListener('click', function () { Site.sortTable(table, col); });
        th.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); Site.sortTable(table, col); }
        });
      });
    });
  },
  sortTable: function (table, col) {
    var tbody = table.querySelector('tbody');
    var rows = Array.prototype.slice.call(tbody.querySelectorAll('tr'));
    var dir = table.getAttribute('data-sort-dir') === 'asc' && Number(table.getAttribute('data-sort-col')) === col ? 'desc' : 'asc';
    rows.sort(function (a, b) {
      var av = a.children[col].textContent.trim();
      var bv = b.children[col].textContent.trim();
      var an = parseFloat(av.replace(/[^0-9.\-]/g, ''));
      var bn = parseFloat(bv.replace(/[^0-9.\-]/g, ''));
      var cmp = (!isNaN(an) && !isNaN(bn) && av !== '' && bv !== '') ? an - bn : av.localeCompare(bv);
      return dir === 'asc' ? cmp : -cmp;
    });
    rows.forEach(function (r) { tbody.appendChild(r); });
    table.setAttribute('data-sort-dir', dir);
    table.setAttribute('data-sort-col', col);
    table.querySelectorAll('thead th').forEach(function (th, i) {
      th.textContent = th.textContent.replace(/ [▲▼]$/, '') + (i === col ? (dir === 'asc' ? ' ▲' : ' ▼') : '');
    });
  },

  // Regions page: show one region's card, or all six.
  wireRegionFilter: function () {
    var sel = document.getElementById('region-filter');
    if (!sel) return;
    sel.addEventListener('change', function () {
      var want = sel.value;
      document.querySelectorAll('.region-card').forEach(function (card) {
        card.style.display = (want === 'all' || card.getAttribute('data-region') === want) ? '' : 'none';
      });
    });
  },

  // Home page: filter the list of statistics as you type.
  wireSearch: function () {
    var input = document.getElementById('stat-search');
    if (!input) return;
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      document.querySelectorAll('#stat-list li').forEach(function (li) {
        var hit = !q || li.textContent.toLowerCase().indexOf(q) !== -1;
        li.style.display = hit ? '' : 'none';
        if (hit) shown++;
      });
      var empty = document.getElementById('stat-empty');
      if (empty) empty.style.display = shown === 0 ? '' : 'none';
    });
  }
};

document.addEventListener('DOMContentLoaded', function () { Site.init(); });
