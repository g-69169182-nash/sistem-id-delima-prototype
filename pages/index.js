import { useState } from "react";
import Layout from "../components/Layout";

export default function Home() {
  const [kp, setKp] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function doSearch(e) {
    e?.preventDefault();
    setError("");
    setResult(null);

    if (!kp.trim()) {
      setError("Sila masukkan No Kad Pengenalan");
      return;
    }

    try {
      const res = await fetch(`/api/search?kp=${encodeURIComponent(kp.trim())}`);
      if (!res.ok) {
        setError("Rekod tidak ditemui.");
        return;
      }
      const json = await res.json();
      setResult(json);
    } catch (err) {
      setError("Ralat pada server.");
    }
  }

  return (
    <Layout>
      <section className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-3">Carian Murid</h2>
        <form onSubmit={doSearch} className="flex gap-3">
          <input
            value={kp}
            onChange={(e) => setKp(e.target.value)}
            className="flex-1 p-3 border rounded-xl"
            placeholder="Masukkan No Kad Pengenalan"
          />
          <button className="px-4 py-3 rounded-xl bg-blue-600 text-white">Cari</button>
        </form>

        <div className="mt-5">
          {error && <div className="text-red-600">{error}</div>}
          {result && (
            <div className="mt-3 p-4 bg-gray-50 rounded-xl">
              <p><strong>Nama:</strong> {result.name}</p>
              <p><strong>Kelas:</strong> {result.class}</p>
              <p><strong>ID Delima:</strong> {result.id_delima}</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
