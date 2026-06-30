import { useState } from "react";
import { motion } from "framer-motion";
import { Play, ZoomIn } from "lucide-react";
import { useInView } from "react-intersection-observer";
import SectionHeading from "../ui/SectionHeading";
import Lightbox from "../ui/Lightbox";
import { galleryItems } from "../../data/media";

const heightClasses = ["h-72", "h-96", "h-80", "h-64", "h-80", "h-72", "h-96", "h-80"];

function GalleryItem({ item, index, onOpen }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1, rootMargin: "50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`masonry-item relative w-full overflow-hidden group cursor-pointer ${heightClasses[index % heightClasses.length]}`}
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        className="relative w-full h-full block"
        aria-label={`View ${item.alt}`}
      >
        {item.type === "video" ? (
          <>
            <video
              src={item.src}
              className="w-full h-full object-cover"
              muted
              playsInline
              preload="metadata"
              onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
              onMouseLeave={(e) => {
                e.currentTarget.pause();
                e.currentTarget.currentTime = 0;
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center bg-ink/20 group-hover:bg-ink/40 transition-colors">
              <div className="w-14 h-14 flex items-center justify-center rounded-full glass">
                <Play size={24} className="text-cream ml-1" fill="currentColor" />
              </div>
            </div>
          </>
        ) : (
          <>
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 transition-colors duration-500 flex items-center justify-center">
              <ZoomIn
                size={28}
                className="text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          </>
        )}
      </button>
    </motion.div>
  );
}

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const navigateLightbox = (dir) => {
    setLightboxIndex((prev) => {
      const next = prev + dir;
      if (next < 0) return galleryItems.length - 1;
      if (next >= galleryItems.length) return 0;
      return next;
    });
  };

  return (
    <section
      id="gallery"
      className="section-padding bg-cream"
      aria-label="Project Gallery"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Gallery"
          title="Our Work in Detail"
          subtitle="Explore our portfolio of residential and commercial interior projects — images and videos from our studio."
        />

        <div className="masonry-grid">
          {galleryItems.map((item, i) => (
            <GalleryItem
              key={item.id}
              item={item}
              index={i}
              onOpen={setLightboxIndex}
            />
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={galleryItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={navigateLightbox}
        />
      )}
    </section>
  );
}
