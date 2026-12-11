import { useState } from "react";
import {
  FaCheckCircle,
  FaEnvelope,
  FaExclamationTriangle,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhoneAlt,
} from "react-icons/fa";
import { profile } from "../data/profile";
import GlassCard from "./GlassCard";
import SectionHeader from "./SectionHeader";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    botcheck: false,
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [statusMessage, setStatusMessage] = useState("");

  const validate = () => {
    const next = {};
    if (formData.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_RE.test(formData.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (formData.message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;

    // Honeypot check: quietly ignore automated bot submissions
    if (formData.botcheck) {
      setStatus("success");
      setStatusMessage("Message received.");
      return;
    }

    if (!validate()) return;

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!accessKey) {
      setStatus("error");
      setStatusMessage(
        `Form key is not configured (VITE_WEB3FORMS_KEY). Please email me directly at ${profile.email}.`
      );
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || `Portfolio inquiry from ${formData.name.trim()}`,
          message: formData.message.trim(),
          botcheck: false,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        setStatusMessage("Message transmitted successfully. I will reply within 24 hours.");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          botcheck: false,
        });
      } else {
        setStatus("error");
        setStatusMessage(data.message || "Transmission failed. Please try again or email directly.");
      }
    } catch {
      setStatus("error");
      setStatusMessage("Network error while sending message. Please try again shortly.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
      <SectionHeader
        index="07"
        command="./send_message.sh"
        title="Contact"
        subtitle="Open to software engineering, backend, and AI/ML internships or full-time opportunities."
      />

      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 items-start">
        {/* Left column: direct info & social links */}
        <div className="w-full min-w-0 lg:col-span-5 space-y-4">
          <GlassCard>
            <h3 className="font-mono text-lg font-bold text-terminal-green">
              Ready to Connect?
            </h3>
            <p className="mt-2 text-sm sm:text-base text-gray-300 leading-relaxed">
              Looking for a backend or AI/ML engineer to join your team, or want to collaborate on a project? Drop a message and I will respond promptly.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-terminal-cyan">
              <FaPaperPlane aria-hidden="true" />
              <span>Typical response time: &lt; 24 hours</span>
            </p>
          </GlassCard>

          <GlassCard className="p-4 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-terminal-green/10 border border-terminal-green/35 text-terminal-green flex items-center justify-center shrink-0">
              <FaEnvelope aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-xs text-gray-400">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="text-sm sm:text-base font-medium text-gray-100 hover:text-terminal-green transition-colors break-all"
              >
                {profile.email}
              </a>
            </div>
          </GlassCard>

          <GlassCard className="p-4 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-terminal-cyan/10 border border-terminal-cyan/35 text-terminal-cyan flex items-center justify-center shrink-0">
              <FaPhoneAlt aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs text-gray-400">Phone</p>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="text-sm sm:text-base font-medium text-gray-100 hover:text-terminal-cyan transition-colors"
              >
                {profile.phone}
              </a>
            </div>
          </GlassCard>

          <GlassCard className="p-4 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-terminal-magenta/10 border border-terminal-magenta/35 text-terminal-magenta flex items-center justify-center shrink-0">
              <FaMapMarkerAlt aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs text-gray-400">Location</p>
              <p className="text-sm sm:text-base font-medium text-gray-100">
                {profile.location}
              </p>
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <p className="font-mono text-xs text-gray-400 mb-3">Profiles</p>
            <div className="flex flex-wrap gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-terminal-green/35 bg-[#04070a] text-gray-100 hover:text-terminal-green hover:border-terminal-green font-mono text-xs font-semibold transition-colors"
              >
                <FaGithub aria-hidden="true" size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-terminal-cyan/35 bg-[#04070a] text-gray-100 hover:text-terminal-cyan hover:border-terminal-cyan font-mono text-xs font-semibold transition-colors"
              >
                <FaLinkedin aria-hidden="true" size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </GlassCard>
        </div>

        {/* Right column: Web3Forms fetch() form */}
        <GlassCard className="w-full min-w-0 lg:col-span-7 p-6 sm:p-8">
          <h3 className="font-mono text-xl font-bold text-white flex items-center gap-2.5">
            <FaPaperPlane aria-hidden="true" className="text-terminal-green" />
            <span>Drop me a line</span>
          </h3>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {/* Honeypot field */}
            <input
              type="checkbox"
              name="botcheck"
              checked={formData.botcheck}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block font-mono text-xs text-gray-300 mb-1.5">
                  Name <span className="text-terminal-green">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full px-4 py-3 rounded-xl border border-terminal-green/25 bg-[#04070a] text-gray-100 placeholder-gray-500 font-sans text-sm focus:border-terminal-green focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1.5 font-mono text-xs text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block font-mono text-xs text-gray-300 mb-1.5">
                  Email <span className="text-terminal-green">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full px-4 py-3 rounded-xl border border-terminal-green/25 bg-[#04070a] text-gray-100 placeholder-gray-500 font-sans text-sm focus:border-terminal-green focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 font-mono text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block font-mono text-xs text-gray-300 mb-1.5">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Role, project collaboration, or inquiry"
                className="w-full px-4 py-3 rounded-xl border border-terminal-green/25 bg-[#04070a] text-gray-100 placeholder-gray-500 font-sans text-sm focus:border-terminal-green focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block font-mono text-xs text-gray-300 mb-1.5">
                Message <span className="text-terminal-green">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell me about the opportunity or what you'd like to build..."
                aria-invalid={Boolean(errors.message)}
                className="w-full px-4 py-3 rounded-xl border border-terminal-green/25 bg-[#04070a] text-gray-100 placeholder-gray-500 font-sans text-sm focus:border-terminal-green focus:outline-none resize-y"
              />
              {errors.message && (
                <p className="mt-1.5 font-mono text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full py-3.5 px-6 rounded-xl bg-terminal-green text-terminal-bg font-mono font-bold text-sm hover:shadow-neon-strong disabled:opacity-60 disabled:cursor-not-allowed transition-all inline-flex items-center justify-center gap-2"
            >
              <FaPaperPlane aria-hidden="true" />
              <span>{status === "submitting" ? "Transmitting..." : "Send Message"}</span>
            </button>

            <div aria-live="polite" className="min-h-[1.5rem]">
              {status === "success" && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-terminal-green/10 border border-terminal-green/40 text-terminal-green font-mono text-xs">
                  <FaCheckCircle aria-hidden="true" className="mt-0.5 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}
              {status === "error" && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-300 font-mono text-xs">
                  <FaExclamationTriangle aria-hidden="true" className="mt-0.5 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}
            </div>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}
