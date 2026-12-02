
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
    { name: "Projects", href: "/#projects" },
    { name: "About", href: "/#about" },
    { name: "Contact", href: "/#contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#C5A15A]/30 bg-[#11110F]/75 text-white shadow-[0_8px_35px_rgba(0,0,0,0.35)] backdrop-blur-2xl">

      {/* Golden Top Line */}
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#C5A15A]/80 to-transparent" />

      {/* Navbar Glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#C5A15A]/[0.04] via-transparent to-[#C5A15A]/[0.06]" />

      <div className="relative mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:h-[80px] sm:px-6 lg:px-12">

        {/* Logo */}
        <a
          href="/"
          onClick={closeMenu}
          className="group flex shrink-0 flex-col"
        >
          <span className="bg-gradient-to-r from-[#E8D39B] via-[#C5A15A] to-[#F2DFAE] bg-clip-text text-lg font-semibold tracking-[0.15em] text-transparent transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(197,161,90,0.4)] sm:text-2xl sm:tracking-[0.2em]">
            GREEN FIELD
          </span>

          <span className="mt-0.5 flex items-center gap-1.5 text-[8px] tracking-[0.32em] text-white/50 sm:text-[10px] sm:tracking-[0.38em]">
            <span className="h-px w-3 bg-[#C5A15A]/60" />
            REAL ESTATE
            <span className="h-px w-3 bg-[#C5A15A]/60" />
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

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 lg:flex">

          <a
            href={CONTACT.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-11 items-center gap-2 rounded-full border border-[#C5A15A]/50 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-[#D5B46A] backdrop-blur-md transition-all duration-300 hover:border-[#E8D39B] hover:bg-[#C5A15A]/10 hover:shadow-[0_0_20px_rgba(197,161,90,0.15)]"
          >
            <MessageCircle size={16} className="transition-transform duration-300 group-hover:scale-110" />
            WhatsApp
          </a>

          <a
            href={CONTACT.phoneLink}
            className="group relative flex min-h-11 items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#B68D48] via-[#D6B875] to-[#B68D48] px-5 py-2.5 text-sm font-semibold text-black shadow-[0_4px_20px_rgba(197,161,90,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_28px_rgba(197,161,90,0.35)]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <Phone size={16} className="relative transition-transform duration-300 group-hover:rotate-12" />
            <span className="relative">Call Now</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C5A15A]/40 bg-white/[0.04] text-[#D5B46A] backdrop-blur-md transition-all duration-300 hover:border-[#C5A15A] hover:bg-[#C5A15A]/10 hover:shadow-[0_0_18px_rgba(197,161,90,0.18)] lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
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
