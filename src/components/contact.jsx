import {
  FaEnvelope,
  FaWhatsapp,
  FaInstagram,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-[#0f172a] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0f2046] dark:text-white">
            Contact Me
          </h2>
        </div>

        {/* Main Contact Card */}
        <div className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 md:p-12 shadow-lg transition-colors duration-300">
          {/* Top Row */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Email */}
            <a
              href="mailto:abdmoizhashmi@gmail.com"
              className="group flex items-start gap-5 p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-100 dark:border-slate-800 hover:border-[#00a6fb] dark:hover:border-[#00a6fb] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-sm"
            >
              <div className="p-3 rounded-xl bg-[#00a6fb]/10 text-[#00a6fb] border border-[#00a6fb]/20">
                <FaEnvelope className="text-2xl" />
              </div>
              <div>
                <h3 className="text-slate-800 dark:text-white font-semibold text-lg">Email</h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1 break-all">
                  abdmoizhashmi@gmail.com
                </p>
              </div>
            </a>

            {/* Phone / WhatsApp */}
            <a
              href="https://wa.me/923275701824"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-5 p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-100 dark:border-slate-800 hover:border-[#00a6fb] dark:hover:border-[#00a6fb] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-sm"
            >
              <div className="p-3 rounded-xl bg-[#00a6fb]/10 text-[#00a6fb] border border-[#00a6fb]/20">
                <FaWhatsapp className="text-2xl" />
              </div>
              <div>
                <h3 className="text-slate-800 dark:text-white font-semibold text-lg">WhatsApp</h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1">03275701824</p>
              </div>
            </a>
          </div>

          {/* Divider */}
          <div className="my-10 h-px bg-gradient-to-r from-transparent via-[#00a6fb]/30 to-transparent" />

          {/* Social Links */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/abdulmoizhaxhmi?igsh=MXdkMXNmcTM3cWxrcg%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-6 py-4 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-100 dark:border-slate-800 hover:border-[#00a6fb] dark:hover:border-[#00a6fb] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-sm"
            >
              <FaInstagram className="text-2xl text-[#00a6fb] group-hover:scale-110 transition-transform" />
              <span className="text-slate-700 dark:text-slate-300 font-medium">abdulmoizhaxhmi</span>
            </a>
          </div>

          {/* Location */}
          <div className="mt-10 flex items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
            <div className="p-2 rounded-full bg-[#00a6fb]/10 border border-[#00a6fb]/20">
              <FaMapMarkerAlt className="text-[#00a6fb]" />
            </div>
            <span className="font-medium">Islamabad, Pakistan</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;