import { CheckCircle2 } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";
import { whyChooseUs } from "../../data/process";

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="section-padding bg-ink text-cream relative overflow-hidden"
      aria-label="Why Choose Us"
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-wood rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          label="Why Fab Interiors"
          title="The Fab Difference"
          subtitle="What sets us apart in Kochi's competitive interior design landscape."
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, i) => (
            <RevealOnScroll key={item.title} delay={i * 0.08}>
              <div className="group p-8 glass-dark hover:bg-white/10 transition-all duration-500 h-full">
                <CheckCircle2
                  size={24}
                  className="text-gold mb-5 group-hover:scale-110 transition-transform"
                />
                <h3 className="font-display text-2xl mb-3 group-hover:text-gold transition-colors">
                  {item.title}
                </h3>
                <p className="text-cream/50 leading-relaxed">{item.description}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
