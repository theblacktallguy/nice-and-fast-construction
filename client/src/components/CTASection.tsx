/* ============================================================
 * CTASection — Brooklyn Craftsman Theme
 * Full-width diagonal banner with amber CTA, construction grid
 * ============================================================ */
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Phone, ArrowRight } from "lucide-react";

export default function CTASection() {
  const { ref, visible } = useScrollAnimation();

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="py-28 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1a1200 0%, #0e0e0e 40%, #1a1200 100%)",
        clipPath: "polygon(0 5%, 100% 0, 100% 95%, 0 100%)",
        marginTop: "-3rem",
        paddingTop: "8rem",
        paddingBottom: "8rem",
        marginBottom: "-3rem",
      }}
    >
      {/* Amber accent lines */}
      <div className="absolute top-[5%] left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#f59e0b]/60 to-transparent" />
      <div className="absolute bottom-[5%] left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#f59e0b]/60 to-transparent" />

      {/* Construction grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(245,158,11,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245,158,11,0.8) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Large amber accent number */}
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 text-[#f59e0b]/5 font-display font-bold select-none pointer-events-none hidden lg:block"
        style={{ fontFamily: "'Oswald', sans-serif", fontSize: "20rem", lineHeight: 1 }}
      >
        NY
      </div>

      <div className="container relative z-10">
        <div
          ref={ref}
          className={`fade-up ${visible ? "visible" : ""} max-w-3xl`}
        >
          <div className="section-label mb-4">Get Started Today</div>
          <h2
            className="text-white font-display font-bold text-4xl md:text-5xl lg:text-6xl uppercase mb-2 leading-tight"
            style={{ fontFamily: "'Oswald', sans-serif" }}
          >
            Need Roof Repairs or a{" "}
            <span className="text-[#f59e0b]">New Roof?</span>
          </h2>
          <span className="amber-rule mb-6" />
          <p
            className="text-white/65 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Contact Nice And Fast Construction Inc. today for a professional estimate.
            We respond fast and deliver quality work Brooklyn homeowners count on.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={scrollToContact}
              className="btn-primary text-lg px-10 py-4 flex items-center gap-2 justify-center"
            >
              Get Your Free Estimate
              <ArrowRight size={20} />
            </button>
            <a
              href="tel:3475628337"
              className="btn-secondary text-lg px-10 py-4 flex items-center gap-2 justify-center"
            >
              <Phone size={20} />
              (347) 562-8337
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
