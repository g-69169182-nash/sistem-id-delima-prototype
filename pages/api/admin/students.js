import fs from "fs";
import path from "path";
import * as cookie from "cookie";

const dataFile = path.join(process.cwd(), "data", "students.json");

function isAdmin(req) {
  const cookies = cookie.parse(req.headers.cookie || "");
  return cookies.delima_token === "admin_demo_token_123";
}

export default async function handler(req, res) {
  if (!isAdmin(req)) return res.status(401).end("Unauthorized");

  if (req.method === "GET") {
    const content = JSON.parse(fs.readFileSync(dataFile, "utf8"));
    return res.status(200).json(content);
  }

  if (req.method === "POST") {
    const body = req.body;
    const content = JSON.parse(fs.readFileSync(dataFile, "utf8"));

    const newId = Date.now().toString();
    const record = {
      id: newId,
      id_delima: body.id_delima || `DELIMA${newId}`,
      name: body.name || "Tanpa Nama",
      kp: body.kp || "",
      class: body.class || "",
      active: true
    };

    content.push(record);
    fs.writeFileSync(dataFile, JSON.stringify(content, null, 2));

    return res.status(201).json(record);
  }

  if (req.method === "DELETE") {
    const { id } = req.query;
    let content = JSON.parse(fs.readFileSync(dataFile, "utf8"));

    content = content.filter(s => s.id !== id);
    fs.writeFileSync(dataFile, JSON.stringify(content, null, 2));

    return res.status(200).end("Deleted");
  }

  res.status(405).end("Method not allowed");
}
