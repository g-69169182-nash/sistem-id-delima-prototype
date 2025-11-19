import fs from "fs";
import path from "path";
import * as cookie from "cookie";

const dataFile = path.join(process.cwd(), "data", "students.json");

function isAdmin(req) {
  const cookies = cookie.parse(req.headers.cookie || "");
  return cookies.delima_token === "admin_demo_token_123";
}

export default function handler(req, res) {
  if (!isAdmin(req)) return res.status(401).end("Unauthorized");
  if (req.method !== "POST") return res.status(405).end("Method not allowed");

  const content = JSON.parse(fs.readFileSync(dataFile, "utf8"));
  // Very simple promotion logic: if class starts with a number, increment it.
  function promoteClass(cls) {
    // Example: "1A" -> "2A", "6 Bestari" -> inactive
    const m = cls.match(/^(\d+)(.*)$/);
    if (!m) return cls;
    const num = parseInt(m[1], 10);
    const rest = m[2] || "";
    if (num >= 6) return null; // mark inactive (graduated)
    return `${num + 1}${rest}`;
  }

  const updated = content.map(s => {
    const promoted = promoteClass(s.class || "");
    if (promoted === null) {
      return { ...s, active: false };
    }
    return { ...s, class: promoted };
  });

  fs.writeFileSync(dataFile, JSON.stringify(updated, null, 2));
  return res.status(200).end("Promotion complete");
}
