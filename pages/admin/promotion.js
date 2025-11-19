import Layout from "../../components/Layout";
import { useState } from "react";

export default function Promotion() {
  const [msg, setMsg] = useState("");

  async function runPromotion() {
    if (!confirm("Sahkan: Jalankan proses naik kelas?")) return;
    setMsg("Menjalankan naik kelas...");
    const r = await fetch("/api/admin/promotion", { method: "POST" });
    if (r.ok) {
      setMsg("Naik kelas berjaya. Refresh dashboard untuk lihat perubahan.");
    } else {
      setMsg("Gagal jalankan naik kelas.");
    }
  }

  return (
    <Layout>
      <section className="bg-white p-6 rounded-xl shadow max-w-md mx-auto">
        <h2 className="text-lg font-semibold mb-3">Naik Kelas</h2>
        <p className="mb-4">Proses ini akan menaikkan setiap murid satu tingkat (contoh: 1A → 2A). Kelas paling atas akan ditandakan tidak aktif.</p>
        <button onClick={runPromotion} className="px-4 py-2 rounded bg-purple-600 text-white">Jalankan Naik Kelas</button>
        {msg && <div className="mt-3 text-sm">{msg}</div>}
      </section>
    </Layout>
  );
}
