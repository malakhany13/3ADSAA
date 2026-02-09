import { useState } from "react";
import { NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", label: "الرئيسية" },
  { to: "/blog", label: "المدونة" },
  { to: "/about", label: "من نحن" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = (isActive) =>
    isActive ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white" : "text-neutral-400 hover:text-white";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl overflow-hidden group-hover:scale-105 transition">
              <img alt="Photography Logo" className="w-full h-full object-cover" src="/assets/logo-GdqARQRt.png" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-white to-neutral-300 bg-clip-text text-transparent">عدسة</span>
              <span className="text-xs text-orange-400/80 hidden sm:block">عالم التصوير الفوتوغرافي</span>
            </div>
          </NavLink>

          <div className="hidden md:flex items-center">
            <div className="flex items-center bg-[#161616] rounded-full p-1.5 border border-[#262626]">
              {navLinks.map(({ to, label }) => (
                <NavLink key={to} to={to} className={({ isActive }) => `px-5 py-2.5 rounded-full text-sm font-medium transition ${linkClass(isActive)}`}>
                  {label}
                </NavLink>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button type="button" className="p-3 text-neutral-500 hover:text-orange-500 hover:bg-[#161616] rounded-xl transition border border-transparent hover:border-[#262626]" aria-label="بحث">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <NavLink to="/blog" className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-sm font-medium px-5 py-2.5 rounded-full transition shadow-lg shadow-orange-500/20">
              ابدأ القراءة
            </NavLink>
          </div>

          <button
            type="button"
            className="md:hidden p-3 text-neutral-400 hover:text-white hover:bg-[#161616] rounded-xl transition"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="القائمة"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden overflow-hidden transition-all ${mobileOpen ? "max-h-96" : "max-h-0"}`}>
          <div className="bg-[#161616] rounded-2xl p-4 border border-[#262626] my-2">
            <div className="flex flex-col space-y-1">
              {navLinks.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-medium ${isActive ? "bg-orange-500/10 text-orange-500 border border-orange-500/30" : "text-neutral-400 hover:bg-[#1a1a1a] hover:text-white"}`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <NavLink to="/blog" onClick={() => setMobileOpen(false)} className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-medium text-center py-3 rounded-xl mt-2 block">
                ابدأ القراءة
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
