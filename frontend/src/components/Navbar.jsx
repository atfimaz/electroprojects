import { Link, NavLink } from "react-router-dom";
import {
  LogOut,
  Menu,
  ShoppingCart,
  User,
  Sun,
  Moon,
  X,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useAuthContext } from "../contexts/AuthContext";
import { useCart } from "../hooks/useCart";
import useSiteVisibility from "../hooks/useSiteVisibility";

const navItems = [
  { name: "Home", to: "/" },
  { name: "Shop", to: "/shop" },
  { name: "Learning", to: "/learning" },
  { name: "Blog", to: "/blog" },
  { name: "Services", to: "/services" },
  { name: "About", to: "/about" },
  { name: "Contact", to: "/contact" },
];

// Inline SVG logo — atomic/electron-orbit design matching brand logo
function LogoIcon({ isDark }) {
  const orbit = isDark ? "#bfdbfe" : "#4e94e8";
  const nucleus = isDark ? "#7bbaf5" : "#2563eb";
  const nucleusInner = isDark ? "#e0f2fe" : "#93c5fd";
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      className="h-8 w-8 flex-shrink-0"
      style={{ display: "block" }}
      aria-hidden="true"
    >
      {/* Orbit ring 1 — tilted left */}
      <ellipse
        cx="24"
        cy="24"
        rx="22"
        ry="8"
        stroke={orbit}
        strokeWidth="2.2"
        fill="none"
        transform="rotate(-50 24 24)"
      />
      {/* Orbit ring 2 — tilted right */}
      <ellipse
        cx="24"
        cy="24"
        rx="22"
        ry="8"
        stroke={orbit}
        strokeWidth="2.2"
        fill="none"
        transform="rotate(50 24 24)"
      />
      {/* Orbit ring 3 — horizontal */}
      <ellipse
        cx="24"
        cy="24"
        rx="22"
        ry="8"
        stroke={orbit}
        strokeWidth="2.2"
        fill="none"
      />
      {/* Nucleus outer */}
      <circle cx="24" cy="24" r="5" fill={nucleus} />
      {/* Nucleus inner highlight */}
      <circle cx="24" cy="24" r="2.5" fill={nucleusInner} />
    </svg>
  );
}

export default function Navbar() {
  const { user, setUser } = useAuthContext();
  const { itemCount } = useCart();
  const { blogPageVisible, coursesPageVisible } = useSiteVisibility();
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains("dark"),
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const visibleNavItems = navItems.filter((item) => {
    if (item.to === "/blog") return blogPageVisible;
    if (item.to === "/learning") return coursesPageVisible;
    return true;
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setMobileMenuOpen(false);
  };

  const toggleDarkMode = () => {
    const html = document.documentElement;
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    }
    if (mobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2.5 transition"
            aria-label="ElectroProject Home"
          >
            <LogoIcon isDark={isDark} />
            <span className="hidden text-lg font-bold tracking-tight text-slate-900 transition hover:text-blue-600 dark:text-white dark:hover:text-cyan-400 sm:block">
              ElectroProject
            </span>
          </Link>

          {/* Desktop Nav Links — pill container style */}
          <div className="hidden items-center rounded-full border border-slate-200 bg-slate-50 px-2 py-1 dark:border-slate-800 dark:bg-slate-900 lg:flex">
            {visibleNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-1.5 text-sm font-medium transition ${isActive ? "bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-cyan-400" : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"}`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Dark mode toggle */}
            <button
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              {isDark ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              aria-label={`Cart (${itemCount} items)`}
              className="relative rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white dark:bg-cyan-500">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Desktop-only auth buttons */}
            {user ? (
              <div className="hidden items-center gap-1 sm:flex">
                <Link
                  to="/dashboard"
                  aria-label="My account"
                  className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <User className="h-5 w-5" />
                </Link>
                <button
                  onClick={handleLogout}
                  aria-label="Sign out"
                  className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="hidden items-center gap-2 sm:flex">
                <Link
                  to="/login"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 dark:bg-cyan-600 dark:hover:bg-cyan-700"
                >
                  Get Started
                </Link>
              </div>
            )}

            {/* Hamburger button — mobile only */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          {/* Drawer */}
          <div
            ref={menuRef}
            className="absolute right-0 top-0 flex h-full w-72 flex-col bg-white shadow-2xl dark:bg-slate-900 sm:w-80"
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between border-b border-slate-200/60 px-5 py-4 dark:border-slate-800/60">
              <div className="flex items-center gap-2.5">
                <LogoIcon isDark={isDark} />
                <span className="text-base font-bold text-slate-900 dark:text-white">
                  ElectroProject
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto px-4 py-4">
              <ul className="space-y-1">
                {visibleNavItems.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center rounded-xl px-4 py-3 text-sm font-medium transition ${
                          isActive
                            ? "bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-cyan-400"
                            : "text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white"
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  </li>
                ))}
              </ul>

              {/* Cart link */}
              <div className="mt-4 border-t border-slate-200/60 pt-4 dark:border-slate-800/60">
                <Link
                  to="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60"
                >
                  <ShoppingCart className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                  Cart
                  {itemCount > 0 && (
                    <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white dark:bg-cyan-500">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </div>
            </nav>

            {/* Auth section at bottom */}
            <div className="border-t border-slate-200/60 px-4 py-4 dark:border-slate-800/60">
              {user ? (
                <div className="space-y-2">
                  <Link
                    to={user.role === "admin" ? "/admin" : "/dashboard"}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60"
                  >
                    <User className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                    {user.role === "admin" ? "Admin Panel" : "My Account"}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700 dark:bg-cyan-600 dark:hover:bg-cyan-700"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
