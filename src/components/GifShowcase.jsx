const sparklePositions = [
  { top: "10%", left: "15%", delay: "0s" },
  { top: "25%", left: "80%", delay: "0.4s" },
  { top: "60%", left: "10%", delay: "0.8s" },
  { top: "70%", left: "70%", delay: "1.2s" },
  { top: "40%", left: "45%", delay: "1.6s" },
  { top: "85%", left: "40%", delay: "2s" },
];

export default function GifShowcase() {
  return (
    <section id="gallery" className="relative bg-maroon-900 py-16 sm:py-20 overflow-hidden">
      {sparklePositions.map((s, i) => (
        <span
          key={i}
          className="sparkle"
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="text-gold-400 font-semibold uppercase tracking-wide text-sm">
            See The Sparkle
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-cream-50 mt-2">
            Every Cracker, Alive in Motion
          </h2>
          <p className="text-cream-100/80 mt-3 max-w-md">
            A quick look at what's waiting for you — glowing sparklers,
            spinning chakras and skies full of color, lighting up every
            celebration we deliver for.
          </p>
        </div>

        <div className="relative rounded-3xl overflow-hidden border-4 border-gold-500/40 shadow-2xl shadow-black/40">
          <img
            src="https://commons.wikimedia.org/wiki/Special:FilePath/Feuerwerks-gif.gif"
            alt="Animated fireworks display bursting over water"
            className="w-full h-72 sm:h-96 object-cover"
            loading="lazy"
          />
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-night-950/90 to-transparent p-4">
            <p className="text-cream-50 text-sm font-medium">
              The kind of sky show your celebration deserves.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
