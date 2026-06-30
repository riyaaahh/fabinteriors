import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import SectionHeading from "../ui/SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";
import { instagramItems } from "../../data/media";
import { company } from "../../data/company";

export default function InstagramGallery() {
  return (
    <section
      id="instagram"
      className="section-padding bg-ink text-cream"
      aria-label="Instagram Gallery"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Follow Us"
          title="On Instagram"
          subtitle={`Stay inspired with our latest projects and design ideas. Follow ${company.instagramHandle} for daily updates.`}
          light
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {instagramItems.map((item, i) => (
            <RevealOnScroll key={item.id} delay={i * 0.05}>
              <motion.a
                href={company.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 0.98 }}
                className="relative aspect-square overflow-hidden group block"
              >
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    muted
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                )}
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/50 transition-colors duration-500 flex items-center justify-center">
                  <FaInstagram
                    size={28}
                    className="text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </motion.a>
            </RevealOnScroll>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href={company.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border border-gold/40 text-gold text-sm tracking-widest uppercase hover:bg-gold hover:text-ink transition-all duration-300"
          >
            <FaInstagram size={18} />
            Follow on Instagram
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
