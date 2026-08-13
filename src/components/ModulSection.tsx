import React from "react";
import { BookOpen, Calendar, AlertCircle, Download, Printer, Settings, Loader2 } from "lucide-react";
import { AppData, GeneratedDocs, TPItem } from "../types";
import { BloggerPoster } from "./BloggerPoster";

interface ModulSectionProps {
  appData: AppData;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  generatedDocs: GeneratedDocs;
  extractedTPs: TPItem[];
  selectedTPIndex: number;
  setSelectedTPIndex: (idx: number) => void;
  handleGenerateModul: () => Promise<void>;
  isGenerating: boolean;
  progressMsg: string;
  errorMsg: string;
  handleDownloadWord: () => void;
  handlePrintHTML: () => void;
}

export function ModulSection({
  appData,
  handleChange,
  generatedDocs,
  extractedTPs,
  selectedTPIndex,
  setSelectedTPIndex,
  handleGenerateModul,
  isGenerating,
  progressMsg,
  errorMsg,
  handleDownloadWord,
  handlePrintHTML,
}: ModulSectionProps) {
  const targetTP = extractedTPs[selectedTPIndex] || null;

  const getModulTitle = () => {
    const mapel = appData.mapel || "Informatika";
    const fase = appData.fase || "Fase D / Kelas VIII";
    const sekolah = appData.sekolah || "SMP Negeri 2 Balen";
    const tpText = targetTP ? ` - ${targetTP.kode} (${targetTP.materi})` : "";
    return `Modul Ajar ${mapel} ${fase}${tpText} - ${sekolah}`;
  };

  return (
    <div className="w-full flex flex-col items-center print:hidden no-print">
      {/* Pengaturan Modul Ajar */}
      <div className="w-full max-w-5xl bg-white border border-slate-200 rounded-xl shadow-sm mb-6 p-6">
        <h3 className="font-bold text-slate-800 text-lg mb-1 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-green-700" />
          Konfigurasi Modul Ajar Presisi (Deep Learning)
        </h3>
        <p className="text-sm text-slate-500 mb-6">
          Pilih Tujuan Pembelajaran (TP). Materi, Alokasi Waktu, dan Pertemuan akan disinkronisasikan secara otomatis dari dokumen ATP yang telah Anda generate.
        </p>

        {extractedTPs.length === 0 ? (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-md text-sm flex items-start space-x-3 mb-4 shadow-sm">
            <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5 text-amber-600" />
            <div>
              <p className="font-bold mb-1">Daftar Tujuan Pembelajaran Kosong</p>
              <p className="text-xs text-amber-700">
                Silakan lakukan <strong>"Generate Dokumen Perangkat 1 s.d. 6"</strong> di tab <strong>Data Global (Input)</strong> terlebih dahulu. AI akan menyusun ATP terlebih dahulu, kemudian mengurai dan memindahkan daftar TP & Materi ke tab ini secara otomatis!
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-blue-900 mb-2 uppercase tracking-wide">
                Pilih Rumusan Tujuan Pembelajaran (TP)
              </label>
              <select
                value={selectedTPIndex}
                onChange={(e) => setSelectedTPIndex(Number(e.target.value))}
                className="w-full text-xs rounded-md border-slate-300 shadow-sm focus:border-blue-500 p-3 border bg-slate-50 font-semibold text-slate-700 focus:outline-none"
              >
                {extractedTPs.map((tp, idx) => (
                  <option key={idx} value={idx}>
                    [{tp.kode}] {tp.tujuan} (Materi: {tp.materi})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">Materi Pokok Pembelajaran</label>
              <div className="w-full text-xs rounded-md border border-slate-200 p-3 bg-slate-100 text-slate-700 min-h-[46px] font-medium flex items-center">
                {targetTP ? targetTP.materi : "Belum ditentukan"}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">Alokasi Pembelajaran & Pertemuan</label>
              <div className="w-full text-xs rounded-md border border-slate-200 p-3 bg-slate-100 text-slate-700 min-h-[46px] flex items-center space-x-2 font-medium">
                <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
                <span>
                  {targetTP ? `${targetTP.pertemuan} Pertemuan (Total ${targetTP.jp} JP)` : "0 JP / 0 Pertemuan"}
                </span>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wide">Model Pembelajaran Aktif</label>
              <select
                name="modelPembelajaran"
                value={appData.modelPembelajaran}
                onChange={handleChange}
                className="w-full text-xs rounded-md border-slate-300 shadow-sm focus:border-blue-500 p-3 border bg-white focus:outline-none font-medium"
              >
                <option value="Problem Based Learning (PBL)">Problem Based Learning (PBL) - Pembelajaran Berbasis Masalah</option>
                <option value="Project Based Learning (PjBL)">Project Based Learning (PjBL) - Pembelajaran Berbasis Proyek</option>
                <option value="Discovery Learning">Discovery Learning - Penemuan Mandiri Terbimbing</option>
                <option value="Inquiry Learning">Inquiry Learning - Penyelidikan Ilmiah</option>
                <option value="Cooperative Learning (Jigsaw/STAD)">Cooperative Learning (Jigsaw/STAD) - Kerja Sama Kelompok</option>
                <option value="Direct Instruction (Pengajaran Langsung)">Direct Instruction - Eksplanasi & Latihan Terstruktur</option>
              </select>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-col items-center border-t border-slate-100 pt-6">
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
            onClick={handleGenerateModul}
            disabled={isGenerating || extractedTPs.length === 0}
            className="w-full md:w-2/3 flex justify-center items-center py-3.5 px-6 border border-transparent rounded-lg shadow-md text-base font-bold text-white bg-green-700 hover:bg-green-800 disabled:bg-slate-400 transition-all cursor-pointer"
          >
            {isGenerating
              ? "AI Sedang Merancang Modul..."
              : `Generate Modul Ajar (${targetTP?.pertemuan || 1} Pertemuan)`}
          </button>
        </div>
      </div>

      {/* Pratinjau Modul Ajar */}
      {generatedDocs.modul && (
        <div className="w-full h-full overflow-auto bg-[#525659] custom-scrollbar print-container relative flex flex-col flex-1">
          <div
            className="document-preview bg-white mx-auto shadow-2xl p-10 lg:p-14 text-black shrink-0 mt-8 mb-4 prose max-w-none"
            style={{ width: "100%", maxWidth: "210mm", minHeight: "297mm" }}
            dangerouslySetInnerHTML={{ __html: generatedDocs.modul }}
          />
          <div className="w-full flex justify-center space-x-4 pb-4 pt-4">
            <button
              onClick={handleDownloadWord}
              className="inline-flex items-center space-x-2 px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-md text-white bg-blue-700 hover:bg-blue-800 transition-colors cursor-pointer"
            >
              <Download className="h-5 w-5" />
              <span>Download Word (.doc)</span>
            </button>
            <button
              onClick={handlePrintHTML}
              className="inline-flex items-center space-x-2 px-6 py-3 border border-slate-300 shadow-sm text-base font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Printer className="h-5 w-5" />
              <span>Cetak / Simpan PDF</span>
            </button>
          </div>

          {/* Blogger Publication integration */}
          <div className="w-full flex justify-center pb-12">
            <BloggerPoster documentHtml={generatedDocs.modul} documentTitle={getModulTitle()} />
          </div>
        </div>
      )}
    </div>
  );
}
