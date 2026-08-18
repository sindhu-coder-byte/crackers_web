import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { CONTACT } from "../data/contact";
import Logo from "./Logo";

const social = [
  { icon: FaInstagram, label: "Instagram", href: "https://instagram.com" },
  { icon: FaFacebookF, label: "Facebook", href: "https://facebook.com" },
  { icon: FaYoutube, label: "YouTube", href: "https://youtube.com" },
];

export default function Footer() {
  return (
    <footer className="bg-night-950 text-cream-100/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <a href="#home" className="flex items-center gap-2 font-display text-xl text-gold-400 mb-3">
            <Logo className="h-8 w-8" />
            Agni Sparks
          </a>
          <p className="text-sm leading-relaxed">
            Premium crackers & fireworks for every festival — sourced from
            Sivakasi and delivered safely to your doorstep.
          </p>
          <div className="flex items-center gap-3 mt-5">
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex items-center justify-center w-9 h-9 rounded-full border border-cream-100/20 text-cream-100/80 hover:text-gold-400 hover:border-gold-400 transition-colors"
              >
                <s.icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-cream-50 mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#home" className="hover:text-gold-400 transition-colors">Home</a></li>
            <li><a href="#offers" className="hover:text-gold-400 transition-colors">Offers</a></li>
            <li><a href="#products" className="hover:text-gold-400 transition-colors">Products</a></li>
            <li><a href="#gallery" className="hover:text-gold-400 transition-colors">Gallery</a></li>
            <li><a href="#contact" className="hover:text-gold-400 transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-cream-50 mb-4">Our Range</h4>
          <ul className="space-y-2.5 text-sm">
            <li className="text-cream-100/70">Sparklers</li>
            <li className="text-cream-100/70">Flower Pots</li>
            <li className="text-cream-100/70">Sky Rockets</li>
            <li className="text-cream-100/70">Chakras</li>
            <li className="text-cream-100/70">Combo Gift Packs</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-cream-50 mb-4">Reach Us</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`tel:${CONTACT.phoneRaw}`} className="flex items-center gap-2.5 hover:text-gold-400 transition-colors">
                <FaPhoneAlt className="shrink-0" /> {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={CONTACT.whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 hover:text-gold-400 transition-colors">
                <FaWhatsapp className="shrink-0" /> Chat on WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2.5 hover:text-gold-400 transition-colors">
                <FaEnvelope className="shrink-0" /> {CONTACT.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <FaMapMarkerAlt className="shrink-0 mt-1" /> {CONTACT.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 mt-12 pt-6 border-t border-cream-100/10">
        <p className="text-xs text-cream-100/50 max-w-3xl">
          Fireworks are for use by adults only. Please read safety
          instructions on packaging, use in open areas away from flammable
          material, and follow local regulations regarding permitted hours.
        </p>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mt-4 text-xs text-cream-100/50">
          <p>© {new Date().getFullYear()} Agni Sparks. All rights reserved.</p>
          <p>Crafted with care for every celebration.</p>
        </div>
      </div>
    </footer>
  );
}
