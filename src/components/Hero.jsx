const Hero = () => {
  const features = [
    {
      title: "Premium Properties",
      subtitle: "Handpicked with care",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9v12h14V9" />
          <path d="M9 21v-7h6v7" />
        </svg>
      ),
    },
    {
      title: "Trusted & Transparent",
      subtitle: "Clear property dealings",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      title: "Expert Guidance",
      subtitle: "With you at every step",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="m11 17 2 2a2 2 0 0 0 3 0l5-5" />
          <path d="m2 12 5-5 5 1 5 5a2 2 0 0 1-3 3l-3-3" />
          <path d="m2 12 5 5" />
          <path d="m16 7 2-2 4 4-2 2" />
        </svg>
      ),
    },
    {
      title: "Prime Locations",
      subtitle: "Places worth living",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#f7f7f2]"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
          alt="Modern luxury home surrounded by greenery"
          className="h-full w-full object-cover object-center"
        />

        {/* Image overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f7f7f2] via-[#f7f7f2]/95 via-[48%] to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#142e23]/25 via-transparent to-transparent" />
      </div>

      {/* Hero content */}
      <div className="mx-auto flex min-h-[620px] max-w-7xl items-center px-5 pb-36 pt-20 sm:px-8 sm:pb-40 lg:min-h-[700px] lg:px-12 lg:pb-44 lg:pt-24">

        <div className="max-w-2xl">

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#244c3a]/10 bg-[#e9efe8]/90 px-4 py-2">
            <svg
              className="h-4 w-4 text-[#244c3a]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20.5 3.5C12 4 5.5 8 4 14.5c-.5 2 0 4 1.5 5.5C12 17.5 18 12 20.5 3.5Z" />
              <path
                d="M4 21c3-6 7-9 12-12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>

            <span className="text-xs font-medium tracking-wide text-[#244c3a] sm:text-sm">
              Live Better · Invest Smarter
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-5xl font-medium leading-[1.05] tracking-[-0.04em] text-[#1c2922] sm:text-6xl md:text-7xl lg:text-[82px]">
            Find Your
            <br />
            Dream Home
            <br />
            <span className="italic text-[#244c3a]">
              with Green Field.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-lg text-base leading-7 text-[#6c776f] sm:text-lg sm:leading-8">
            Discover exceptional properties, thoughtfully chosen
            locations, and spaces where your next chapter begins.
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">

            {/* Explore Projects */}
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#244c3a] px-7 py-4 text-sm font-medium text-[#f7f7f2] transition-all duration-300 hover:bg-[#142e23] hover:shadow-xl sm:w-fit"
            >
              Explore Projects

              <svg
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>

            {/* Contact CTA */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-[#244c3a]/30 bg-[#f7f7f2]/70 px-7 py-4 text-sm font-medium text-[#244c3a] transition-all duration-300 hover:bg-[#e9efe8] sm:w-fit"
            >
              Get In Touch
            </a>
          </div>

          {/* Small supporting text */}
          <div className="mt-7 flex items-center gap-3">
            <div className="h-px w-10 bg-[#244c3a]/40" />

            <p className="text-xs tracking-wide text-[#6c776f] sm:text-sm">
              Your future begins with the right address.
            </p>
          </div>
        </div>
      </div>

      {/* Features strip */}
      <div className="absolute bottom-5 left-1/2 z-10 w-[calc(100%-2rem)] max-w-7xl -translate-x-1/2 sm:bottom-8 sm:w-[calc(100%-4rem)] lg:bottom-10 lg:w-[calc(100%-6rem)]">

        <div className="grid grid-cols-2 gap-0 overflow-hidden rounded-2xl border border-white/50 bg-[#f7f7f2]/95 shadow-xl backdrop-blur-xl md:grid-cols-4">

          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`flex items-center gap-3 p-4 sm:gap-4 sm:p-5 lg:p-6 ${
                index % 2 === 0 ? "border-r border-[#244c3a]/10" : ""
              } ${
                index < 2 ? "border-b border-[#244c3a]/10 md:border-b-0" : ""
              } ${
                index === 1 ? "md:border-r" : ""
              } ${
                index === 2 ? "md:border-r border-[#244c3a]/10" : ""
              }`}
            >
              <div className="h-8 w-8 shrink-0 text-[#244c3a] sm:h-10 sm:w-10">
                {feature.icon}
              </div>

              <div className="min-w-0">
                <h3 className="text-xs font-semibold text-[#1c2922] sm:text-sm lg:text-base">
                  {feature.title}
                </h3>

                <p className="mt-1 text-[10px] leading-4 text-[#6c776f] sm:text-xs lg:text-sm">
                  {feature.subtitle}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Hero;