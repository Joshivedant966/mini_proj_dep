"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/utils/supabase";
import Link from "next/link";
import { Search, ScanLine, Pill, X, ArrowRight } from "lucide-react";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const supabase = createClient();

  // 1. Search Logic - Forces text to black results
  const handleSearch = async (val: string) => {
    setQuery(val);
    if (val.length < 1) {
      setResults([]);
      return;
    }

    const { data } = await supabase
      .from("medicines")
      .select("*")
      .or(`name.ilike.%${val}%,barcode.eq.${val}`)
      .limit(10);

    setResults(data || []);
  };

  // 2. Scanner Logic
  useEffect(() => {
    let scanner: Html5QrcodeScanner | null = null;

    if (isScanning) {
      scanner = new Html5QrcodeScanner(
        "reader",
        { fps: 10, qrbox: { width: 250, height: 250 } },
        false,
      );

      scanner.render(
        (decodedText) => {
          handleSearch(decodedText);
          setIsScanning(false);
          scanner?.clear();
        },
        () => {},
      );
    }

    return () => {
      if (scanner) {
        scanner.clear().catch((error) => console.error(error));
      }
    };
  }, [isScanning]);

  return (
    <main className="min-h-screen bg-white p-6 text-black">
      <div className="max-w-xl mx-auto pt-10">
        {/* Project Header */}
        <div className="relative mb-12 text-center">
          <h2 className="text-4xl font-black text-black mb-2 italic uppercase tracking-tighter">
            VEDANT JOSHI PROJECT
          </h2>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">
            Medicine Search & Scanner
          </p>
        </div>

        {/* Search Input Area */}
        <div className="relative mb-8">
          <input
            type="text"
            placeholder="Search name or barcode..."
            className="w-full pl-6 pr-28 py-5 bg-slate-100 border border-slate-200 rounded-3xl text-black placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500 text-lg transition-all"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
          />
          <button
            onClick={() => setIsScanning(!isScanning)}
            className="absolute right-2 top-2 bottom-2 px-5 bg-white shadow-sm rounded-2xl flex items-center gap-2 text-sm font-black text-black hover:bg-slate-50 transition-all border border-slate-100"
          >
            {isScanning ? (
              <X className="w-4 h-4 text-red-600" />
            ) : (
              <ScanLine className="w-4 h-4 text-blue-600" />
            )}
            {isScanning ? "CANCEL" : "SCAN"}
          </button>
        </div>

        {/* QR Scanner Viewfinder */}
        {isScanning && (
          <div className="mb-8 rounded-3xl overflow-hidden border-4 border-blue-600 shadow-2xl bg-white">
            <div id="reader" className="w-full"></div>
          </div>
        )}

        {/* Results List */}
        <div className="space-y-4">
          {results.map((med) => (
            <Link
              key={med.id}
              href={`/medicine/${med.id}`}
              className="flex items-center justify-between p-6 border border-slate-200 rounded-3xl hover:bg-blue-50 hover:border-blue-300 transition-all group bg-white shadow-sm"
            >
              <div>
                <h3 className="font-bold text-xl text-black group-hover:text-blue-700 transition-colors">
                  {med.name}
                </h3>
                <p className="text-slate-500 text-xs font-mono uppercase mt-1 font-bold">
                  CODE: {med.barcode}
                </p>
              </div>
              <div className="bg-slate-100 p-2 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-all text-black">
                <ArrowRight className="w-5 h-5" />
              </div>
            </Link>
          ))}

          {/* No Results State */}
          {query.length > 0 && results.length === 0 && !isScanning && (
            <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
              <p className="text-slate-400 font-black uppercase tracking-widest text-sm">
                No Results Found
              </p>
            </div>
          )}

          {/* Initial State */}
          {query.length === 0 && !isScanning && (
            <div className="text-center py-10">
              <Pill className="w-12 h-12 text-slate-200 mx-auto mb-4" />
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
                Ready to search
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
