"use client";

import { useState } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";

const serviceOptions = [
  "House Washing",
  "Driveway & Concrete",
  "Deck & Fence Cleaning",
  "Roof Washing",
  "Commercial Pressure Washing",
  "Other / Not Sure",
];

export default function ContactContent() {
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", business: "", phone: "", email: "", service: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <main className="pt-20">
      <SectionWrapper>
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl mb-4">
            Get a <span className="text-primary">Free Quote</span>
          </h1>
          <p className="text-gray-text text-base md:text-lg">
            Tell us what you need and we&rsquo;ll get back to you fast — usually
            within the hour. No obligations, no pressure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                  Your Name <span className="text-primary">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-dark-card border border-white/10 rounded-lg px-4 py-3 text-sm text-off-white placeholder-gray-text/50 focus:outline-none focus:border-primary transition-colors"
                  placeholder="John Smith"
                />
              </div>

              <div>
                <label htmlFor="business" className="block text-sm font-medium mb-1.5">
                  Business Name <span className="text-gray-text text-xs">(optional)</span>
                </label>
                <input
                  id="business"
                  name="business"
                  type="text"
                  value={formData.business}
                  onChange={handleChange}
                  className="w-full bg-dark-card border border-white/10 rounded-lg px-4 py-3 text-sm text-off-white placeholder-gray-text/50 focus:outline-none focus:border-primary transition-colors"
                  placeholder="Your business name"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-1.5">
                    Phone Number <span className="text-primary">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-dark-card border border-white/10 rounded-lg px-4 py-3 text-sm text-off-white placeholder-gray-text/50 focus:outline-none focus:border-primary transition-colors"
                    placeholder="(615) 555-0123"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                    Email <span className="text-primary">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-dark-card border border-white/10 rounded-lg px-4 py-3 text-sm text-off-white placeholder-gray-text/50 focus:outline-none focus:border-primary transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium mb-1.5">
                  What do you need done?
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full bg-dark-card border border-white/10 rounded-lg px-4 py-3 text-sm text-off-white focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="">Select a service...</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-1.5">
                  Tell us more about the job
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-dark-card border border-white/10 rounded-lg px-4 py-3 text-sm text-off-white placeholder-gray-text/50 focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="What needs cleaning? Any specific areas or concerns?"
                />
              </div>

              <Button type="submit" className="w-full sm:w-auto">
                {status === "sending" ? "Sending..." : "Send My Quote Request"}
              </Button>

              {status === "success" && (
                <p className="text-green-400 text-sm mt-2">
                  Got it! We&rsquo;ll be in touch shortly.
                </p>
              )}
              {status === "error" && (
                <p className="text-red-400 text-sm mt-2">
                  Something went wrong. Please call us at (615) 516-9933 instead.
                </p>
              )}
            </form>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-dark-card border border-white/5 rounded-xl p-6">
              <h3 className="font-display font-semibold text-lg mb-4">
                Contact Info
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  <div>
                    <p className="text-sm text-gray-text">Phone</p>
                    <a
                      href="tel:+16155169933"
                      className="text-off-white hover:text-primary transition-colors font-medium"
                    >
                      (615) 516-9933
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  <div>
                    <p className="text-sm text-gray-text">Location</p>
                    <p className="text-off-white font-medium">Murfreesboro, TN</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="text-sm text-gray-text">Hours</p>
                    <p className="text-off-white font-medium">Mon – Sat: 9 AM – 5 PM</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
              <h3 className="font-display font-semibold text-base mb-2">
                No-Risk Guarantee
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">
                Getting a quote is 100% free with zero obligation. We&rsquo;ll
                give you an honest price and let you decide on your own time. No
                pushy sales calls, no follow-up spam.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
