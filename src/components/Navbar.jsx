import { useState } from "react";
import {
  MessageCircle,
  Phone,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import { CONTACT } from "../config/contact";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Gallery", href: "/gallery" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#C5A15A]/30 bg-[#11110F]/75 text-white shadow-[0_8px_35px_rgba(0,0,0,0.35)] backdrop-blur-2xl">

      {/* Golden Top Line */}
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#C5A15A]/80 to-transparent" />

      {/* Navbar Glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#C5A15A]/[0.04] via-transparent to-[#C5A15A]/[0.06]" />

      <div className="relative mx-auto flex h-[72px] max-w-7xl items-center justify-between px-3 sm:h-[80px] sm:px-6 lg:px-12">

        {/* Logo */}
        <a
          href="/"
          onClick={closeMenu}
          className="group flex min-w-0 shrink items-center gap-2 sm:gap-2.5"
        >
          <img
            src="/img_04.PNG"
            alt="GreenFields Logo"
            className="h-9 w-9 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-13 sm:w-13"
          />

          <span className="truncate bg-gradient-to-r from-[#E8D39B] via-[#C5A15A] to-[#F2DFAE] bg-clip-text text-lg font-semibold tracking-wide text-transparent transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(197,161,90,0.4)] sm:text-2xl">
            GreenFields
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative py-3 text-sm font-medium text-white/70 transition-all duration-300 hover:text-[#E8D39B]"
            >
              {link.name}

              <span className="absolute -bottom-0.5 left-1/2 h-px w-0 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#C5A15A] to-transparent transition-all duration-300 group-hover:w-full" />

              <span className="absolute inset-0 -z-10 scale-75 rounded-full bg-[#C5A15A]/0 blur-xl transition-all duration-300 group-hover:bg-[#C5A15A]/10 group-hover:scale-100" />
            </a>
          ))}
        </div>

        {/* WhatsApp + Call Buttons */}
        <div className="flex shrink-0 items-center gap-2 lg:gap-3">

          {/* WhatsApp */}
          <a
            href={CONTACT.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="group flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A15A]/50 bg-white/[0.03] text-[#D5B46A] backdrop-blur-md transition-all duration-300 hover:border-[#E8D39B] hover:bg-[#C5A15A]/10 hover:shadow-[0_0_20px_rgba(197,161,90,0.15)] sm:h-10 sm:w-10 lg:min-h-11 lg:w-auto lg:gap-2 lg:px-4"
          >
            <MessageCircle
              size={17}
              className="transition-transform duration-300 group-hover:scale-110"
            />
            <span className="hidden lg:inline text-sm font-semibold">
              WhatsApp
            </span>
          </a>

          {/* Call */}
          <a
            href={CONTACT.phoneLink}
            aria-label="Call Now"
            className="group flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-[#B68D48] via-[#D6B875] to-[#B68D48] text-black shadow-[0_4px_20px_rgba(197,161,90,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_28px_rgba(197,161,90,0.35)] sm:h-10 sm:w-10 lg:min-h-11 lg:w-auto lg:gap-2 lg:px-5"
          >
            <Phone
              size={17}
              className="transition-transform duration-300 group-hover:rotate-12"
            />
            <span className="hidden lg:inline text-sm font-semibold">
              Call Now
            </span>
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C5A15A]/40 bg-white/[0.04] text-[#D5B46A] backdrop-blur-md transition-all duration-300 hover:border-[#C5A15A] hover:bg-[#C5A15A]/10 hover:shadow-[0_0_18px_rgba(197,161,90,0.18)] sm:h-10 sm:w-10 lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

        </div>
      </div>

      {/* Mobile / Tablet Menu */}
      <div
        className={`grid overflow-hidden bg-[#11110F]/95 backdrop-blur-2xl transition-all duration-300 ease-in-out lg:hidden ${
          menuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0">
          <div className="border-t border-[#C5A15A]/20 px-4 pb-6 pt-3 sm:px-6">

            {/* Navigation */}
            <div className="flex flex-col">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  style={{ transitionDelay: `${index * 50}ms` }}
                  className="group flex min-h-12 items-center justify-between border-b border-white/[0.07] text-sm font-medium text-white/70 transition-all duration-300 hover:pl-2 hover:text-[#D5B46A]"
                >
                  {link.name}

                  <Sparkles
                    size={14}
                    className="text-[#C5A15A]/0 transition-all duration-300 group-hover:text-[#C5A15A]"
                  />
                </a>
              ))}
            </div>

            {/* Mobile CTA Buttons */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

              <a
                href={CONTACT.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#C5A15A]/50 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-[#D5B46A] transition-all duration-300 hover:bg-[#C5A15A]/10"
              >
                <MessageCircle size={17} />
                WhatsApp Us
              </a>

              <a
                href={CONTACT.phoneLink}
                onClick={closeMenu}
                className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B68D48] to-[#D6B875] px-4 py-3 text-sm font-semibold text-black shadow-lg shadow-[#C5A15A]/10 transition-all duration-300 hover:shadow-[#C5A15A]/25"
              >
                <Phone size={17} />
                Call Now
              </a>

            </div>
          </div>
        </div>
      </div>

    </nav>
  );
};

export default Navbar;
