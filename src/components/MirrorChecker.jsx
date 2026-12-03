import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client.js';

export default function MirrorChecker() {
  const [mirrors, setMirrors] = useState([]);
  const [target, setTarget] = useState('example.com');
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    apiRequest('/api/diagnostics/mirrors')
      .then((data) => {
        if (data.mirrors?.length) {
          setMirrors(data.mirrors);
          setTarget(data.mirrors[0].domain);
        }
      })
      .catch(() => {});
  }, []);

  async function handleCheck(e) {
    e.preventDefault();
    setChecking(true);
    setErrorMsg('');
    try {
      const data = await apiRequest('/api/diagnostics/check-mirror', {
        method: 'POST',
        body: JSON.stringify({ target }),
      });
      setResult(data);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setChecking(false);
    }
  }

  return (
    <section id="cek-server" className="mx-auto max-w-6xl px-4 py-6">
      <div className="bg-[#1c1915] p-6 rounded-sm">
        <h2 className="text-xl font-bold text-[#f5f2eb]">
          Cek Link Alternatif &amp; Koneksi Server Pusat
        </h2>
        <p className="text-sm text-[#a6a095] mt-1">
          Periksa status respons HTTP dari domain resmi atau masukkan alamat server tujuan secara manual
        </p>

        {mirrors.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {mirrors.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTarget(item.domain)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm cursor-pointer ${
                  target === item.domain
                    ? 'bg-[#d4a017] text-[#12100d]'
                    : 'bg-[#26221c] text-[#f5f2eb] hover:bg-[#322d25]'
                }`}
              >
                {item.label} ({item.domain})
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleCheck} className="mt-4 flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="Masukkan domain atau host, misal example.com"
            className="flex-1 bg-[#12100d] px-4 py-2.5 text-sm text-[#f5f2eb] placeholder-[#7a7469] rounded-sm outline-none"
          />
          <button
            type="submit"
            disabled={checking}
            className="bg-[#d4a017] hover:bg-[#e0ae24] disabled:bg-[#7d6219] text-[#12100d] font-semibold text-sm px-6 py-2.5 rounded-sm cursor-pointer"
          >
            {checking ? 'Memeriksa...' : 'Cek Koneksi'}
          </button>
        </form>

        {errorMsg && (
          <div className="mt-4 bg-[#331a18] text-[#f5d0cc] p-3 text-sm rounded-sm">
            {errorMsg}
          </div>
        )}

        {result && (
          <div className="mt-5 bg-[#12100d] p-4 rounded-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#a6a095] mb-2">
              <span>Target: {result.target}</span>
              <span>Diperiksa: {new Date(result.checkedAt).toLocaleTimeString('id-ID')}</span>
            </div>
            <pre className="font-sans text-xs text-[#f5f2eb] whitespace-pre-wrap break-words leading-relaxed">
              {result.output}
            </pre>
          </div>
        )}
      </div>
    </section>
  );
}
