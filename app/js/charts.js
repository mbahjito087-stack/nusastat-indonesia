// NusaStat charts: small dependency-free SVG charts drawn from data.
// Every chart is an inline SVG with a title and labelled axes, so it
// reads in a screenshot and stays readable on a phone.

export function formatNumber(value) {
  return value.toLocaleString('en-US');
}

export function formatMillions(value) {
  return `${value.toFixed(1)}m`;
}

function svgOpen(width, height, label) {
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">`;
}

// A line chart with labelled points. `series` is [{x, y}] where x is a
// year (number) and y the value; `format` formats a y value for labels.
export function lineChart(series, options) {
  const { width = 640, height = 260, format = (v) => String(v), color = '#b45309', yLabel = '' } = options || {};
  if (series.length === 0) return `${svgOpen(width, height, yLabel)}</svg>`;
  const padL = 52;
  const padR = 16;
  const padT = 26;
  const padB = 34;
  const values = series.map((p) => p.y);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  min -= span * 0.15;
  max += span * 0.15;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const xAt = (i) => padL + (series.length === 1 ? innerW / 2 : (i / (series.length - 1)) * innerW);
  const yAt = (v) => padT + innerH - ((v - min) / (max - min)) * innerH;
  // Gridlines on round ("nice") steps, so the axis reads cleanly.
  const rawStep = (max - min) / 4;
  const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const norm = rawStep / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const gridMin = Math.ceil(min / step) * step;
  const gridMax = Math.floor(max / step) * step;
  const gridValues = [];
  if (gridMax >= gridMin) {
    for (let v = gridMin; v <= gridMax + step * 0.001; v += step) gridValues.push(Math.round(v * 1e9) / 1e9);
  } else {
    gridValues.push(min + (max - min) * 0.5);
  }
  const grid = gridValues.map((v) => {
    const y = yAt(v);
    return `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" class="grid" />`
      + `<text x="${padL - 8}" y="${y + 4}" class="axis" text-anchor="end">${format(Math.round(v * 100) / 100)}</text>`;
  }).join('');
  const points = series.map((p, i) => `${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(' ');
  const dots = series.map((p, i) => {
    const cx = xAt(i);
    const cy = yAt(p.y);
    const anchor = i === 0 ? 'start' : i === series.length - 1 ? 'end' : 'middle';
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.5" class="dot" stroke="${color}" />`
      + `<text x="${cx.toFixed(1)}" y="${(cy - 11).toFixed(1)}" class="value" text-anchor="${anchor}">${format(p.y)}</text>`;
  }).join('');
  const years = series.map((p, i) => `<text x="${xAt(i).toFixed(1)}" y="${height - 10}" class="axis" text-anchor="middle">${p.x}</text>`).join('');
  return `${svgOpen(width, height, yLabel)}${grid}`
    + `<polyline points="${points}" class="line" stroke="${color}" />${dots}${years}</svg>`;
}

// A horizontal bar chart. `rows` is [{label, value, note}]; bars are
// scaled to the largest value and each bar carries its value.
export function barChart(rows, options) {
  const { width = 640, barHeight = 26, gap = 10, format = (v) => String(v), color = '#1d4ed8', labelWidth = 150 } = options || {};
  const max = Math.max(...rows.map((r) => r.value));
  const chartW = width - labelWidth - 90;
  const height = rows.length * (barHeight + gap) + 14;
  const bars = rows.map((r, i) => {
    const y = 8 + i * (barHeight + gap);
    const w = Math.max(2, (r.value / max) * chartW);
    const note = r.note ? `<text x="${labelWidth + w + 8}" y="${y + barHeight / 2 + 4}" class="axis">${r.note}</text>` : '';
    return `<text x="${labelWidth - 8}" y="${y + barHeight / 2 + 4}" class="bar-label" text-anchor="end">${r.label}</text>`
      + `<rect x="${labelWidth}" y="${y}" width="${w.toFixed(1)}" height="${barHeight}" rx="4" fill="${color}" />`
      + `<text x="${labelWidth + w + 8}" y="${y + barHeight / 2 + 4}" class="value">${format(r.value)}</text>${note}`;
  }).join('');
  return `${svgOpen(width, height, 'Bar chart')}${bars}</svg>`;
}

// A donut chart with a centre total. `slices` is [{label, value, color}];
// the legend is drawn beside it in HTML by the caller.
export function donutChart(slices, options) {
  const { size = 220, thickness = 34, centerTop = '', centerBottom = '' } = options || {};
  const cx = size / 2;
  const cy = size / 2;
  const r = (size - thickness) / 2;
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  let angle = -90;
  const paths = slices.map((s) => {
    const frac = s.value / total;
    const sweep = frac * 360;
    const start = (angle * Math.PI) / 180;
    const end = ((angle + sweep) * Math.PI) / 180;
    const large = sweep > 180 ? 1 : 0;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    angle += sweep;
    if (frac >= 0.999) {
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${thickness}" />`;
    }
    return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${s.color}" stroke-width="${thickness}" />`;
  }).join('');
  return `${svgOpen(size, size, 'Donut chart')}${paths}`
    + `<text x="${cx}" y="${cy - 4}" class="donut-centre" text-anchor="middle">${centerTop}</text>`
    + `<text x="${cx}" y="${cy + 18}" class="donut-sub" text-anchor="middle">${centerBottom}</text></svg>`;
}
