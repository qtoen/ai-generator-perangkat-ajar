import React, { useState, useEffect } from "react";
import {
  BookOpen,
  FileText,
  Calendar,
  Layout,
  LogOut,
  Printer,
  Code,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Settings,
  Check,
  Download,
} from "lucide-react";
import { AppData, GeneratedDocs, TPItem } from "./types";
import { LoginScreen } from "./components/LoginScreen";
import { InputSection } from "./components/InputSection";
import { ModulSection } from "./components/ModulSection";
import { DocPreview } from "./components/DocPreview";
import {
  COMMON_RULES,
  getPromptAnalisisCP,
  getPromptTP,
  getPromptATP,
  getPromptProta,
  getPromptProsem,
  getPromptKKTP,
  getPromptModul,
} from "./prompts";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("identitas");

  // App global configuration state with high quality defaults for SMPN 2 Balen Bojonegoro
  const [appData, setAppData] = useState<AppData>({
    provinsiKota: "Pemerintah Kabupaten Bojonegoro",
    dinas: "Dinas Pendidikan",
    sekolah: "SMP Negeri 2 Balen",
    alamat: "Jl. Raya Kenep No. 05 Kecamatan Balen Kabupaten Bojonegoro",
    mapel: "Informatika",
    singkatan: "INF",
    fase: "Fase D / Kelas VIII",
    tahun: "2026/2027",
    alokasiWaktu: "108 JP / Tahun",
    jpMinggu: "3 JP/Minggu",
    jpPertemuan: "3 JP (120 Menit)",
    guru: "Moch. Sujud, S.Pd",
    nipGuru: "197807052024211010",
    kepsek: "Arif Sulistiawan, M.Pd",
    nipKepsek: "197901292008011005",
    kotaTanggal: "Balen, 01 Juli 2026",
    elemenList: `1 | BK | Berpikir Komputasional - Himpunan Data & Algoritma
2 | TIK | Teknologi Informasi & Komunikasi - Pengolah Kata & Spreadsheet
3 | SK | Sistem Komputer - Interaksi Perangkat Keras & Lunak
4 | JKI | Jaringan Komputer & Internet - Transmisi Data
5 | AD | Analisis Data - Pengolahan & Visualisasi Data
6 | AP | Algoritma & Pemrograman - Dasar Coding Blok
7 | DSI | Dampak Sosial Informatika - Etika Digital & HAKI
8 | PLB | Praktik Lintas Bidang - Kolaborasi Tematis`,
    cpUmum: `Mata pelajaran Informatika bertujuan membekali peserta didik dengan computational thinking untuk memecahkan persoalan sehari-hari secara kreatif dan mandiri, serta membangun literasi digital dan tanggung jawab moral dalam pemanfaatan teknologi informasi di masyarakat.`,
    cpElemen: `Elemen Berpikir Komputasional (BK): Peserta didik mampu menerapkan computational thinking untuk menganalisis dan menyelesaikan masalah sehari-hari secara terstruktur.
Elemen Teknologi Informasi & Komunikasi (TIK): Peserta didik mampu memanfaatkan integrasi aplikasi office (word, excel, ppt) untuk laporan proyek.
Elemen Sistem Komputer (SK): Peserta didik mampu menjelaskan spesifikasi hardware, cara kerja OS, dan pengolahan data memori.
Elemen Jaringan Komputer & Internet (JKI): Peserta didik mampu merancang sambungan internet nirkabel serta menjaga keamanan akses data.
Elemen Analisis Data (AD): Peserta didik mampu memodelkan, memilah, dan merangkum set data besar menggunakan fungsi matematika spreadsheet.
Elemen Algoritma & Pemrograman (AP): Peserta didik mampu membuat program visual dengan struktur kontrol keputusan, perulangan, dan variabel.
Elemen Dampak Sosial Informatika (DSI): Peserta didik mampu memilah berita valid vs hoax, beretika di medsos, serta mematuhi undang-undang HAKI.
Elemen Praktik Lintas Bidang (PLB): Peserta didik mampu berkolaborasi merancang, mengembangkan, dan mempresentasikan karya informatika orisinal.`,
    kalender: `SEMESTER 1 (GANJIL):
Juli | 4 Minggu | 1 Minggu Tidak Efektif | MPLS & Libur Transisi
Agustus | 4 Minggu | 1 Minggu Tidak Efektif | HUT RI & Agustusan
September | 4 Minggu | 1 Minggu Tidak Efektif | Asesmen Sumatif Tengah Semester (ASTS) / ANBK
Oktober | 5 Minggu | 0 Minggu Tidak Efektif | Pembelajaran Efektif
November | 4 Minggu | 0 Minggu Tidak Efektif | Pembelajaran Efektif
Desember | 4 Minggu | 3 Minggu Tidak Efektif | ASAS & Libur Semester

SEMESTER 2 (GENAP):
Januari | 4 Minggu | 1 Minggu Tidak Efektif | Libur Tahun Baru & Awal Semester
Februari | 4 Minggu | 0 Minggu Tidak Efektif | Pembelajaran Efektif
Maret | 5 Minggu | 1 Minggu Tidak Efektif | ASTS & Libur Nyepi
April | 4 Minggu | 2 Minggu Tidak Efektif | Libur Idul Fitri
Mei | 4 Minggu | 1 Minggu Tidak Efektif | Libur Hari Besar
Juni | 5 Minggu | 2 Minggu Tidak Efektif | ASAT & Rapor Kenaikan Kelas`,
    rentangNilai: `Level 1 (Baru Berkembang): 0 - 55 | Predikat D | Intervensi khusus dan pembelajaran remedial intensif.
Level 2 (Layak): 56 - 70 | Predikat C | Bimbingan personal agar kompetensi prasyarat terpenuhi.
Level 3 (Cakap): 71 - 85 | Predikat B | Pembelajaran reguler disertai pengayaan standar.
Level 4 (Mahir): 86 - 100 | Predikat A | Mandiri menyelesaikan studi kasus kompleks (pengayaan khusus).`,
    modelPembelajaran: "Problem Based Learning (PBL)",
    dataSebelumnya: "",
  });

  const [generatedDocs, setGeneratedDocs] = useState<GeneratedDocs>({
    cp: "",
    tp: "",
    atp: "",
    prota: "",
    prosem1: "",
    prosem2: "",
    kktp: "",
    modul: "",
  });

  const [extractedTPs, setExtractedTPs] = useState<TPItem[]>([]);
  const [selectedTPIndex, setSelectedTPIndex] = useState<number>(0);

  const [isGenerating, setIsGenerating] = useState(false);
  const [progressMsg, setProgressMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setAppData((prev) => ({ ...prev, [name]: value }));
  };

  // Parser: Reads generated ATP HTML and dynamically extracts TPs
  const parseATPForModules = (atpHtmlString: string) => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(atpHtmlString, "text/html");
      const tables = doc.querySelectorAll("table");
      const tps: TPItem[] = [];

      tables.forEach((table) => {
        const rows = table.querySelectorAll("tr");
        if (rows.length < 2) return;

        // Try to identify header cell indices dynamically
        const firstRowCells = Array.from(rows[0].querySelectorAll("th, td")).map((cell) =>
          (cell.textContent || "").toLowerCase()
        );

        let codeIndex = firstRowCells.findIndex((text) => text.includes("kode") || text.includes("id"));
        let tujuanIndex = firstRowCells.findIndex((text) => text.includes("tujuan") || text.includes("kompetensi"));
        let materiIndex = firstRowCells.findIndex((text) => text.includes("materi") || text.includes("konten"));
        let jpIndex = firstRowCells.findIndex((text) => text.includes("jp") || text.includes("alokasi"));

        // Fallbacks if header detection fails
        if (codeIndex === -1) codeIndex = 1;
        if (tujuanIndex === -1) tujuanIndex = 3;
        if (materiIndex === -1) materiIndex = 4;
        if (jpIndex === -1) jpIndex = 7;

        rows.forEach((row, index) => {
          if (index === 0) return; // skip header row
          const cells = row.querySelectorAll("td");
          if (cells.length > Math.max(codeIndex, tujuanIndex, materiIndex, jpIndex)) {
            const kode = (cells[codeIndex]?.textContent || "").trim();
            const tujuan = (cells[tujuanIndex]?.textContent || "").trim();
            const materi = (cells[materiIndex]?.textContent || "").trim();
            const jpStr = (cells[jpIndex]?.textContent || "").trim();

            if (kode && tujuan && kode.length >= 2) {
              const jpNum = parseInt(jpStr.match(/\d+/)?.[0] || "6");
              const jpPerPertemuan = parseInt(appData.jpPertemuan.match(/\d+/)?.[0] || "3");
              const meetings = Math.max(1, Math.ceil(jpNum / jpPerPertemuan));

              tps.push({
                kode,
                tujuan,
                materi: materi || "Materi Umum",
                jp: jpNum,
                pertemuan: meetings,
              });
            }
          }
        });
      });

      // Filter unique items by TP code
      const uniqueTPs = Array.from(new Map(tps.map((item) => [item.kode, item])).values());
      if (uniqueTPs.length > 0) {
        setExtractedTPs(uniqueTPs);
        setSelectedTPIndex(0);
      }
    } catch (err) {
      console.error("Gagal mengekstrak TPs dari ATP:", err);
    }
  };

  // Safe wrapper for server-side API call
  const generateDocumentWithAI = async (systemInstruction: string, prompt: string) => {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, systemInstruction }),
    });

    if (!res.ok) {
      const errorJson = await res.json().catch(() => ({}));
      throw new Error(errorJson.error || `HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
    let text = data.text || "";
    // Sanitize any unsolicited markdown wrapping
    text = text.replace(/^```html\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "");
    return text;
  };

  // Generate 1 to 6 sequence
  const handleGenerateGlobal = async () => {
    setIsGenerating(true);
    setErrorMsg("");

    let currentData = { ...appData };

    try {
      setProgressMsg("1/6: Menyusun Analisis CP...");
      const cp = await generateDocumentWithAI(COMMON_RULES, getPromptAnalisisCP(currentData));
      setGeneratedDocs((prev) => ({ ...prev, cp }));

      setProgressMsg("2/6: Merumuskan Tujuan Pembelajaran (TP)...");
      const tp = await generateDocumentWithAI(COMMON_RULES, getPromptTP(currentData));
      setGeneratedDocs((prev) => ({ ...prev, tp }));
      currentData.dataSebelumnya = tp;

      setProgressMsg("3/6: Menyusun Alur Tujuan Pembelajaran (ATP)...");
      const atp = await generateDocumentWithAI(COMMON_RULES, getPromptATP(currentData));
      setGeneratedDocs((prev) => ({ ...prev, atp }));
      currentData.dataSebelumnya = atp;

      // Extract TPs and material objects
      parseATPForModules(atp);

      setProgressMsg("4/6: Menghitung Program Tahunan (Prota)...");
      const prota = await generateDocumentWithAI(COMMON_RULES, getPromptProta(currentData));
      setGeneratedDocs((prev) => ({ ...prev, prota }));
      currentData.dataSebelumnya = prota;

      setProgressMsg("5/6: Menyusun Program Semester 1 (Ganjil)...");
      const prosem1 = await generateDocumentWithAI(COMMON_RULES, getPromptProsem(currentData, "1 (Ganjil)"));
      setGeneratedDocs((prev) => ({ ...prev, prosem1 }));

      setProgressMsg("5b/6: Menyusun Program Semester 2 (Genap)...");
      const prosem2 = await generateDocumentWithAI(COMMON_RULES, getPromptProsem(currentData, "2 (Genap)"));
      setGeneratedDocs((prev) => ({ ...prev, prosem2 }));

      setProgressMsg("6/6: Merumuskan KKTP...");
      currentData.dataSebelumnya = atp;
      const kktp = await generateDocumentWithAI(COMMON_RULES, getPromptKKTP(currentData));
      setGeneratedDocs((prev) => ({ ...prev, kktp }));

      setProgressMsg("Selesai! Seluruh perangkat administrasi 1 s.d 6 telah disiapkan.");
      setTimeout(() => {
        setProgressMsg("");
        setActiveTab("cp");
      }, 3000);
    } catch (err: any) {
      setErrorMsg(`Kesalahan terjadi pada langkah [${progressMsg}]: ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateModul = async () => {
    if (extractedTPs.length === 0) return;
    setIsGenerating(true);
    setErrorMsg("");
    const targetTP = extractedTPs[selectedTPIndex];

    try {
      setProgressMsg(`Menyusun Modul Ajar Deep Learning untuk TP: ${targetTP.kode}...`);
      const modul = await generateDocumentWithAI(COMMON_RULES, getPromptModul(appData, targetTP));
      setGeneratedDocs((prev) => ({ ...prev, modul }));
      setProgressMsg("Modul Ajar Berhasil Dibuat!");
      setTimeout(() => setProgressMsg(""), 3000);
    } catch (err: any) {
      setErrorMsg(`Gagal merancang Modul Ajar: ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  // Word doc exporter using specific page sizes
  const handleDownloadWord = () => {
    const isLandscape = ["prosem1", "prosem2", "atp", "kktp"].includes(activeTab);
    const htmlContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' 
            xmlns:w='urn:schemas-microsoft-com:office:word' 
            xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>Perangkat Ajar</title>
        <style>
          body { font-family: 'Calibri', 'Arial', sans-serif; font-size: 11pt; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 12pt; border: 1pt solid windowtext; }
          th, td { border: 1pt solid windowtext; padding: 6pt; vertical-align: top; }
          th { background-color: #068d88; color: white; font-weight: bold; }
          h1, h2, h3 { color: #1a3a5c; font-family: 'Arial', sans-serif; }
          
          @page WordSectionPortrait {
              size: 595.3pt 841.9pt; 
              margin: 72pt 72pt 72pt 72pt;
              mso-header-margin: 36pt;
              mso-footer-margin: 36pt;
          }
          @page WordSectionLandscape {
              size: 841.9pt 595.3pt; 
              margin: 72pt 72pt 72pt 72pt;
              mso-header-margin: 36pt;
              mso-footer-margin: 36pt;
          }
          div.WordSectionPortrait { page: WordSectionPortrait; }
          div.WordSectionLandscape { page: WordSectionLandscape; }
        </style>
      </head>
      <body>
        <div class="${isLandscape ? "WordSectionLandscape" : "WordSectionPortrait"}">
          ${(generatedDocs as any)[activeTab]}
        </div>
      </body>
      </html>
    `;

    const blob = new Blob(["\ufeff", htmlContent], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ADM_${activeTab.toUpperCase()}_${appData.singkatan}_${appData.fase.split("/")[0].trim()}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadHTML = () => {
    const isLandscape = ["prosem1", "prosem2", "atp", "kktp"].includes(activeTab);
    const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Dokumen_${activeTab}</title>
  <style>
    body { font-family: Calibri, sans-serif; padding: 2cm; background: #fff; color: #000; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 1rem; border: 1px solid black; }
    th, td { border: 1px solid black; padding: 0.5rem; text-align: left; vertical-align: top; }
    th { background-color: #1a3a5c !important; color: white !important; font-weight: bold; }
    h1, h2, h3 { margin-top: 1.5rem; margin-bottom: 0.75rem; color: #1a3a5c; }
    @media print {
      @page { size: A4 ${isLandscape ? "landscape" : "portrait"}; margin: 1.5cm; }
    }
  </style>
</head>
<body>
  ${(generatedDocs as any)[activeTab]}
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Dokumen_${activeTab}.html`;
    a.click();
  };

  const handlePrintHTML = () => {
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "100vw";
    iframe.style.height = "100vh";
    iframe.style.border = "0";
    iframe.style.zIndex = "-9999";
    document.body.appendChild(iframe);

    const isLandscape = ["prosem1", "prosem2", "atp", "kktp"].includes(activeTab);

    const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Cetak - ${activeTab}</title>
  <style>
    body { font-family: 'Calibri', sans-serif; padding: 0; margin: 0; color: #000; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 1rem; border: 1pt solid black; }
    th, td { border: 1pt solid #000; padding: 0.5rem; text-align: left; vertical-align: top; }
    th { background-color: #1a3a5c !important; color: white !important; font-weight: bold; }
    h1, h2, h3 { margin-top: 1.5rem; margin-bottom: 0.75rem; color: #1a3a5c; }
    
    @media print {
       @page { 
         size: A4 ${isLandscape ? "landscape" : "portrait"}; 
         margin: 1.5cm; 
       }
       body { padding: 0 !important; }
    }
  </style>
</head>
<body>
  ${(generatedDocs as any)[activeTab]}
</body>
</html>`;

    iframe.contentWindow?.document.open();
    iframe.contentWindow?.document.write(htmlContent);
    iframe.contentWindow?.document.close();

    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => document.body.removeChild(iframe), 1500);
    }, 1000);
  };

  const tabs = [
    { id: "identitas", icon: Settings, label: "Data Global (Input)" },
    { id: "cp", icon: FileText, label: "1. Analisis CP" },
    { id: "tp", icon: Layout, label: "2. Tujuan Pemb. (TP)" },
    { id: "atp", icon: ChevronRight, label: "3. Alur (ATP)" },
    { id: "prota", icon: Calendar, label: "4. Prota" },
    { id: "prosem1", icon: Calendar, label: "5a. Prosem Sem 1" },
    { id: "prosem2", icon: Calendar, label: "5b. Prosem Sem 2" },
    { id: "kktp", icon: CheckCircle2, label: "6. KKTP" },
    { id: "modul", icon: BookOpen, label: "7. Modul Ajar" },
  ];

  const getInitials = (name: string) => {
    const parts = name.split(/[.\s]+/);
    const filtered = parts.filter(p => p.length > 0 && !["S", "Pd", "M", "M.Pd", "S.Pd", "H", "Hj", "Dr", "Drs"].includes(p));
    if (filtered.length >= 2) {
      return (filtered[0][0] + filtered[1][0]).toUpperCase();
    }
    if (filtered.length === 1) {
      return filtered[0].substring(0, 2).toUpperCase();
    }
    return "G";
  };

  const generatedCount = Object.values(generatedDocs).filter(val => typeof val === "string" && val.length > 0).length;
  const totalDocs = 8;
  const progressPercent = Math.round((generatedCount / totalDocs) * 100);

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex flex-col h-screen w-full bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="h-16 bg-blue-900 text-white flex items-center justify-between px-8 shrink-0 print:hidden no-print shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded flex items-center justify-center shadow-inner" style={{ backgroundColor: "#1c818e" }}>
            <div className="text-white font-bold text-xl tracking-tight">S2B</div>
          </div>
          <div>
            <h1 className="text-sm md:text-base font-extrabold leading-none tracking-wide uppercase">SMP NEGERI 2 BALEN</h1>
            <p className="text-[10px] md:text-xs text-blue-200 font-medium">Sistem Generator Perangkat Ajar Digital</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 bg-blue-800/50 py-1.5 px-3 rounded-lg border border-blue-700/30">
            <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center text-xs font-bold text-white border border-blue-600 shadow-sm uppercase">
              {getInitials(appData.guru)}
            </div>
            <div className="text-left hidden md:block">
              <p className="text-xs font-bold text-white leading-none mb-0.5">{appData.guru}</p>
              <p className="text-[9px] text-blue-300 font-medium">NIP. {appData.nipGuru || "-"}</p>
            </div>
          </div>
          <button 
            onClick={() => setIsLoggedIn(false)}
            title="Keluar" 
            className="p-2 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer text-blue-200 hover:text-white"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="w-64 bg-white border-r border-slate-200 flex flex-col p-4 shrink-0 print:hidden no-print shadow-sm justify-between">
          <nav className="space-y-1 overflow-y-auto flex-1 custom-scrollbar pr-1">
            {tabs.map((tab) => {
              const hasDoc = !!(generatedDocs as any)[tab.id];
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-blue-50 text-blue-700 shadow-sm shadow-blue-900/5 font-bold"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <tab.icon className={`h-4 w-4 ${activeTab === tab.id ? "text-blue-700 font-bold" : "text-slate-400"}`} />
                    <span>{tab.label}</span>
                  </div>
                  {hasDoc && tab.id !== "identitas" && (
                    <Check className="h-3.5 w-3.5 text-green-600 bg-green-50 rounded-full p-0.5" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100/50">
            <p className="text-[10px] text-blue-800 font-extrabold uppercase tracking-wider mb-2">Statistik Dokumen</p>
            <div className="flex justify-between items-center text-xs text-blue-700">
              <span className="font-medium">Progres Selesai</span>
              <span className="font-bold">{generatedCount}/{totalDocs}</span>
            </div>
            <div className="w-full bg-blue-200 h-1.5 rounded-full mt-2 overflow-hidden shadow-inner">
              <div className="bg-blue-600 h-1.5 rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>
        </aside>

        {/* Main Workspace Stage */}
        <main className="flex-1 p-6 overflow-hidden flex flex-col bg-slate-50">
          <div className="flex items-center justify-between mb-4 print:hidden no-print">
            <div>
              <h2 className="text-xl font-extrabold text-slate-800 leading-tight">
                {tabs.find((t) => t.id === activeTab)?.label}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                {activeTab === "identitas" 
                  ? "Atur informasi dinas, sekolah, guru, kalender, dan elemen kriteria ketuntasan." 
                  : activeTab === "modul" 
                  ? "Rancang Modul Ajar presisi dengan sintak pembelajaran & tag Deep Learning."
                  : `Pratinjau draf utuh dan cetak dokumen ${tabs.find((t) => t.id === activeTab)?.label}.`}
              </p>
            </div>
            <div className="text-[10px] font-extrabold text-slate-400 bg-white border border-slate-200 rounded-full px-3 py-1 shadow-sm uppercase tracking-wider">
              {appData.mapel} &bull; {appData.fase.split("/")[0].trim()}
            </div>
          </div>

          <div className="flex-1 overflow-auto bg-white/50 border border-slate-200 rounded-xl p-4 md:p-6 print:p-0 print:bg-white print:border-0 flex flex-col relative custom-scrollbar shadow-inner">
            {activeTab === "identitas" && (
              <InputSection
                appData={appData}
                handleChange={handleChange}
                handleGenerateGlobal={handleGenerateGlobal}
                isGenerating={isGenerating}
                progressMsg={progressMsg}
                errorMsg={errorMsg}
              />
            )}

            {activeTab === "modul" && (
              <ModulSection
                appData={appData}
                handleChange={handleChange}
                generatedDocs={generatedDocs}
                extractedTPs={extractedTPs}
                selectedTPIndex={selectedTPIndex}
                setSelectedTPIndex={setSelectedTPIndex}
                handleGenerateModul={handleGenerateModul}
                isGenerating={isGenerating}
                progressMsg={progressMsg}
                errorMsg={errorMsg}
                handleDownloadWord={handleDownloadWord}
                handlePrintHTML={handlePrintHTML}
              />
            )}

            {activeTab !== "identitas" && activeTab !== "modul" && (
              <DocPreview
                activeTab={activeTab}
                generatedDocs={generatedDocs}
                appData={appData}
                setActiveTab={setActiveTab}
                handleDownloadWord={handleDownloadWord}
                handleDownloadHTML={handleDownloadHTML}
                handlePrintHTML={handlePrintHTML}
              />
            )}
          </div>
        </main>
      </div>

      {/* Embedded Document Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .document-preview table { width: 100%; border-collapse: collapse; margin-bottom: 1.5rem; border: 1pt solid black; }
        .document-preview th, .document-preview td { border: 1pt solid black; padding: 0.6rem; text-align: left; vertical-align: top; font-size: 10.5pt; line-height: 1.4; }
        .document-preview th { font-weight: bold; }
        .document-preview h1, .document-preview h2, .document-preview h3 { margin-top: 1.5rem; margin-bottom: 0.75rem; font-family: 'Arial', sans-serif; font-weight: bold; }
        .document-preview h1 { font-size: 16pt; border-bottom: 1px solid #ddd; padding-bottom: 5px; }
        .document-preview h2 { font-size: 13pt; }
        .document-preview h3 { font-size: 11pt; }
        .document-preview p { margin-bottom: 0.5rem; font-size: 10.5pt; line-height: 1.5; }
        .document-preview .header-kop { text-align: center; border-bottom: 3px solid black; padding-bottom: 1rem; margin-bottom: 2rem; }
        
        .custom-scrollbar::-webkit-scrollbar { width: 8px; height: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0,0,0,0.03); }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.15); border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,0.3); }
        
        @media print {
          @page { 
            size: A4 ${["prosem1", "prosem2", "atp", "kktp"].includes(activeTab) ? "landscape" : "portrait"}; 
            margin: 1.5cm; 
          }
          body { background: white; }
          #root > div > aside { display: none !important; }
          #root > div > main > header { display: none !important; }
          
          .print-container { position: absolute !important; left: 0 !important; top: 0 !important; width: 100% !important; padding: 0 !important; margin: 0 !important; background: white !important; }
          .document-preview { box-shadow: none !important; padding: 0 !important; margin: 0 !important; width: 100% !important; max-width: 100% !important; }
          .no-print { display: none !important; }
        }
      `,
      }} />
    </div>
  );
}
