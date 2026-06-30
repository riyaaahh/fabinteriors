import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Star, Quote } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { testimonials } from "../../data/testimonials";
import "swiper/css";
import "swiper/css/pagination";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-padding bg-cream-dark"
      aria-label="Testimonials"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Testimonials"
          title="What Our Clients Say"
          subtitle={`Trusted by hundreds of homeowners and businesses across Kochi. ${testimonials.length} stories of satisfaction.`}
        />

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={testimonials.length > 3}
          className="!pb-14"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <article className="h-full p-8 bg-white border border-ink/5 shadow-sm hover:shadow-lg transition-shadow duration-500 flex flex-col">
                <Quote size={28} className="text-gold/40 mb-4" />
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-ink/70 leading-relaxed flex-grow text-sm md:text-base">
                  "{t.text}"
                </p>
                <div className="mt-6 pt-6 border-t border-ink/10">
                  <p className="font-display text-lg text-ink">{t.name}</p>
                  <p className="text-ink/40 text-sm mt-1">{t.location}</p>
                  <p className="text-gold text-xs tracking-wide uppercase mt-2">
                    {t.project}
                  </p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
