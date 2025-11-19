// pages/api/search.js
import fs from "fs";
import path from "path";

export default async function handler(req, res) {
  try {
    const { kp } = req.query;
    if (!kp) return res.status(400).end("Missing kp");

    // Lokasi fail data/students.json
    const file = path.join(process.cwd(), "data", "students.json");

    // Jika fail tiada
    if (!fs.existsSync(file)) {
      return res.status(500).end("Data file not found");
    }

    const content = JSON.parse(fs.readFileSync(file, "utf8"));

    // Normalisasi KP: buang space dan '-' untuk elakkan mismatch
    const normalized = kp.toString().replace(/[-\s]/g, "").trim();

    // Cari murid berdasarkan KP
    const found = content.find(
      s => (s.kp || "").toString().replace(/[-\s]/g, "").trim() === normalized
    );

    if (!found) return res.status(404).end("Not found");

    // Hanya pulangkan data awam
    return res.status(200).json({
      name: found.name,
      class: found.class,
      id_delima: found.id_delima
    });

  } catch (err) {
    console.error("Search API error:", err);
    return res.status(500).end("Server error");
  }
}
