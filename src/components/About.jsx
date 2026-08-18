import { FaIndustry, FaShieldAlt, FaTruck, FaHeadset } from "react-icons/fa";

const points = [
  {
    icon: FaIndustry,
    title: "Direct from Sivakasi",
    text: "Sourced straight from India's fireworks capital — genuine quality, fair prices.",
  },
  {
    icon: FaShieldAlt,
    title: "Licensed & Certified",
    text: "All products meet PESO safety standards for worry-free celebrations.",
  },
  {
    icon: FaTruck,
    title: "Safe Doorstep Delivery",
    text: "Careful, compliant packaging and delivery across the region.",
  },
  {
    icon: FaHeadset,
    title: "Real Human Support",
    text: "Reach us instantly on call or WhatsApp for orders & questions.",
  },
];

export default function About() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-10 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-ember-500 font-semibold uppercase tracking-wide text-sm">
          Why Agni Sparks
        </span>
        <h2 className="font-display text-3xl sm:text-4xl text-maroon-900 mt-2">
          Premium Crackers, Trusted Since Generations
        </h2>
        <p className="text-night-800/70 mt-3">
          From family Diwali nights to grand weddings, we bring the spark to
          every celebration with quality you can rely on.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
        {points.map((p) => (
          <div
            key={p.title}
            className="bg-cream-100/70 border border-gold-500/30 rounded-2xl p-5 sm:p-6 text-center hover:-translate-y-1 hover:shadow-lg transition-all"
          >
            <div className="flex items-center justify-center w-14 h-14 mx-auto mb-4 rounded-full bg-maroon-900 text-gold-400 text-2xl">
              <p.icon />
            </div>
            <h3 className="font-display text-lg text-maroon-900 mb-1">{p.title}</h3>
            <p className="text-sm text-night-800/70">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
