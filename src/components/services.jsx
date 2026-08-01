import { FaCode, FaPalette, FaPencilAlt } from "react-icons/fa";

function Services() {
  const servicesData = [
    {
      title: "Web Development",
      description: "Creating high-performance, scalable websites with a focus on clean architecture, fast loading speeds, and flawless mobile responsiveness.",
      icon: <FaCode className="text-2xl" />,
    },
    {
      title: "UI/UX Designing",
      description: "Designing modern and intuitive user interfaces that enhance user engagement and provide a premium digital experience for your brand.",
      icon: <FaPalette className="text-2xl" />,
    },
    {
      title: "Sketching & Drawing",
      description: "I also create stunning hand-drawn portraits, nature sketches, and artistic illustrations. My passion for art brings a unique creative perspective to every project.",
      icon: <FaPencilAlt className="text-2xl" />,
    },
  ];

  return (
    <section id="services" className="py-24 bg-white dark:bg-[#0f172a] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0f2046] dark:text-white">
            Services
          </h2>
        </div>

        {/* Services Cards */}
        <div className="grid lg:grid-cols-3 gap-10">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className="group cursor-pointer rounded-3xl p-12 md:p-16 flex flex-col items-center text-center bg-[#0f2046] shadow-xl transition-all duration-300 hover:-translate-y-3 hover:shadow-[0_25px_50px_rgba(0,166,251,0.3)] relative overflow-hidden min-h-[420px]"
            >
              {/* Hover slide overlay (top to bottom) */}
              <div className="absolute inset-0 bg-[#00a6fb] translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-500 ease-out rounded-3xl z-0"></div>

              {/* Icon Container */}
              <div className="w-24 h-24 rounded-3xl flex items-center justify-center mb-10 bg-[#1d3166] text-[#00a6fb] group-hover:bg-white group-hover:text-[#0f2046] transition-colors duration-500 relative z-10">
                <div className="text-3xl">{service.icon}</div>
              </div>

              {/* Content */}
              <h3 className="text-3xl font-bold text-white mb-6 relative z-10">
                {service.title}
              </h3>
              
              <p className="leading-relaxed text-lg text-white/70 group-hover:text-white/90 transition-colors duration-500 relative z-10">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;
