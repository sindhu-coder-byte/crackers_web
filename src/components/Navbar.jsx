import { useEffect, useState } from "react";
import { FaPhoneAlt, FaWhatsapp, FaBars, FaTimes } from "react-icons/fa";
import { CONTACT } from "../data/contact";
import Logo from "./Logo";

const links = [
  { label: "Home", href: "#home" },
  { label: "Offers", href: "#offers" },
  { label: "Products", href: "#products" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-night-950/95 shadow-lg shadow-black/30" : "bg-night-950/60"
      } backdrop-blur-md`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 py-3">
        <a href="#home" className="flex items-center gap-2 font-display text-xl sm:text-2xl text-gold-400 tracking-wide">
          <Logo className="h-8 w-8 sm:h-9 sm:w-9" />
          Agni Sparks
        </a>

        <ul className="hidden md:flex items-center gap-8 text-cream-100/90 font-medium">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-gold-400 transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${CONTACT.phoneRaw}`}
            className="flex items-center gap-2 text-cream-100 hover:text-gold-400 transition-colors"
          >
            <FaPhoneAlt /> {CONTACT.phoneDisplay}
          </a>
          <a
            href={CONTACT.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-night-950 font-semibold px-4 py-2 rounded-full transition-colors"
          >
            <FaWhatsapp /> Chat
          </a>
        </div>

        <button
          className="md:hidden text-cream-50 text-2xl"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-night-950/98 px-5 pb-5 flex flex-col gap-4 text-cream-100">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="hover:text-gold-400">
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-4 pt-2 border-t border-cream-100/10">
            <a href={`tel:${CONTACT.phoneRaw}`} className="flex items-center gap-2">
              <FaPhoneAlt /> Call
            </a>
            <a href={CONTACT.whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-gold-400">
              <FaWhatsapp /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
