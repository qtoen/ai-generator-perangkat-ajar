import React from "react";
import { Loader2, AlertCircle, Settings } from "lucide-react";
import { AppData } from "../types";

interface InputSectionProps {
  appData: AppData;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleGenerateGlobal: () => Promise<void>;
  isGenerating: boolean;
  progressMsg: string;
  errorMsg: string;
}

export function InputSection({
  appData,
  handleChange,
  handleGenerateGlobal,
  isGenerating,
  progressMsg,
  errorMsg,
}: InputSectionProps) {
  return (
    <div className="max-w-5xl mx-auto w-full bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col print:hidden no-print">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 rounded-t-xl">
        <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
          <Settings className="w-5 h-5 text-blue-900" />
          Input Data Global Perangkat Ajar (1 Tahun Ajaran)
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          Lengkapi data identitas guru, sekolah, elemen kurikulum, kalender akademik, dan kriteria penilaian. AI akan merumuskan draf utuh secara otomatis.
        </p>
      </div>

      <div className="p-6 overflow-y-auto space-y-8 flex-1">
        {/* BLOK 1: Identitas Sekolah & Guru */}
        <section className="space-y-4">
          <h4 className="font-semibold text-blue-900 border-b border-slate-100 pb-2 flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-900 text-xs font-bold">1</span>
            Blok I: Identitas Dinas, Sekolah & Guru Pengampu
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InputField name="provinsiKota" label="Provinsi / Kota / Kabupaten" value={appData.provinsiKota} onChange={handleChange} />
            <InputField name="dinas" label="Dinas Pendidikan" value={appData.dinas} onChange={handleChange} />
            <InputField name="sekolah" label="Satuan Pendidikan (Sekolah)" value={appData.sekolah} onChange={handleChange} />
            <InputField name="alamat" label="Alamat Lengkap Sekolah" value={appData.alamat} onChange={handleChange} />
            <InputField name="mapel" label="Mata Pelajaran" value={appData.mapel} onChange={handleChange} />
            <InputField name="singkatan" label="Singkatan Mapel (Misal: INF, IPA, IND)" value={appData.singkatan} onChange={handleChange} />
            <InputField name="fase" label="Fase / Kelas (Kurikulum Merdeka)" value={appData.fase} onChange={handleChange} />
            <InputField name="tahun" label="Tahun Pelajaran" value={appData.tahun} onChange={handleChange} />
            <InputField name="alokasiWaktu" label="Alokasi Waktu Total Setahun" value={appData.alokasiWaktu} onChange={handleChange} />
            <InputField name="jpMinggu" label="Jumlah JP Per Minggu" value={appData.jpMinggu} onChange={handleChange} />
            <InputField name="jpPertemuan" label="Durasi Pertemuan Pembelajaran" value={appData.jpPertemuan} onChange={handleChange} placeholder="Contoh: 3 JP (120 Menit)" />
            <InputField name="guru" label="Nama Lengkap Guru" value={appData.guru} onChange={handleChange} />
            <InputField name="nipGuru" label="NIP Guru (Tulis '-' jika non-PNS)" value={appData.nipGuru} onChange={handleChange} />
            <InputField name="kepsek" label="Nama Kepala Sekolah" value={appData.kepsek} onChange={handleChange} />
            <InputField name="nipKepsek" label="NIP Kepala Sekolah" value={appData.nipKepsek} onChange={handleChange} />
            <InputField name="kotaTanggal" label="Kota & Tanggal TTD Dokumen" value={appData.kotaTanggal} onChange={handleChange} />
          </div>
        </section>

        {/* BLOK 2: Capaian Pembelajaran & Elemen */}
        <section className="space-y-4">
          <h4 className="font-semibold text-blue-900 border-b border-slate-100 pb-2 flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-900 text-xs font-bold">2</span>
            Blok II: Daftar Elemen & Capaian Pembelajaran (CP)
          </h4>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Daftar Elemen & Kode Singkat (Pisahkan dengan baris baru)
              </label>
              <textarea
                name="elemenList"
                rows={3}
                value={appData.elemenList}
                onChange={handleChange}
                className="w-full text-xs font-mono rounded-md border-slate-300 border p-2.5 bg-slate-50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                placeholder="Format: [Nomor] | [Kode Elemen] | [Nama Elemen - Subtopik]&#10;Contoh:&#10;1 | BK | Berpikir Komputasional - Himpunan Data&#10;2 | LD | Literasi Digital - Etika Digital"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                CP Umum / Rasional Mata Pelajaran
              </label>
              <textarea
                name="cpUmum"
                rows={3}
                value={appData.cpUmum}
                onChange={handleChange}
                className="w-full text-xs rounded-md border-slate-300 border p-2.5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                placeholder="Masukkan capaian umum kurikulum merdeka mata pelajaran Anda..."
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Deskripsi Capaian Pembelajaran (CP) Per Elemen
              </label>
              <textarea
                name="cpElemen"
                rows={5}
                value={appData.cpElemen}
                onChange={handleChange}
                className="w-full text-xs rounded-md border-slate-300 border p-2.5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                placeholder="Deskripsikan CP per Elemen secara berurutan sesuai elemen di atas..."
              />
            </div>
          </div>
        </section>

        {/* BLOK 3: Kalender & Kriteria Penilaian */}
        <section className="space-y-4">
          <h4 className="font-semibold text-blue-900 border-b border-slate-100 pb-2 flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-900 text-xs font-bold">3</span>
            Blok III: Kalender Pendidikan & Rentang Nilai KKTP
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Analisis Minggu Efektif (Kalender Akademik)
              </label>
              <textarea
                name="kalender"
                rows={7}
                value={appData.kalender}
                onChange={handleChange}
                className="w-full text-xs font-mono rounded-md border-slate-300 border p-2.5 bg-slate-50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                placeholder="Struktur kalender per semester..."
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Rentang Nilai & Predikat Kriteria Ketuntasan (KKTP)
              </label>
              <textarea
                name="rentangNilai"
                rows={7}
                value={appData.rentangNilai}
                onChange={handleChange}
                className="w-full text-xs font-mono rounded-md border-slate-300 border p-2.5 bg-slate-50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                placeholder="Format: Level | Deskripsi | Rentang Skor | Predikat"
              />
            </div>
          </div>
        </section>
      </div>

      <div className="p-6 border-t border-slate-100 bg-slate-50/90 rounded-b-xl flex flex-col items-center sticky bottom-0 z-20 backdrop-blur-sm">
        {progressMsg && (
          <div className="w-full mb-4 px-4 py-3 bg-blue-100 text-blue-900 rounded-md text-sm font-medium flex items-center justify-center space-x-2 animate-pulse border border-blue-200">
            <Loader2 className="animate-spin h-5 w-5" />
            <span>{progressMsg}</span>
          </div>
        )}
        {errorMsg && (
          <div className="w-full mb-4 px-4 py-3 bg-red-100 text-red-900 rounded-md text-sm font-medium flex items-center justify-center space-x-2 border border-red-200">
            <AlertCircle className="h-5 w-5" />
            <span>{errorMsg}</span>
          </div>
        )}
        <button
          onClick={handleGenerateGlobal}
          disabled={isGenerating}
          style={{ backgroundColor: "#1c7e8e" }}
          className="w-full md:w-2/3 flex justify-center items-center py-4 px-6 border border-transparent rounded-lg shadow-lg text-lg font-bold text-white hover:opacity-90 focus:outline-none disabled:bg-slate-400 transition-all cursor-pointer"
        >
          {isGenerating ? "AI Sedang Memproses Dokumen 1 s.d. 6..." : "Generate Dokumen Perangkat 1 s.d. 6 Sekaligus"}
        </button>
      </div>
    </div>
  );
}

interface InputFieldProps {
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}

function InputField({ name, label, value, onChange, placeholder }: InputFieldProps) {
  return (
    <div>
      <label className="block text-[11px] font-bold text-slate-700 mb-1 uppercase tracking-wider">{label}</label>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full text-xs rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 p-2.5 border bg-white focus:outline-none text-slate-800 font-medium"
      />
    </div>
  );
}
