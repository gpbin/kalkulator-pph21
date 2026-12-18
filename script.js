(function () {
  'use strict';

  // Tarif PPh 21 menurut PP 94/2020 (pelaksanaan UU HPP), dalam rupiah per tahun
  const BRACKETS = [
    { batas: 60000000, dasar: 0, tarif: 0.05 },
    { batas: 250000000, dasar: 3000000, tarif: 0.15 },
    { batas: 500000000, dasar: 33000000, tarif: 0.25 },
    { batas: 5000000000, dasar: 93000000, tarif: 0.30 },
    { batas: Infinity, dasar: 1443000000, tarif: 0.35 },
  ];

  const PTKP_TAHUNAN = {
    TK: 54000000, // belum menikah
    K: 58500000, // sudah menikah
  };
  const TANGGUNGAN_TAHUNAN = 4500000; // per orang, maks 3 orang
  const BIAYA_JABATAN_RATE = 0.05;
  const BIAYA_JABATAN_MAX_BULANAN = 500000;

  function formatRupiah(n) {
    return 'Rp ' + Math.round(n).toLocaleString('id-ID');
  }

  function hitungPPhTahunan(pkp) {
    if (pkp <= 0) return 0;
    let bawah = 0;
    for (const b of BRACKETS) {
      if (pkp <= b.batas) {
        return b.dasar + (pkp - bawah) * b.tarif;
      }
      bawah = b.batas;
    }
    return 0;
  }

  function formatPajak(n) {
    return n < 0 ? 'Rp 0' : formatRupiah(n);
  }

  function hitung() {
    const gaji = parseFloat(document.getElementById('gaji').value) || 0;
    const status = document.getElementById('status').value; // 'TK' atau 'K'
    const tanggungan = Math.min(parseInt(document.getElementById('tanggungan').value) || 0, 3);

    // Iuran yang dibayar karyawan (mengurangi PKP dan gaji nett)
    const bpjsKes = parseFloat(document.getElementById('bpjsKes').value) || 0;
    const jht = parseFloat(document.getElementById('jht').value) || 0;
    const jp = parseFloat(document.getElementById('jp').value) || 0;
    const pensiun = parseFloat(document.getElementById('pensiun').value) || 0;

    // Iuran yang dibayar sepenuhnya perusahaan (tidak mengurangi gaji nett)
    const jkk = parseFloat(document.getElementById('jkk').value) || 0;
    const jkm = parseFloat(document.getElementById('jkm').value) || 0;

    // PTKP per bulan
    const ptkpTahunan = PTKP_TAHUNAN[status] + tanggungan * TANGGUNGAN_TAHUNAN;
    const ptkpBulanan = ptkpTahunan / 12;

    // Biaya jabatan 5%, maks Rp 500.000 per bulan
    const biayaJabatan = Math.min(gaji * BIAYA_JABATAN_RATE, BIAYA_JABATAN_MAX_BULANAN);

    // Non-TKP yang mengurangi PKP (hanya yang ditanggung karyawan)
    const nonTkpBulanan = ptkpBulanan + biayaJabatan + bpjsKes + jht + jp + pensiun;

    const pkpTahunan = Math.max(0, (gaji - nonTkpBulanan) * 12);
    const pphTahunan = hitungPPhTahunan(pkpTahunan);
    const pphBulanan = pphTahunan / 12;

    const potonganLain = bpjsKes + jht + jp + pensiun;
    const totalPotongan = pphBulanan + potonganLain;
    const gajiNett = gaji - totalPotongan;
    const biayaPerusahaan = jkk + jkm;

    // Render ringkasan
    document.getElementById('nilaiPph').textContent = formatPajak(pphBulanan);
    document.getElementById('nilaiLain').textContent = formatRupiah(potonganLain);
    document.getElementById('nilaiNett').textContent = formatRupiah(gajiNett);

    // Detail PKP
    document.getElementById('detPtkl').textContent = formatRupiah(ptkpTahunan);
    document.getElementById('detPtklBln').textContent = formatRupiah(ptkpBulanan);
    document.getElementById('detBj').textContent = formatRupiah(biayaJabatan);
    document.getElementById('detPkp').textContent = formatRupiah(pkpTahunan);
    document.getElementById('detPphTahunan').textContent = formatRupiah(pphTahunan);

    // Tabel breakdown
    const tbody = document.getElementById('tbodyBreakdown');
    tbody.innerHTML = '';

    const rows = [
      { label: 'Gaji bruto per bulan', nominal: gaji, cls: '', keterangan: 'Input gaji bruto' },
      { label: 'PTKP (penghasilan tidak kena pajak) per bulan', nominal: -ptkpBulanan, cls: 'penghemat', keterangan: status === 'K' ? 'K/0 + tanggungan' : 'TK/0' },
      { label: 'Biaya jabatan (5%, maks Rp 500.000/bln)', nominal: -biayaJabatan, cls: 'penghemat', keterangan: 'Dikenakan pada gaji bruto' },
      { label: 'BPJS Kesehatan (iuran peserta 1%)', nominal: -bpjsKes, cls: bpjsKes ? 'potongan' : '', keterangan: 'Dibayar karyawan' },
      { label: 'BPJS Ketenagakerjaan – JHT (karyawan 2%)', nominal: -jht, cls: jht ? 'potongan' : '', keterangan: 'Dibayar karyawan' },
      { label: 'BPJS Ketenagakerjaan – JP (karyawan 1%)', nominal: -jp, cls: jp ? 'potongan' : '', keterangan: 'Dibayar karyawan' },
      { label: 'Iuran pensiun wajib', nominal: -pensiun, cls: pensiun ? 'potongan' : '', keterangan: 'Jika ada' },
      { label: 'PKP per bulan (dasar hitung PPh 21)', nominal: (gaji - nonTkpBulanan), cls: '', keterangan: 'Bruto − non-TKP' },
      { label: 'PPh 21 per bulan (tarif progresif tahunan)', nominal: pphBulanan, cls: 'potongan', keterangan: 'PPh 21 tahunan / 12' },
      { label: 'Total potongan dari gaji', nominal: totalPotongan, cls: 'total', keterangan: 'PPh 21 + BPJS + pensiun' },
      { label: 'Gaji bersih (nett) per bulan', nominal: gajiNett, cls: 'total', keterangan: 'Bruto − total potongan' },
      { label: 'BPJS Ketenagakerjaan – JKK (perusahaan)', nominal: jkk, cls: '', keterangan: 'Bebani perusahaan, tidak dipotong dari gaji' },
      { label: 'BPJS Ketenagakerjaan – JKM (perusahaan)', nominal: jkm, cls: '', keterangan: 'Bebani perusahaan, tidak dipotong dari gaji' },
      { label: 'Total biaya BPJS perusahaan', nominal: biayaPerusahaan, cls: '', keterangan: 'JKK + JKM' },
    ];

    rows.forEach(function (row) {
      const tr = document.createElement('tr');
      if (row.cls) tr.classList.add(row.cls);

      const tdLabel = document.createElement('td');
      tdLabel.textContent = row.label;

      const tdNominal = document.createElement('td');
      tdNominal.className = 'nominal';
      tdNominal.textContent = formatPajak(row.nominal);

      const tdKet = document.createElement('td');
      tdKet.textContent = row.keterangan;

      tr.appendChild(tdLabel);
      tr.appendChild(tdNominal);
      tr.appendChild(tdKet);
      tbody.appendChild(tr);
    });

    document.getElementById('hasil').classList.remove('hidden');
    document.getElementById('hasil').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.getElementById('formKalkulator').addEventListener('submit', hitung);
})();
