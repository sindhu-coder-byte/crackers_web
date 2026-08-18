import { FaWhatsapp, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { CONTACT } from "../data/contact";

const actions = [
  {
    href: `mailto:${CONTACT.email}`,
    label: "Email us",
    icon: FaEnvelope,
    className: "bg-cream-50 text-maroon-900",
  },
  {
    href: `tel:${CONTACT.phoneRaw}`,
    label: "Call us",
    icon: FaPhoneAlt,
    className: "bg-gold-500 text-night-950",
  },
  {
    href: CONTACT.whatsappLink,
    label: "Chat on WhatsApp",
    icon: FaWhatsapp,
    className: "bg-[#25D366] text-white animate-glow-ring",
    external: true,
  },
];

export default function FloatingActions() {
  return (
    <div className="hidden sm:flex fixed bottom-6 right-6 z-50 flex-col items-center gap-3">
      {actions.map((action) => (
        <a
          key={action.label}
          href={action.href}
          target={action.external ? "_blank" : undefined}
          rel={action.external ? "noreferrer" : undefined}
          aria-label={action.label}
          title={action.label}
          className={`flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full text-xl sm:text-2xl shadow-xl shadow-black/30 hover:scale-110 transition-transform ${action.className}`}
        >
          <action.icon />
        </a>
      ))}
    </div>
  );
}
