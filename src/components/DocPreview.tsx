import React from "react";
import { FileText, Download, Code, Printer } from "lucide-react";
import { AppData, GeneratedDocs } from "../types";
import { BloggerPoster } from "./BloggerPoster";

interface DocPreviewProps {
  activeTab: string;
  generatedDocs: GeneratedDocs;
  appData: AppData;
  setActiveTab: (tab: string) => void;
  handleDownloadWord: () => void;
  handleDownloadHTML: () => void;
  handlePrintHTML: () => void;
}

export function DocPreview({
  activeTab,
  generatedDocs,
  appData,
  setActiveTab,
  handleDownloadWord,
  handleDownloadHTML,
  handlePrintHTML,
}: DocPreviewProps) {
  const isLandscape = ["prosem1", "prosem2", "atp", "kktp"].includes(activeTab);
  const docHtml = (generatedDocs as any)[activeTab];

  const getDocTitle = () => {
    const mapel = appData.mapel || "Informatika";
    const fase = appData.fase || "Fase D / Kelas VIII";
    const sekolah = appData.sekolah || "SMP Negeri 2 Balen";
    
    switch (activeTab) {
      case "cp":
        return `Analisis Capaian Pembelajaran (CP) - ${mapel} ${fase} - ${sekolah}`;
      case "tp":
        return `Tujuan Pembelajaran (TP) - ${mapel} ${fase} - ${sekolah}`;
      case "atp":
        return `Alur Tujuan Pembelajaran (ATP) - ${mapel} ${fase} - ${sekolah}`;
      case "prota":
        return `Program Tahunan (Prota) - ${mapel} ${fase} - ${sekolah}`;
      case "prosem1":
        return `Program Semester (Prosem) Ganjil - ${mapel} ${fase} - ${sekolah}`;
      case "prosem2":
        return `Program Semester (Prosem) Genap - ${mapel} ${fase} - ${sekolah}`;
      case "kktp":
        return `Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) - ${mapel} ${fase} - ${sekolah}`;
      default:
        return `${activeTab.toUpperCase()} - ${mapel} ${fase} - ${sekolah}`;
    }
  };

  if (!docHtml) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-slate-400 print:hidden p-8 text-center w-full max-w-lg mx-auto">
        <FileText className="h-20 w-20 mb-6 opacity-20 text-slate-500" />
        <p className="text-xl font-medium text-slate-600 mb-2">Dokumen Belum Tersedia</p>
        <p className="text-sm text-slate-500">
          Anda perlu melakukan pengisian data di tab <strong>Data Global (Input)</strong> kemudian klik tombol <strong>Generate Dokumen</strong> terlebih dahulu.
        </p>
        <button
          onClick={() => setActiveTab("identitas")}
          className="mt-6 px-4 py-2 bg-blue-100 text-blue-900 rounded-md font-semibold hover:bg-blue-200 transition-colors cursor-pointer text-sm"
        >
          Ke Input Data Global
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full flex flex-col items-center">
      <div className="w-full h-full overflow-auto bg-[#525659] print:bg-white custom-scrollbar print-container relative flex flex-col">
        <div
          className="document-preview bg-white mx-auto shadow-2xl p-10 lg:p-14 text-black shrink-0 mt-8 mb-4 print:mt-0 print:mb-0 print:p-0"
          style={{
            width: "100%",
            maxWidth: isLandscape ? "297mm" : "210mm",
            minHeight: isLandscape ? "210mm" : "297mm",
          }}
          dangerouslySetInnerHTML={{ __html: docHtml }}
        />

        <div className="w-full flex justify-center space-x-4 pb-4 pt-4 print:hidden no-print shrink-0">
          <button
            onClick={handleDownloadWord}
            className="inline-flex items-center space-x-2 px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-md text-white bg-blue-700 hover:bg-blue-800 transition-colors cursor-pointer"
          >
            <Download className="h-5 w-5" />
            <span>Download Word (.doc)</span>
          </button>
          <button
            onClick={handleDownloadHTML}
            className="inline-flex items-center space-x-2 px-6 py-3 border border-slate-300 shadow-sm text-base font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Code className="h-5 w-5" />
            <span>Source HTML</span>
          </button>
          <button
            onClick={handlePrintHTML}
            className="inline-flex items-center space-x-2 px-6 py-3 border border-slate-300 shadow-sm text-base font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Printer className="h-5 w-5" />
            <span>Cetak / PDF</span>
          </button>
        </div>

        {/* Blogger Publication integration */}
        <div className="w-full flex justify-center pb-12 print:hidden no-print">
          <BloggerPoster documentHtml={docHtml} documentTitle={getDocTitle()} />
        </div>
      </div>
    </div>
  );
}
