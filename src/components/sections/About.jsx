import { Award, Users, Sparkles, Shield } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import RevealOnScroll from "../ui/RevealOnScroll";
import { company } from "../../data/company";

const highlights = [
  {
    icon: Award,
    title: `${company.experience} Years Experience`,
    description: "Over a decade of crafting exceptional interior spaces across Kochi.",
  },
  {
    icon: Users,
    title: `${company.projects} Projects`,
    description: "A proven track record of residential and commercial transformations.",
  },
  {
    icon: Sparkles,
    title: "Customer-First Approach",
    description: "Your vision guides every decision, from concept to final delivery.",
  },
  {
    icon: Shield,
    title: "Quality Craftsmanship",
    description: "Premium materials and skilled artisans for lasting beauty.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-cream" aria-label="About">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="About Us"
          title="Crafting Spaces With Purpose"
          subtitle="Fab Interiors is a premier interior design studio based in Kaloor, Kochi — dedicated to creating modern, luxurious spaces that reflect your unique personality."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <RevealOnScroll direction="left">
            <div className="relative">
              <img
                src="/media/gallery/ig-08.jpg"
                alt="Fab Interiors design showcase"
                className="w-full aspect-[4/5] object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-gold/30 -z-10 hidden md:block" />
              <div className="absolute -top-6 -left-6 glass-card p-6 hidden md:block">
                <p className="font-display text-4xl text-gold">{company.rating}★</p>
                <p className="text-sm text-ink/60 mt-1">Google Rating</p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll direction="right" delay={0.2}>
            <div className="space-y-8">
              <p className="text-ink/70 text-lg leading-relaxed">
                With <strong className="text-ink font-medium">{company.experience} years</strong> of
                rich experience and <strong className="text-ink font-medium">{company.projects} completed projects</strong>,
                Fab Interiors has established itself as one of Kochi's most trusted interior design partners.
              </p>
              <p className="text-ink/60 leading-relaxed">
                From modular kitchens and bedroom designs to large-scale commercial interiors spanning
                thousands of square feet, we deliver end-to-end solutions — electrical, plumbing,
                carpentry, flooring, and furnishing — all under one roof.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {highlights.map((item, i) => (
                  <RevealOnScroll key={item.title} delay={0.1 * i}>
                    <div className="group p-5 border border-ink/10 hover:border-gold/30 transition-colors duration-500">
                      <item.icon
                        size={22}
                        className="text-gold mb-3 group-hover:scale-110 transition-transform"
                      />
                      <h3 className="font-display text-lg text-ink mb-1">{item.title}</h3>
                      <p className="text-sm text-ink/50 leading-relaxed">{item.description}</p>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
