import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32 bg-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-10 items-start">

          {/* ================= LEFT PANEL ================= */}
          <div className="space-y-6">

            {/* Ready to Connect Card */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-3xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-blue-600">
                Ready to Connect?
              </h2>

              <p className="mt-3 text-gray-700 leading-relaxed">
                Whether you're looking to build the next big thing, need a reliable
                developer for your team, or just want to chat about the latest tech
                trends – <span className="text-blue-600 font-semibold">I'm all ears!</span>
              </p>

              <div className="mt-5 flex items-center gap-3 text-sm text-gray-600">
                <FaPaperPlane className="text-blue-500" />
                Usually responds within 24 hours
              </div>
            </div>

            {/* Info Cards */}
            <div className="space-y-4">

              <div className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow border">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Email</p>
                  <p className="text-gray-600 text-sm">
                    gowthammysonrgr@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow border">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-green-100 text-green-600">
                  <FaPhoneAlt size={20} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Phone</p>
                  <p className="text-gray-600 text-sm">
                    (+91) 9964483561
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow border">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Location</p>
                  <p className="text-gray-600 text-sm">
                    Bengaluru,Karnataka,India
                  </p>
                </div>
              </div>
            </div>

            {/* ================= SOCIAL IMAGES SECTION ================= */}
            <div className="bg-blue-50 rounded-3xl p-6">
              <p className="font-semibold text-gray-900 mb-4">
                Let’s Connect on Social
              </p>

              <div className="flex gap-4 items-center">

                <a
                  href="https://github.com/Gowtham-123-AI071"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-xl bg-white shadow flex items-center justify-center hover:scale-110 transition"
                >
                  <img
                    src="/images/github.png"
                    alt="GitHub"
                    className="w-7 h-7 object-contain"
                  />
                </a>

                <a
                  href="https://www.linkedin.com/in/gowtham-r-0ab8073a6/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-xl bg-white shadow flex items-center justify-center hover:scale-110 transition"
                >
                  <img
                    src="/images/linkedin.jpg"
                    alt="LinkedIn"
                    className="w-7 h-7 object-contain"
                  />
                </a>

                <a
                  href="mailto:gowthammysonrgr@gmail.com"
                  className="w-14 h-14 rounded-xl bg-white shadow flex items-center justify-center hover:scale-110 transition"
                >
                  <img
                    src="/images/email.png"
                    alt="Email"
                    className="w-7 h-7 object-contain"
                  />
                </a>

              </div>
            </div>
          </div>

          {/* ================= RIGHT PANEL (FORM) ================= */}
          <div className="bg-white rounded-3xl shadow-xl p-10 border">

            <h3 className="text-2xl font-bold text-blue-600 flex items-center gap-3">
              <FaPaperPlane />
              Drop me a line!
            </h3>

            <form
              action="https://api.web3forms.com/submit"
              method="POST"
              className="mt-8 grid gap-5"
            >
              <input
                type="hidden"
                name="access_key"
                value="45db45f8-c45e-4a03-b026-73b29669d45d"
              />

              <input
                type="text"
                name="name"
                required
                placeholder="Your Name"
                className="w-full px-5 py-3 rounded-xl border bg-white text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500"
              />

              <input
                type="email"
                name="email"
                required
                placeholder="Your Email"
                className="w-full px-5 py-3 rounded-xl border bg-white text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                className="w-full px-5 py-3 rounded-xl border bg-white text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500"
              />

              <textarea
                name="message"
                rows="5"
                required
                placeholder="Your Message"
                className="w-full px-5 py-3 rounded-xl border bg-white text-gray-900 placeholder-gray-400 outline-none focus:border-blue-500 resize-none"
              />

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg hover:scale-[1.02] transition"
              >
                Send Message →
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
