import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { CONTACT } from "../data/contact";

export default function MobileCallBar() {
  return (
    <div
      className="sm:hidden fixed bottom-0 inset-x-0 z-50 flex border-t border-gold-500/30 shadow-[0_-4px_16px_rgba(0,0,0,0.2)]"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={`tel:${CONTACT.phoneRaw}`}
        className="flex-1 flex items-center justify-center gap-2 bg-maroon-900 text-cream-50 font-semibold py-3.5 text-sm"
      >
        <FaPhoneAlt /> Call Now
      </a>
      <a
        href={CONTACT.whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3.5 text-sm"
      >
        <FaWhatsapp size={18} /> WhatsApp
      </a>
    </div>
  );
}
