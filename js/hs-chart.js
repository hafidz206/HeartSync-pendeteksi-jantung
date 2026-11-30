/* Grafik SVG ringan. Digambar ulang otomatis saat ukuran layar berubah. */
(() => {
  const DAYS = ['Ming', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

  window.createChart = (el, { min, max, step, rowGap, plotLeft, labelOffset = 32, yShift = 0, series = [] }) => {
    const chart = { series, labels: DAYS };

    chart.render = () => {
      const width = el.clientWidth;
      if (!width) return;
      const rows = (max - min) / step;
      const top = 8;
      const bottom = top + rows * rowGap;
      const height = bottom + 37;
      const n = chart.labels.length;
      const inner = width - plotLeft;
      let first = inner / n / 2;
      let gap = inner / n;
      if (n === 7) {
        /* data-x-start / data-x-end = jarak "Ming" dan "Sab" dari tepi grafik */
        const wide = inner >= 480;
        first = wide ? Number(el.dataset.xStart) || 24 : Math.min(24, inner * 0.045);
        const last = wide ? Number(el.dataset.xEnd) || 24 : first;
        gap = (inner - first - last) / 6;
      }
      const x = (i) => plotLeft + first + i * gap;
      const y = (v) => bottom - ((Math.min(max, Math.max(min, v)) - min) / (max - min)) * (bottom - top);

      let svg = `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${el.dataset.label || 'Grafik'}">`;
      for (let i = 0; i <= rows; i++) {
        const v = max - i * step;
        const gy = Math.round(top + i * rowGap) + 0.5;
        svg += `<line class="chart__grid" x1="${plotLeft}" x2="${width}" y1="${gy}" y2="${gy}"/>`;
        svg += `<text class="chart__y" x="${plotLeft - (el.dataset.yGap || 12)}" y="${gy + 4.5 + yShift}" text-anchor="end">${v}</text>`;
      }
      chart.labels.forEach((label, i) => {
        const small = width < 360 && n > 7 && i % 2;
        if (!small) svg += `<text class="chart__x" x="${x(i)}" y="${bottom + labelOffset}" text-anchor="middle">${label}</text>`;
      });
      chart.series.forEach(({ color, name, values }) => {
        const pts = values.map((v, i) => (v == null ? null : [x(i), y(v), v])).filter(Boolean);
        if (pts.length > 1) {
          svg += `<polyline fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}"/>`;
        }
        pts.forEach(([px, py, v]) => {
          svg += `<circle cx="${px}" cy="${py}" r="4" fill="${color}"><title>${name}: ${v}</title></circle>`;
        });
      });
      el.innerHTML = `${svg}</svg>`;
    };

    new ResizeObserver(chart.render).observe(el);
    chart.render();
    return chart;
  };
})();
