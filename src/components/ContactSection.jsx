import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { CONTACT } from "../data/contact";

const cards = [
  {
    icon: FaPhoneAlt,
    label: "Call Us",
    value: CONTACT.phoneDisplay,
    href: `tel:${CONTACT.phoneRaw}`,
    cta: "Call Now",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    value: "Chat for quick orders",
    href: CONTACT.whatsappLink,
    cta: "Message Us",
  },
  {
    icon: FaEnvelope,
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    cta: "Send Email",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 sm:px-10 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-ember-500 font-semibold uppercase tracking-wide text-sm">
          Get In Touch
        </span>
        <h2 className="font-display text-3xl sm:text-4xl text-maroon-900 mt-2">
          Visit, Call or Message Us
        </h2>
        <p className="text-night-800/70 mt-3">
          We're happy to help you plan the perfect festival order.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="grid sm:grid-cols-3 lg:grid-cols-1 gap-5">
          {cards.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noreferrer" : undefined}
              className="flex items-center gap-4 bg-cream-100/70 border border-gold-500/30 rounded-2xl p-5 hover:-translate-y-1 hover:shadow-lg transition-all"
            >
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-maroon-900 text-gold-400 text-xl shrink-0">
                <c.icon />
              </span>
              <span>
                <span className="block text-sm text-night-800/60">{c.label}</span>
                <span className="block font-semibold text-maroon-900">{c.value}</span>
              </span>
            </a>
          ))}

          <div className="flex items-start gap-4 bg-cream-100/70 border border-gold-500/30 rounded-2xl p-5">
            <span className="flex items-center justify-center w-12 h-12 rounded-full bg-maroon-900 text-gold-400 text-xl shrink-0">
              <FaMapMarkerAlt />
            </span>
            <span>
              <span className="block text-sm text-night-800/60">Showroom Address</span>
              <span className="block font-semibold text-maroon-900">{CONTACT.address}</span>
              <a
                href={CONTACT.mapDirectionsLink}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-2 text-sm font-semibold text-ember-600 hover:text-ember-500"
              >
                Get Directions →
              </a>
            </span>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-gold-500/30 min-h-[320px]">
          <iframe
            title="Agni Sparks shop location"
            src={CONTACT.mapEmbedSrc}
            className="w-full h-full min-h-[320px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
