/* ============================================================
 * ContactSection — Brooklyn Craftsman Theme
 * Contact form + info + Google Maps
 * ============================================================ */
import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Phone, MapPin, Clock, Send } from "lucide-react";

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || "your-email@example.com";

const services = [
  "Roofing Repair",
  "Roof Replacement",
  "Gutter Services",
  "Skylight Services",
  "Exterior Construction",
  "Commercial Roofing",
  "Other",
];

export default function ContactSection() {
  const { ref, visible } = useScrollAnimation();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent("New Estimate Request - Nice And Fast Construction");
    const body = encodeURIComponent(
      `Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || "Not provided"}
Service Needed: ${form.service || "Not selected"}

Message:
${form.message || "No message provided"}`
    );

    window.location.href = `mailto:${ADMIN_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#0e0e0e]">
      <div className="container">
        <div ref={ref} className={`fade-up ${visible ? "visible" : ""} text-center mb-16`}>
          <div className="section-label mb-3">Get In Touch</div>
          <h2
            className="text-white font-display font-bold text-4xl md:text-5xl uppercase mb-4"
            style={{ fontFamily: "'Oswald', sans-serif" }}
          >
            Request a <span className="text-[#f59e0b]">Free Estimate</span>
          </h2>
          <p
            className="text-white/60 text-lg max-w-xl mx-auto"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Fill out the form below or call us directly. We'll get back to you promptly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded p-6">
              <h3
                className="text-white font-display font-bold text-xl uppercase mb-5"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                Nice And Fast Construction Inc.
              </h3>
              <div className="flex flex-col gap-5">
                <div className="flex gap-3 items-start">
                  <div className="w-9 h-9 rounded bg-[#f59e0b]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone size={16} className="text-[#f59e0b]" />
                  </div>
                  <div>
                    <div className="text-white/40 text-xs uppercase tracking-wider mb-1" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Phone</div>
                    <a href="tel:3475628337" className="text-white font-semibold hover:text-[#f59e0b] transition-colors" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                      (347) 562-8337
                    </a>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="w-9 h-9 rounded bg-[#f59e0b]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin size={16} className="text-[#f59e0b]" />
                  </div>
                  <div>
                    <div className="text-white/40 text-xs uppercase tracking-wider mb-1" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Address</div>
                    <div className="text-white font-medium" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                      447 Harman St<br />Brooklyn, NY 11237
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="w-9 h-9 rounded bg-[#f59e0b]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock size={16} className="text-[#f59e0b]" />
                  </div>
                  <div>
                    <div className="text-white/40 text-xs uppercase tracking-wider mb-1" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>Hours</div>
                    <div className="text-white font-medium" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                      Mon–Sat: 7:00 AM – 7:00 PM<br />
                      <span className="text-white/50">Emergency service available</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded overflow-hidden border border-[#2a2a2a] h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.672720967349!2d-73.91852322323113!3d40.70320503815278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25c1efbc95c17%3A0x538f532e9be65275!2s447%20Harman%20St%2C%20Brooklyn%2C%20NY%2011237!5e0!3m2!1sen!2sus!4v1783825990222!5m2!1sen!2sus"
                title="Nice And Fast Construction Inc. location"
                className="w-full h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-[#1a1a1a] border border-[#f59e0b]/40 rounded p-10 text-center h-full flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#f59e0b]/15 flex items-center justify-center">
                  <Send size={28} className="text-[#f59e0b]" />
                </div>
                <h3
                  className="text-white font-display font-bold text-2xl uppercase"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  Request Received!
                </h3>
                <p className="text-white/60" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  Thank you for reaching out. We'll contact you shortly to schedule your free estimate.
                </p>
                <a href="tel:3475628337" className="btn-primary mt-2">
                  <Phone size={16} />
                  Call (347) 562-8337
                </a>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#1a1a1a] border border-[#2a2a2a] rounded p-8 flex flex-col gap-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/50 text-xs uppercase tracking-wider mb-1.5 block" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className="w-full bg-[#111111] border border-[#2a2a2a] rounded px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-[#f59e0b] transition-colors"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    />
                  </div>
                  <div>
                    <label className="text-white/50 text-xs uppercase tracking-wider mb-1.5 block" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(347) 000-0000"
                      className="w-full bg-[#111111] border border-[#2a2a2a] rounded px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-[#f59e0b] transition-colors"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-white/50 text-xs uppercase tracking-wider mb-1.5 block" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full bg-[#111111] border border-[#2a2a2a] rounded px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-[#f59e0b] transition-colors"
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  />
                </div>
                <div>
                  <label className="text-white/50 text-xs uppercase tracking-wider mb-1.5 block" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                    Service Needed
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full bg-[#111111] border border-[#2a2a2a] rounded px-4 py-3 text-white focus:outline-none focus:border-[#f59e0b] transition-colors"
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    <option value="">Select a service...</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-white/50 text-xs uppercase tracking-wider mb-1.5 block" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Describe your project or issue..."
                    className="w-full bg-[#111111] border border-[#2a2a2a] rounded px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-[#f59e0b] transition-colors resize-none"
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  />
                </div>
                <button type="submit" className="btn-primary text-base py-4 flex items-center gap-2 justify-center">
                  <Send size={18} />
                  Submit Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
