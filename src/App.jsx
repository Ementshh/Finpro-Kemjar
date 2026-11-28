import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { apiRequest, getToken, setToken } from './api/client.js';
import Navbar from './components/Navbar.jsx';
import AuthModal from './components/AuthModal.jsx';
import HomePage from './pages/HomePage.jsx';
import MemberPage from './pages/MemberPage.jsx';
import AdminPage from './pages/AdminPage.jsx';

export default function App() {
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  async function refreshUser() {
    if (!getToken()) {
      setUser(null);
      return;
    }
    try {
      const data = await apiRequest('/api/auth/me');
      setUser(data.user);
    } catch {
      setToken('');
      setUser(null);
    }
  }

  useEffect(() => {
    refreshUser();
  }, []);

  function handleLogout() {
    setToken('');
    setUser(null);
  }

  return (
    <div className="min-h-screen bg-[#0f0e0c] text-[#f5f2eb] flex flex-col">
      <Navbar
        user={user}
        onOpenAuth={setAuthMode}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        onSearchSubmit={setSearchQuery}
      />

      <div className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                user={user}
                searchQuery={searchQuery}
                onOpenAuth={setAuthMode}
              />
            }
          />
          <Route
            path="/dompet"
            element={
              <MemberPage
                user={user}
                onRefreshUser={refreshUser}
                onOpenAuth={setAuthMode}
              />
            }
          />
          <Route
            path="/bandar"
            element={<AdminPage user={user} onOpenAuth={setAuthMode} />}
          />
        </Routes>
      </div>

      <footer className="bg-[#161411] text-[#a6a095] py-5 px-4 text-center text-xs">
        HSS303 Portal Simulasi Keamanan Jaringan FTUI 2026
      </footer>

      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitchMode={setAuthMode}
        onSuccess={(loggedUser) => setUser(loggedUser)}
      />
    </div>
  );
}
