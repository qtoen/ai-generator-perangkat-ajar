import React, { useState } from "react";
import { BookOpen, AlertTriangle, Link as LinkIcon } from "lucide-react";

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
  e.preventDefault();

  // Hanya mengizinkan login jika password tepat "Bismillah"
  if (password === "Bismillah") {
    onLogin();
  } else {
    setError("Password salah. Silakan coba lagi.");
  }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="h-16 w-16 bg-blue-900 rounded-2xl flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform duration-300">
            <img src="https://i.ibb.co.com/JjbbG9Pf/icon-smp-n.png" alt="icon smp n" className="h-12 w-12 object-contain" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
          Generator Perangkat Ajar
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Kurikulum Merdeka - Deep Learning (Docx Ready)
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl shadow-blue-900/5 sm:rounded-2xl sm:px-10 border border-slate-100">
          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-medium text-slate-700">Username</label>
              <input
                type="text"
                value="www.smpn2balen.sch.id"
                disabled
                className="mt-1 block w-full bg-slate-50 border border-slate-300 rounded-md py-3 px-3 text-slate-600 cursor-not-allowed text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full border border-slate-300 rounded-md py-3 px-3 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="Masuk dengan Bismillah"
              />
              {error && <p className="mt-2 text-sm text-red-600 font-medium">{error}</p>}
            </div>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-900 hover:bg-blue-800 transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer"
            >
              Masuk
            </button>

            <div className="pt-6 border-t border-slate-200 text-center space-y-4">
              <div className="bg-green-600 py-3 px-3 rounded-md shadow-md flex items-center justify-center space-x-2 transform hover:scale-102 transition-transform">
                <AlertTriangle className="h-6 w-6 text-white animate-pulse" />
                <p className="text-xs font-black text-white uppercase tracking-widest">
                  Aplikasi Ini hanya Untuk Konco Dewe
                </p>
              </div>

              <div className="bg-blue-50/80 p-4 rounded-md border border-blue-200 shadow-inner">
                <p className="text-xs text-slate-700 font-semibold mb-2 flex items-center justify-center">
                  <LinkIcon className="h-3.5 w-3.5 mr-1 text-blue-600" /> Kunjungi link:
                </p>
                <a
                  href="https://www.smpn2balen.sch.id/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-blue-800 hover:text-blue-600 hover:underline font-bold break-all"
                >
                  www.smpn2balen.sch.id/
                </a>
              </div>

              <p className="text-[10px] text-slate-400 mt-4 font-bold uppercase tracking-wider">
                Desain Oleh Bandreas - www.smpn2balen.sch.id
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
