// Tiny SVG chart builders. Each returns an inline SVG string; no library, no network.
// Charts scale to their container through viewBox, so the same markup works on a
// desktop monitor and a phone. Every mark carries a <title> for hover readouts.

const PALETTE = ['#0f766e', '#d97706', '#2563eb', '#7c3aed', '#db2777', '#65a30d', '#0891b2', '#b45309', '#475569'];

export function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function fmt(value, digits = 1) {
  return Number(value).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function niceMax(v) {
  if (v <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  const unit = v / pow;
  const step = unit <= 1 ? 1 : unit <= 2 ? 2 : unit <= 2.5 ? 2.5 : unit <= 5 ? 5 : 10;
  return step * pow;
}

// Vertical bar chart for [label, value] pairs. opts: {unit, color, height, zeroLine}
export function barChart(data, opts = {}) {
  const w = 640, h = opts.height ?? 260, padL = 46, padR = 10, padT = 14, padB = 30;
  const plotW = w - padL - padR, plotH = h - padT - padB;
  const values = data.map((d) => d[1]);
  const max = niceMax(Math.max(...values, 0));
  const min = Math.min(...values, 0);
  const lo = min < 0 ? -niceMax(-min) : 0;
  const span = max - lo || 1;
  const y = (v) => padT + plotH - ((v - lo) / span) * plotH;
  const slot = plotW / data.length;
  const barW = Math.min(44, slot * 0.68);
  const color = opts.color ?? PALETTE[0];
  let out = `<svg viewBox="0 0 ${w} ${h}" role="img" class="chart" preserveAspectRatio="xMidYMid meet">`;
  for (let i = 0; i <= 4; i++) {
    const gv = lo + (span * i) / 4;
    const gy = y(gv);
    out += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" class="grid"/>`;
    out += `<text x="${padL - 6}" y="${gy + 4}" class="axis" text-anchor="end">${fmt(gv, Math.abs(gv) < 10 ? 1 : 0)}</text>`;
  }
  if (lo < 0) out += `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" class="zero"/>`;
  data.forEach((d, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = y(Math.max(d[1], 0));
    const bottom = y(Math.min(d[1], 0));
    const fill = d[1] < 0 ? '#dc2626' : color;
    out += `<rect x="${cx - barW / 2}" y="${top}" width="${barW}" height="${Math.max(1, bottom - top)}" rx="3" fill="${fill}"><title>${esc(d[0])}: ${fmt(d[1], 2)}${opts.unit ?? ''}</title></rect>`;
    out += `<text x="${cx}" y="${h - 8}" class="axis" text-anchor="middle">${esc(d[0])}</text>`;
    const labelY = d[1] < 0 ? bottom + 14 : top - 5;
    out += `<text x="${cx}" y="${labelY}" class="value" text-anchor="middle">${fmt(d[1], Math.abs(d[1]) < 10 ? 2 : 0)}</text>`;
  });
  return out + '</svg>';
}

// Line chart for [x, y] pairs, optionally with a filled area.
export function lineChart(data, opts = {}) {
  const w = 640, h = opts.height ?? 260, padL = 46, padR = 12, padT = 14, padB = 30;
  const plotW = w - padL - padR, plotH = h - padT - padB;
  const xs = data.map((d) => d[0]), ys = data.map((d) => d[1]);
  const xMin = Math.min(...xs), xMax = Math.max(...xs);
  const yMax = niceMax(Math.max(...ys));
  const yMin = opts.fromZero === false ? Math.floor(Math.min(...ys) * 0.95) : 0;
  const x = (v) => padL + ((v - xMin) / (xMax - xMin || 1)) * plotW;
  const y = (v) => padT + plotH - ((v - yMin) / (yMax - yMin || 1)) * plotH;
  const color = opts.color ?? PALETTE[0];
  let out = `<svg viewBox="0 0 ${w} ${h}" role="img" class="chart" preserveAspectRatio="xMidYMid meet">`;
  for (let i = 0; i <= 4; i++) {
    const gv = yMin + ((yMax - yMin) * i) / 4;
    const gy = y(gv);
    out += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" class="grid"/>`;
    out += `<text x="${padL - 6}" y="${gy + 4}" class="axis" text-anchor="end">${fmt(gv, yMax < 20 ? 1 : 0)}</text>`;
  }
  const pts = data.map((d) => `${x(d[0]).toFixed(1)},${y(d[1]).toFixed(1)}`).join(' ');
  if (opts.area) {
    out += `<polygon points="${padL},${y(yMin)} ${pts} ${x(xMax)},${y(yMin)}" fill="${color}" opacity="0.14"/>`;
  }
  out += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`;
  data.forEach((d) => {
    out += `<circle cx="${x(d[0])}" cy="${y(d[1])}" r="3.2" fill="${color}"><title>${d[0]}: ${fmt(d[1], 2)}${opts.unit ?? ''}</title></circle>`;
  });
  const step = Math.ceil(data.length / 6);
  data.forEach((d, i) => {
    if (i % step === 0 || i === data.length - 1) {
      out += `<text x="${x(d[0])}" y="${h - 8}" class="axis" text-anchor="middle">${d[0]}</text>`;
    }
  });
  const last = data[data.length - 1];
  out += `<text x="${x(last[0]) - 4}" y="${y(last[1]) - 10}" class="value" text-anchor="end">${fmt(last[1], 1)}${opts.unit ?? ''}</text>`;
  return out + '</svg>';
}

// Horizontal bars for ranked categories: [label, value] pairs, drawn in given order.
export function hbarChart(data, opts = {}) {
  const rowH = 26, padL = opts.labelWidth ?? 150, padR = 56, padT = 6;
  const w = 640, h = padT + data.length * rowH + 8;
  const plotW = w - padL - padR;
  const max = Math.max(...data.map((d) => d[1])) || 1;
  let out = `<svg viewBox="0 0 ${w} ${h}" role="img" class="chart" preserveAspectRatio="xMidYMid meet">`;
  data.forEach((d, i) => {
    const yTop = padT + i * rowH;
    const bw = (d[1] / max) * plotW;
    const color = opts.colors ? opts.colors[i % opts.colors.length] : (opts.color ?? PALETTE[0]);
    out += `<text x="${padL - 8}" y="${yTop + 16}" class="axis" text-anchor="end">${esc(d[0])}</text>`;
    out += `<rect x="${padL}" y="${yTop + 4}" width="${Math.max(2, bw)}" height="15" rx="3" fill="${color}"><title>${esc(d[0])}: ${fmt(d[1], opts.digits ?? 1)}${opts.unit ?? ''}</title></rect>`;
    out += `<text x="${padL + bw + 6}" y="${yTop + 16}" class="value">${fmt(d[1], opts.digits ?? 1)}${opts.unit ?? ''}</text>`;
  });
  return out + '</svg>';
}

// Donut chart for [label, value] shares, with a legend rendered by the caller.
export function donutChart(data, opts = {}) {
  const size = 260, cx = size / 2, cy = size / 2, r = 96, inner = 58;
  const total = data.reduce((s, d) => s + d[1], 0) || 1;
  let angle = -Math.PI / 2;
  let out = `<svg viewBox="0 0 ${size} ${size}" role="img" class="chart donut" preserveAspectRatio="xMidYMid meet">`;
  data.forEach((d, i) => {
    const sweep = (d[1] / total) * Math.PI * 2;
    const a0 = angle, a1 = angle + sweep;
    angle = a1;
    const large = sweep > Math.PI ? 1 : 0;
    const p = (a, rad) => `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`;
    out += `<path d="M ${p(a0, r)} A ${r} ${r} 0 ${large} 1 ${p(a1, r)} L ${p(a1, inner)} A ${inner} ${inner} 0 ${large} 0 ${p(a0, inner)} Z" fill="${PALETTE[i % PALETTE.length]}"><title>${esc(d[0])}: ${fmt((d[1] / total) * 100, 1)}%</title></path>`;
  });
  out += `<text x="${cx}" y="${cy - 4}" class="donut-total" text-anchor="middle">${esc(opts.centerTop ?? '')}</text>`;
  out += `<text x="${cx}" y="${cy + 16}" class="donut-sub" text-anchor="middle">${esc(opts.centerBottom ?? '')}</text>`;
  return out + '</svg>';
}

export function legend(data) {
  const total = data.reduce((s, d) => s + d[1], 0) || 1;
  return '<ul class="legend">' + data.map((d, i) =>
    `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${esc(d[0])} <strong>${fmt((d[1] / total) * 100, 1)}%</strong></li>`,
  ).join('') + '</ul>';
}

// Population pyramid: rows of [ageBand, male, female], youngest first.
export function pyramidChart(rows) {
  const w = 640, rowH = 22, padT = 26, padB = 24;
  const h = padT + rows.length * rowH + padB;
  const midX = w / 2, half = 240;
  const max = Math.max(...rows.flatMap((r) => [r[1], r[2]])) || 1;
  let out = `<svg viewBox="0 0 ${w} ${h}" role="img" class="chart" preserveAspectRatio="xMidYMid meet">`;
  out += `<text x="${midX - 12}" y="16" class="value" text-anchor="end" fill="#2563eb">Male</text>`;
  out += `<text x="${midX + 12}" y="16" class="value" fill="#db2777">Female</text>`;
  [...rows].reverse().forEach((r, i) => {
    const yTop = padT + i * rowH;
    const mw = (r[1] / max) * half, fw = (r[2] / max) * half;
    out += `<rect x="${midX - mw}" y="${yTop + 2}" width="${mw}" height="16" rx="2" fill="#2563eb"><title>Male ${esc(r[0])}: ${fmt(r[1], 1)} million</title></rect>`;
    out += `<rect x="${midX}" y="${yTop + 2}" width="${fw}" height="16" rx="2" fill="#db2777"><title>Female ${esc(r[0])}: ${fmt(r[2], 1)} million</title></rect>`;
    out += `<text x="${midX - half - 8}" y="${yTop + 15}" class="axis" text-anchor="end">${esc(r[0])}</text>`;
    out += `<text x="${midX - mw - 5}" y="${yTop + 15}" class="axis" text-anchor="end">${fmt(r[1], 1)}</text>`;
    out += `<text x="${midX + fw + 5}" y="${yTop + 15}" class="axis">${fmt(r[2], 1)}</text>`;
  });
  out += `<line x1="${midX}" y1="${padT}" x2="${midX}" y2="${h - padB + 6}" class="zero"/>`;
  return out + '</svg>';
}

// Grouped bars for two series sharing labels: rows of [label, a, b].
export function groupedBars(rows, opts = {}) {
  const w = 640, h = opts.height ?? 260, padL = 46, padR = 10, padT = 26, padB = 30;
  const plotW = w - padL - padR, plotH = h - padT - padB;
  const max = niceMax(Math.max(...rows.flatMap((r) => [r[1], r[2]])));
  const y = (v) => padT + plotH - (v / max) * plotH;
  const slot = plotW / rows.length;
  const barW = Math.min(20, slot * 0.32);
  const cA = opts.colorA ?? PALETTE[0], cB = opts.colorB ?? PALETTE[1];
  let out = `<svg viewBox="0 0 ${w} ${h}" role="img" class="chart" preserveAspectRatio="xMidYMid meet">`;
  out += `<rect x="${padL}" y="4" width="10" height="10" fill="${cA}"/><text x="${padL + 14}" y="13" class="axis">${esc(opts.labelA ?? 'A')}</text>`;
  out += `<rect x="${padL + 120}" y="4" width="10" height="10" fill="${cB}"/><text x="${padL + 134}" y="13" class="axis">${esc(opts.labelB ?? 'B')}</text>`;
  for (let i = 0; i <= 4; i++) {
    const gv = (max * i) / 4, gy = y(gv);
    out += `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" class="grid"/>`;
    out += `<text x="${padL - 6}" y="${gy + 4}" class="axis" text-anchor="end">${fmt(gv, 0)}</text>`;
  }
  rows.forEach((r, i) => {
    const cx = padL + slot * i + slot / 2;
    out += `<rect x="${cx - barW - 1}" y="${y(r[1])}" width="${barW}" height="${y(0) - y(r[1])}" rx="2" fill="${cA}"><title>${esc(opts.labelA ?? 'A')} ${r[0]}: ${fmt(r[1], 1)}${opts.unit ?? ''}</title></rect>`;
    out += `<rect x="${cx + 1}" y="${y(r[2])}" width="${barW}" height="${y(0) - y(r[2])}" rx="2" fill="${cB}"><title>${esc(opts.labelB ?? 'B')} ${r[0]}: ${fmt(r[2], 1)}${opts.unit ?? ''}</title></rect>`;
    out += `<text x="${cx}" y="${h - 8}" class="axis" text-anchor="middle">${r[0]}</text>`;
  });
  return out + '</svg>';
}
