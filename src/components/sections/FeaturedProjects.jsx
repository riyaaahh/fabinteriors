import { motion } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";
import { featuredProjects } from "../../data/projects";

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="section-padding bg-cream-dark"
      aria-label="Featured Projects"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Portfolio"
          title="Featured Projects"
          subtitle="A curated selection of our finest residential and commercial interior transformations across Kochi."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featuredProjects.map((project, i) => (
            <RevealOnScroll key={project.id} delay={i * 0.1}>
              <motion.article
                initial="initial"
                whileHover="hover"
                className="group relative overflow-hidden bg-ink cursor-pointer"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    variants={{
                      initial: { scale: 1 },
                      hover: { scale: 1.08 },
                    }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <span className="inline-block text-xs tracking-[0.2em] uppercase text-gold mb-2">
                    {project.category}
                  </span>
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl md:text-3xl text-cream mb-2">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-4 text-cream/60 text-sm">
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {project.location}
                        </span>
                        <span>{project.area}</span>
                      </div>
                    </div>
                    <motion.div
                      variants={{
                        initial: { rotate: 0, scale: 1 },
                        hover: { rotate: 45, scale: 1.1 },
                      }}
                      className="shrink-0 w-10 h-10 flex items-center justify-center border border-cream/30 text-cream"
                    >
                      <ArrowUpRight size={18} />
                    </motion.div>
                  </div>
                </div>
              </motion.article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
