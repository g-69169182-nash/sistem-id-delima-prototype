import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import StatCard from "../../components/StatCard";
import StudentTable from "../../components/StudentTable";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({ total: 0, classes: 0, new: 0 });
  const router = useRouter();

  useEffect(() => {
    async function load() {
      // check auth
      const r = await fetch("/api/auth/me");
      if (!r.ok) {
        router.push("/admin/login");
        return;
      }

      const s = await fetch("/api/admin/students");
      const data = await s.json();
      setStudents(data);

      setStats({
        total: data.length,
        classes: new Set(data.map(d=>d.class)).size,
        new: data.filter(d => {
          // treat created recently not tracked; just random
          return false;
        }).length
      });
    }
    load();
  }, [router]);

  async function handleDelete(student) {
    if (!confirm(`Padam ${student.name}?`)) return;
    const res = await fetch(`/api/admin/students?id=${student.id}`, { method: "DELETE" });
    if (res.ok) {
      setStudents(prev => prev.filter(p => p.id !== student.id));
    } else {
      alert("Gagal padam");
    }
  }

  function handleEdit(s) {
    alert("Demo: edit feature belum dilaksanakan. Nanti kita tambah modal edit.");
  }

  return (
    <Layout>
      <section className="grid gap-4 md:grid-cols-3 mb-6">
        <StatCard title="Jumlah Murid" value={stats.total} />
        <StatCard title="Bilangan Kelas" value={stats.classes} />
        <StatCard title="Rekod Baru" value={stats.new} />
      </section>

      <section className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-semibold">Senarai Murid</h3>
          <div className="space-x-2">
            <a href="/admin/upload" className="px-3 py-1 bg-blue-600 text-white rounded">Muat Naik CSV</a>
            <a href="/admin/promotion" className="px-3 py-1 bg-purple-600 text-white rounded">Naik Kelas</a>
          </div>
        </div>

        <StudentTable students={students} onEdit={handleEdit} onDelete={handleDelete} />
      </section>
    </Layout>
  );
}
