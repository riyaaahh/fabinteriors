import RC from "react-countup";
import { useInView } from "react-intersection-observer";
import { company } from "../../data/company";

const CountUp = RC.default ?? RC;

const stats = [
  { value: company.experience, suffix: "+", label: "Years Experience" },
  { value: 300, suffix: "+", label: "Projects Completed" },
  { value: 347, suffix: "+", label: "Google Reviews" },
  { value: company.rating, suffix: "★", label: "Google Rating", decimals: 1 },
];

function StatItem({ value, suffix, label, decimals = 0 }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="text-center px-4">
      <p className="font-display text-5xl md:text-6xl lg:text-7xl text-gold font-light">
        {inView ? (
          <CountUp end={value} duration={2.5} decimals={decimals} />
        ) : (
          "0"
        )}
        <span className="text-gold-light">{suffix}</span>
      </p>
      <p className="mt-3 text-cream/60 text-sm tracking-[0.15em] uppercase">
        {label}
      </p>
    </div>
  );
}

export default function Statistics() {
  return (
    <section
      className="py-24 md:py-32 bg-wood-dark relative overflow-hidden"
      aria-label="Statistics"
    >
      <div className="absolute inset-0 bg-[url('/media/gallery/ig-02.jpg')] bg-cover bg-center opacity-10" />
      <div className="absolute inset-0 bg-wood-dark/90" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
