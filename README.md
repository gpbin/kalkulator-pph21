# Kalkulator PPh 21 Indonesia

Website sederhana untuk menghitung PPh 21 karyawan Indonesia berdasarkan tarif terbaru (UU HPP dan pelaksanaannya, PP 94/2020).

## Fitur

- Input gaji bruto per bulan
- Status pernikahan: belum menikah (TK/0) atau sudah menikah (K/0)
- Jumlah tanggungan (maksimal 3 orang)
- Input BPJS Kesehatan (iuran peserta 1%, dibayar karyawan)
- Input BPJS Ketenagakerjaan: JKK, JKM, JP, JHT
- Input iuran pensiun wajib (jika ada)
- Output: PPh 21 yang dipotong per bulan, total potongan, gaji bersih (nett)
- Tabel breakdown per komponen beserta detail PKP tahunan

## Tarif yang digunakan

PPh 21 per tahun (PP 94/2020):

| PKP per tahun | Tarif |
|---|---|
| S.d Rp 60.000.000 | 5% |
| Di atas 60 juta s.d 250 juta | Rp 3.000.000 + 15% × (PKP − 60 juta) |
| Di atas 250 juta s.d 500 juta | Rp 33.000.000 + 25% × (PKP − 250 juta) |
| Di atas 500 juta s.d 5 miliar | Rp 93.000.000 + 30% × (PKP − 500 juta) |
| Di atas 5 miliar | Rp 1.443.000.000 + 35% × (PKP − 5 miliar) |

PTKP (per tahun): TK/0 = Rp 54 juta, K/0 = Rp 58,5 juta, +Rp 4,5 juta per tanggungan (maks 3 orang).

Biaya jabatan: 5% dari gaji bruto, maksimal Rp 500.000 per bulan.

## Struktur file

- `index.html` — antarmuka dan formulir input
- `style.css` — tampilan responsif
- `script.js` — logika perhitungan PPh 21 (murni vanilla JavaScript, tidak perlu build)
- `README.md` — dokumentasi ini

## Cara menjalankan

Tidak diperlukan instalasi, build, atau web server:

1. Clone atau unduh repository ini:
   ```bash
   git clone https://github.com/gpbin/kalkulator-pph21.git
   cd kalkulator-pph21
   ```
2. Buka file `index.html` dengan browser (Chrome, Firefox, Edge, Safari, dll.).
3. Isi formulir lalu klik **Hitung PPh 21**.

Atau buka langsung melalui GitHub Pages (diaktifkan di Settings → Pages, pilih branch `main` sebagai sumber) setelah repo diaktifkan.

## Catatan

Hasil perhitungan bersifat estimasi. Untuk slip gaji resmi, sesuaikan dengan kebijakan payroll perusahaan dan perhitungan kumulatif PPh 21 tahunan (termasuk kredit PPh 21 yang sudah dipotong di bulan-bulan sebelumnya). JKK dan JKM dibayar sepenuhnya oleh perusahaan, tidak mengurangi gaji nett karyawan.

## Lisensi

MIT
