/* ============================================================
 * GallerySection — Brooklyn Craftsman Theme
 * Project gallery with category filter, diagonal transition
 * ============================================================ */
import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const categories = ["All", "Roof Repairs", "Roof Replacement", "Gutters", "Exterior"];

const projects = [
  {
    category: "Roof Replacement",
    title: "Complete Roof Replacement",
    location: "Bushwick, Brooklyn",
    image: "/manus-storage/roof-replacement_7ca11d3d.jpg",
    tag: "Roof Replacement",
  },
  {
    category: "Roof Repairs",
    title: "Emergency Leak Repair",
    location: "Ridgewood, Brooklyn",
    image: "/manus-storage/roof-repair-work_825d5dc5.jpg",
    tag: "Roof Repairs",
  },
  {
    category: "Roof Replacement",
    title: "Architectural Shingle Install",
    location: "Crown Heights, Brooklyn",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    tag: "Roof Replacement",
  },
  {
    category: "Gutters",
    title: "Seamless Gutter Installation",
    location: "Williamsburg, Brooklyn",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
    tag: "Gutters",
  },
  {
    category: "Exterior",
    title: "Exterior Renovation",
    location: "Flatbush, Brooklyn",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80",
    tag: "Exterior",
  },
  {
    category: "Roof Repairs",
    title: "Flashing & Shingle Repair",
    location: "Bed-Stuy, Brooklyn",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    tag: "Roof Repairs",
  },
];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { ref, visible } = useScrollAnimation();

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-24 relative"
      style={{
        background: "#0e0e0e",
        clipPath: "polygon(0 4%, 100% 0, 100% 96%, 0 100%)",
        marginTop: "-3rem",
        paddingTop: "7rem",
        paddingBottom: "7rem",
        marginBottom: "-3rem",
      }}
    >
      <div className="absolute top-[4%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f59e0b]/30 to-transparent" />

      <div className="container">
        <div ref={ref} className={`fade-up ${visible ? "visible" : ""} mb-12`}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="section-label mb-3">Our Work</div>
              <h2
                className="text-white font-display font-bold text-4xl md:text-5xl uppercase"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                Recent <span className="text-[#f59e0b]">Projects</span>
              </h2>
              <span className="amber-rule mt-3" />
            </div>
            <p
              className="text-white/55 text-sm max-w-xs leading-relaxed"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Quality workmanship across Brooklyn — brownstones, rowhouses, flat roofs, and more.
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-widest rounded-sm transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-[#f59e0b] text-[#111111]"
                  : "bg-[#1a1a1a] text-white/55 border border-[#2a2a2a] hover:border-[#f59e0b]/50 hover:text-white"
              }`}
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, i) => (
            <ProjectCard key={project.title + i} project={project} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  delay,
}: {
  project: { title: string; location: string; image: string; tag: string };
  delay: number;
}) {
  const { ref, visible } = useScrollAnimation(0.1);
  return (
    <div
      ref={ref}
      className={`fade-up ${visible ? "visible" : ""} group relative overflow-hidden rounded-sm bg-[#1a1a1a] border border-[#252525] hover:border-[#f59e0b]/50 transition-all duration-300`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="overflow-hidden h-52">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Amber corner accent on hover */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#f59e0b] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-5">
        <div className="section-label text-xs mb-1">{project.tag}</div>
        <h3
          className="text-white font-display font-bold text-lg uppercase"
          style={{ fontFamily: "'Oswald', sans-serif" }}
        >
          {project.title}
        </h3>
        <p
          className="text-white/45 text-xs mt-1.5 flex items-center gap-1"
          style={{ fontFamily: "'Source Sans 3', sans-serif" }}
        >
          <span className="text-[#f59e0b]">📍</span> {project.location}
        </p>
      </div>
    </div>
  );
}
