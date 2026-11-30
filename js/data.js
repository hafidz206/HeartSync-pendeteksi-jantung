/* Halaman Data: tab periode, grafik, dan modal Tambah Data */
(() => {
    const HS = window.HS;
    const options = { min: 50, max: 140, step: 10, rowGap: 20.78, plotLeft: 56, labelOffset: 31, yShift: 3 };
    const vital = window.createChart(document.getElementById('vital-chart'), options);
    const sugar = window.createChart(document.getElementById('sugar-chart'), options);
    const tabs = [...document.querySelectorAll('[data-period]')];
    const selects = [...document.querySelectorAll('.select--period')];
    let period = 'mingguan';

    const render = () => {
        const data = HS.getSeries(period);
        vital.labels = sugar.labels = data.labels;
        vital.series = [
            { name: 'Detak Jantung', color: '#e9373d', values: data.hr },
            { name: 'Tekanan Darah (sistolik)', color: '#4f8ff7', values: data.sys }
        ];
        sugar.series = [{ name: 'Gula Darah', color: '#f5b700', values: data.gl }];
        vital.render();
        sugar.render();
        tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.period === period)));
        selects.forEach((s) => { s.value = period; });
        HS.renderTable();
    };

    const setPeriod = (next) => {
        if (next === period) return;
        period = next;
        render();
        HS.showToast(`Filter periode diubah ke: ${HS.PERIODS[period].name}`);
    };
    tabs.forEach((t) => t.addEventListener('click', () => setPeriod(t.dataset.period)));
    selects.forEach((s) => {
        s.innerHTML = Object.entries(HS.PERIODS).map(([key, p]) => `<option value="${key}">${p.option}</option>`).join('');
        s.addEventListener('change', () => setPeriod(s.value));
    });

    /* Modal Tambah Data */
    const modal = document.getElementById('modal');
    const form = document.getElementById('mform');
    document.getElementById('add-button').addEventListener('click', () => {
        form.reset();
        modal.showModal();
    });
    ['mcancel', 'mclose'].forEach((id) => {
        document.getElementById(id).addEventListener('click', () => modal.close());
    });
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const f = new FormData(form);
        const entry = { hr: Number(f.get('hr')), bp: f.get('bp'), gl: Number(f.get('gl')), wt: Number(f.get('wt')) };
        modal.close();
        HS.addEntry(entry);
        HS.showToast(`Data pengukuran (${entry.hr} Bpm, ${entry.bp}) berhasil dicatat!`);
    });

    HS.subscribe(render);
})();
