/* Halaman Kesehatan: tingkat risiko, indikator vital, dan log riwayat */
(() => {
    const HS = window.HS;
    HS.subscribe(() => {
        const risk = HS.getRisk();
        HS.setText('[data-risk-label]', risk.label);
        document.querySelector('.ring strong').classList.toggle('is-long', risk.label.length > 8);
        HS.setText('[data-risk-pct]', `${risk.pct}% Resiko`);
        document.getElementById('risk-ring').setAttribute('stroke-dasharray', `${risk.pct} 100`);
        HS.renderVitals();
        HS.renderTable();
    });
})();
