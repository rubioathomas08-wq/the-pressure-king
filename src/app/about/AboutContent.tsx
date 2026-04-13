"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";

const values = [
  {
    title: "Show Up on Time",
    description:
      "When we say 9 AM, we mean 9 AM. Your time matters and we respect that.",
    icon: (
      <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Do the Job Right",
    description:
      "No cutting corners. We use professional equipment and proven techniques to deliver results that speak for themselves.",
    icon: (
      <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
  },
  {
    title: "Honest Pricing",
    description:
      "We quote what it costs. No bait-and-switch, no surprise add-ons, no pressure to upsell. What we quote is what you pay.",
    icon: (
      <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
  },
  {
    title: "Treat Your Property Like Ours",
    description:
      "We protect your landscaping, move furniture carefully, and leave your property cleaner than we found it.",
    icon: (
      <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
];

export default function AboutContent() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <SectionWrapper>
        <div className="max-w-3xl">
          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl mb-4">
            About <span className="text-primary">The Pressure King</span>
          </h1>
          <p className="text-gray-text text-base md:text-lg leading-relaxed">
            We&rsquo;re a locally owned pressure washing company serving
            Murfreesboro, TN and the surrounding areas. Our mission is simple:
            make your property look its best with honest work, fair prices, and
            results you can see from the street.
          </p>
        </div>
      </SectionWrapper>

      {/* Story */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-4">
              Built on <span className="text-primary">Hard Work</span>
            </h2>
            <div className="space-y-4 text-gray-text text-sm leading-relaxed">
              <p>
                The Pressure King started with a simple idea: do great work,
                treat people right, and the business will follow. That approach
                has earned us 59 five-star reviews and a reputation as one of
                the most reliable pressure washing crews in Middle Tennessee.
              </p>
              <p>
                Every job gets our full attention — whether it&rsquo;s a
                single driveway or an entire commercial property. Our team
                shows up on time, communicates clearly, and doesn&rsquo;t
                leave until the job is done right.
              </p>
              <p>
                We&rsquo;re not a franchise. We&rsquo;re not a big corporate
                operation. We&rsquo;re your neighbors, and we take pride in
                keeping Murfreesboro looking clean.
              </p>
            </div>
          </div>

          {/* Photo placeholder */}
          <div className="bg-dark-card border border-white/5 rounded-2xl aspect-[4/3] flex items-center justify-center">
            <div className="text-center px-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                </svg>
              </div>
              <p className="text-gray-text text-sm">The Pressure King crew at work</p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Values */}
      <SectionWrapper>
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-3">
            Why People <span className="text-primary">Choose Us</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-dark-card border border-white/5 rounded-xl p-6"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                {value.icon}
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">
                {value.title}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Stats */}
      <SectionWrapper>
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "59+", label: "5-Star Reviews" },
              { num: "5.0", label: "Google Rating" },
              { num: "100%", label: "Satisfaction" },
              { num: "Local", label: "Murfreesboro, TN" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display font-bold text-3xl md:text-4xl text-primary mb-1">
                  {stat.num}
                </div>
                <div className="text-gray-text text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <div className="text-center">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-4">
            Ready to <span className="text-primary">Work Together</span>?
          </h2>
          <p className="text-gray-text max-w-lg mx-auto mb-8">
            We&rsquo;d love to help you out. Reach out for a free quote — no
            obligations, no pressure.
          </p>
          <Button href="/contact">Get a Free Quote</Button>
        </div>
      </SectionWrapper>
    </main>
  );
}
