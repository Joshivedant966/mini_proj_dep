"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase";
import { useRouter } from "next/navigation";
import { Trash2, Plus, Loader2, LogOut, Package } from "lucide-react";

export default function AdminPage() {
  const router = useRouter();
  const supabase = createClient();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [meds, setMeds] = useState<any[]>([]);
  const [form, setForm] = useState({ name: "", barcode: "", description: "" });

  const fetchMedicines = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("medicines")
      .select("*")
      .order("name", { ascending: true }); // Changed to 'name' temporarily to avoid created_at errors

    if (error) {
      console.error("Fetch Error:", error.message);
    } else {
      setMeds(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
      } else {
        fetchMedicines();
      }
    };
    checkUser();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const { error } = await supabase.from("medicines").insert([form]);

    if (error) {
      alert("Error adding: " + error.message);
    } else {
      setForm({ name: "", barcode: "", description: "" });
      await fetchMedicines();
    }
    setSubmitting(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this medicine?")) return;
    const { error } = await supabase.from("medicines").delete().eq("id", id);
    if (error) alert(error.message);
    else await fetchMedicines();
  };

  if (loading && meds.length === 0) {
    return (
      <div className="flex h-screen items-center justify-center bg-white">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8 text-black bg-white min-h-screen">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-3xl font-black tracking-tight text-black uppercase">
          VEDANT JOSHI PROJECT ADMIN
        </h1>
        <button
          onClick={async () => {
            await supabase.auth.signOut();
            router.push("/login");
          }}
          className="flex items-center gap-2 text-xs font-black text-red-500 bg-red-50 px-6 py-3 rounded-2xl border border-red-100"
        >
          <LogOut className="w-4 h-4" /> LOGOUT
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* FORM SECTION */}
        <div className="lg:col-span-4">
          <form
            onSubmit={handleAdd}
            className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm space-y-6"
          >
            <h2 className="text-xl font-black text-black uppercase tracking-tight">
              Add Medicine
            </h2>
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase mb-2 block">
                Medicine Name
              </label>
              <input
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-black outline-none focus:ring-2 focus:ring-blue-500"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase mb-2 block">
                Barcode / QR
              </label>
              <input
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-black font-mono"
                value={form.barcode}
                onChange={(e) => setForm({ ...form, barcode: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase mb-2 block">
                Description
              </label>
              <textarea
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-black min-h-[120px]"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </div>
            <button
              disabled={submitting}
              className="w-full bg-black text-white p-5 rounded-2xl font-black hover:bg-blue-600 transition-all"
            >
              {submitting ? "SAVING..." : "SAVE TO DATABASE"}
            </button>
          </form>
        </div>

        {/* LIST SECTION */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-[32px] shadow-sm overflow-hidden">
          <div className="p-6 bg-slate-50 border-b border-slate-200 font-black text-black flex justify-between items-center">
            <span>INVENTORY LIST</span>
            <span className="bg-blue-600 text-white text-[10px] px-2 py-1 rounded-full">
              {meds.length} ITEMS
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {meds.length === 0 ? (
              <div className="p-20 text-center text-slate-400 font-bold">
                NO MEDICINES FOUND
              </div>
            ) : (
              meds.map((m) => (
                <div
                  key={m.id}
                  className="p-6 flex items-center justify-between hover:bg-slate-50 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-slate-100 p-3 rounded-xl text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors">
                      <Package className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-black text-lg">{m.name}</h3>
                      <p className="text-xs font-mono text-slate-500 uppercase tracking-tighter">
                        {m.barcode}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(m.id)}
                    className="p-3 text-slate-300 hover:text-red-500 transition-all hover:bg-red-50 rounded-xl"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
