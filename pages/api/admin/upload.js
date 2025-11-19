import fs from "fs";
import path from "path";
import { formidable } from "formidable";
import * as cookie from "cookie";

export const config = {
  api: {
    bodyParser: false,
  },
};

const dataFile = path.join(process.cwd(), "data", "students.json");

function isAdmin(req) {
  const cookies = cookie.parse(req.headers.cookie || "");
  return cookies.delima_token === "admin_demo_token_123";
}

export default async function handler(req, res) {
  if (!isAdmin(req)) return res.status(401).end("Unauthorized");
  if (req.method !== "POST") return res.status(405).end("Method not allowed");

  try {
    const form = formidable({ multiples: false });

    // Parse file upload (PROMISE style)
    const [fields, files] = await form.parse(req);

    const f = files.file?.[0];
    if (!f) return res.status(400).end("No file uploaded");

    const data = fs.readFileSync(f.filepath, "utf8");
    const lines = data.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

    const items = [];

    // CSV format:
    // id_delima,name,kp,class
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(",").map((c) => c.trim());
      if (cols.length < 4) continue;

      items.push({
        id: Date.now().toString() + "-" + i,
        id_delima: cols[0],
        name: cols[1],
        kp: cols[2],
        class: cols[3],
        active: true,
      });
    }

    const current = JSON.parse(fs.readFileSync(dataFile, "utf8"));
    const merged = current.concat(items);

    fs.writeFileSync(dataFile, JSON.stringify(merged, null, 2));

    return res.status(200).end(`Imported ${items.length} records`);
  } catch (err) {
    console.error("Upload CSV error:", err);
    return res.status(500).end("Upload gagal");
  }
}
