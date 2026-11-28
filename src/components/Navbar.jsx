import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatRupiah } from '../api/client.js';

export default function Navbar({ user, onOpenAuth, onLogout, searchQuery, onSearchSubmit }) {
  const [localSearch, setLocalSearch] = useState(searchQuery || '');
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    onSearchSubmit(localSearch);
    navigate('/');
    const el = document.getElementById('katalog-slot');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <header className="bg-[#161411] text-[#f5f2eb]">
      <div className="mx-auto max-w-6xl px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img
              src="/assets/logo-emblem.png"
              alt="Logo HSS303"
              className="h-10 w-10 object-contain"
            />
            <span className="text-lg font-bold text-[#d4a017]">HSS303</span>
          </Link>

          <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-[#d6d0c4]">
            <Link to="/" className="hover:text-[#d4a017]">
              Beranda
            </Link>
            <a href="/#katalog-slot" className="hover:text-[#d4a017]">
              Slot Gacor
            </a>
            <a href="/#informasi-resmi" className="hover:text-[#d4a017]">
              Slot777
            </a>
            <a href="/#cek-server" className="hover:text-[#d4a017]">
              Cek Server
            </a>
            {user && (
              <Link to="/dompet" className="hover:text-[#d4a017]">
                Dompet Saya
              </Link>
            )}
            {user?.role === 'admin' && (
              <Link to="/bandar" className="text-[#d4a017] font-semibold">
                Panel Bandar
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <form onSubmit={handleSearch} className="hidden sm:flex items-center bg-[#12100d] rounded-sm">
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Cari game slot..."
              className="bg-transparent px-3 py-1.5 text-sm text-[#f5f2eb] placeholder-[#7a7469] outline-none w-44"
            />
            <button
              type="submit"
              className="bg-[#26221c] hover:bg-[#322d25] px-3 py-1.5 text-sm text-[#d4a017] font-medium rounded-sm cursor-pointer"
            >
              Cari
            </button>
          </form>

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                to={user.role === 'admin' ? '/bandar' : '/dompet'}
                className="bg-[#26221c] px-3 py-1.5 text-sm text-[#f5f2eb] rounded-sm"
              >
                {user.username} ({formatRupiah(user.balance)})
              </Link>
              <button
                type="button"
                onClick={onLogout}
                className="bg-[#2b1f1c] hover:bg-[#3d2925] px-3 py-1.5 text-sm text-[#f5f2eb] rounded-sm cursor-pointer"
              >
                Keluar
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="bg-[#26221c] hover:bg-[#322d25] px-4 py-1.5 text-sm font-medium text-[#f5f2eb] rounded-sm cursor-pointer"
              >
                Masuk
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="bg-[#d4a017] hover:bg-[#e0ae24] px-4 py-1.5 text-sm font-semibold text-[#12100d] rounded-sm cursor-pointer"
              >
                Daftar
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
