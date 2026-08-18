import { FaStar, FaRegStar } from "react-icons/fa";
import testimonials from "../data/testimonials";

function Stars({ rating }) {
  return (
    <div className="flex gap-1 text-gold-500" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) =>
        i < rating ? <FaStar key={i} /> : <FaRegStar key={i} />
      )}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-cream-100/60 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-ember-500 font-semibold uppercase tracking-wide text-sm">
            Customer Reviews
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-maroon-900 mt-2">
            Loved by Families Every Festival
          </h2>
          <p className="text-night-800/70 mt-3">
            Real feedback from customers who celebrated with Agni Sparks.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white/80 border border-gold-500/30 rounded-2xl p-6 flex flex-col gap-3 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <Stars rating={t.rating} />
              <p className="text-night-800/80 text-sm leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-3 mt-auto pt-3 border-t border-gold-500/20">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-maroon-900 text-gold-400 font-display font-semibold shrink-0">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold text-maroon-900 text-sm">{t.name}</span>
                  <span className="block text-xs text-night-800/60">{t.location}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
