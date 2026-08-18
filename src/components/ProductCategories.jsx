import products from "../data/products";
import { CONTACT } from "../data/contact";

export default function ProductCategories() {
  return (
    <section id="products" className="bg-night-950 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-gold-400 font-semibold uppercase tracking-wide text-sm">
            Our Collection
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-cream-50 mt-2">
            Explore Cracker Categories
          </h2>
          <p className="text-cream-100/70 mt-3">
            Hand-picked ranges for every kind of celebration — from cozy
            family evenings to grand festival nights.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.id}
              className="group relative rounded-2xl overflow-hidden border border-gold-500/20 bg-night-900"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl text-gold-400">{p.name}</h3>
                  <span className="text-ember-400 font-semibold text-sm">{p.price}</span>
                </div>
                <p className="text-cream-100/70 text-sm mt-2">{p.blurb}</p>
                <a
                  href={CONTACT.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-4 text-sm font-semibold text-night-950 bg-gold-500 hover:bg-gold-400 px-4 py-2 rounded-full transition-colors"
                >
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
