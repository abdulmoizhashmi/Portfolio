import { FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="py-10 bg-[#0f2046] border-t border-[#1d3166] text-center transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 text-slate-300">
        <p className="font-semibold text-lg tracking-wide text-white/90">
          Engineering high-performance digital solutions.
        </p>
        <p className="text-sm text-slate-400 mt-2">
          &copy; {new Date().getFullYear()} Abdul Moiz. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;