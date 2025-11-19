import Link from "next/link";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen p-6">
      <header className="mb-6">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Sistem ID Delima — SK Sungai Balai</h1>
          <nav className="space-x-3">
            <Link href="/" className="text-sm">Carian</Link>
            <Link href="/admin/login" className="text-sm">Admin</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto">
        {children}
      </main>

      <footer className="max-w-4xl mx-auto mt-10 text-center text-gray-500">
        © SK Sungai Balai — Prototype
      </footer>
    </div>
  );
}
