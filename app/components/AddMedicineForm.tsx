"use client";
import { useState } from "react";
import { createClient } from "@/utils/supabase";

export default function AddMedicineForm({
  onRefresh,
}: {
  onRefresh: () => void;
}) {
  const [form, setForm] = useState({ name: "", barcode: "", description: "" });
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("medicines").insert([form]);
    if (!error) {
      setForm({ name: "", barcode: "", description: "" });
      onRefresh();
    } else {
      alert(error.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 p-4 border rounded-xl bg-gray-50"
    >
      <input
        placeholder="Medicine Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="p-2 border rounded text-black"
        required
      />
      <input
        placeholder="Barcode/QR String"
        value={form.barcode}
        onChange={(e) => setForm({ ...form, barcode: e.target.value })}
        className="p-2 border rounded text-black"
        required
      />
      <textarea
        placeholder="Dosage/Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="p-2 border rounded text-black"
      />
      <button type="submit" className="bg-blue-600 text-white p-2 rounded">
        Save Medicine
      </button>
    </form>
  );
}
