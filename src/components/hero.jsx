import { motion } from "framer-motion";
import { FaStar, FaBolt, FaRocket, FaBullseye } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-[#0f172a] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center px-5 py-2 rounded-full border border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-900/30 text-[#00a6fb] font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-[#00a6fb] mr-2"></span>
              Leading Web Excellence
            </div>

            {/* Name / Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-[#0f2046] dark:text-white mb-6">
              We Build Digital <br />
              <span className="text-[#00a6fb]">Infrastructure</span> For <br />
              Modern Enterprises.
            </h1>

            {/* Description */}
            <p className="mt-4 text-lg text-slate-500 dark:text-slate-400 leading-8 max-w-xl">
              i'm a Freelance UI/UX Designer and Developer based in Islamabad,
              Pakistan. I strives to build immersive and beautiful web applications
              carefully crafted code and user-centric design.
            </p>

            {/* Buttons */}
            <div className="mt-12 flex flex-wrap gap-6 items-center">
              <a
                href="#contact"
                className="group px-8 py-4 rounded-full bg-[#00a6fb] text-white font-semibold shadow-[0_4px_14px_0_rgba(0,166,251,0.39)] hover:shadow-[0_6px_20px_rgba(0,166,251,0.23)] hover:bg-[#008ccf] transition duration-300 flex items-center gap-2"
              >
                Get Started
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a
                href="#projects"
                className="px-8 py-4 text-[#0f2046] dark:text-white font-semibold hover:text-[#00a6fb] dark:hover:text-[#00a6fb] transition duration-300 flex items-center gap-2"
              >
                Our Portfolio <span className="text-slate-400">→</span>
              </a>
            </div>
          </div>

          {/* Right Side (Image & Orbit Animation) */}
          <div className="flex justify-center items-center py-20 relative">
            
            {/* Dashed Orbit Ring */}
            <div className="absolute w-[450px] h-[450px] lg:w-[550px] lg:h-[550px] rounded-full border border-dashed border-sky-200 dark:border-sky-800 animate-[spin_40s_linear_infinite]"></div>

            {/* Orbiting Icons */}
            <div className="absolute w-[450px] h-[450px] lg:w-[550px] lg:h-[550px] animate-[spin_40s_linear_infinite]">
              {/* Star */}
              <div className="absolute top-[15%] left-[5%] p-4 rounded-full bg-white shadow-lg shadow-sky-100 dark:shadow-none dark:bg-slate-800 animate-[spin_40s_linear_infinite_reverse]">
                <FaStar className="text-yellow-400 text-xl" />
              </div>
              {/* Lightning */}
              <div className="absolute top-[5%] right-[15%] p-4 rounded-full bg-white shadow-lg shadow-sky-100 dark:shadow-none dark:bg-slate-800 animate-[spin_40s_linear_infinite_reverse]">
                <FaBolt className="text-orange-500 text-xl" />
              </div>
              {/* Target */}
              <div className="absolute bottom-[10%] right-[10%] p-4 rounded-full bg-white shadow-lg shadow-sky-100 dark:shadow-none dark:bg-slate-800 animate-[spin_40s_linear_infinite_reverse]">
                <FaBullseye className="text-pink-500 text-xl" />
              </div>
              {/* Rocket */}
              <div className="absolute bottom-[10%] left-[15%] p-4 rounded-full bg-white shadow-lg shadow-sky-100 dark:shadow-none dark:bg-slate-800 animate-[spin_40s_linear_infinite_reverse]">
                <FaRocket className="text-purple-500 text-xl" />
              </div>
            </div>

            {/* Main Profile Image */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="relative w-72 h-72 lg:w-[380px] lg:h-[380px] rounded-full overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(0,166,251,0.4)] transition-all duration-300 z-10 border-4 border-white dark:border-[#0f172a] bg-gradient-to-br from-[#00a6fb]/20 to-[#0f2046]/20"
            >
              <img 
                src="/profile.jpg" 
                alt="Abdul Moiz" 
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              {/* Fallback initials if image not found */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-8xl lg:text-9xl font-extrabold text-[#00a6fb]/30">AM</span>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;