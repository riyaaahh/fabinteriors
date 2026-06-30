import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";
import { services } from "../../data/services";

export default function Services() {
  return (
    <section
      id="services"
      className="section-padding bg-ink text-cream relative overflow-hidden"
      aria-label="Services"
    >
      <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a962' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          label="Our Services"
          title="Comprehensive Interior Solutions"
          subtitle="From concept to completion, we offer a full spectrum of interior design services tailored to residential and commercial spaces."
          light
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {services.map((service, i) => (
            <RevealOnScroll key={service.title} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group h-full p-7 glass-dark hover:bg-white/10 transition-all duration-500 cursor-default border border-white/5 hover:border-gold/20"
              >
                <div className="w-12 h-12 flex items-center justify-center border border-gold/30 mb-5 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-500">
                  <service.icon size={22} className="text-gold" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl mb-3 group-hover:text-gold transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-cream/50 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
