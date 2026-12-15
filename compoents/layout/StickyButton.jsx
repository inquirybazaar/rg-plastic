import { FaWhatsapp } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";

export default function StickyButton() {
  return (
    <aside
      aria-label="Quick contact"
      className="fixed bottom-5 right-4 z-[60] flex flex-col gap-3 sm:bottom-7 sm:right-7"
    >
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919999946284"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#18b85a] text-white shadow-[0_12px_35px_rgba(24,184,90,0.35)] transition duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-[#129e4c] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#18b85a]/40 md:h-auto md:min-h-14 md:w-auto md:justify-start md:gap-3 md:py-2 md:pl-2 md:pr-5"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
          <FaWhatsapp className="text-[24px] md:text-[22px]" />
        </span>

        {/* Desktop Text Only */}
        <span className="hidden flex-col leading-tight md:flex">
          <span className="text-sm font-bold">WhatsApp</span>
          <span className="mt-0.5 text-[10px] font-medium text-white/80">
            Chat with us
          </span>
        </span>
      </a>

      {/* Call Button */}
      <a
        href="tel:+919999946284"
        aria-label="Call us at 99999 46284"
        className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#0d2461] text-white shadow-[0_12px_35px_rgba(13,36,97,0.3)] transition duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-[#16408f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0d2461]/35 md:h-auto md:min-h-14 md:w-auto md:justify-start md:gap-3 md:py-2 md:pl-2 md:pr-5"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
          <FiPhoneCall className="text-[22px] transition-transform duration-300 group-hover:rotate-12 md:text-[20px]" />
        </span>

        {/* Desktop Text Only */}
        <span className="hidden flex-col leading-tight md:flex">
          <span className="text-sm font-bold">Call us</span>
          <span className="mt-0.5 text-[10px] font-medium text-white/80">
            99999 46284
          </span>
        </span>
      </a>
    </aside>
  );
}