import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import useAuth from '../../hooks/useAuth';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';

function useDarkMode() {
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return [isDark, setIsDark];
}

export function Navbar() {
  const { currentUser, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [isDark, setIsDark] = useDarkMode();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/90 backdrop-blur dark:bg-surface-dark/90 dark:border-white/10">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
          <span className="relative inline-flex h-6 w-9 items-center">
            <span className="absolute left-0 h-5 w-5 rounded-full border-2 border-brand-600" />
            <span className="absolute right-0 h-5 w-5 rounded-full border-2 border-gold" />
          </span>
          SocialApp
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsDark((d) => !d)}
            aria-label="Toggle dark mode"
            className="rounded-lg p-2 text-ink/60 hover:bg-ink/5 dark:text-ink-dark/60 dark:hover:bg-white/5"
          >
            {isDark ? '☀️' : '🌙'}
          </button>

          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard/posts"
                className="hidden sm:inline text-sm font-medium text-ink/70 hover:text-ink dark:text-ink-dark/70 dark:hover:text-ink-dark"
              >
                Dashboard
              </Link>
              <Link to={`/profile/${currentUser.id}`} className="flex items-center gap-2">
                <Avatar src={currentUser.avatar} name={currentUser.name} size="sm" />
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">Log in</Button>
              </Link>
              <Link to="/signup">
                <Button variant="primary" size="sm">Sign up</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
