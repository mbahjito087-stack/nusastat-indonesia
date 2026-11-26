// NusaStat charts: small SVG column and line charts plus share bars.
// Pure functions — they take data and return HTML strings. No network,
// no libraries; the SVG is drawn inline so it prints in screenshots.

export function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function fmtInt(n) {
  return Number(n).toLocaleString('en-US');
}

export function fmtCompact(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(2) + 'bn';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'm';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'k';
  return String(n);
}

function niceRange(values) {
  let lo = Math.min(...values, 0);
  let hi = Math.max(...values);
  if (lo === hi) hi = lo + 1;
  const pad = (hi - lo) * 0.12;
  return { lo: lo - pad, hi: hi + pad };
}

function gridTicks(lo, hi, count) {
  const step = (hi - lo) / count;
  const ticks = [];
  for (let i = 0; i <= count; i += 1) ticks.push(lo + step * i);
  return ticks;
}

// Vertical bar chart. points: [{label, value}]. format: value -> string.
export function columnChart(points, format) {
  const W = 640;
  const H = 300;
  const padL = 46;
  const padR = 10;
  const padT = 30;
  const padB = 30;
  const values = points.map((p) => p.value);
  const { lo, hi } = niceRange(values);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * (H - padT - padB);
  const slot = (W - padL - padR) / points.length;
  const barW = Math.min(52, slot * 0.62);
  const zeroY = y(0);
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart">`;
  for (const t of gridTicks(lo, hi, 4)) {
    const gy = y(t);
    out += `<line class="grid" x1="${padL}" y1="${gy.toFixed(1)}" x2="${W - padR}" y2="${gy.toFixed(1)}"/>`;
    out += `<text class="axis" x="${padL - 6}" y="${(gy + 4).toFixed(1)}" text-anchor="end">${format(t)}</text>`;
  }
  points.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const vy = y(p.value);
    const top = Math.min(vy, zeroY);
    const height = Math.max(1, Math.abs(zeroY - vy));
    const cls = p.value < 0 ? 'bar neg' : (p.hot ? 'bar hot' : 'bar');
    out += `<rect class="${cls}" x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${height.toFixed(1)}" rx="2"/>`;
    const labelY = p.value < 0 ? vy + 16 : vy - 7;
    out += `<text class="val" x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle">${format(p.value)}</text>`;
    out += `<text class="axis" x="${cx.toFixed(1)}" y="${(H - 10).toFixed(1)}" text-anchor="middle">${esc(p.label)}</text>`;
  });
  out += `<line class="grid" x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${W - padR}" y2="${zeroY.toFixed(1)}"/>`;
  out += '</svg>';
  return out;
}

// Line chart with a soft area fill. points: [{label, value}].
export function lineChart(points, format) {
  const W = 640;
  const H = 300;
  const padL = 46;
  const padR = 16;
  const padT = 30;
  const padB = 30;
  const values = points.map((p) => p.value);
  const { lo, hi } = niceRange(values);
  const x = (i) => padL + ((W - padL - padR) * i) / (points.length - 1);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * (H - padT - padB);
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart">`;
  for (const t of gridTicks(lo, hi, 4)) {
    const gy = y(t);
    out += `<line class="grid" x1="${padL}" y1="${gy.toFixed(1)}" x2="${W - padR}" y2="${gy.toFixed(1)}"/>`;
    out += `<text class="axis" x="${padL - 6}" y="${(gy + 4).toFixed(1)}" text-anchor="end">${format(t)}</text>`;
  }
  const line = points.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${padL},${y(lo).toFixed(1)} ${line} ${x(points.length - 1).toFixed(1)},${y(lo).toFixed(1)}`;
  out += `<polygon class="area" points="${area}"/>`;
  out += `<polyline class="line" points="${line}"/>`;
  points.forEach((p, i) => {
    out += `<circle class="dot" cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4.5"/>`;
    out += `<text class="val" x="${x(i).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="middle">${format(p.value)}</text>`;
    out += `<text class="axis" x="${x(i).toFixed(1)}" y="${(H - 10).toFixed(1)}" text-anchor="middle">${esc(p.label)}</text>`;
  });
  out += '</svg>';
  return out;
}

// Horizontal share bars. items: [{label, value, display}]. value is 0..100.
export function shareBars(items, maxValue) {
  const max = maxValue || Math.max(...items.map((i) => i.value));
  const rows = items
    .map(
      (it) => `<li><span class="hbar-label">${esc(it.label)}</span>`
        + `<span class="hbar-track"><span class="hbar-fill${it.hot ? ' hot' : ''}" style="display:block;width:${((it.value / max) * 100).toFixed(1)}%"></span></span>`
        + `<span class="hbar-val num">${esc(it.display)}</span></li>`,
    )
    .join('');
  return `<ul class="hbar-list">${rows}</ul>`;
}
