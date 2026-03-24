import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:flex-nowrap sm:px-6">
        <Link to="/dashboard" className="max-w-[62vw] truncate font-heading text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:max-w-none sm:text-xl">
          SyntecxHub_ContactManager
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setDark((prev) => !prev)}
            className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-ember hover:text-ember dark:border-slate-700 dark:text-slate-200 sm:px-3 sm:text-sm"
          >
            {dark ? 'Light' : 'Dark'}
          </button>

          {isAuthenticated ? (
            <>
              <span className="hidden text-sm text-slate-600 dark:text-slate-300 sm:inline">
                Hi, <strong>{user?.name}</strong>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white sm:px-3 sm:text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-700 hover:text-ember dark:text-slate-200">
                Login
              </Link>
              <Link to="/signup" className="rounded-lg bg-ember px-2.5 py-1.5 text-xs font-semibold text-white shadow-glow transition hover:bg-orange-600 sm:px-3 sm:text-sm">
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
