/* ============================================================
 * TestimonialsSection — Brooklyn Craftsman Theme
 * Carousel with star ratings, diagonal transition
 * ============================================================ */
import { useState, useEffect } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marcus T.",
    location: "Bushwick, Brooklyn",
    rating: 5,
    text: "Professional, reliable, and excellent workmanship. They explained the entire process clearly and completed the roof replacement with great attention to detail. The crew was respectful and left the property spotless.",
    service: "Roof Replacement",
  },
  {
    name: "Sandra R.",
    location: "Ridgewood, Brooklyn",
    rating: 5,
    text: "Fast response time and quality work. I had a leak after a storm and they came out the next day. The repair was done right the first time, and they were upfront about pricing. Highly recommended!",
    service: "Roof Repair",
  },
  {
    name: "James K.",
    location: "Williamsburg, Brooklyn",
    rating: 5,
    text: "I've used several contractors over the years and Nice And Fast stands out. They gave me an honest recommendation — I didn't need a full replacement, just targeted repairs. That kind of integrity is rare.",
    service: "Roof Inspection & Repair",
  },
  {
    name: "Patricia M.",
    location: "Crown Heights, Brooklyn",
    rating: 5,
    text: "The team installed new gutters and repaired some damaged shingles. Clean job site, on-time arrival, and the work looks great. Communication was excellent throughout the whole project.",
    service: "Gutter Installation",
  },
  {
    name: "David L.",
    location: "Flatbush, Brooklyn",
    rating: 5,
    text: "Skilled craftsmen who take pride in their work. My new roof looks fantastic and the installation was completed in one day. The crew was professional, efficient, and cleaned up everything before leaving.",
    service: "Roof Replacement",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const { ref, visible } = useScrollAnimation();

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoplay]);

  const prev = () => {
    setAutoplay(false);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };
  const next = () => {
    setAutoplay(false);
    setCurrent((c) => (c + 1) % testimonials.length);
  };

  const getIndex = (offset: number) =>
    (current + offset + testimonials.length) % testimonials.length;

  return (
    <section
      className="py-24 relative"
      style={{
        background: "linear-gradient(180deg, #111111 0%, #131313 100%)",
        clipPath: "polygon(0 4%, 100% 0, 100% 96%, 0 100%)",
        marginTop: "-3rem",
        paddingTop: "7rem",
        paddingBottom: "7rem",
        marginBottom: "-3rem",
      }}
    >
      <div className="absolute top-[4%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f59e0b]/30 to-transparent" />

      <div className="container">
        <div ref={ref} className={`fade-up ${visible ? "visible" : ""} mb-14`}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="section-label mb-3">Customer Reviews</div>
              <h2
                className="text-white font-display font-bold text-4xl md:text-5xl uppercase"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                What Our <span className="text-[#f59e0b]">Customers Say</span>
              </h2>
              <span className="amber-rule mt-3" />
            </div>
            <div className="flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="text-[#f59e0b] fill-[#f59e0b]" />
              ))}
              <span className="text-white/50 text-sm ml-2" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                4.9 / 5 — Highly Recommended
              </span>
            </div>
          </div>
        </div>

        {/* Desktop: 3 cards */}
        <div className="hidden md:grid grid-cols-3 gap-5 mb-10">
          {[-1, 0, 1].map((offset) => {
            const t = testimonials[getIndex(offset)];
            const isCenter = offset === 0;
            return (
              <div
                key={t.name + offset}
                className={`relative bg-[#1a1a1a] border rounded-sm p-7 transition-all duration-300 ${
                  isCenter
                    ? "border-[#f59e0b]/50 shadow-2xl shadow-amber-500/10"
                    : "border-[#252525] opacity-55"
                }`}
              >
                {isCenter && (
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#f59e0b]" />
                )}
                <Quote size={24} className="text-[#f59e0b]/25 mb-4" />
                <div className="flex gap-0.5 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={13} className="text-[#f59e0b] fill-[#f59e0b]" />
                  ))}
                </div>
                <p
                  className="text-white/70 text-sm leading-relaxed mb-6"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  "{t.text}"
                </p>
                <div className="border-t border-[#252525] pt-4">
                  <div
                    className="text-white font-semibold text-sm"
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    {t.name}
                  </div>
                  <div className="text-white/35 text-xs mt-0.5">{t.location}</div>
                  <div className="section-label text-xs mt-1.5">{t.service}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile: single card */}
        <div className="md:hidden mb-8">
          <div className="bg-[#1a1a1a] border border-[#f59e0b]/40 rounded-sm p-6 relative">
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#f59e0b]" />
            <Quote size={22} className="text-[#f59e0b]/25 mb-3" />
            <div className="flex gap-0.5 mb-3">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <Star key={i} size={13} className="text-[#f59e0b] fill-[#f59e0b]" />
              ))}
            </div>
            <p
              className="text-white/70 text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              "{testimonials[current].text}"
            </p>
            <div className="border-t border-[#252525] pt-4">
              <div className="text-white font-semibold text-sm">{testimonials[current].name}</div>
              <div className="text-white/35 text-xs mt-0.5">{testimonials[current].location}</div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-sm border border-[#2a2a2a] flex items-center justify-center text-white/50 hover:border-[#f59e0b] hover:text-[#f59e0b] transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setAutoplay(false); setCurrent(i); }}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  i === current ? "bg-[#f59e0b] w-8" : "bg-[#2a2a2a] w-2"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-sm border border-[#2a2a2a] flex items-center justify-center text-white/50 hover:border-[#f59e0b] hover:text-[#f59e0b] transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

