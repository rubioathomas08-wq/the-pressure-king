"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";

const services = [
  {
    title: "House Washing",
    description:
      "Remove years of dirt, mildew, and grime from your siding. We use low-pressure soft washing to protect your home while making it look brand new.",
    icon: (
      <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    title: "Driveway & Concrete",
    description:
      "Oil stains, tire marks, and built-up grime disappear fast. We restore driveways, sidewalks, patios, and parking areas to their original clean.",
    icon: (
      <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
  },
  {
    title: "Deck & Fence Cleaning",
    description:
      "Bring your outdoor spaces back to life. We safely clean wood, composite, and vinyl surfaces without causing damage.",
    icon: (
      <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
  },
  {
    title: "Roof Washing",
    description:
      "Dark streaks and algae stains on your roof? Our soft wash method removes them safely — no high pressure that could damage your shingles.",
    icon: (
      <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3L2.25 12h3v9h5.25v-6h3v6h5.25v-9h3L12 3z" />
      </svg>
    ),
  },
];

const steps = [
  {
    num: "01",
    title: "Request a Free Quote",
    description: "Call us or fill out our contact form. We'll get back to you fast — usually within the hour.",
  },
  {
    num: "02",
    title: "We Assess the Job",
    description: "We'll look at photos or visit your property to understand exactly what you need and give you a fair price.",
  },
  {
    num: "03",
    title: "We Get It Done",
    description: "Our crew shows up on time, gets the job done right, and leaves your property looking brand new.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-dark-bg to-primary/10" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6">
              <span className="text-primary text-sm font-semibold">&#9733; 5.0 Rated</span>
              <span className="text-gray-text text-sm">&#8226; 59+ Reviews</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-tight mb-6">
              Murfreesboro&rsquo;s Top-Rated{" "}
              <span className="text-primary">Pressure Washing</span> Pros
            </h1>

            <p className="text-gray-text text-base md:text-lg leading-relaxed mb-8 max-w-xl">
              From grimy driveways to algae-covered siding — we make your property
              look brand new. Professional results, fair prices, and a crew you
              can actually count on.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/contact">Get a Free Quote</Button>
              <Button href="/services" variant="secondary">
                View Our Services
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <SectionWrapper>
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-3">
            What We <span className="text-primary">Do</span>
          </h2>
          <p className="text-gray-text max-w-xl mx-auto">
            We handle everything from house exteriors to commercial properties.
            If it&rsquo;s dirty, we clean it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <motion.div
              key={service.title}
              whileHover={{ y: -4 }}
              className="bg-dark-card border border-white/5 rounded-xl p-6 transition-all hover:border-primary/20"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                {service.icon}
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">
                {service.title}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button href="/services" variant="secondary">
            See All Services &amp; Pricing
          </Button>
        </div>
      </SectionWrapper>

      {/* How It Works */}
      <SectionWrapper className="bg-dark-card/50 rounded-2xl border border-white/5">
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-3">
            How It <span className="text-primary">Works</span>
          </h2>
          <p className="text-gray-text max-w-xl mx-auto">
            Getting started is easy. Three simple steps and your property looks
            like new.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.num} className="text-center md:text-left">
              <span className="font-display font-bold text-4xl text-primary/20 block mb-2">
                {step.num}
              </span>
              <h3 className="font-display font-semibold text-lg mb-2">
                {step.title}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Social Proof */}
      <SectionWrapper>
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-8 md:p-12 text-center">
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="text-off-white text-lg md:text-xl font-medium italic mb-4 max-w-2xl mx-auto">
            &ldquo;The technicians Lee and Gavin were prompt and professional.&rdquo;
          </p>
          <p className="text-gray-text text-sm">
            — Verified Google Review &bull; 5.0 stars across 59+ reviews
          </p>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <div className="text-center">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-4">
            Ready for a <span className="text-primary">Cleaner Property</span>?
          </h2>
          <p className="text-gray-text max-w-lg mx-auto mb-8">
            Get a free, no-pressure quote today. We&rsquo;ll tell you exactly what
            it&rsquo;ll cost — no surprises, no hidden fees.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact">Get Your Free Quote</Button>
            <Button href="tel:+16155169933" variant="secondary">
              Call (615) 516-9933
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
