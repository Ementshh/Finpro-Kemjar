import { useEffect, useState } from 'react';
import { apiRequest, formatRupiah } from '../api/client.js';

export default function MemberPage({ user, onRefreshUser, onOpenAuth }) {
  const [history, setHistory] = useState([]);
  const [depositAmount, setDepositAmount] = useState('50000');
  const [withdrawAmount, setWithdrawAmount] = useState('50000');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  async function loadHistory() {
    if (!user) return;
    try {
      const data = await apiRequest('/api/wallet/history');
      setHistory(data.transactions || []);
    } catch (err) {
      setErrorMsg(err.message);
    }
  }

  useEffect(() => {
    loadHistory();
  }, [user?.id]);

  if (!user) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12">
        <div className="bg-[#1c1915] p-8 text-center rounded-sm">
          <h1 className="text-xl font-bold text-[#f5f2eb]">Dompet Member HSS303</h1>
          <p className="text-sm text-[#a6a095] mt-2">
            Silakan masuk terlebih dahulu untuk melihat saldo dan riwayat transaksi Anda
          </p>
          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className="mt-5 bg-[#d4a017] hover:bg-[#e0ae24] text-[#12100d] font-semibold text-sm px-6 py-2.5 rounded-sm cursor-pointer"
          >
            Masuk Akun
          </button>
        </div>
      </main>
    );
  }

  async function handleDeposit(e) {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');
    try {
      const data = await apiRequest('/api/wallet/deposit', {
        method: 'POST',
        body: JSON.stringify({ amount: Number(depositAmount) }),
      });
      setStatusMsg(data.message);
      await Promise.all([onRefreshUser(), loadHistory()]);
    } catch (err) {
      setErrorMsg(err.message);
    }
  }

  async function handleWithdraw(e) {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');
    try {
      const data = await apiRequest('/api/wallet/withdraw', {
        method: 'POST',
        body: JSON.stringify({ amount: Number(withdrawAmount) }),
      });
      setStatusMsg(data.message);
      await Promise.all([onRefreshUser(), loadHistory()]);
    } catch (err) {
      setErrorMsg(err.message);
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <div className="bg-[#1c1915] p-6 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#f5f2eb]">Dompet Member</h1>
          <p className="text-sm text-[#a6a095] mt-1">
            {user.full_name} ({user.username}) - {user.bank_name} {user.bank_account}
          </p>
        </div>
        <div className="bg-[#26221c] px-5 py-3 rounded-sm">
          <div className="text-xs text-[#a6a095]">Saldo Akun</div>
          <div className="text-2xl font-bold text-[#d4a017]">{formatRupiah(user.balance)}</div>
        </div>
      </div>

      {statusMsg && (
        <div className="bg-[#1d2e23] text-[#d9f2e1] px-4 py-3 text-sm rounded-sm">{statusMsg}</div>
      )}
      {errorMsg && (
        <div className="bg-[#331a18] text-[#f5d0cc] px-4 py-3 text-sm rounded-sm">{errorMsg}</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form onSubmit={handleDeposit} className="bg-[#1c1915] p-6 rounded-sm space-y-4">
          <h2 className="text-lg font-bold text-[#f5f2eb]">Simulasi Deposit</h2>
          <div>
            <label className="block text-xs text-[#a6a095] mb-1">Nominal (Minimal Rp 5.000)</label>
            <input
              type="number"
              min="5000"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              className="w-full bg-[#12100d] px-4 py-2.5 text-sm text-[#f5f2eb] rounded-sm outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-[#d4a017] hover:bg-[#e0ae24] text-[#12100d] font-semibold text-sm px-5 py-2.5 rounded-sm cursor-pointer"
          >
            Ajukan Deposit
          </button>
        </form>

        <form onSubmit={handleWithdraw} className="bg-[#1c1915] p-6 rounded-sm space-y-4">
          <h2 className="text-lg font-bold text-[#f5f2eb]">Simulasi Withdraw</h2>
          <div>
            <label className="block text-xs text-[#a6a095] mb-1">Nominal (Minimal Rp 50.000)</label>
            <input
              type="number"
              min="50000"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              className="w-full bg-[#12100d] px-4 py-2.5 text-sm text-[#f5f2eb] rounded-sm outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-[#26221c] hover:bg-[#322d25] text-[#f5f2eb] font-semibold text-sm px-5 py-2.5 rounded-sm cursor-pointer"
          >
            Ajukan Withdraw
          </button>
        </form>
      </div>

      <div className="bg-[#1c1915] p-6 rounded-sm">
        <h2 className="text-lg font-bold text-[#f5f2eb] mb-4">Riwayat Transaksi</h2>
        {history.length === 0 ? (
          <div className="bg-[#26221c] p-4 text-sm text-[#a6a095] rounded-sm">
            Belum ada riwayat transaksi
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#26221c] text-[#d4a017]">
                <tr>
                  <th className="px-4 py-2.5">Jenis</th>
                  <th className="px-4 py-2.5">Nominal</th>
                  <th className="px-4 py-2.5">Rekening Tujuan</th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody>
                {history.map((tx, idx) => (
                  <tr key={tx.id} className={idx % 2 === 0 ? 'bg-[#161411]' : 'bg-[#1f1b16]'}>
                    <td className="px-4 py-2.5 capitalize">{tx.tx_type}</td>
                    <td className="px-4 py-2.5 font-semibold">{formatRupiah(tx.amount)}</td>
                    <td className="px-4 py-2.5 text-[#a6a095]">{tx.bank_target}</td>
                    <td className="px-4 py-2.5 text-[#7ad69b]">{tx.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
