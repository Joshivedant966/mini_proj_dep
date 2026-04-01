import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Pill, ArrowLeft, ShieldCheck } from "lucide-react";

export default async function MedicineDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const id = resolvedParams.id;

  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
      },
    },
  );

  const { data: medicine } = await supabase
    .from("medicines")
    .select("*")
    .eq("id", id)
    .single();

  if (!medicine) return notFound();

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col items-center text-black">
      <div className="w-full max-w-2xl mt-10">
        <Link
          href="/"
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors mb-6 font-bold text-xs uppercase tracking-widest"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Search
        </Link>

        <div className="bg-white rounded-[40px] p-10 shadow-2xl border border-slate-100 relative overflow-hidden text-black">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-blue-600 rounded-2xl shadow-lg">
              <Pill className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-5xl font-black text-black tracking-tight leading-none uppercase">
                {medicine.name}
              </h1>
              <p className="text-blue-600 font-bold text-xs mt-2 uppercase tracking-[0.2em]">
                Verified Project Entry
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-[10px] font-black text-slate-600 tracking-widest mb-10 border border-slate-200">
            <ShieldCheck className="w-3 h-3 text-blue-600" /> CODE:{" "}
            {medicine.barcode}
          </div>

          <div className="bg-slate-50 p-8 rounded-[32px] border border-slate-100">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-4">
              Medical Description
            </h3>
            <p className="text-black leading-relaxed text-xl font-bold">
              {medicine.description || "No description provided."}
            </p>
          </div>

          <div className="mt-10 pt-10 border-t border-slate-100 flex justify-between text-[10px] font-bold text-slate-300 uppercase tracking-widest">
            <span>Vedant Joshi Project</span>
            <span>ID: {medicine.id.slice(0, 8)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
