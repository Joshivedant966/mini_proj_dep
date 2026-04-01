"use client";
import Link from "next/link";
import { Pill, LayoutDashboard, Search, UserPlus } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="border-b bg-white p-4 sticky top-0 z-50 text-black">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <Link
          href="/"
          className="flex items-center gap-2 font-black text-blue-600 tracking-tighter text-xl uppercase"
        >
          <Pill className="w-6 h-6" /> VEDANT JOSHI PROJECT
        </Link>
        <div className="flex gap-6 text-xs font-bold text-slate-500 uppercase tracking-widest">
          <Link
            href="/"
            className="flex items-center gap-2 hover:text-blue-600"
          >
            <Search className="w-4 h-4" /> Search
          </Link>
          <Link
            href="/admin"
            className="flex items-center gap-2 hover:text-blue-600"
          >
            <LayoutDashboard className="w-4 h-4" /> Admin
          </Link>
          <Link
            href="/signup"
            className="flex items-center gap-2 hover:text-blue-600"
          >
            <UserPlus className="w-4 h-4" /> Signup
          </Link>
        </div>
      </div>
    </nav>
  );
}
