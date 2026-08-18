const offers = [
  "🎆 Flat 30% OFF on all Diwali Combo Packs",
  "🚚 Free Delivery on orders above ₹999",
  "🎁 Buy 2 Get 1 Free on Sparklers",
  "⭐ Early Bird Festival Pricing — Limited Stock",
  "🔥 Bulk Wedding Order Discounts Available",
];

export default function OffersStrip() {
  const loopOffers = [...offers, ...offers];

  return (
    <section id="offers" className="bg-maroon-900 border-y border-gold-500/30 overflow-hidden py-3">
      <div className="flex whitespace-nowrap animate-marquee w-max">
        {loopOffers.map((offer, i) => (
          <span
            key={i}
            className="mx-6 text-cream-50 font-medium text-sm sm:text-base flex items-center gap-2"
          >
            {offer}
            <span className="text-gold-400 mx-4">•</span>
          </span>
        ))}
      </div>
    </section>
  );
}
