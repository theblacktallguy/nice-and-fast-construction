/* ============================================================
 * AboutSection — Brooklyn Craftsman Theme
 * Asymmetric two-column with diagonal transition, amber badge
 * ============================================================ */
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Shield, ThumbsUp, Wrench, Phone } from "lucide-react";

export default function AboutSection() {
  const { ref: textRef, visible: textVis } = useScrollAnimation();
  const { ref: imgRef, visible: imgVis } = useScrollAnimation();

  return (
    <section
      id="about"
      className="py-24 relative"
      style={{
        background: "linear-gradient(135deg, #111111 0%, #131313 100%)",
        clipPath: "polygon(0 4%, 100% 0, 100% 96%, 0 100%)",
        marginTop: "-3rem",
        paddingTop: "7rem",
        paddingBottom: "7rem",
        marginBottom: "-3rem",
      }}
    >
      {/* Amber accent line */}
      <div className="absolute top-[4%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f59e0b]/35 to-transparent" />

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image — left on desktop */}
          <div
            ref={imgRef}
            className={`fade-up ${imgVis ? "visible" : ""} relative order-2 lg:order-1`}
          >
            <div className="relative rounded-sm overflow-hidden">
              <img
                src="/manus-storage/about-team_2d6d8b81.jpg"
                alt="Nice And Fast Construction team"
                className="w-full h-[500px] object-cover"
              />
              {/* Dark overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#111111]/80 to-transparent" />
              {/* Amber border accent */}
              <div className="absolute inset-0 border border-[#f59e0b]/20 rounded-sm pointer-events-none" />
              {/* Amber corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#f59e0b]" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#f59e0b]" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-5 bg-[#f59e0b] text-[#111111] p-5 rounded-sm shadow-2xl shadow-amber-500/20">
              <div
                className="font-display font-bold text-3xl leading-none"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                10+
              </div>
              <div
                className="text-xs font-bold uppercase tracking-wider mt-1"
                style={{ fontFamily: "'Source Sans 3', sans-serif" }}
              >
                Years of<br />Experience
              </div>
            </div>
          </div>

          {/* Text — right on desktop */}
          <div
            ref={textRef}
            className={`fade-up ${textVis ? "visible" : ""} order-1 lg:order-2`}
            style={{ transitionDelay: "100ms" }}
          >
            <div className="section-label mb-3">Who We Are</div>
            <h2
              className="text-white font-display font-bold text-4xl md:text-5xl uppercase mb-2 leading-tight"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              Brooklyn's Trusted{" "}
              <span className="text-[#f59e0b]">Roofing Experts</span>
            </h2>
            <span className="amber-rule mb-6" />
            <p
              className="text-white/70 text-lg leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Nice And Fast Construction Inc. is a Brooklyn-based construction company
              specializing in roofing, repairs, and exterior improvements. Our mission
              is to provide dependable service, quality craftsmanship, and long-lasting
              solutions for every customer.
            </p>
            <p
              className="text-white/55 text-base leading-relaxed mb-8"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              From the first call to the final inspection, we keep you informed every
              step of the way. We take pride in clean job sites, honest recommendations,
              and work that stands the test of Brooklyn weather.
            </p>

            <div className="flex flex-col gap-3 mb-8">
              {[
                { icon: Shield, text: "Licensed & Insured Contractor" },
                { icon: ThumbsUp, text: "Honest Pricing — No Hidden Fees" },
                { icon: Wrench, text: "Skilled Craftsmen on Every Job" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 border-l-2 border-[#f59e0b]/40 pl-4">
                  <Icon size={15} className="text-[#f59e0b] flex-shrink-0" />
                  <span
                    className="text-white/75 font-medium text-sm"
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>

            <a href="tel:3475628337" className="btn-primary inline-flex">
              <Phone size={16} />
              Call (347) 562-8337
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
