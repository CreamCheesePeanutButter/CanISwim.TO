import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";

interface StoredUser {
  id: number;
  username: string;
  avatar?: string;
}

function Icon({ name }: { name: string }) {
  return (
    <svg className="icon w-4 h-4 shrink-0" aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname.slice(1);

  const [user, setUser] = useState<StoredUser | null>(() => {
    try {
      const saved = localStorage.getItem("user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Re-sync user state whenever the route changes (e.g., right after login/signup redirect)
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem("user");
        setUser(saved ? JSON.parse(saved) : null);
      } catch {
        setUser(null);
      }
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <header className="w-full flex items-center justify-between px-4 py-3 border-b-2 border-accent-ghost">
      <nav aria-label="Breadcrumb" className="whitespace-nowrap">
        <Link to="/" className="font-bold">
          Home
        </Link>
        {currentPath && <span> / {currentPath}</span>}
      </nav>

      <ul className="flex items-center gap-2">
        {user ? (
          <li className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-accent-ghost">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-8 h-8 rounded-full object-cover border border-accent-border"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center text-xs font-bold uppercase">
                  {user.username.slice(0, 1)}
                </div>
              )}
              <span className="hidden sm:inline text-sm font-semibold text-text-primary">
                {user.username}
              </span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="btn btn-ghost text-xs"
            >
              Logout
            </button>
          </li>
        ) : (
          <>
            <li className="hidden md:block">
              <Link to="/login" className="btn btn-ghost">
                <Icon name="user" /> Login
              </Link>
            </li>
            <li className="hidden md:block">
              <Link to="/signup" className="btn btn-ghost">
                <Icon name="user-plus" /> Sign Up
              </Link>
            </li>
          </>
        )}

        <li>
          <SearchBar className="ml-auto" />
        </li>
      </ul>
    </header>
  );
}
