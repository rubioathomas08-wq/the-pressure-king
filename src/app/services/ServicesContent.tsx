"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";

const services = [
  {
    title: "House Washing",
    price: "Starting at $200",
    description:
      "We use a gentle soft wash technique to clean your home's exterior without damaging siding, paint, or trim. Removes dirt, mildew, algae, and cobwebs so your house looks like it just got a fresh coat of paint.",
    includes: [
      "Full exterior soft wash",
      "All siding types (vinyl, brick, stucco, wood)",
      "Window frame and trim cleaning",
      "Mildew and algae removal",
    ],
  },
  {
    title: "Driveway & Concrete Cleaning",
    price: "Starting at $150",
    description:
      "Oil stains, tire marks, and years of built-up grime are no match for us. We restore driveways, sidewalks, patios, garage floors, and parking areas back to their original look.",
    includes: [
      "Surface cleaning with commercial equipment",
      "Oil and stain treatment",
      "Sidewalks and walkways",
      "Patio and pool deck cleaning",
    ],
  },
  {
    title: "Deck & Fence Cleaning",
    price: "Starting at $175",
    description:
      "Bring your outdoor living spaces back to life. We safely clean wood, composite, and vinyl decks and fences — removing green algae, weathering stains, and built-up dirt.",
    includes: [
      "Wood, composite, and vinyl surfaces",
      "Algae and mold removal",
      "Gentle cleaning to prevent damage",
      "Post-cleaning inspection",
    ],
  },
  {
    title: "Roof Washing",
    price: "Starting at $300",
    description:
      "Those dark streaks on your roof are caused by algae — and they're making your home look older than it is. Our soft wash process kills algae at the root and removes ugly stains without high pressure.",
    includes: [
      "Low-pressure soft wash (no shingle damage)",
      "Algae and moss elimination",
      "Black streak removal",
      "Safe for all roof types",
    ],
  },
  {
    title: "Commercial Pressure Washing",
    price: "Custom Quote",
    description:
      "Keep your business looking professional. We work with storefronts, restaurants, office buildings, apartment complexes, and HOAs. Flexible scheduling available including evenings and weekends.",
    includes: [
      "Storefronts and building exteriors",
      "Parking lots and garages",
      "Dumpster pads and loading docks",
      "Scheduled maintenance plans available",
    ],
  },
];

const faqs = [
  {
    q: "How long does a typical job take?",
    a: "Most residential jobs take 2-4 hours depending on the size and scope. We'll give you an estimated timeline when we quote the job.",
  },
  {
    q: "Will pressure washing damage my property?",
    a: "No. We use the right pressure level for every surface. For delicate areas like roofs and siding, we use a soft wash technique — low pressure with specialized cleaning solutions that do the heavy lifting.",
  },
  {
    q: "Do I need to be home?",
    a: "Not necessarily. As long as we can access water and the areas we're cleaning, we can get the job done while you're out. We'll send you before and after photos when we're finished.",
  },
  {
    q: "How often should I get my property washed?",
    a: "For most homes, once a year keeps things looking great. Driveways and high-traffic areas might benefit from cleaning every 6-12 months. We'll let you know what makes sense for your property.",
  },
  {
    q: "Do you serve areas outside Murfreesboro?",
    a: "Yes! We serve Murfreesboro and the surrounding areas including Smyrna, La Vergne, Eagleville, and more. Just give us a call and we'll let you know if we cover your area.",
  },
];

export default function ServicesContent() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <SectionWrapper>
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl mb-4">
            Our <span className="text-primary">Services</span>
          </h1>
          <p className="text-gray-text text-base md:text-lg">
            Whether it&rsquo;s your home, driveway, deck, or business — we have
            the right solution to make it look like new. Fair pricing, professional
            results, every time.
          </p>
        </div>
      </SectionWrapper>

      {/* Service Cards */}
      <SectionWrapper>
        <div className="space-y-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-dark-card border border-white/5 rounded-xl p-6 md:p-8 hover:border-primary/20 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <h2 className="font-display font-bold text-xl md:text-2xl mb-1">
                    {service.title}
                  </h2>
                  <span className="text-primary font-semibold text-sm">
                    {service.price}
                  </span>
                </div>
                <Button href="/contact" className="text-sm shrink-0">
                  Get a Quote
                </Button>
              </div>

              <p className="text-gray-text text-sm leading-relaxed mb-4">
                {service.description}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-off-white/80">
                    <svg className="w-4 h-4 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* FAQ */}
      <SectionWrapper>
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-3">
            Common <span className="text-primary">Questions</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="bg-dark-card border border-white/5 rounded-xl p-6"
            >
              <h3 className="font-display font-semibold text-base mb-2">
                {faq.q}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <div className="text-center">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-4">
            Let&rsquo;s Get Your Property{" "}
            <span className="text-primary">Looking New</span>
          </h2>
          <p className="text-gray-text max-w-lg mx-auto mb-8">
            Free quotes, fast turnaround, and results you can see from the street.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact">Request a Free Quote</Button>
            <Button href="tel:+16155169933" variant="secondary">
              Call (615) 516-9933
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
