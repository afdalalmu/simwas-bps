document.addEventListener('DOMContentLoaded', function () {

    const el = (id) => document.getElementById(id);

    const kode     = el('kode_klasifikasi');
    const judul    = el('judul_berkas');
    const skkaa    = el('skkaa');
    const unit     = el('unit_cipta');
    const retensi  = el('masa_retensi');

    if (!kode) return; // halaman lain, stop

    // KODE KLASIFIKASI
    kode.addEventListener('input', () => {
        el('ringkasan-kode').innerText = kode.value || '-';
    });

    // JUDUL
    judul.addEventListener('input', () => {
        el('ringkasan-judul').innerText = judul.value || '-';
    });

    // SKKAA
    skkaa.addEventListener('change', () => {
        const badge = el('ringkasan-skkaa');
        badge.innerText = skkaa.value || '-';

        badge.className = 'badge';
        if (skkaa.value === 'BIASA') badge.classList.add('badge-success');
        if (skkaa.value === 'TERBATAS') badge.classList.add('badge-warning');
        if (skkaa.value === 'RAHASIA') badge.classList.add('badge-danger');
    });

    // UNIT CIPTA
    unit.addEventListener('change', () => {
        el('ringkasan-unit').innerText = unit.value || '-';
    });

    // MASA RETENSI
    retensi.addEventListener('input', () => {
        el('ringkasan-retensi').innerText =
            (retensi.value || 0) + ' Tahun';
    });

});
