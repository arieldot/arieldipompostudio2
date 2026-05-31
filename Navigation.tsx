import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-[#1F1F1F]/5">
      <div className="max-w-7xl mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="hover:opacity-70 transition-opacity">
            <h1 style={{ fontFamily: 'Condiment, cursive' }} className="text-2xl md:text-3xl text-[#1F1F1F]">
              Ariel Di Pompo studio
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="px-6 py-2 rounded-full border border-[#1F1F1F]/10 hover:bg-[#97C2EC]/10 transition-colors"
                style={{ fontFamily: 'Spline Sans Mono, monospace' }}
              >
                <span className="text-[#1F1F1F] flex items-center gap-2">
                  {item.name}
                  {isActive(item.path) && <span className="text-[#97C2EC]">★</span>}
                </span>
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-[#1F1F1F]" />
            ) : (
              <Menu className="w-6 h-6 text-[#1F1F1F]" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-6 pb-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-6 py-3 rounded-full border border-[#1F1F1F]/10 hover:bg-[#97C2EC]/10 transition-colors"
                style={{ fontFamily: 'Spline Sans Mono, monospace' }}
              >
                <span className="text-[#1F1F1F] flex items-center gap-2">
                  {item.name}
                  {isActive(item.path) && <span className="text-[#97C2EC]">★</span>}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
