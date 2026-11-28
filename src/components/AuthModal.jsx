import { useState } from 'react';
import { apiRequest, setToken } from '../api/client.js';

export default function AuthModal({ mode, onClose, onSwitchMode, onSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [bankName, setBankName] = useState('BCA');
  const [bankAccount, setBankAccount] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorInfo, setErrorInfo] = useState(null);

  if (!mode) {
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setErrorInfo(null);

    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload =
        mode === 'login'
          ? { username, password }
          : { username, password, fullName, bankName, bankAccount, phone };

      const data = await apiRequest(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      setToken(data.token);
      onSuccess(data.user);
      onClose();
    } catch (err) {
      setErrorInfo({
        message: err.message,
        detail: err.detail,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0908] flex items-center justify-center p-4">
      <div className="bg-[#1c1915] w-full max-w-md p-6 rounded-sm">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-[#f5f2eb]">
            {mode === 'login' ? 'Masuk ke Akun HSS303' : 'Daftar Member Baru'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="bg-[#26221c] hover:bg-[#322d25] text-[#f5f2eb] text-xs px-3 py-1.5 rounded-sm cursor-pointer"
          >
            Tutup
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-5">
          <button
            type="button"
            onClick={() => onSwitchMode('login')}
            className={`py-2 text-sm font-semibold rounded-sm cursor-pointer ${
              mode === 'login'
                ? 'bg-[#d4a017] text-[#12100d]'
                : 'bg-[#26221c] text-[#a6a095]'
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => onSwitchMode('register')}
            className={`py-2 text-sm font-semibold rounded-sm cursor-pointer ${
              mode === 'register'
                ? 'bg-[#d4a017] text-[#12100d]'
                : 'bg-[#26221c] text-[#a6a095]'
            }`}
          >
            Daftar
          </button>
        </div>

        {errorInfo && (
          <div className="bg-[#331a18] text-[#f5d0cc] p-3 mb-4 text-sm rounded-sm">
            <div className="font-semibold">{errorInfo.message}</div>
            {errorInfo.detail && (
              <div className="mt-1 text-xs text-[#e2a7a1] whitespace-pre-wrap">
                {errorInfo.detail}
              </div>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs text-[#a6a095] mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username"
              className="w-full bg-[#12100d] px-3 py-2.5 text-sm text-[#f5f2eb] rounded-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-[#a6a095] mb-1">Kata Sandi</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="w-full bg-[#12100d] px-3 py-2.5 text-sm text-[#f5f2eb] rounded-sm outline-none"
            />
          </div>

          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs text-[#a6a095] mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nama sesuai rekening"
                  className="w-full bg-[#12100d] px-3 py-2.5 text-sm text-[#f5f2eb] rounded-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#a6a095] mb-1">Bank / E-Wallet</label>
                  <select
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className="w-full bg-[#12100d] px-3 py-2.5 text-sm text-[#f5f2eb] rounded-sm outline-none"
                  >
                    <option value="BCA">BCA</option>
                    <option value="Mandiri">Mandiri</option>
                    <option value="BRI">BRI</option>
                    <option value="DANA">DANA</option>
                    <option value="OVO">OVO</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#a6a095] mb-1">No Rekening</label>
                  <input
                    type="text"
                    value={bankAccount}
                    onChange={(e) => setBankAccount(e.target.value)}
                    placeholder="Nomor rekening"
                    className="w-full bg-[#12100d] px-3 py-2.5 text-sm text-[#f5f2eb] rounded-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#a6a095] mb-1">Nomor HP</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0812xxxxxxxx"
                  className="w-full bg-[#12100d] px-3 py-2.5 text-sm text-[#f5f2eb] rounded-sm outline-none"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#d4a017] hover:bg-[#e0ae24] text-[#12100d] font-semibold text-sm py-2.5 rounded-sm cursor-pointer mt-2"
          >
            {submitting
              ? 'Memproses...'
              : mode === 'login'
                ? 'Masuk Sekarang'
                : 'Daftar Akun'}
          </button>
        </form>
      </div>
    </div>
  );
}
