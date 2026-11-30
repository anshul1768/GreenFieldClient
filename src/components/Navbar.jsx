import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "../config/contact";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/" },
    { name: "About", href: "/" },
    { name: "Contact", href: "/" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#244c3a]/10 bg-[#f7f7f2]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[80px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">

        {/* Logo */}
        <a href="/" className="flex shrink-0 flex-col">
          <span className="text-xl font-semibold tracking-[0.18em] text-[#244c3a] sm:text-2xl">
            GREEN FIELD
          </span>

          <span className="mt-0.5 text-[9px] tracking-[0.28em] text-[#6c776f] sm:text-[10px]">
            REAL ESTATE
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative text-sm font-medium text-[#1c2922] transition-colors duration-300 hover:text-[#244c3a]"
            >
              {link.name}

              <span className="absolute -bottom-2 left-0 h-[1.5px] w-0 bg-[#244c3a] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop CTA Buttons */}
        <div className="hidden items-center gap-3 md:flex">

          {/* WhatsApp */}
          <a
            href={CONTACT.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-[#244c3a] px-5 py-3 text-sm font-semibold text-[#244c3a] transition-all duration-300 hover:bg-[#e9efe8]"
          >
            <MessageCircle size={17} />
            WhatsApp Us
          </a>

          {/* Call */}
          <a
            href={CONTACT.phoneLink}
            className="flex items-center gap-2 rounded-full bg-[#244c3a] px-6 py-3 text-sm font-medium text-[#f7f7f2] transition-all duration-300 hover:bg-[#142e23] hover:shadow-lg"
          >
            <Phone size={17} />
            Call Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-[#244c3a] transition hover:bg-[#e9efe8] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-[#244c3a]/10 bg-[#f7f7f2] transition-all duration-300 md:hidden ${
          menuOpen
            ? "max-h-[500px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="flex flex-col px-5 py-4 sm:px-8">

          {/* Navigation Links */}
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-[#244c3a]/10 py-4 text-base font-medium text-[#1c2922] transition-colors hover:text-[#244c3a]"
            >
              {link.name}
            </a>
          ))}

          {/* WhatsApp */}
          <a
            href={CONTACT.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 rounded-full border border-[#244c3a] px-6 py-3.5 text-sm font-semibold text-[#244c3a] transition-colors hover:bg-[#e9efe8]"
          >
            <MessageCircle size={18} />
            WhatsApp Us
          </a>

          {/* Call Now */}
          <a
            href={CONTACT.phoneLink}
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#244c3a] px-6 py-3.5 text-sm font-medium text-[#f7f7f2] transition-colors hover:bg-[#142e23]"
          >
            <Phone size={17} />
            Call Now
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;