import { useEffect, useState } from 'react';
import { apiRequest, formatRupiah } from '../api/client.js';

export default function GameCatalog({ externalQuery, user, onOpenAuth }) {
  const [query, setQuery] = useState(externalQuery || '');
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorInfo, setErrorInfo] = useState(null);
  const [notice, setNotice] = useState('');

  async function fetchGames(searchText) {
    setLoading(true);
    setErrorInfo(null);
    try {
      const url = searchText
        ? `/api/games?q=${encodeURIComponent(searchText)}`
        : '/api/games';
      const data = await apiRequest(url);
      setGames(data.games || []);
    } catch (err) {
      setErrorInfo({
        message: err.message,
        detail: err.detail,
      });
      setGames([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setQuery(externalQuery || '');
    fetchGames(externalQuery || '');
  }, [externalQuery]);

  function handleSubmit(e) {
    e.preventDefault();
    fetchGames(query);
  }

  function handlePlay(game) {
    if (!user) {
      onOpenAuth('login');
      return;
    }
    setNotice(`Sesi simulasi dibuka untuk ${game.title} (${game.provider}) dengan RTP ${game.rtp_percent}`);
  }

  return (
    <section id="katalog-slot" className="mx-auto max-w-6xl px-4 py-6">
      <div className="bg-[#1c1915] p-6 rounded-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#f5f2eb]">
              Katalog Permainan &amp; RTP Live Hari Ini
            </h2>
            <p className="text-sm text-[#a6a095] mt-1">
              Cari judul permainan atau nama provider untuk melihat tingkat RTP aktif
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari slot atau provider..."
              className="bg-[#12100d] px-4 py-2 text-sm text-[#f5f2eb] placeholder-[#7a7469] rounded-sm outline-none w-56 sm:w-64"
            />
            <button
              type="submit"
              className="bg-[#d4a017] hover:bg-[#e0ae24] text-[#12100d] font-semibold text-sm px-4 py-2 rounded-sm cursor-pointer"
            >
              Cari
            </button>
          </form>
        </div>

        {notice && (
          <div className="bg-[#1d2e23] text-[#d9f2e1] px-4 py-3 mb-4 text-sm rounded-sm flex items-center justify-between">
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice('')}
              className="text-xs font-semibold text-[#f5f2eb] cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}

        {errorInfo && (
          <div className="bg-[#331a18] text-[#f5d0cc] p-4 mb-4 text-sm rounded-sm">
            <div className="font-semibold">{errorInfo.message}</div>
            {errorInfo.detail && (
              <div className="mt-1 text-xs text-[#e2a7a1] whitespace-pre-wrap">
                {errorInfo.detail}
              </div>
            )}
          </div>
        )}

        {loading ? (
          <div className="bg-[#26221c] p-6 text-center text-sm text-[#a6a095] rounded-sm">
            Memuat katalog permainan...
          </div>
        ) : games.length === 0 ? (
          <div className="bg-[#26221c] p-6 text-center text-sm text-[#a6a095] rounded-sm">
            Tidak ada permainan yang cocok dengan pencarian Anda
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {games.map((game, index) => (
              <div key={`${game.id}-${index}`} className="bg-[#26221c] p-4 rounded-sm flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#f5f2eb]">{game.title}</h3>
                    <span className="bg-[#161411] text-[#d4a017] text-xs font-semibold px-2.5 py-1 rounded-sm shrink-0">
                      {game.rtp_percent}
                    </span>
                  </div>
                  <div className="text-xs text-[#a6a095] mt-1">{game.provider}</div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="text-xs text-[#d6d0c4]">
                    <div>Min Bet: {Number.isNaN(Number(game.min_bet)) ? game.min_bet : formatRupiah(game.min_bet)}</div>
                    <div className="text-[#a6a095] mt-0.5">Status: {game.status}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePlay(game)}
                    className="bg-[#d4a017] hover:bg-[#e0ae24] text-[#12100d] font-semibold text-xs px-4 py-2 rounded-sm cursor-pointer"
                  >
                    Mainkan
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
