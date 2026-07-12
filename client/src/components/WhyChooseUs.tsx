/* ============================================================
 * WhyChooseUs — Brooklyn Craftsman Theme
 * Asymmetric layout with stats bar, diagonal transitions
 * ============================================================ */
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { CheckCircle2, Award, Clock, Package, FileText, Building, Users } from "lucide-react";

const reasons = [
  { icon: Award, title: "Experienced Roofing Professionals", desc: "Years of hands-on experience delivering quality results across Brooklyn." },
  { icon: Clock, title: "Fast & Reliable Service", desc: "We respond quickly and complete projects on schedule, every time." },
  { icon: Package, title: "Quality Materials", desc: "We use only premium roofing materials backed by manufacturer warranties." },
  { icon: FileText, title: "Free Estimates", desc: "Honest, transparent pricing with no hidden fees or surprises." },
  { icon: Building, title: "Residential & Commercial", desc: "Expertise across all property types — homes, apartments, and businesses." },
  { icon: Users, title: "Customer-Focused Approach", desc: "We treat every project like it's our own home. Your satisfaction is our priority." },
];

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "4.9★", label: "Average Rating" },
  { value: "10+", label: "Years Experience" },
  { value: "100%", label: "Satisfaction Goal" },
];

export default function WhyChooseUs() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section
      className="py-24 relative"
      style={{
        background: "#161616",
        clipPath: "polygon(0 4%, 100% 0, 100% 96%, 0 100%)",
        marginTop: "-3rem",
        paddingTop: "7rem",
        paddingBottom: "7rem",
        marginBottom: "-3rem",
      }}
    >
      {/* Amber accent lines */}
      <div className="absolute top-[4%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f59e0b]/30 to-transparent" />
      <div className="absolute bottom-[4%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f59e0b]/30 to-transparent" />

      {/* Vertical amber rule — left edge accent */}
      <div className="absolute left-0 top-[10%] bottom-[10%] w-1 bg-gradient-to-b from-transparent via-[#f59e0b]/40 to-transparent" />

      <div className="container">
        {/* Asymmetric header */}
        <div ref={ref} className={`fade-up ${visible ? "visible" : ""} mb-14`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <div>
              <div className="section-label mb-3">Our Advantage</div>
              <h2
                className="text-white font-display font-bold text-4xl md:text-5xl uppercase leading-tight"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                Why Brooklyn Homeowners Choose{" "}
                <span className="text-[#f59e0b]">Nice And Fast</span>
              </h2>
              <span className="amber-rule mt-3" />
            </div>
            <div className="lg:text-right">
              <p
                className="text-white/55 text-base leading-relaxed"
                style={{ fontFamily: "'Source Sans 3', sans-serif" }}
              >
                Serving Brooklyn homeowners with professional roofing and construction solutions.
                Every job, big or small, gets our full attention.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#2a2a2a] mb-14 border border-[#2a2a2a] rounded overflow-hidden">
          {stats.map((stat, i) => {
            const { ref: sRef, visible: sVis } = useScrollAnimation(0.1);
            return (
              <div
                key={stat.label}
                ref={sRef}
                className={`fade-up ${sVis ? "visible" : ""} text-center bg-[#1c1c1c] p-6 relative`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {i < 3 && (
                  <div className="absolute right-0 top-4 bottom-4 w-px bg-[#2a2a2a]" />
                )}
                <div
                  className="text-[#f59e0b] font-display font-bold text-4xl mb-1"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-white/45 text-xs uppercase tracking-wider"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            const { ref: rRef, visible: rVis } = useScrollAnimation(0.1);
            return (
              <div
                key={reason.title}
                ref={rRef}
                className={`fade-up ${rVis ? "visible" : ""} flex gap-4 bg-[#1a1a1a] border border-[#252525] rounded-sm p-5 hover:border-[#f59e0b]/50 transition-all duration-250 group`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-sm bg-[#f59e0b]/15 flex items-center justify-center mt-0.5 group-hover:bg-[#f59e0b]/25 transition-colors">
                  <Icon size={18} className="text-[#f59e0b]" />
                </div>
                <div>
                  <h3
                    className="text-white font-semibold text-sm mb-1.5 flex items-center gap-2"
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    <CheckCircle2 size={12} className="text-[#f59e0b] flex-shrink-0" />
                    {reason.title}
                  </h3>
                  <p
                    className="text-white/50 text-sm leading-relaxed"
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    {reason.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
