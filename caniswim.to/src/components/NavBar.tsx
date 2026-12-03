import { NavLink } from "react-router-dom";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Map", to: "/map" },
];

export function NavBar() {
  return (
    <aside className="w-64 h-screen shrink-0 p-3 bg-accent border-r border-border shadow-sm flex flex-col gap-6 items-center">
      {/* Title + Icon */}
      <NavLink to="/" className="flex items-center gap-2">
        <div className="bg-accent-mid p-1.5 rounded-xl text-white shadow-sm shadow-emerald-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </div>

        <span className="text-xl font-bold text-white">CanISwim.TO</span>
      </NavLink>

      {/* Navigation Links */}
      <ul className="flex flex-col gap-2 w-full flex-1 ">
        {navLinks.map((link) => (
          <li key={link.to} >
            <NavLink
              to={link.to}
              end
              className={({ isActive }) =>
                `relative block w-full px-4 py-3 rounded-xl text-sm font-medium
                transition-all duration-300
                before:content-[''] before:absolute before:left-0
                before:top-1/2 before:-translate-y-1/2
                before:h-0 before:w-1 before:rounded-full
                before:bg-accent-light
                before:transition-all before:duration-300
                ${
                  isActive
                    ? "bg-white text-accent before:h-6"
                    : "bg-accent text-white hover:bg-accent hover:text-white hover:before:h-6"
                }`
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}
