
import {
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF,
} from "react-icons/fa";

import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Projects", href: "/" },
    { name: "Contact", href: "/contact" },
  ];

  const services = [
    "Residential Properties",
    "Luxury Properties",
    "Property Investment",
    "Site Visits",
    "Expert Consultation",
  ];

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://www.instagram.com/greenfield_tundla?dmpr=MTFteXJsZmZlcjE3",
      icon: FaInstagram,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/",
      icon: FaLinkedinIn,
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/share/1CmUTbPXME/?mibextid=wwXIfr",
      icon: FaFacebookF,
    },
  ];

  return (
    <footer className="bg-[#0B0B0B] text-white">

      {/* Gold Top Border */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C5A15A] to-transparent" />

      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 lg:px-12 lg:pt-20">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand Section */}
          <div data-reveal className="sm:col-span-2 lg:col-span-1">

            <a href="#home" className="inline-block">
              <h2 className="font-serif text-3xl font-semibold tracking-wide text-[#C5A15A]">
                GREEN FIELD
              </h2>

              <p className="mt-1 text-[10px] font-medium tracking-[0.35em] text-white/50">
                REALTY
              </p>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/50">
              Discover exceptional properties and find spaces that
              inspire better living. Your dream property begins with
              Green Field Realty.
            </p>

            {/* Social Media */}
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    data-reveal
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A15A]/25 text-[#C5A15A] transition-all duration-300 hover:border-[#C5A15A] hover:bg-[#C5A15A] hover:text-black"
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div data-reveal>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#C5A15A]">
              Quick Links
            </h3>

            <div className="mt-7 flex flex-col gap-4">
              {quickLinks.map((link) => (
                <a
                  data-reveal
                  key={link.name}
                  href={link.href}
                  className="group flex w-fit items-center gap-2 text-sm text-white/55 transition-colors duration-300 hover:text-[#C5A15A]"
                >
                  {link.name}

                  <ArrowUpRight
                    size={14}
                    className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div data-reveal>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#C5A15A]">
              Our Services
            </h3>

            <div className="mt-7 flex flex-col gap-4">
              {services.map((service) => (
                <a
                  data-reveal
                  key={service}
                  href="#contact"
                  className="w-fit text-sm text-white/55 transition-colors duration-300 hover:text-[#C5A15A]"
                >
                  {service}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div data-reveal>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#C5A15A]">
              Get In Touch
            </h3>

            <div className="mt-7 flex flex-col gap-6">

              <div data-reveal className="flex items-start gap-3">
                <MapPin
                  size={19}
                  className="mt-1 shrink-0 text-[#C5A15A]"
                />

                <p className="text-sm leading-6 text-white/55">
                  Visit us to explore your next dream property.
                </p>
              </div>

              <a
                data-reveal
                href="tel:+910000000000"
                className="flex items-center gap-3 text-sm text-white/55 transition-colors hover:text-[#C5A15A]"
              >
                <Phone size={18} className="shrink-0 text-[#C5A15A]" />
                +91 XXXXX XXXXX
              </a>

              <a
                data-reveal
                href="mailto:info@greenfieldrealty.com"
                className="flex items-center gap-3 break-all text-sm text-white/55 transition-colors hover:text-[#C5A15A]"
              >
                <Mail size={18} className="shrink-0 text-[#C5A15A]" />
                info@greenfieldrealty.com
              </a>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-gradient-to-r from-transparent via-[#C5A15A]/30 to-transparent" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

          <p data-reveal className="text-xs leading-6 text-white/40 sm:text-sm">
            © {new Date().getFullYear()} Green Field Realty. All rights reserved.
          </p>

          <div data-reveal className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <a
              href="#home"
              className="text-xs text-white/40 transition-colors hover:text-[#C5A15A] sm:text-sm"
            >
              Privacy Policy
            </a>

            <a
              href="#home"
              className="text-xs text-white/40 transition-colors hover:text-[#C5A15A] sm:text-sm"
            >
              Terms & Conditions
            </a>
          </div>

          <a
            data-reveal
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A15A]/30 text-[#C5A15A] transition-all duration-300 hover:bg-[#C5A15A] hover:text-black"
          >
            <ArrowUp size={18} />
          </a>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
