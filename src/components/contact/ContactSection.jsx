
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  Send,
  MessageCircle,
} from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Connect your backend API here.
    setLoading(true);

    try {
      // Example:
      // await api.post("/api/contact", formData);

      console.log("Contact form data:", formData);

      alert("Thank you! Your message has been received.");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Our Location",
      value: "Add your office address here",
      link: null,
    },
    {
      icon: Phone,
      title: "Call Us",
      value: "+91 XXXXX XXXXX",
      link: "tel:+91XXXXXXXXXX",
    },
    {
      icon: Mail,
      title: "Email Us",
      value: "info@greenfield.com",
      link: "mailto:info@greenfield.com",
    },
    {
      icon: Clock,
      title: "Working Hours",
      value: "Monday – Saturday, 10 AM – 6 PM",
      link: null,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080808] py-16 sm:py-20 lg:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#C6A15B]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#C6A15B]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p
            data-reveal="up"
            className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C6A15B] sm:text-sm"
          >
            Get In Touch
          </p>

          <h2
            data-reveal="up"
            className="text-3xl font-semibold leading-tight text-[#F5F1E8] sm:text-4xl md:text-5xl"
          >
            Let's Start a
            <span className="text-[#C6A15B]"> Conversation</span>
          </h2>

          <div
            data-reveal="up"
            className="mx-auto mt-6 h-[2px] w-16 bg-[#C6A15B]"
          />

          <p
            data-reveal="up"
            className="mt-6 text-sm leading-7 text-gray-400 sm:text-base"
          >
            Have a question or looking for your dream property?
            Our team is here to help you find the right space.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">

          {/* Left: Contact Information */}
          <div
            data-reveal="left"
            className="flex flex-col justify-between rounded-2xl border border-[#C6A15B]/20 bg-[#111111] p-6 sm:p-8 lg:p-10"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C6A15B]">
                Contact Information
              </span>

              <h3 className="mt-4 text-2xl font-semibold text-[#F5F1E8] sm:text-3xl">
                We'd Love to Hear From You
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-gray-400 sm:text-base">
                Whether you're planning to invest, buy your dream home,
                or simply want to know more about our projects,
                feel free to reach out.
              </p>

              {/* Contact Details */}
              <div className="mt-9 space-y-6">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={index}
                      data-reveal="up"
                      className="group flex items-start gap-4"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#C6A15B]/30 bg-[#C6A15B]/10 transition-colors duration-300 group-hover:bg-[#C6A15B]">
                        <Icon
                          size={19}
                          className="text-[#C6A15B] transition-colors duration-300 group-hover:text-black"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-semibold text-[#F5F1E8]">
                          {item.title}
                        </h4>

                        {item.link ? (
                          <a
                            href={item.link}
                            className="mt-1 inline-block break-words text-sm text-gray-400 transition-colors hover:text-[#C6A15B]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-1 break-words text-sm leading-6 text-gray-400">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div
              data-reveal="up"
              className="mt-10 border-t border-[#C6A15B]/20 pt-7"
            >
              <p className="mb-4 text-sm text-gray-400">
                Prefer a quick conversation?
              </p>

              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg border border-[#C6A15B] px-5 py-3 text-sm font-semibold text-[#C6A15B] transition-all duration-300 hover:bg-[#C6A15B] hover:text-black sm:w-auto"
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div
            data-reveal="right"
            className="rounded-2xl border border-[#C6A15B]/20 bg-[#111111] p-6 sm:p-8 lg:p-10"
          >
            <div className="mb-8">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C6A15B]">
                Send Us a Message
              </span>

              <h3 className="mt-4 text-2xl font-semibold text-[#F5F1E8] sm:text-3xl">
                How Can We Help?
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Fill out the form below and our team will get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div data-reveal="up">
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-[#F5F1E8]"
                >
                  Full Name <span className="text-[#C6A15B]">*</span>
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-lg border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B]/30"
                />
              </div>

              {/* Email + Phone */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div data-reveal="up">
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-[#F5F1E8]"
                  >
                    Email Address <span className="text-[#C6A15B]">*</span>
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-lg border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B]/30"
                  />
                </div>

                <div data-reveal="up">
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block text-sm font-medium text-[#F5F1E8]"
                  >
                    Phone Number
                  </label>

                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded-lg border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B]/30"
                  />
                </div>
              </div>

              {/* Message */}
              <div data-reveal="up">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-[#F5F1E8]"
                >
                  Your Message <span className="text-[#C6A15B]">*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help you..."
                  rows={5}
                  required
                  className="w-full resize-y rounded-lg border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B]/30"
                />
              </div>

              {/* Submit */}
              <div data-reveal="up">
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-3 rounded-lg bg-[#C6A15B] px-6 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-[#D8B978] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Message"}
                  <Send
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </div>

              <p className="text-center text-xs leading-5 text-gray-500">
                Your information will only be used to respond to your enquiry.
              </p>
            </form>
          </div>
        </div>

        {/* Bottom Divider */}
        <div
          data-reveal="up"
          className="mx-auto mt-16 h-px w-full bg-gradient-to-r from-transparent via-[#C6A15B]/50 to-transparent"
        />
      </div>
    </section>
  );
};

export default ContactSection;
