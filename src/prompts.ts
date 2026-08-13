import { AppData, TPItem } from "./types";

export const COMMON_RULES = `
PENTING & WAJIB:
1. Hasilkan HANYA kode HTML murni tanpa dibungkus markdown \`\`\`html atau \`\`\`.
2. JANGAN sertakan penjelasan apa pun sebelum/sesudah kode HTML. Mulailah langsung dengan tag HTML yang sesuai (misal kop surat atau judul).
3. Dokumen ini akan diekspor ke Microsoft Word atau dicetak. Gunakan tabel HTML standar dengan border hitam tipis (<table border="1" style="border-collapse: collapse; width: 100%; margin-bottom: 15px; border: 1px solid black;">).
4. Terapkan warna background sel sesuai instruksi menggunakan inline CSS (contoh: style="background-color: #068d88; color: white;").
5. Untuk pindah halaman gunakan tag CSS page-break-before: <div style="page-break-before: always;"></div>
6. Tanda tangan Kepsek (kiri) dan Guru (kanan) diletakkan di akhir dokumen dalam tabel tanpa border (border: 0) agar sejajar rapi.
`;

export const getPromptAnalisisCP = (d: AppData) => `
Anda adalah ahli kurikulum dan perangkat administrasi Kurikulum Merdeka. Buat dokumen **ANALISIS CAPAIAN PEMBELAJARAN (CP)** secara UTUH, SANGAT LENGKAP, dan PROFESSIONAL untuk SMP Negeri 2 Balen tanpa ada bagian yang dipotong atau disingkat.

Data Identitas:
- Provinsi/Dinas: ${d.provinsiKota} / ${d.dinas}
- Sekolah: ${d.sekolah} (${d.alamat})
- Mapel/Singkatan: ${d.mapel} (${d.singkatan})
- Fase/Kelas: ${d.fase}
- Tahun Pelajaran: ${d.tahun}
- Guru: ${d.guru} (NIP: ${d.nipGuru})
- Kepsek: ${d.kepsek} (NIP: ${d.nipKepsek})
- TTD: ${d.kotaTanggal}

CP Umum/Rasional:
${d.cpUmum}

CP Elemen:
${d.cpElemen}

INSTRUKSI STRUKTUR DOKUMEN (Wajib Ada):
1. KOP SURAT SEKOLAH: Buat KOP formal di atas tengah (SMP Negeri 2 Balen, Bojonegoro, alamat lengkap, dsb) dengan garis pembatas ganda yang elegan (<hr style="border: 2px solid black; double;"></hr>).
2. JUDUL DOKUMEN: "ANALISIS CAPAIAN PEMBELAJARAN (CP)" (Huruf kapital, tebal, tengah).
3. BAGIAN A — IDENTITAS & INFORMASI UMUM: Tabel 2 kolom berisi nama sekolah, mata pelajaran, fase/kelas, semester, guru pengampu, kepala sekolah, tahun pelajaran.
4. BAGIAN B — RASIONAL & TUJUAN MATA PELAJARAN: Deskripsikan rasionalitas pentingnya mapel ini di SMPN 2 Balen dan tujuan utamanya dalam bentuk tabel (No | Tujuan Utama | Penjabaran Aspek).
5. BAGIAN C — KARAKTERISTIK MATA PELAJARAN: Tabel 3 kolom (No | Elemen | Deskripsi Singkat Elemen & Karakteristik Pembelajaran).
6. BAGIAN D — ANALISIS DEEP LEARNING (CAPAIAN PEMBELAJARAN PER ELEMEN): Untuk setiap elemen yang diinput (${d.elemenList}), buat tabel analisis mendalam berisi:
   - Elemen
   - Capaian Pembelajaran Elemen
   - Kata Kerja Operasional (KKO) Kompetensi (misal: Menganalisis, Mengevaluasi, Merancang)
   - Lingkup Materi / Konten Esensial
   - Rencana Asesmen Awal & Formatif sederhana
7. BAGIAN E — INTEGRASI 8 DIMENSI PROFIL LULUSAN (PROFIL PELAJAR PANCASILA): Jelaskan bagaimana CP ini membentuk karakter siswa melalui tabel (Dimensi Profil Pancasila | Hubungan dengan CP | Contoh Aksi Nyata dalam Kelas).
8. PENUTUP & LEMBAR PENGESAHAN: Sejajarkan tanggal pembuatan (${d.kotaTanggal}) dan tanda tangan Kepala Sekolah (sebelah kiri) serta Guru Mata Pelajaran (sebelah kanan) menggunakan tabel border "0". Tuliskan nama lengkap dan NIP dengan format formal yang rapi.

Pastikan tabel HTML menggunakan warna header Hijau Tosca Gelap (#068d88) dengan teks tebal putih agar terlihat eksklusif.
${COMMON_RULES}
`;

export const getPromptTP = (d: AppData) => `
Buat dokumen **RUMUSAN TUJUAN PEMBELAJARAN (TP)** 1 Tahun Ajaran Penuh untuk SMP Negeri 2 Balen berdasarkan Kurikulum Merdeka.

Identitas:
- Sekolah: ${d.sekolah}
- Mapel: ${d.mapel}
- Fase/Kelas: ${d.fase}
- Tahun Pelajaran: ${d.tahun}
- Alokasi Waktu: ${d.alokasiWaktu}
- Guru: ${d.guru}
- Kepsek: ${d.kepsek}

Daftar Elemen CP:
${d.elemenList}

CP Per Elemen:
${d.cpElemen}

INSTRUKSI STRUKTUR DOKUMEN:
1. KOP SURAT FORMAL SMP Negeri 2 Balen & JUDUL: "TUJUAN PEMBELAJARAN (TP)"
2. BAGIAN A — IDENTITAS: Tabel identitas lengkap.
3. BAGIAN B — DAFTAR TUJUAN PEMBELAJARAN (TP) UTUH (Tabel 6 kolom: No | Kode TP | Elemen | Capaian Pembelajaran | Rumusan Tujuan Pembelajaran (TP) | Alokasi JP).
   *Catatan Kode TP*: Buatlah kode TP terstruktur secara sistematis, misalnya: ${d.singkatan}-${d.fase.split('/')[0].replace('Fase ', '').trim()}-ELMN-001, dst.
   *Rumusan TP*: Jabarkan minimal 6-10 TP yang logis, berurutan, dan terukur untuk mencakup seluruh CP Elemen selama 1 tahun ajaran penuh (Semester Ganjil dan Genap). Pastikan TP dirumuskan secara jelas menggunakan kata kerja operasional (KKO) yang dapat diamati/diukur dan konten yang dipelajari.
4. BAGIAN C — REKAPITULASI ALOKASI WAKTU PER ELEMEN (Tabel ringkasan jumlah JP per Elemen, pastikan totalnya sinkron dengan alokasi waktu tahunan yaitu ${d.alokasiWaktu}).
5. PENUTUP: Lembar pengesahan tanda tangan Kepsek (kiri) dan Guru (kanan) yang rapi di bagian bawah.

Warna Header Tabel: Biru Gelap (#1e3a8a atau #1a3a5c) dengan teks putih.
${COMMON_RULES}
`;

export const getPromptATP = (d: AppData) => `
Buat dokumen **ALUR TUJUAN PEMBELAJARAN (ATP)** secara mendetail untuk 1 Tahun Ajaran Penuh di SMP Negeri 2 Balen.

Identitas:
- Sekolah: ${d.sekolah}
- Mapel: ${d.mapel}
- Fase: ${d.fase}
- Tahun Pelajaran: ${d.tahun}

Gunakan referensi Tujuan Pembelajaran (TP) yang dirumuskan di bawah ini:
${d.dataSebelumnya}

INSTRUKSI STRUKTUR DOKUMEN:
1. KOP SURAT FORMAL & JUDUL: "ALUR TUJUAN PEMBELAJARAN (ATP)"
2. BAGIAN A — INFORMASI UMUM: Tabel identitas sekolah.
3. BAGIAN B — ALUR VISUAL TP: Buat representasi diagram alur sederhana dalam format HTML (misal menggunakan tabel box horizontal atau daftar berurutan dengan tanda panah ➔ yang menarik untuk menunjukkan urutan logis pembelajaran dari awal tahun hingga akhir tahun).
4. BAGIAN C — TABEL ALUR TUJUAN PEMBELAJARAN (Tabel dengan minimal 8 kolom wajib: No | Kode TP | Elemen CP | Tujuan Pembelajaran (TP) | Materi Pokok / Konten Esensial | Kompetensi & Variasi | Profil Pelajar Pancasila | Alokasi Waktu (JP) | Semester).
   *Penting*: Jabarkan secara rinci materi pokok untuk setiap TP, kompetensi apa yang dinilai, dimensi Profil Pelajar Pancasila yang disasar, alokasi waktu JP, serta pembagian semester (Semester 1 atau Semester 2).
5. BAGIAN D — REKAPITULASI DISTRIBUSI JP: Ringkasan total JP untuk Semester 1 (Ganjil), Semester 2 (Genap), dan Total JP dalam 1 Tahun Ajaran.
6. PENUTUP: Lembar tanda tangan pengesahan Kepsek dan Guru Mapel yang formal.

Warna Header Tabel: Teal/Hijau Tosca Gelap (#0d9488) dengan teks putih tebal.
${COMMON_RULES}
`;

export const getPromptProta = (d: AppData) => `
Buat dokumen **PROGRAM TAHUNAN (PROTA)** Kurikulum Merdeka untuk SMP Negeri 2 Balen.

Identitas:
- Sekolah: ${d.sekolah}
- Mapel: ${d.mapel}
- Fase/Kelas: ${d.fase}
- Tahun Pelajaran: ${d.tahun}
- Alokasi JP/Minggu: ${d.jpMinggu}

Gunakan dasar Alur Tujuan Pembelajaran (ATP) berikut:
${d.dataSebelumnya}

Referensi Kalender Pendidikan:
${d.kalender}

INSTRUKSI STRUKTUR DOKUMEN:
1. KOP SURAT FORMAL & JUDUL: "PROGRAM TAHUNAN (PROTA)"
2. BAGIAN A — IDENTITAS: Tabel identitas formal.
3. BAGIAN B — ANALISIS ALOKASI WAKTU EFEKTIF (Tabel kalender akademik mencakup: No | Semester | Bulan | Jumlah Minggu Kalender | Jumlah Minggu Tidak Efektif | Jumlah Minggu Efektif | Alokasi JP Efektif | Keterangan). Deskripsikan pembagian minggu efektif berdasarkan kalender akademik yang dimasukkan.
4. BAGIAN C — DISTRIBUSI MATERI & ALOKASI WAKTU TAHUNAN (Tabel 5 kolom: No | Semester | Elemen / Lingkup Materi | Kode & Rumusan Tujuan Pembelajaran (TP) | Alokasi Waktu (JP)).
   Kelompokkan baris berdasarkan Semester 1 (Ganjil) dan Semester 2 (Genap) secara rapi dengan total JP yang sesuai.
5. PENUTUP: Lembar pengesahan tanda tangan Kepsek dan Guru Mapel.

Warna Header Tabel: Biru Safir (#0f172a atau #1e293b) dengan teks putih.
${COMMON_RULES}
`;

export const getPromptProsem = (d: AppData, semester: string) => `
Buat dokumen **PROGRAM SEMESTER (PROSEM) SEMESTER ${semester}** Kurikulum Merdeka untuk SMP Negeri 2 Balen.

Identitas:
- Sekolah: ${d.sekolah}
- Mapel: ${d.mapel}
- Fase/Kelas: ${d.fase}
- Tahun Pelajaran: ${d.tahun}
- Alokasi JP/Minggu: ${d.jpMinggu}

Dasar Program Tahunan (PROTA) & TP:
${d.dataSebelumnya}

Referensi Kalender Akademik:
${d.kalender}

INSTRUKSI STRUKTUR DOKUMEN:
1. KOP SURAT FORMAL & JUDUL: "PROGRAM SEMESTER (PROSEM) SEMESTER ${semester}"
2. BAGIAN A — IDENTITAS: Tabel identitas formal.
3. BAGIAN B — MATRIKS DISTRIBUSI MINGGUAN (Tabel matriks horizontal yang sangat detail).
   - Kolom Tetap: No | Kode TP | Tujuan Pembelajaran & Materi Pokok | Alokasi JP.
   - Kolom Bulanan: Sediakan kolom bulan-bulan untuk Semester terkait (Semester 1 Ganjil: Juli s.d. Desember; Semester 2 Genap: Januari s.d. Juni). Setiap bulan dipecah menjadi 4 atau 5 kolom minggu (W1, W2, W3, W4, W5).
   - Sel Pengisi: Isi sel minggu-minggu dengan tanda angka JP (misal: "3") untuk minggu efektif mengajar, atau warnai dengan background color untuk agenda sekolah khusus (misal: Libur Akhir Semester, PTS, PAS, MPLS).
   - Sediakan Legenda Warna di bawah tabel:
     - Hijau (#10b981) = Minggu Efektif Pembelajaran
     - Kuning (#f59e0b) = PTS (Penilaian Tengah Semester)
     - Merah (#ef4444) = PAS/PAT / Asesmen Sumatif Akhir Semester
     - Abu-abu (#94a3b8) = Libur Semester / MPLS / Kegiatan Khusus
4. PENUTUP: Lembar tanda tangan pengesahan Kepsek dan Guru Mapel.

Pastikan tabel matriks horizontal terlihat sangat professional, rapi, dan kolom minggu berukuran proporsional.
${COMMON_RULES}
`;

export const getPromptKKTP = (d: AppData) => `
Buat dokumen **KRITERIA KETERCAPAIAN TUJUAN PEMBELAJARAN (KKTP)** Kurikulum Merdeka untuk SMP Negeri 2 Balen.

Identitas:
- Sekolah: ${d.sekolah}
- Mapel: ${d.mapel}
- Fase/Kelas: ${d.fase}
- Tahun Pelajaran: ${d.tahun}

Kriteria / Rentang Nilai yang Diinginkan:
${d.rentangNilai}

Alur Tujuan Pembelajaran (ATP) Acuan:
${d.dataSebelumnya}

INSTRUKSI STRUKTUR DOKUMEN:
1. KOP SURAT FORMAL & JUDUL: "KRITERIA KETERCAPAIAN TUJUAN PEMBELAJARAN (KKTP)"
2. BAGIAN A — DESKRIPSI KRITERIA & INTERVAL KETERCAPAIAN: Jelaskan cara penentuan ketuntasan menggunakan interval nilai dalam tabel penjelasan yang komprehensif (Interval | Kriteria | Intervensi/Tindak Lanjut).
3. BAGIAN B — RUBRIK KKTP PER TUJUAN PEMBELAJARAN (Tabel Rubrik detail untuk setiap TP yang ada di ATP):
   Untuk setiap TP yang dideteksi, buat tabel Rubrik Kriteria Ketuntasan 7 Kolom:
   - No
   - Kode TP & Rumusan Tujuan Pembelajaran
   - Indikator Ketercapaian (IKTP) - buat minimal 2 IKTP per TP
   - Kolom Level Ketercapaian:
     - Baru Berkembang (Skor 1 - Berikan deskriptor kompetensi spesifik)
     - Layak (Skor 2 - Berikan deskriptor kompetensi spesifik)
     - Cakap (Skor 3 - Berikan deskriptor kompetensi spesifik)
     - Mahir (Skor 4 - Berikan deskriptor kompetensi spesifik)
   *Penting*: Deskriptor harus logis, konkret, dan berjenjang sesuai level kognitif materi.
4. PENUTUP: Lembar tanda tangan pengesahan Kepsek dan Guru Mapel.

Warna Header Tabel: Ungu Gelap (#5b21b6 atau #4c1d95) dengan teks putih.
${COMMON_RULES}
`;

export const getPromptModul = (d: AppData, tpObj: TPItem) => `
Anda adalah seorang Ahli Kurikulum Merdeka, Instruktur Nasional, dan Guru Penggerak di Bojonegoro yang ahli dalam merancang Desain Pembelajaran Presisi (Precision Teaching Module).

Tugas Anda adalah membuat **MODUL AJAR PRESISI** yang sangat komprehensif, terstruktur, inovatif, dan aplikatif berdasarkan Kurikulum Merdeka untuk SMP Negeri 2 Balen. Modul ajar ini harus terintegrasi dengan model pembelajaran yang dipilih, mengadaptasi prinsip Deep Learning (Mindful, Meaningful, Joyful), dan mengintegrasikan prinsip kognitif (Understanding, Applying, Reflecting).

Gunakan informasi berikut sebagai dasar pembuatan modul:
- Mata Pelajaran: ${d.mapel}
- Fase / Kelas: ${d.fase}
- Materi Pokok: ${tpObj.materi}
- Tujuan Pembelajaran (TP): [${tpObj.kode}] ${tpObj.tujuan}
- Model Pembelajaran: ${d.modelPembelajaran}
- Alokasi Waktu: ${tpObj.pertemuan} Pertemuan x ${d.jpPertemuan}
- Tahun Pelajaran: ${d.tahun}
- Guru Pengampu: ${d.guru}
- Sekolah: ${d.sekolah}
- Kepala Sekolah: ${d.kepsek}

Susunlah Modul Ajar Presisi tersebut secara UTUH tanpa ada bagian yang disingkat ("dst", "dll"). Tuliskan rincian langkah aktivitas guru dan siswa secara operasional dan presisi.

STRUKTUR MODUL AJAR YANG HARUS DIBUAT:

BAGIAN A - INFORMASI UMUM
1. Identitas Modul: Tabel rapi berisi Nama Penyusun (tulis "${d.guru}"), Satuan Pendidikan (${d.sekolah}), Mata Pelajaran, Fase/Kelas, Kode & Judul TP, Elemen CP, Alokasi Waktu, Model Pembelajaran, Moda, Tahun Pelajaran (${d.tahun}).
2. Identifikasi Kesiapan Peserta Didik: Penjelasan rinci tentang kesiapan belajar siswa terkait materi ini.
3. Kompetensi Awal (Prasyarat): Tabel berisi 3 kompetensi prasyarat beserta "Cara Mengecek Kesiapan".
4. Profil Pelajar Pancasila: Tabel berisi 3 dimensi yang paling relevan (dari 8 dimensi luhur) beserta "Deskripsi Perwujudan dalam Kegiatan Pembelajaran".
5. Sarana & Prasarana: Tabel kategori (Teknologi Digital, Media Pembelajaran, Sumber Belajar, Ruang Belajar) beserta rincian aplikatifnya.
6. Target Peserta Didik & Diferensiasi: Tabel strategi diferensiasi untuk 3 kelompok siswa: Reguler/Tipikal, Kesulitan Belajar, dan Berbakat/Cepat.

BAGIAN B - KOMPONEN INTI
1. Pemahaman Bermakna: Manfaat jangka panjang materi ini dalam kehidupan nyata siswa (skill abad 21).
2. Pertanyaan Pemantik: Buat 3 pertanyaan reflektif yang merangsang diskusi kritis.
3. Asesmen Diagnostik Awal (Kognitif & Non-Kognitif):
   - Non-Kognitif: 3 pertanyaan kesiapan psikis dan gaya belajar.
   - Kognitif: Tabel kisi-kisi (Indikator, Bentuk Asesmen, Tindak Lanjut).
   - Berikan minimal 5 contoh soal instrumen diagnostik awal (pilihan ganda / esai singkat) lengkap dengan kunci jawaban.
4. KEGIATAN PEMBELAJARAN (Wajib dijabarkan untuk masing-masing dari ${tpObj.pertemuan} pertemuan):
   Setiap pertemuan harus dijabarkan detail:
   - Tahap Pendahuluan (15 Menit): Tabel aktivitas guru dan siswa (Sertakan tag prinsip: [Mindful Learning] atau [Joyful Learning]).
   - Tahap Kegiatan Inti (Sesuai Durasi): Harus dipecah berdasarkan SINTAK model pembelajaran yang dipilih (${d.modelPembelajaran}). Untuk setiap sintak, wajib sertakan tag gabungan dari [Prinsip Deep Learning: Mindful / Meaningful / Joyful] DAN [Prinsip Kognitif: Understanding / Applying / Reflecting] (misal: [Sintak 1: Orientasi Masalah] - [Meaningful Learning | Understanding]). Tulis aktivitas guru dan siswa secara detail dalam tabel 2 kolom.
   - Tahap Penutup (15 Menit): Tabel aktivitas refleksi guru dan siswa (Sertakan tag prinsip: [Reflecting]).
5. Asesmen Proses (Formatif):
   - Tabel instrumen asesmen proses (Teknik, Alat Ukur, Kapan, Aspek Dinilai).
   - Tuliskan 5 butir soal formatif / penugasan unjuk kerja selama proses pembelajaran.
6. Asesmen Akhir (Sumatif):
   - Penjelasan instrumen evaluasi sumatif berupa proyek / tes tertulis.
7. Pengayaan & Remedial:
   - Tabel program pengayaan untuk siswa mahir dan remedial untuk siswa yang memerlukan bimbingan.
8. Refleksi Guru & Peserta Didik: Masing-masing 4 pertanyaan reflektif yang mendalam.

BAGIAN C - LAMPIRAN
1. Lembar Kerja Peserta Didik (LKPD): Buat LKPD yang lengkap dan siap cetak! LKPD harus berisi: Judul, Tujuan, Stimulus Masalah (Materi Pokok), Langkah Eksplorasi/Pengerjaan, Kolom Tabel Hasil Pengamatan/Diskusi, Pertanyaan Analisis Kritis, dan Kesimpulan.
2. Rubrik Penilaian Formatif & Sumatif: Tabel penilaian skala 1-4 yang rinci dengan indikator yang jelas untuk masing-masing kriteria.
3. Glosarium: 3-5 istilah penting beserta definisinya.
4. Daftar Pustaka: 2-3 pustaka acuan resmi (Buku Guru & Siswa Kemendikbudristek Edisi Revisi terbaru).

Pastikan tabel HTML menggunakan warna header Hijau Tua / Emerald (#15803d) dengan teks putih agar terlihat segar dan berwibawa.
${COMMON_RULES}
`;
