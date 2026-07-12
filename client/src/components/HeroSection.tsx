/* ============================================================
 * HeroSection — Brooklyn Craftsman Theme
 * Full-bleed hero with overlay, trust badges, dual CTAs
 * ============================================================ */
import { Phone, ChevronDown, Star, Home, MapPin } from "lucide-react";

export default function HeroSection() {
  const scrollToServices = () => {
    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/manus-storage/hero-roofing_32b4b91f.jpg')" }}
      />
      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/90 via-[#111111]/75 to-[#111111]/40" />
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#111111] to-transparent" />

      <div className="container relative z-10 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Label */}
          <div className="section-label mb-4 flex items-center gap-2">
            <span className="w-8 h-0.5 bg-[#f59e0b] inline-block" />
            Brooklyn, NY — Trusted Since Day One
          </div>

          {/* Headline */}
          <h1
            className="text-white font-display font-bold leading-tight mb-6"
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              textTransform: "uppercase",
              letterSpacing: "0.02em",
            }}
          >
            Quality Roofing &<br />
            <span className="text-[#f59e0b]">Construction Services</span>
            <br />You Can Trust
          </h1>

          {/* Subheadline */}
          <p
            className="text-white/80 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Nice And Fast Construction Inc. delivers professional roofing repairs,
            replacements, and exterior construction solutions with dependable service
            and exceptional workmanship.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button onClick={scrollToContact} className="btn-primary text-base px-8 py-4">
              Request A Free Estimate
            </button>
            <a href="tel:3475628337" className="btn-secondary text-base px-8 py-4">
              <Phone size={18} />
              Call Now (347) 562-8337
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded px-4 py-2.5">
              <Star size={16} className="text-[#f59e0b] fill-[#f59e0b]" />
              <span className="text-white text-sm font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                4.9 Star Rated
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded px-4 py-2.5">
              <Home size={16} className="text-[#f59e0b]" />
              <span className="text-white text-sm font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                Residential & Commercial
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded px-4 py-2.5">
              <MapPin size={16} className="text-[#f59e0b]" />
              <span className="text-white text-sm font-semibold" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                Serving Brooklyn, NY
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToServices}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/50 hover:text-[#f59e0b] transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
