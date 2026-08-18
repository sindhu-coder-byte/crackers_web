import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import faqs from "../data/faqs";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="max-w-4xl mx-auto px-6 sm:px-10 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-ember-500 font-semibold uppercase tracking-wide text-sm">
          Questions
        </span>
        <h2 className="font-display text-3xl sm:text-4xl text-maroon-900 mt-2">
          Frequently Asked Questions
        </h2>
        <p className="text-night-800/70 mt-3">
          Can't find what you're looking for? Reach out on call or WhatsApp anytime.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={faq.question}
              className="border border-gold-500/30 rounded-2xl bg-cream-100/60 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-6 py-4 font-semibold text-maroon-900"
              >
                {faq.question}
                <FaChevronDown
                  className={`shrink-0 text-gold-600 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 sm:px-6 pb-4 text-sm text-night-800/75 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
