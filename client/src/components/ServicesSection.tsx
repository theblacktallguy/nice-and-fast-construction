/* ============================================================
 * ServicesSection — Brooklyn Craftsman Theme
 * 6 service cards, diagonal section transitions, amber accent
 * ============================================================ */
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Hammer, RefreshCw, Droplets, Sun, Building2, HardHat } from "lucide-react";

const services = [
  {
    icon: Hammer,
    title: "Roofing Repair",
    desc: "Leak repairs, damaged shingles, flashing repairs, and roof maintenance to extend the life of your roof.",
  },
  {
    icon: RefreshCw,
    title: "Roof Replacement",
    desc: "Complete roofing solutions using quality materials and professional installation for lasting protection.",
  },
  {
    icon: Droplets,
    title: "Gutter Services",
    desc: "Gutter installation, replacement, and repairs to protect your home from water damage.",
  },
  {
    icon: Sun,
    title: "Skylight Services",
    desc: "Professional skylight installation and repairs to bring natural light into your home.",
  },
  {
    icon: Building2,
    title: "Exterior Construction",
    desc: "Additional home improvement and exterior projects to enhance your property's curb appeal.",
  },
  {
    icon: HardHat,
    title: "Commercial Roofing",
    desc: "Reliable roofing solutions for businesses — flat roofs, TPO, EPDM, and more.",
  },
];

export default function ServicesSection() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section
      id="services"
      className="py-24 relative"
      style={{
        background: "linear-gradient(180deg, #0f0f0f 0%, #141414 100%)",
        clipPath: "polygon(0 4%, 100% 0, 100% 96%, 0 100%)",
        marginTop: "-3rem",
        paddingTop: "7rem",
        paddingBottom: "7rem",
        marginBottom: "-3rem",
      }}
    >
      {/* Amber top construction line */}
      <div className="absolute top-[4%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f59e0b]/40 to-transparent" />

      <div className="container">
        <div ref={ref} className={`fade-up ${visible ? "visible" : ""}`}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
            <div>
              <div className="section-label mb-3">What We Do</div>
              <h2
                className="text-white font-display font-bold text-4xl md:text-5xl uppercase"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                Our <span className="text-[#f59e0b]">Services</span>
              </h2>
              <span className="amber-rule mt-3" />
            </div>
            <p
              className="text-white/55 text-base max-w-sm leading-relaxed"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              From minor repairs to complete roof replacements — quality workmanship on every Brooklyn project.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <ServiceCard key={service.title} service={service} Icon={Icon} delay={i * 80} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  Icon,
  delay,
}: {
  service: { title: string; desc: string };
  Icon: React.ElementType;
  delay: number;
}) {
  const { ref, visible } = useScrollAnimation(0.1);
  return (
    <div
      ref={ref}
      className={`card-service fade-up ${visible ? "visible" : ""} group`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-sm bg-[#f59e0b]/15 flex items-center justify-center flex-shrink-0 group-hover:bg-[#f59e0b]/25 transition-colors">
          <Icon size={22} className="text-[#f59e0b]" />
        </div>
        <h3
          className="text-white font-display font-bold text-xl uppercase pt-2"
          style={{ fontFamily: "'Oswald', sans-serif" }}
        >
          {service.title}
        </h3>
      </div>
      <div className="w-8 h-0.5 bg-[#f59e0b]/40 mb-3 group-hover:w-16 transition-all duration-300" />
      <p
        className="text-white/55 text-sm leading-relaxed"
        style={{ fontFamily: "'Source Sans 3', sans-serif" }}
      >
        {service.desc}
      </p>
    </div>
  );
}
