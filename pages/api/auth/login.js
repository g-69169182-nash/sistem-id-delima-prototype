import * as cookie from "cookie";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end("Method not allowed");

  const { username, password } = req.body || {};

  if (username === "admin" && password === "password123") {
    res.setHeader("Set-Cookie", cookie.serialize("delima_token", "admin_demo_token_123", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24
    }));
    return res.status(200).json({ ok: true });
  }

  return res.status(401).end("Invalid credentials");
}
