/* ============================================================
 * Footer — Brooklyn Craftsman Theme
 * Dark footer with quick links, contact info
 * ============================================================ */
import { Phone, MapPin } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1e1e1e]">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/manus-storage/logo-icon_1451990f.png"
                alt="Nice And Fast Construction Logo"
                className="w-10 h-10 object-contain"
              />
              <div>
                <div
                  className="text-white font-bold text-base uppercase tracking-wide"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  Nice & Fast Construction Inc.
                </div>
                <div
                  className="text-[#f59e0b] text-xs uppercase tracking-widest"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  Roofing Contractor — Brooklyn, NY
                </div>
              </div>
            </div>
            <p
              className="text-white/45 text-sm leading-relaxed"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Professional roofing and construction services for Brooklyn homeowners
              and businesses. Quality workmanship, honest pricing, dependable service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-white font-bold text-sm uppercase tracking-widest mb-5"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="text-white/50 hover:text-[#f59e0b] text-sm transition-colors"
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white font-bold text-sm uppercase tracking-widest mb-5"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              Contact Us
            </h4>
            <div className="flex flex-col gap-4">
              <div className="flex gap-3 items-start">
                <Phone size={15} className="text-[#f59e0b] mt-0.5 flex-shrink-0" />
                <a
                  href="tel:3475628337"
                  className="text-white/60 hover:text-[#f59e0b] text-sm transition-colors"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  (347) 562-8337
                </a>
              </div>
              <div className="flex gap-3 items-start">
                <MapPin size={15} className="text-[#f59e0b] mt-0.5 flex-shrink-0" />
                <span
                  className="text-white/60 text-sm"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  447 Harman St<br />Brooklyn, NY 11237
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1e1e1e]">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-white/30 text-xs"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            © {new Date().getFullYear()} Nice And Fast Construction Inc. All rights reserved.
          </p>
          <p
            className="text-white/30 text-xs"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Roofing Contractor Serving Brooklyn, NY
          </p>
        </div>
      </div>
    </footer>
  );
}

