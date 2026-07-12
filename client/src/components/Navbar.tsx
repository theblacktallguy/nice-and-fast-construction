/* ============================================================
 * Navbar — Brooklyn Craftsman Theme
 * Transparent on hero, opaque charcoal on scroll
 * Oswald font, amber CTA, mobile hamburger
 * ============================================================ */
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#111111]/97 backdrop-blur-md shadow-2xl border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
              className="flex items-center gap-3 group"
            >
              <img
                src="/manus-storage/logo-icon_1451990f.png"
                alt="Nice And Fast Construction Logo"
                className="w-10 h-10 object-contain"
              />
              <div className="flex flex-col leading-none">
                <span
                  className="font-display text-white font-bold text-base uppercase tracking-wide leading-tight"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  Nice & Fast
                </span>
                <span
                  className="font-display text-[#f59e0b] text-xs uppercase tracking-widest"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  Construction Inc.
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className="text-white/80 hover:text-[#f59e0b] text-sm font-semibold uppercase tracking-widest transition-colors duration-200"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <a
              href="tel:3475628337"
              className="hidden md:flex items-center gap-2 btn-primary text-sm py-2.5 px-5"
            >
              <Phone size={15} />
              (347) 562-8337
            </a>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#111111]/98 backdrop-blur-md border-t border-white/10">
            <div className="container py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className="text-white/80 hover:text-[#f59e0b] text-lg font-semibold uppercase tracking-wider transition-colors py-2 border-b border-white/5"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:3475628337"
                className="btn-primary text-center mt-2"
              >
                <Phone size={16} className="inline mr-2" />
                Call (347) 562-8337
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Sticky Call Button */}
      <a
        href="tel:3475628337"
        className="fixed bottom-6 right-6 z-50 md:hidden flex items-center gap-2 bg-[#f59e0b] text-[#111111] font-bold px-5 py-3.5 rounded-full shadow-2xl shadow-amber-500/30 transition-transform active:scale-95"
        style={{ fontFamily: "'Oswald', sans-serif", fontSize: "0.9rem", letterSpacing: "0.05em" }}
      >
        <Phone size={18} />
        Call Now
      </a>
    </>
  );
}
