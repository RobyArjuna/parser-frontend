"use client";

import { useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleReset = () => {
    setInput("");
    setResult(null);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const sanitizedInput = input.trim();

    if (!sanitizedInput) {
      setError("Ups! Masukkan data terlebih dahulu.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ input: sanitizedInput }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Gagal terhubung ke server (${response.status})`);
      }

      setResult(data.data);
    } catch (err) {
      setError(
        err.message.includes("Failed to fetch") 
          ? "Server sedang tidak dapat dijangkau. Coba lagi nanti." 
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4 selection:bg-indigo-500/30">
      <div className="w-full max-w-md">
        
        <div className="text-center mb-8 animate-fade-in-down">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 mb-4 shadow-inner shadow-indigo-500/10">
            <svg className="w-7 h-7 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Data Parser
          </h1>
          <p className="text-slate-400 mt-2 text-sm">
            Ekstrak nama, umur, dan kota dari teks bebas.
          </p>
        </div>

        <div className="bg-slate-800/40 border border-slate-700/50 backdrop-blur-md rounded-2xl p-6 shadow-2xl transition-all duration-300 hover:border-slate-600/50">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            <div>
              <div className="flex justify-between items-end mb-1.5">
                <label htmlFor="parser-input" className="block text-sm font-medium text-slate-300">
                  Masukkan Data
                </label>
                <span className="text-xs text-slate-500 font-mono">
                  {input.length}/100
                </span>
              </div>
              
              <div className="relative">
                <input
                  id="parser-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder='Cth: "BUDI 25 JAKARTA SELATAN"'
                  disabled={loading}
                  maxLength={100}
                  autoComplete="off"
                  className="w-full bg-slate-900/50 border border-slate-700 text-slate-100 placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed pr-10"
                />
                
                {input && !loading && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                    aria-label="Bersihkan input"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              
              <p className="text-xs text-slate-500 mt-2 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Format yang diharapkan: <span className="text-slate-300 font-mono font-medium">NAMA UMUR KOTA</span>
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-semibold rounded-xl py-3 text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-indigo-900/20 active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4 text-indigo-300" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  <span>Memproses...</span>
                </>
              ) : (
                "Ekstrak Data"
              )}
            </button>
          </form>

          {error && (
            <div className="mt-5 flex items-start gap-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl px-4 py-3.5 text-sm animate-fade-in">
              <svg className="w-5 h-5 mt-0.5 shrink-0 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span className="leading-relaxed">{error}</span>
            </div>
          )}

          {result && (
            <div className="mt-5 bg-slate-900/80 border border-slate-700/50 rounded-xl p-5 space-y-4 shadow-inner animate-fade-in">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-1">
                <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                  Hasil Ekstraksi
                </p>
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
              </div>

              <div className="space-y-4">
                <ResultRow icon="👤" label="Nama Lengkap" value={result.name} />
                <ResultRow icon="🎂" label="Usia" value={result.age != null ? `${result.age} Tahun` : null} />
                <ResultRow icon="📍" label="Domisili" value={result.city} />
              </div>
            </div>
          )}
        </div>

        <p className="text-center text-xs text-slate-600 mt-8">
          Status API: <span className="font-mono text-slate-500 px-1.5 py-0.5 rounded bg-slate-800/50">Ready</span>
        </p>
      </div>
    </div>
  );
}

function ResultRow({ icon, label, value }) {
  const displayValue = value || "—";
  const isPlaceholder = !value;

  return (
    <div className="flex items-center gap-3.5 group">
      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 group-hover:border-slate-600 transition-colors">
        <span className="text-sm">{icon}</span>
      </div>
      <div className="flex flex-col">
        <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">{label}</span>
        <span className={`text-sm font-medium mt-0.5 ${isPlaceholder ? "text-slate-600" : "text-slate-200"}`}>
          {displayValue}
        </span>
      </div>
    </div>
  );
}