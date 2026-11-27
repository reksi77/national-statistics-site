// Hand-drawn SVG charts. No chart library, no network: every chart is a
// string of SVG built from NSO.series, so a chart and its table always show
// the same numbers. Each function takes a container element and the options
// it needs, and replaces the container's contents.

function chartSvgOpen(w, h, label) {
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">';
}

// Line chart with a labelled axis, gridlines and a dot + value on each year.
function lineChart(el, key, opts) {
  opts = opts || {};
  var s = NSO.series[key];
  var W = 640, H = 300, padL = 58, padR = 16, padT = 18, padB = 34;
  var vals = s.values.filter(function (v) { return v !== null; });
  var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
  var span = max - min || 1;
  min -= span * 0.15; max += span * 0.15;
  function x(i) { return padL + (i * (W - padL - padR)) / (NSO.years.length - 1); }
  function y(v) { return padT + ((max - v) / (max - min)) * (H - padT - padB); }
  var out = chartSvgOpen(W, H, s.label + ', ' + NSO.years[0] + ' to ' + NSO.latestYear);
  var g;
  for (g = 0; g <= 4; g++) {
    var gv = min + ((max - min) * g) / 4;
    var gy = y(gv);
    out += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + gy.toFixed(1) + '" stroke="#d8d2c4" stroke-width="1"/>';
    out += '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5c665e">' + NSO.format(gv, s.decimals) + '</text>';
  }
  var pts = [];
  NSO.years.forEach(function (yr, i) {
    var v = s.values[i];
    if (v === null) return;
    pts.push(x(i).toFixed(1) + ',' + y(v).toFixed(1));
    out += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="11" fill="#5c665e">' + yr + '</text>';
  });
  out += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0f4c4c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
  NSO.years.forEach(function (yr, i) {
    var v = s.values[i];
    if (v === null) return;
    out += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(v).toFixed(1) + '" r="4.5" fill="#e8a33d" stroke="#0f4c4c" stroke-width="1.5"/>';
    if (opts.showValues !== false) {
      out += '<text x="' + x(i).toFixed(1) + '" y="' + (y(v) - 10).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#12303a">' + NSO.format(v, s.decimals) + '</text>';
    }
  });
  out += '</svg>';
  el.innerHTML = out;
}

// Vertical bar chart, one bar per year, value on top of each bar.
function barChart(el, key, opts) {
  opts = opts || {};
  var s = NSO.series[key];
  var W = 640, H = 300, padL = 58, padR = 16, padT = 26, padB = 34;
  var vals = s.values.filter(function (v) { return v !== null; });
  var max = Math.max.apply(null, vals) * 1.12;
  var min = Math.min(0, Math.min.apply(null, vals));
  function y(v) { return padT + ((max - v) / (max - min)) * (H - padT - padB); }
  var slot = (W - padL - padR) / NSO.years.length;
  var bw = Math.min(44, slot * 0.62);
  var out = chartSvgOpen(W, H, s.label + ', ' + NSO.years[0] + ' to ' + NSO.latestYear);
  var g;
  for (g = 0; g <= 4; g++) {
    var gv = min + ((max - min) * g) / 4;
    var gy = y(gv);
    out += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + gy.toFixed(1) + '" stroke="#d8d2c4" stroke-width="1"/>';
    out += '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5c665e">' + NSO.format(gv, s.decimals) + '</text>';
  }
  NSO.years.forEach(function (yr, i) {
    var v = s.values[i];
    if (v === null) return;
    var bx = padL + i * slot + (slot - bw) / 2;
    var hot = opts.highlightYear === yr;
    out += '<rect x="' + bx.toFixed(1) + '" y="' + y(v).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + (y(min) - y(v)).toFixed(1) + '" fill="' + (hot ? '#e8a33d' : '#0f4c4c') + '" rx="3"/>';
    out += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (y(v) - 6).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#12303a">' + NSO.format(v, s.decimals) + '</text>';
    out += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="11" fill="#5c665e">' + yr + '</text>';
  });
  out += '</svg>';
  el.innerHTML = out;
}

// Donut chart with a legend. `parts` is [{name, share, color}].
function donutChart(el, parts, opts) {
  opts = opts || {};
  var W = 640, H = 280, cx = 130, cy = 140, r = 96, inner = 58;
  var total = parts.reduce(function (a, p) { return a + p.share; }, 0);
  var out = chartSvgOpen(W, H, opts.label || 'Shares');
  var angle = -Math.PI / 2;
  parts.forEach(function (p) {
    var frac = p.share / total;
    var a0 = angle, a1 = angle + frac * Math.PI * 2;
    var large = (a1 - a0) > Math.PI ? 1 : 0;
    function pt(a, rr) { return (cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1); }
    out += '<path d="M ' + pt(a0, r) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + pt(a1, r) +
      ' L ' + pt(a1, inner) + ' A ' + inner + ' ' + inner + ' 0 ' + large + ' 0 ' + pt(a0, inner) + ' Z" fill="' + p.color + '"/>';
    var mid = (a0 + a1) / 2;
    var lx = cx + (r + 20) * Math.cos(mid), ly = cy + (r + 20) * Math.sin(mid);
    out += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#12303a">' + NSO.format(p.share, 1) + '%</text>';
    angle = a1;
  });
  out += '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#12303a">' + NSO.format(total, 1) + '%</text>';
  out += '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="11" fill="#5c665e">of workers</text>';
  var ly = 54;
  parts.forEach(function (p) {
    var note = (p.note || '');
    if (note.length > 38) note = note.slice(0, 38) + '…';
    out += '<rect x="300" y="' + (ly - 11) + '" width="14" height="14" fill="' + p.color + '"/>';
    out += '<text x="322" y="' + ly + '" font-size="13" font-weight="700" fill="#12303a">' + p.name + '</text>';
    out += '<text x="322" y="' + (ly + 17) + '" font-size="12" fill="#5c665e">' + note + '</text>';
    ly += 52;
  });
  out += '</svg>';
  el.innerHTML = out;
}

// Horizontal bars for the regions: population share in 2025.
function regionBars(el) {
  var W = 640, H = 300, padL = 110, padR = 70, padT = 10, rowH = 44;
  var total = NSO.regions.reduce(function (a, r) { return a + r.pop; }, 0);
  var out = chartSvgOpen(W, H, 'Population by region, 2025');
  NSO.regions.forEach(function (r, i) {
    var y = padT + i * rowH;
    var w = ((r.pop / total) * (W - padL - padR));
    out += '<text x="' + (padL - 10) + '" y="' + (y + 20) + '" text-anchor="end" font-size="12" font-weight="700" fill="#12303a">' + r.name + '</text>';
    out += '<rect x="' + padL + '" y="' + (y + 6) + '" width="' + w.toFixed(1) + '" height="22" fill="#0f4c4c" rx="3"/>';
    out += '<text x="' + (padL + w + 8).toFixed(1) + '" y="' + (y + 22) + '" font-size="12" font-weight="700" fill="#12303a">' + NSO.format(r.pop, 2) + 'm</text>';
  });
  out += '</svg>';
  el.innerHTML = out;
}
