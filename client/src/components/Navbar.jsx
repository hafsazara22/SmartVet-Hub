import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/login");
  };

  const navLinkStyle = ({ isActive }) =>
    `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-emerald-50 text-emerald-700 shadow-sm"
        : "text-slate-600 hover:bg-emerald-50/70 hover:text-emerald-700"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 shadow-sm backdrop-blur-xl">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="group flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-xl transition group-hover:scale-105">
            🐾
          </div>

          <div>
            <p className="text-lg font-extrabold tracking-tight text-slate-900">
              SmartVet
              <span className="text-emerald-700"> Hub</span>
            </p>

            <p className="hidden text-[10px] font-medium text-slate-400 sm:block">
              Smart care for every little friend
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1 sm:gap-2">

          {/* Home */}
          <NavLink
            to="/"
            end
            className={navLinkStyle}
          >
            <span>🏠</span>
            <span className="hidden sm:inline">Home</span>
          </NavLink>

          {!isLoggedIn && (
            <>
              {/* Login */}
              <NavLink
                to="/login"
                className={navLinkStyle}
              >
                <span>🔐</span>
                <span className="hidden sm:inline">Login</span>
              </NavLink>

              {/* Register */}
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-all duration-200 ${
                    isActive
                      ? "bg-emerald-700 text-white shadow-md"
                      : "bg-emerald-600 text-white shadow-sm hover:-translate-y-0.5 hover:bg-emerald-700"
                  }`
                }
              >
                <span>✨</span>
                <span className="hidden sm:inline">Register</span>
              </NavLink>
            </>
          )}

          {isLoggedIn && (
            <>
              {/* Dashboard */}
              <NavLink
                to="/dashboard"
                className={navLinkStyle}
              >
                <span>🐾</span>
                <span className="hidden sm:inline">Dashboard</span>
              </NavLink>

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="ml-1 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-100"
              >
                <span>🚪</span>
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          )}

        </nav>

      </div>
    </header>
  );
}

export default Navbar;