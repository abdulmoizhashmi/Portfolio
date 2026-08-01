import { useState, useEffect } from "react";
import { FaSun, FaMoon } from "react-icons/fa";

function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#home" },
    { name: "Portfolio", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-[#0f172a]/90 backdrop-blur-xl border-b border-gray-100 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
        
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <span className="text-3xl font-extrabold text-[#0f2046] dark:text-white tracking-tight">
            AM<span className="text-[#00a6fb]">.</span>
          </span>
        </a>

        {/* Navigation */}
        <ul className="hidden md:flex items-center gap-8 text-slate-700 dark:text-slate-300 font-medium">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="hover:text-[#00a6fb] dark:hover:text-[#00a6fb] transition-colors pb-1 border-b-2 border-transparent hover:border-[#00a6fb]"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side actions */}
        <div className="flex items-center gap-6">
          {/* Theme Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="text-slate-600 dark:text-yellow-400 hover:text-[#00a6fb] dark:hover:text-yellow-300 transition-colors p-2 rounded-full bg-slate-100 dark:bg-slate-800"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? <FaSun className="text-xl" /> : <FaMoon className="text-xl" />}
          </button>

          {/* Get Started Button */}
          <a
            href="#contact"
            className="hidden md:inline-block px-6 py-2.5 rounded-lg bg-[#0f2046] text-white font-medium hover:bg-[#00a6fb] transition-colors shadow-lg"
          >
            Get Started
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;