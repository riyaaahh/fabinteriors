import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { company } from "../../data/company";
import { heroMedia } from "../../data/media";

export default function Hero() {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const [useImageFallback, setUseImageFallback] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => setUseImageFallback(true));
  }, []);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        {!useImageFallback ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster={heroMedia.image}
            onError={() => setUseImageFallback(true)}
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={heroMedia.video} type="video/mp4" />
          </video>
        ) : (
          <img
            src={heroMedia.image}
            alt="Fab Interiors luxury interior design"
            className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
            loading="eager"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/45 to-ink/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/40 via-transparent to-ink/40" />
      </motion.div>

      <div className="absolute inset-0 grain-overlay pointer-events-none" aria-hidden="true" />

      <motion.div style={{ opacity }} className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="inline-block text-xs md:text-sm tracking-[0.4em] uppercase text-gold mb-6"
        >
          {company.location} · {company.experience} Years of Excellence
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-cream leading-[1.05] tracking-tight"
        >
          {company.tagline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-6 text-cream/70 text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-light"
        >
          Premium residential and commercial interiors crafted with precision,
          passion, and over {company.projects} completed projects across Kochi.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto px-10 py-4 bg-gold text-ink text-sm font-medium tracking-widest uppercase hover:bg-gold-light transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-10 py-4 border border-cream/30 text-cream text-sm font-medium tracking-widest uppercase hover:bg-cream/10 transition-all duration-300 backdrop-blur-sm glass"
          >
            Book Consultation
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-cream/50 hover:text-gold transition-colors"
        aria-label="Scroll to about section"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  );
}
