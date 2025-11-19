import { useState } from "react";
import Layout from "../../components/Layout";

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) { setMessage("Pilih fail CSV terlebih dahulu"); return; }

    const form = new FormData();
    form.append("file", file);
    setMessage("Uploading...");

    const res = await fetch("/api/admin/upload", { method: "POST", body: form });
    if (res.ok) {
      const txt = await res.text();
      setMessage(txt || "Upload berjaya");
    } else {
      setMessage("Upload gagal");
    }
  }

  return (
    <Layout>
      <section className="bg-white p-6 rounded-xl shadow max-w-2xl mx-auto">
        <h2 className="text-lg font-semibold mb-4">Muat Naik CSV</h2>

        <form onSubmit={handleUpload} className="grid gap-3">
          <input type="file" accept=".csv,text/csv" onChange={e => setFile(e.target.files?.[0] ?? null)} />
          <button className="px-4 py-2 rounded bg-blue-600 text-white">Upload</button>
        </form>

        {message && <div className="mt-3 text-sm">{message}</div>}
      </section>
    </Layout>
  );
}
