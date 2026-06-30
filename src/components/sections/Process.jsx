import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionHeading from "../ui/SectionHeading";
import { processSteps } from "../../data/process";

function ProcessStep({ step, index, total }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });

  return (
    <div ref={ref} className="relative flex flex-col items-center text-center group">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: index * 0.15, type: "spring", stiffness: 200 }}
        className="relative z-10 w-16 h-16 mb-6 flex items-center justify-center bg-ink text-gold font-display text-xl border-2 border-gold/40 group-hover:border-gold group-hover:shadow-lg group-hover:shadow-gold/20 transition-all duration-500"
      >
        {step.step}
        {inView && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
            className="absolute inset-0 border-2 border-gold/30 rounded-sm"
          />
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.15 + 0.2 }}
      >
        <h3 className="font-display text-xl md:text-2xl text-ink mb-3 group-hover:text-wood transition-colors">
          {step.title}
        </h3>
        <p className="text-sm text-ink/50 leading-relaxed max-w-[220px] mx-auto">
          {step.description}
        </p>
      </motion.div>

      {index < total - 1 && (
        <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: index * 0.15 + 0.4 }}
            className="h-full bg-gradient-to-r from-gold/60 to-gold/20 origin-left"
          />
        </div>
      )}
    </div>
  );
}

export default function Process() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineWidth = useTransform(scrollYProgress, [0.1, 0.7], ["0%", "100%"]);

  return (
    <section
      id="process"
      ref={containerRef}
      className="section-padding bg-cream-dark relative overflow-hidden"
      aria-label="Our Design Process"
    >
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-wood-warm/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          label="How We Work"
          title="Our Design Process"
          subtitle="A refined, five-step journey from your initial vision to a beautifully finished space."
        />

        <div className="hidden lg:block relative mb-16 h-px bg-ink/10">
          <motion.div
            style={{ width: lineWidth }}
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold via-wood-light to-gold h-px"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-6">
          {processSteps.map((step, i) => (
            <ProcessStep
              key={step.step}
              step={step}
              index={i}
              total={processSteps.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
