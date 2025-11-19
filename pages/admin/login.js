import { useState } from "react";
import { useRouter } from "next/router";
import Layout from "../../components/Layout";

export default function Login() {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    if (res.ok) {
      router.push("/admin/dashboard");
    } else {
      const txt = await res.text();
      setError(txt || "Login failed");
    }
  }

  return (
    <Layout>
      <section className="bg-white p-6 rounded-xl shadow max-w-md mx-auto">
        <h2 className="text-lg font-semibold mb-4">Admin Login</h2>
        <form onSubmit={handleSubmit} className="grid gap-3">
          <input value={username} onChange={e=>setUsername(e.target.value)} className="p-3 border rounded" placeholder="Username" />
          <input value={password} onChange={e=>setPassword(e.target.value)} className="p-3 border rounded" placeholder="Password" type="password" />
          <button className="px-4 py-2 rounded bg-green-600 text-white">Login</button>
          {error && <div className="text-red-600">{error}</div>}
        </form>
      </section>
    </Layout>
  );
}
