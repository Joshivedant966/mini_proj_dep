"use client";
import { useState } from "react";
import { createClient } from "@/utils/supabase";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const supabase = createClient();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      alert(error.message);
      setLoading(false);
    } else {
      router.push("/admin");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-32 p-10 bg-white border border-slate-100 rounded-[40px] shadow-2xl">
      <div className="text-center mb-10">
        <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Lock className="text-blue-600 w-8 h-8" />
        </div>
        <h1 className="text-3xl font-black">ADMIN ACCESS</h1>
        <p className="text-slate-400 text-sm mt-2 font-medium">
          Authorized personnel only
        </p>
      </div>

      <form onSubmit={handleLogin} className="flex flex-col gap-5">
        <div className="relative">
          <Mail className="absolute left-4 top-4 w-5 h-5 text-slate-300" />
          <input
            type="email"
            placeholder="Admin Email"
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="relative">
          <Lock className="absolute left-4 top-4 w-5 h-5 text-slate-300" />
          <input
            type="password"
            placeholder="Password"
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button
          disabled={loading}
          className="bg-blue-600 text-white p-5 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-blue-700 transition-all disabled:opacity-50"
        >
          {loading ? "AUTHENTICATING..." : "SIGN IN"}{" "}
          <ArrowRight className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}
