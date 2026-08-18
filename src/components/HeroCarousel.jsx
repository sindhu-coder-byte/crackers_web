import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import festivals from "../data/festivals";
import { CONTACT } from "../data/contact";

export default function HeroCarousel() {
  return (
    <section id="home" className="relative pt-16">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 4200, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="h-[70vh] min-h-[420px]"
      >
        {festivals.map((f) => (
          <SwiperSlide key={f.id}>
            <div className="relative w-full h-full">
              <img
                src={f.image}
                alt={f.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/60 to-night-950/20" />
              <div className="relative z-10 h-full max-w-7xl mx-auto px-6 sm:px-10 flex flex-col justify-center gap-4">
                <span className="w-fit bg-gold-500 text-night-950 text-xs sm:text-sm font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
                  Festival Special
                </span>
                <h1 className="font-display text-4xl sm:text-6xl text-cream-50 max-w-xl leading-tight drop-shadow-lg">
                  {f.title}
                </h1>
                <p className="text-cream-100/90 text-base sm:text-lg max-w-md">
                  {f.subtitle}
                </p>
                <a
                  href={CONTACT.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="w-fit mt-2 bg-ember-500 hover:bg-ember-400 text-cream-50 font-semibold px-6 py-3 rounded-full shadow-lg shadow-ember-600/40 transition-colors"
                >
                  {f.cta}
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
