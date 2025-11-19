import * as cookie from "cookie";

export default function handler(req, res) {
  const cookies = cookie.parse(req.headers.cookie || "");
  const token = cookies.delima_token;

  if (token === "admin_demo_token_123") {
    return res.status(200).json({ username: "admin" });
  }

  return res.status(401).end("Not authenticated");
}
