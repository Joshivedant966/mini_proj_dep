"use client";
import { useState } from "react";
import { createClient } from "@/utils/supabase";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const supabase = createClient();
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) alert(error.message);
    else alert("Check your email for verification link!");
  };

  return (
    <div className="max-w-md mx-auto mt-32 p-10 bg-white border border-slate-200 rounded-[40px] shadow-xl text-black">
      <h1 className="text-3xl font-black text-center mb-8">CREATE ADMIN</h1>
      <form onSubmit={handleSignup} className="flex flex-col gap-5">
        <input
          type="email"
          placeholder="Admin Email"
          className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-black outline-none"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-black outline-none"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="bg-blue-600 text-white p-5 rounded-2xl font-black hover:bg-blue-700 transition-all">
          REGISTER
        </button>
      </form>
    </div>
  );
}
