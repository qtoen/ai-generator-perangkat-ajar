import React, { useState, useEffect } from "react";
import { Globe, Loader2, Check, AlertCircle, ExternalLink, Send, LogOut, CheckCircle2, Copy, FileCode, ChevronDown, ChevronUp } from "lucide-react";
import { googleSignIn, getAccessToken, logoutBlogger, initAuth } from "../lib/firebase";

interface BloggerPosterProps {
  documentHtml: string;
  documentTitle: string;
}

interface BlogItem {
  id: string;
  name: string;
  url: string;
}

export function BloggerPoster({ documentHtml, documentTitle }: BloggerPosterProps) {
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [selectedBlogId, setSelectedBlogId] = useState<string>("");
  const [postTitle, setPostTitle] = useState<string>("");
  const [isDraft, setIsDraft] = useState<boolean>(true);
  
  // Collapsible panel for manual HTML copy
  const [showManualCopy, setShowManualCopy] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Status states
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [isLoadingBlogs, setIsLoadingBlogs] = useState<boolean>(false);
  const [isPosting, setIsPosting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [successPost, setSuccessPost] = useState<any>(null);

  // Initialize auth state
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, currentToken) => {
        setUser(currentUser);
        setToken(currentToken);
      },
      () => {
        setUser(null);
        setToken(null);
      }
    );
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // Sync title when documentTitle changes
  useEffect(() => {
    if (documentTitle) {
      setPostTitle(documentTitle);
    }
    // Reset success/error state when document changes
    setSuccessPost(null);
    setErrorMsg("");
  }, [documentTitle, documentHtml]);

  // Fetch blogs when token is available
  useEffect(() => {
    if (token) {
      fetchBlogs();
    } else {
      setBlogs([]);
      setSelectedBlogId("");
    }
  }, [token]);

  const fetchBlogs = async () => {
    setIsLoadingBlogs(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/blogger/blogs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) {
        throw new Error(await res.text());
      }
      const data = await res.json();
      if (data.items && data.items.length > 0) {
        setBlogs(data.items);
        setSelectedBlogId(data.items[0].id);
      } else {
        setBlogs([]);
        setErrorMsg("Tidak ditemukan blog di akun Blogger Anda. Pastikan Anda sudah membuat blog di Blogger.");
      }
    } catch (err: any) {
      console.error("Error fetching blogs:", err);
      // If token expired, sign out or clear
      if (err.message?.includes("Invalid Credentials") || err.message?.includes("401")) {
        handleLogout();
        setErrorMsg("Sesi login Google telah berakhir. Silakan hubungkan kembali.");
      } else {
        setErrorMsg("Gagal memuat daftar blog Blogger Anda. Pastikan API Blogger telah diaktifkan.");
      }
    } finally {
      setIsLoadingBlogs(false);
    }
  };

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setErrorMsg("");
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
      }
    } catch (err: any) {
      console.error("Login failed:", err);
      setErrorMsg("Gagal masuk dengan Google: " + (err.message || "User cancelled"));
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutBlogger();
    } catch (e) {}
    setUser(null);
    setToken(null);
    setBlogs([]);
    setSelectedBlogId("");
    setSuccessPost(null);
  };

  const handlePostToBlogger = async () => {
    if (!selectedBlogId) {
      setErrorMsg("Silakan pilih blog tujuan terlebih dahulu.");
      return;
    }
    if (!postTitle.trim()) {
      setErrorMsg("Judul postingan tidak boleh kosong.");
      return;
    }

    const confirmed = window.confirm(
      `Apakah Anda yakin ingin memposting "${postTitle}" ke blog Anda di Blogger?`
    );
    if (!confirmed) return;

    setIsPosting(true);
    setErrorMsg("");
    setSuccessPost(null);

    try {
      const res = await fetch("/api/blogger/post", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          blogId: selectedBlogId,
          title: postTitle,
          content: documentHtml,
          isDraft: isDraft,
        }),
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      const data = await res.json();
      setSuccessPost(data);
    } catch (err: any) {
      console.error("Error posting to Blogger:", err);
      setErrorMsg("Gagal memposting ke Blogger: " + (err.message || "Terjadi kesalahan internal."));
    } finally {
      setIsPosting(false);
    }
  };

  const handleCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(documentHtml);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Could not copy text: ", err);
    }
  };

  return (
    <div className="w-full max-w-5xl bg-white border border-slate-200 rounded-xl shadow-sm p-6 mt-6 print:hidden no-print space-y-6">
      <div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg shrink-0 border border-orange-100">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Publikasikan ke Blogger</h4>
              <p className="text-xs text-slate-500">
                Posting draf atau rilis utuh hasil perangkat ajar langsung ke blog Anda.
              </p>
            </div>
          </div>

          {user && (
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/60 py-1.5 px-3 rounded-lg text-xs">
              <span className="font-semibold text-slate-700">{user.email}</span>
              <button
                onClick={handleLogout}
                className="text-red-600 hover:text-red-700 font-bold ml-2 flex items-center gap-1 cursor-pointer"
                title="Keluar"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Disconnect</span>
              </button>
            </div>
          )}
        </div>

        {!token ? (
          <div className="flex flex-col items-center justify-center py-6 px-4 bg-slate-50/50 rounded-lg border border-dashed border-slate-200">
            <p className="text-xs text-slate-500 mb-4 text-center max-w-md">
              Hubungkan aplikasi ini dengan akun Google Anda untuk mengakses list blog di Blogger dan mengirim draf perangkat ajar secara otomatis.
            </p>
            <button
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="flex items-center gap-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-bold shadow-sm transition-all cursor-pointer disabled:bg-slate-400"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Menghubungkan...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.211 4.114a5.88 5.88 0 0 1-5.88-5.88 5.88 5.88 0 0 1 5.88-5.88c2.422 0 4.382.955 5.81 2.29l3.24-3.24C20.655 3.655 16.745 2 12.24 2 6.574 2 2 6.574 2 12.24c0 5.666 4.574 10.24 10.24 10.24 5.795 0 10.24-4.113 10.24-10.24 0-.521-.063-1.127-.184-1.955H12.24z"/>
                  </svg>
                  <span>Hubungkan ke Blogger</span>
                </>
              )}
            </button>
            {errorMsg && (
              <div className="mt-3 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Pilih Blog Anda</label>
                {isLoadingBlogs ? (
                  <div className="w-full p-2.5 border border-slate-300 rounded-lg bg-slate-50 flex items-center justify-center">
                    <Loader2 className="w-4 h-4 animate-spin text-slate-400 mr-2" />
                    <span className="text-xs text-slate-500">Memuat daftar blog...</span>
                  </div>
                ) : blogs.length === 0 ? (
                  <div className="w-full p-2.5 border border-slate-300 rounded-lg bg-slate-50 text-xs text-slate-500 text-center">
                    Tidak ada blog tersedia
                  </div>
                ) : (
                  <select
                    value={selectedBlogId}
                    onChange={(e) => setSelectedBlogId(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-lg text-xs bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none font-medium"
                  >
                    {blogs.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name} ({b.url})
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Status Postingan</label>
                <div className="flex items-center gap-4 p-2 border border-slate-200 rounded-lg h-[41px] bg-slate-50/50">
                  <label className="flex items-center gap-2 text-xs font-medium cursor-pointer text-slate-700 select-none">
                    <input
                      type="radio"
                      name="isDraft"
                      checked={isDraft}
                      onChange={() => setIsDraft(true)}
                      className="text-orange-600 focus:ring-orange-500"
                    />
                    Simpan sebagai Draf (Sangat Direkomendasikan)
                  </label>
                  <label className="flex items-center gap-2 text-xs font-medium cursor-pointer text-slate-700 select-none">
                    <input
                      type="radio"
                      name="isDraft"
                      checked={!isDraft}
                      onChange={() => setIsDraft(false)}
                      className="text-orange-600 focus:ring-orange-500"
                    />
                    Terbitkan Langsung
                  </label>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Judul Postingan Blogger</label>
              <input
                type="text"
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                placeholder="Masukkan judul postingan..."
                className="w-full p-2.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none font-medium"
              />
            </div>

            <div className="flex flex-col items-center pt-2">
              {errorMsg && (
                <div className="w-full mb-3 px-3 py-2 bg-red-50 text-red-800 rounded-md text-xs font-medium flex items-center gap-2 border border-red-100">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successPost && (
                <div className="w-full mb-3 px-4 py-3 bg-green-50 text-green-900 rounded-lg text-xs font-medium border border-green-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                    <div>
                      <p className="font-bold">Berhasil Diunggah ke Blogger!</p>
                      <p className="text-[10px] text-green-700">
                        Postingan disimpan sebagai <strong>{successPost.status === "DRAFT" ? "DRAF" : "TERBIT"}</strong>.
                      </p>
                    </div>
                  </div>
                  <a
                    href={successPost.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded font-bold text-[11px] transition-colors"
                  >
                    <span>Buka Postingan</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}

              <button
                onClick={handlePostToBlogger}
                disabled={isPosting || !selectedBlogId || blogs.length === 0}
                className="w-full sm:w-auto px-6 py-2.5 bg-orange-600 hover:bg-orange-700 disabled:bg-slate-300 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 shadow transition-colors cursor-pointer"
              >
                {isPosting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Memposting ke Blogger...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Posting ke Blogger Sekarang</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Manual HTML Copy Method (Collapsible Section) */}
      <div className="border-t border-slate-100 pt-4">
        <button
          onClick={() => setShowManualCopy(!showManualCopy)}
          className="w-full flex items-center justify-between text-slate-700 hover:text-slate-900 font-bold text-xs py-2 px-3 bg-slate-50 hover:bg-slate-100/80 rounded-lg transition-colors cursor-pointer select-none"
        >
          <div className="flex items-center gap-2">
            <FileCode className="w-4 h-4 text-slate-500" />
            <span>Atau, Salin Kode HTML Secara Manual (Untuk Blogger HTML Editor)</span>
          </div>
          {showManualCopy ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showManualCopy && (
          <div className="mt-4 space-y-4 animate-fadeIn">
            <div className="bg-orange-50/50 rounded-xl p-4 border border-orange-100/60 text-xs text-slate-700 space-y-2">
              <p className="font-bold text-orange-800">Langkah-langkah Memposting HTML ke Blogger:</p>
              <ol className="list-decimal list-inside space-y-1.5 text-slate-600">
                <li>Klik tombol <strong>"Salin Semua Kode HTML"</strong> di bawah ini untuk mengambil kode dokumen.</li>
                <li>Buka dasbor <a href="https://draft.blogger.com" target="_blank" rel="noreferrer" className="text-orange-600 underline inline-flex items-center gap-0.5 font-semibold">Blogger <ExternalLink className="w-2.5 h-2.5" /></a> Anda dan buat postingan baru.</li>
                <li>Pada editor postingan Blogger, klik ikon pensil di pojok kiri atas, lalu ganti dari <strong>Tampilan Menulis (Compose View)</strong> ke <strong>Tampilan HTML (HTML View)</strong>.</li>
                <li>Hapus kode bawaan jika ada, lalu tempelkan (paste) kode HTML yang sudah Anda salin.</li>
                <li>Kembalikan ke <strong>Tampilan Menulis</strong> untuk melihat desain modul ajar rapi Anda secara visual sebelum menerbitkan postingan!</li>
              </ol>
            </div>

            <div className="relative">
              <textarea
                readOnly
                value={documentHtml}
                className="w-full h-48 p-4 font-mono text-[11px] text-slate-600 bg-slate-900 border border-slate-800 rounded-xl focus:outline-none custom-scrollbar"
                onClick={(e) => (e.target as HTMLTextAreaElement).select()}
              />
              <div className="absolute top-3 right-3">
                <button
                  onClick={handleCopyHtml}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[11px] font-bold transition-all shadow-sm border cursor-pointer ${
                    copied
                      ? "bg-green-600 border-green-600 text-white"
                      : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-900"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Berhasil Disalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Semua Kode HTML</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

