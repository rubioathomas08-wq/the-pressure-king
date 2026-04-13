export default function Footer() {
  return (
    <footer className="bg-dark-card border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-display font-bold text-xl text-off-white mb-3">
              The Pressure<span className="text-primary"> King</span>
            </h3>
            <p className="text-gray-text text-sm leading-relaxed">
              Professional pressure washing for homes and businesses across
              Murfreesboro, TN and the surrounding areas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-off-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-text hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-off-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-2 text-sm text-gray-text">
              <li>
                <a
                  href="tel:+16155169933"
                  className="hover:text-primary transition-colors"
                >
                  (615) 516-9933
                </a>
              </li>
              <li>Murfreesboro, TN</li>
              <li>Mon – Sat: 9:00 AM – 5:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-6 text-center">
          <p className="text-gray-text text-xs">
            &copy; {new Date().getFullYear()} The Pressure King. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
