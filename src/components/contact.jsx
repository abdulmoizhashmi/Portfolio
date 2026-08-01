import { useState } from "react";
import {
  FaEnvelope,
  FaWhatsapp,
  FaInstagram,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(""); // "", "sending", "success", "error"

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://formsubmit.co/ajax/abdmoizhashmi@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Name: name,
          Email: email,
          Message: message,
        }),
      });

      if (response.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-[#0f172a] transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0f2046] dark:text-white">
            Contact Me
          </h2>
        </div>

        {/* Main Contact Card */}
        <div className="bg-slate-50 dark:bg-[#1e293b] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-10 shadow-lg transition-colors duration-300">
          {/* Grid Row */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Email */}
            <a
              href="mailto:abdmoizhashmi@gmail.com"
              className="group flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-100 dark:border-slate-800 hover:border-[#00a6fb] dark:hover:border-[#00a6fb] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-sm"
            >
              <div className="p-2.5 rounded-xl bg-[#00a6fb]/10 text-[#00a6fb] border border-[#00a6fb]/20">
                <FaEnvelope className="text-xl" />
              </div>
              <div>
                <h3 className="text-slate-800 dark:text-white font-semibold text-base">Email</h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1 break-all text-xs">
                  abdmoizhashmi@gmail.com
                </p>
              </div>
            </a>

            {/* Phone / WhatsApp */}
            <a
              href="https://wa.me/923275701824"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-100 dark:border-slate-800 hover:border-[#00a6fb] dark:hover:border-[#00a6fb] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-sm"
            >
              <div className="p-2.5 rounded-xl bg-[#00a6fb]/10 text-[#00a6fb] border border-[#00a6fb]/20">
                <FaWhatsapp className="text-xl" />
              </div>
              <div>
                <h3 className="text-slate-800 dark:text-white font-semibold text-base">WhatsApp</h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1 text-xs">03275701824</p>
              </div>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/abdulmoizhaxhmi?igsh=MXdkMXNmcTM3cWxrcg%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-100 dark:border-slate-800 hover:border-[#00a6fb] dark:hover:border-[#00a6fb] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-sm"
            >
              <div className="p-2.5 rounded-xl bg-[#00a6fb]/10 text-[#00a6fb] border border-[#00a6fb]/20">
                <FaInstagram className="text-xl" />
              </div>
              <div>
                <h3 className="text-slate-800 dark:text-white font-semibold text-base">Instagram</h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1 break-all text-xs">
                  abdulmoizhaxhmi
                </p>
              </div>
            </a>
          </div>

          {/* Divider */}
          <div className="my-8 h-px bg-gradient-to-r from-transparent via-[#00a6fb]/30 to-transparent" />

          {/* Location */}
          <div className="flex items-center justify-center gap-3 text-slate-500 dark:text-slate-400 mb-8">
            <div className="p-2 rounded-full bg-[#00a6fb]/10 border border-[#00a6fb]/20">
              <FaMapMarkerAlt className="text-[#00a6fb]" />
            </div>
            <span className="font-medium text-sm">Islamabad, Pakistan</span>
          </div>

          {/* Contact Message Form */}
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-5 bg-white dark:bg-[#0f172a] p-6 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-md">
            <div>
              <label htmlFor="name" className="block text-slate-700 dark:text-slate-300 font-semibold mb-1 text-sm">
                Name
              </label>
              <input
                type="text"
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] text-slate-800 dark:text-white focus:outline-none focus:border-[#00a6fb] dark:focus:border-[#00a6fb] transition text-sm"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-slate-700 dark:text-slate-300 font-semibold mb-1 text-sm">
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] text-slate-800 dark:text-white focus:outline-none focus:border-[#00a6fb] dark:focus:border-[#00a6fb] transition text-sm"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-slate-700 dark:text-slate-300 font-semibold mb-1 text-sm">
                Message
              </label>
              <textarea
                id="message"
                required
                rows="4"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] text-slate-800 dark:text-white focus:outline-none focus:border-[#00a6fb] dark:focus:border-[#00a6fb] transition resize-none text-sm"
              />
            </div>

            <div className="text-center pt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full md:w-auto px-8 py-3 rounded-full border-2 border-[#00a6fb] bg-white dark:bg-[#0f172a] text-[#00a6fb] font-bold hover:bg-[#00a6fb] hover:text-white dark:hover:bg-[#00a6fb] dark:hover:text-[#0f172a] transition duration-300 disabled:opacity-50 text-sm"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
            </div>

            {status === "success" && (
              <p className="text-green-500 font-semibold text-center text-sm mt-3 animate-fade-in">
                ✓ Message sent successfully! 
                <br />
                <span className="text-xs text-slate-400 font-normal">
                  (If this is the first submission, please check your inbox to activate FormSubmit).
                </span>
              </p>
            )}

            {status === "error" && (
              <p className="text-red-500 font-semibold text-center text-sm mt-3">
                ✗ Failed to send message. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;