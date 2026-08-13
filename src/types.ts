export interface AppData {
  provinsiKota: string;
  dinas: string;
  sekolah: string;
  alamat: string;
  mapel: string;
  singkatan: string;
  fase: string;
  tahun: string;
  alokasiWaktu: string;
  jpMinggu: string;
  jpPertemuan: string;
  guru: string;
  nipGuru: string;
  kepsek: string;
  nipKepsek: string;
  kotaTanggal: string;
  elemenList: string;
  cpUmum: string;
  cpElemen: string;
  kalender: string;
  rentangNilai: string;
  modelPembelajaran: string;
  dataSebelumnya: string;
}

export interface GeneratedDocs {
  cp: string;
  tp: string;
  atp: string;
  prota: string;
  prosem1: string;
  prosem2: string;
  kktp: string;
  modul: string;
}

export interface TPItem {
  kode: string;
  tujuan: string;
  materi: string;
  jp: number;
  pertemuan: number;
}
