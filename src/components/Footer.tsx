import { Phone, Mail, MapPin, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="bg-royal-dark text-primary-foreground">
      <div className="container-narrow py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <a href="#home" className="flex items-center">
            <img
              src="/logol.png" // or .png / .webp
              alt="Renaissance – Meetings & Special Events"
              className="
                          h-7
                          h-24
                          sm:h-24
                          md:h-24
                          lg:h-24
                          xl:h-28
                          w-auto
                          object-contain
                          transition-all
                          duration-300
                        "
            />
          </a>
            </div>
            <p className="font-body text-sm text-primary-foreground/80 leading-relaxed">
              For over two decades, we've been transforming visions into 
              extraordinary experiences that define industries and create 
              lasting impressions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {["Home", "About Us", "Services", "Why Us", "Blog", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(" ", "-")}`}
                      className="font-body text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">
              Our Services
            </h4>
            <ul className="space-y-3">
              {[
                "Hotel Openings",
                "Mega Conventions",
                "Benefit Galas",
                "Auto Shows",
                "Award Ceremonies",
                "Arena Productions",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="font-body text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span className="font-body text-sm text-primary-foreground/80">
                  350 Fifth Avenue, Suite 4200<br />
                  New York, NY 10118
                </span>
              </li>
              <li>
                <a
                  href="tel:+12125618955"
                  className="flex items-center gap-3 font-body text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                  +1 (212) 561-8955
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@renaissanceevents.com"
                  className="flex items-center gap-3 font-body text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                  info@renaissanceevents.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Renaissance Meetings & Special Events. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 font-body text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
          >
            Back to Top
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
