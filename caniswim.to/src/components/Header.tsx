import SearchBar from "../components/SearchBar";
import { Link, useLocation } from "react-router-dom";

function Icon({ name }: { name: string }) {
  return (
    <svg className="icon" aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

export function Header() {
  const location = useLocation();
  return (
    <header className="w-full flex items-center justify-between px-4 py-3 border-b-2 border-accent-ghost">
      {/* Left side: Breadcrumb */}
      <nav className="whitespace-nowrap">
        <Link to="/" className="font-bold">
          Home
        </Link>

        <span> / {location.pathname.slice(1)}</span>
      </nav>

      {/* Right side: Search bar */}
      <SearchBar className="ml-auto" />
    </header>
  );
}
