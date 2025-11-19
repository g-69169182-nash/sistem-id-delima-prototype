export default function StudentTable({ students, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 text-left">Nama</th>
            <th className="p-2 text-left">Kelas</th>
            <th className="p-2 text-left">ID Delima</th>
            <th className="p-2 text-left">Tindakan</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id} className="border-t">
              <td className="p-2">{s.name}</td>
              <td className="p-2">{s.class}</td>
              <td className="p-2">{s.id_delima}</td>
              <td className="p-2 flex gap-2">
                <button onClick={() => onEdit?.(s)} className="px-3 py-1 rounded bg-yellow-500 text-white">Edit</button>
                <button onClick={() => onDelete?.(s)} className="px-3 py-1 rounded bg-red-600 text-white">Padam</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
