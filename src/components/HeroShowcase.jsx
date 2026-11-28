export default function HeroShowcase({ user, onOpenAuth, onScrollTo }) {
  const thumbnails = [
    { id: 1, label: 'Slot777' },
    { id: 2, label: 'Olympus' },
    { id: 3, label: 'Mahjong' },
    { id: 4, label: 'Princess' },
    { id: 5, label: 'Bonanza' },
  ];

  const stats = [
    { stars: 5, label: 'Penilaian' },
    { value: '5RB', label: 'Minimal Depo' },
    { value: '24/7', label: 'Layanan' },
    { value: '500+', label: 'Permainan' },
  ];

  const infoRows = [
    { label: 'Penilaian Pengguna', value: '777.888.111' },
    { label: 'Minimal Deposit', value: 'Rp 5.000,-' },
    { label: 'Minimal Withdraw', value: 'Rp 50.000,-' },
    { label: 'Layanan Support', value: '24 Jam Nonstop' },
    { label: 'Platform', value: 'Multi-Perangkat' },
  ];

  return (
    <section id="informasi-resmi" className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-[#1c1915] p-5 rounded-sm">
          <div className="bg-[#12100d] rounded-sm overflow-hidden">
            <img
              src="/assets/poster-main.png"
              alt="Poster Situs Slot777 Gacor HSS303"
              className="w-full h-auto block"
            />
          </div>

          <div className="grid grid-cols-6 gap-2 mt-4">
            {thumbnails.map((thumb) => (
              <button
                key={thumb.id}
                type="button"
                onClick={() => onScrollTo('katalog-slot')}
                className="bg-[#12100d] p-0.5 rounded-sm overflow-hidden cursor-pointer"
                title={thumb.label}
              >
                <img
                  src="/assets/poster-main.png"
                  alt={thumb.label}
                  className="w-full h-14 object-cover block"
                />
              </button>
            ))}
            <button
              type="button"
              onClick={() => onScrollTo('katalog-slot')}
              className="bg-[#26221c] hover:bg-[#322d25] text-[#f5f2eb] text-xs font-medium flex items-center justify-center text-center p-1 rounded-sm cursor-pointer"
            >
              +4 lebih banyak
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#1c1915] p-6 rounded-sm">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#f5f2eb] leading-snug">
            HSS303: Login Situs Slot777 &amp; Link Slot Gacor Online Terbaru Hari Ini 2026
          </h1>

          <p className="mt-3 text-sm text-[#a6a095] leading-relaxed">
            Portal permainan slot daring terpadu dengan akses langsung ke katalog RTP harian,
            dompet transaksi cepat, dan pemantauan konektivitas link alternatif resmi.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            {stats.map((item) => (
              <div
                key={item.label}
                className="bg-[#26221c] px-3 py-4 text-center rounded-sm flex flex-col items-center justify-center"
              >
                {item.stars ? (
                  <div
                    className="flex items-center justify-center gap-1 h-7"
                    aria-label="Penilaian 5 bintang"
                  >
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <svg
                        key={idx}
                        viewBox="0 0 24 24"
                        className="w-4 h-4 fill-[#d4a017]"
                        aria-hidden="true"
                      >
                        <path d="M12 2.2l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.1l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.2z" />
                      </svg>
                    ))}
                  </div>
                ) : (
                  <div className="text-lg font-bold text-[#d4a017] h-7 flex items-center">
                    {item.value}
                  </div>
                )}
                <div className="text-xs text-[#a6a095] mt-1">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-[#161411] p-4 rounded-sm">
            <h2 className="text-sm font-semibold text-[#d4a017] mb-3">
              Pusat Informasi Resmi Slot777
            </h2>

            <div className="space-y-1.5">
              {infoRows.map((row, idx) => (
                <div
                  key={row.label}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-sm ${
                    idx % 2 === 0 ? 'bg-[#221e18]' : 'bg-[#28231c]'
                  }`}
                >
                  <span className="text-sm text-[#d6d0c4]">{row.label}</span>
                  <span className="text-sm font-semibold text-[#f5f2eb] bg-[#161411] px-3 py-1 rounded-sm">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {user ? (
              <button
                type="button"
                onClick={() => onScrollTo('katalog-slot')}
                className="bg-[#d4a017] hover:bg-[#e0ae24] text-[#12100d] font-semibold text-sm px-6 py-3 rounded-sm cursor-pointer"
              >
                Jelajahi Katalog Slot
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="bg-[#d4a017] hover:bg-[#e0ae24] text-[#12100d] font-semibold text-sm px-6 py-3 rounded-sm cursor-pointer"
              >
                Daftar Akun Sekarang
              </button>
            )}
            <button
              type="button"
              onClick={() => onScrollTo('cek-server')}
              className="bg-[#26221c] hover:bg-[#322d25] text-[#f5f2eb] font-medium text-sm px-6 py-3 rounded-sm cursor-pointer"
            >
              Cek Link Alternatif
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
