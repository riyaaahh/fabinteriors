import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Send } from "lucide-react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import SectionHeading from "../ui/SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";
import { company } from "../../data/company";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hi Fab Interiors,%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0A%0A${form.message}`;
    window.open(`https://wa.me/${company.whatsapp}?text=${text}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      className="section-padding bg-cream"
      aria-label="Contact"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Get in Touch"
          title="Start Your Project"
          subtitle="Ready to transform your space? Reach out for a free consultation with our design team."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <RevealOnScroll direction="left">
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={`tel:${company.phone}`}
                  className="group p-6 glass-card hover:shadow-2xl transition-shadow duration-500"
                >
                  <Phone size={22} className="text-gold mb-3" />
                  <p className="text-xs tracking-widest uppercase text-ink/40 mb-1">Phone</p>
                  <p className="text-ink font-medium group-hover:text-gold transition-colors">
                    {company.phoneDisplay}
                  </p>
                </a>
                <a
                  href={`https://wa.me/${company.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 glass-card hover:shadow-2xl transition-shadow duration-500"
                >
                  <FaWhatsapp size={22} className="text-gold mb-3" />
                  <p className="text-xs tracking-widest uppercase text-ink/40 mb-1">WhatsApp</p>
                  <p className="text-ink font-medium group-hover:text-gold transition-colors">
                    Chat with us
                  </p>
                </a>
                <a
                  href={company.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 glass-card hover:shadow-2xl transition-shadow duration-500"
                >
                  <FaInstagram size={22} className="text-gold mb-3" />
                  <p className="text-xs tracking-widest uppercase text-ink/40 mb-1">Instagram</p>
                  <p className="text-ink font-medium group-hover:text-gold transition-colors">
                    {company.instagramHandle}
                  </p>
                </a>
                <div className="p-6 glass-card">
                  <MapPin size={22} className="text-gold mb-3" />
                  <p className="text-xs tracking-widest uppercase text-ink/40 mb-1">Location</p>
                  <p className="text-ink font-medium">{company.location}</p>
                </div>
              </div>

              <div className="rounded-sm overflow-hidden h-64 lg:h-80 border border-ink/10">
                <iframe
                  src={company.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Fab Interiors location on Google Maps"
                />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll direction="right" delay={0.2}>
            <form onSubmit={handleSubmit} className="p-8 md:p-10 bg-ink text-cream">
              <h3 className="font-display text-2xl mb-6">Send an Inquiry</h3>

              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="text-xs tracking-widest uppercase text-cream/50">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 text-cream placeholder-cream/30 focus:border-gold focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="text-xs tracking-widest uppercase text-cream/50">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 text-cream placeholder-cream/30 focus:border-gold focus:outline-none transition-colors"
                      placeholder="+91"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-xs tracking-widest uppercase text-cream/50">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 text-cream placeholder-cream/30 focus:border-gold focus:outline-none transition-colors"
                      placeholder="you@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="text-xs tracking-widest uppercase text-cream/50">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 text-cream placeholder-cream/30 focus:border-gold focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-8 w-full flex items-center justify-center gap-2 px-8 py-4 bg-gold text-ink font-medium tracking-widest uppercase hover:bg-gold-light transition-colors"
              >
                <Send size={18} />
                {submitted ? "Opening WhatsApp..." : "Send Inquiry"}
              </motion.button>
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
