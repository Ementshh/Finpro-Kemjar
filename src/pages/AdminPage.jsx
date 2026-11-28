import { useEffect, useState } from 'react';
import { apiRequest, formatRupiah } from '../api/client.js';
import MirrorChecker from '../components/MirrorChecker.jsx';

export default function AdminPage({ user, onOpenAuth }) {
  const [overview, setOverview] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') return;
    apiRequest('/api/admin/overview')
      .then((data) => setOverview(data))
      .catch((err) => setErrorMsg(err.message));
  }, [user?.id, user?.role]);

  if (!user || user.role !== 'admin') {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12">
        <div className="bg-[#1c1915] p-8 text-center rounded-sm">
          <h1 className="text-xl font-bold text-[#f5f2eb]">Panel Pengelola Bandar</h1>
          <p className="text-sm text-[#a6a095] mt-2">
            Halaman ini hanya dapat diakses menggunakan akun operator
          </p>
          {!user && (
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="mt-5 bg-[#d4a017] hover:bg-[#e0ae24] text-[#12100d] font-semibold text-sm px-6 py-2.5 rounded-sm cursor-pointer"
            >
              Masuk Operator
            </button>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <div className="bg-[#1c1915] p-6 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#f5f2eb]">Panel Pengelola HSS303</h1>
          <p className="text-sm text-[#a6a095] mt-1">
            Operator aktif: {user.full_name} ({user.username})
          </p>
        </div>

        {overview && (
          <div className="flex gap-3">
            <div className="bg-[#26221c] px-4 py-2.5 rounded-sm">
              <div className="text-xs text-[#a6a095]">Total Akun</div>
              <div className="text-lg font-bold text-[#f5f2eb]">{overview.stats.total_users}</div>
            </div>
            <div className="bg-[#26221c] px-4 py-2.5 rounded-sm">
              <div className="text-xs text-[#a6a095]">Total Kas &amp; Saldo</div>
              <div className="text-lg font-bold text-[#d4a017]">
                {formatRupiah(overview.stats.total_balance)}
              </div>
            </div>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="bg-[#331a18] text-[#f5d0cc] px-4 py-3 text-sm rounded-sm">{errorMsg}</div>
      )}

      {overview && (
        <div className="bg-[#1c1915] p-6 rounded-sm">
          <h2 className="text-lg font-bold text-[#f5f2eb] mb-4">Daftar Akun &amp; Rekening Terdaftar</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#26221c] text-[#d4a017]">
                <tr>
                  <th className="px-4 py-2.5">Username</th>
                  <th className="px-4 py-2.5">Nama Lengkap</th>
                  <th className="px-4 py-2.5">Peran</th>
                  <th className="px-4 py-2.5">Bank &amp; Rekening</th>
                  <th className="px-4 py-2.5">Telepon</th>
                  <th className="px-4 py-2.5">Saldo</th>
                </tr>
              </thead>
              <tbody>
                {overview.users.map((item, idx) => (
                  <tr key={item.id} className={idx % 2 === 0 ? 'bg-[#161411]' : 'bg-[#1f1b16]'}>
                    <td className="px-4 py-2.5 font-semibold text-[#f5f2eb]">{item.username}</td>
                    <td className="px-4 py-2.5">{item.full_name}</td>
                    <td className="px-4 py-2.5 text-[#d4a017]">{item.role}</td>
                    <td className="px-4 py-2.5 text-[#d6d0c4]">
                      {item.bank_name} - {item.bank_account}
                    </td>
                    <td className="px-4 py-2.5 text-[#a6a095]">{item.phone}</td>
                    <td className="px-4 py-2.5 font-semibold">{formatRupiah(item.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <MirrorChecker />
    </main>
  );
}
