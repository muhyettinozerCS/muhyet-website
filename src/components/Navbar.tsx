import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

type NavItem = {
  name: string;
  path: string;
};

const navItems: NavItem[] = [
  { name: "Hakkımda", path: "/about" },
  { name: "Projeler", path: "/projects" },
  { name: "Yazılar", path: "/essays" },
  { name: "Denemeler", path: "/articles" },
  { name: "İletişim", path: "/contact" },
];

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (path: string) =>
    location.pathname === path || (path === "/essays" && location.pathname.startsWith("/essay/"));

  return (
    <nav
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || menuOpen
          ? "border-zinc-200/80 bg-white/80 backdrop-blur-lg"
          : "border-transparent bg-zinc-50/0"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="group flex items-center gap-2.5" aria-label="Anasayfa">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-zinc-900 text-sm font-semibold text-white transition-transform group-hover:rotate-[-6deg]">
            MÖ
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-zinc-900">
            Muhyettin Özer
          </span>
        </Link>

        {/* Masaüstü menü */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive(item.path)
                  ? "bg-zinc-900/5 text-zinc-900"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Mobil menü düğmesi */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="-mr-2 rounded-full p-2 text-zinc-700 transition hover:bg-zinc-100 md:hidden"
          aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobil menü içeriği */}
      {menuOpen && (
        <div className="h-[calc(100dvh-4rem)] border-t border-zinc-200/80 bg-white md:hidden">
          <div className="container-page flex animate-fadeIn flex-col py-4">
            <Link
              to="/"
              className={`border-b border-zinc-100 py-4 text-2xl font-semibold tracking-tight ${
                location.pathname === "/" ? "text-zinc-900" : "text-zinc-500"
              }`}
            >
              Anasayfa
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`border-b border-zinc-100 py-4 text-2xl font-semibold tracking-tight ${
                  isActive(item.path) ? "text-zinc-900" : "text-zinc-500"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
