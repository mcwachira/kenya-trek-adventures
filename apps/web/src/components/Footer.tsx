import { MapPin, Phone, MessageCircle } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  const quickLinks = [
    { name: "Mount Kenya Expeditions", href: "/mount-kenya" },
    { name: "Safari Tours", href: "/safaris" },
    { name: "Day Trips", href: "/day-trips" },
    { name: "Custom Adventures", href: "/contact" },
  ];

  const destinations = [
    "Mount Kenya National Park",
    "Maasai Mara Reserve",
    "Amboseli National Park",
    "Tsavo National Parks",
    "Hell's Gate National Park",
    "Lake Nakuru National Park",
  ];

  return (
    <footer className="bg-brand-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold gradient-text-teal">
              Kenya Trek Adventures
            </h3>
            <p className="text-white/65 leading-relaxed">
              Your trusted partner for authentic Kenyan adventures. From Mount
              Kenya&apos;s peaks to the savannas of Maasai Mara, we create
              unforgettable experiences.
            </p>
            <div className="flex space-x-4">
              <div className="w-9 h-9 bg-brand-navy-mid hover:bg-brand-teal rounded-full flex items-center justify-center transition-colors">
                <span className="text-white font-bold text-xs">FB</span>
              </div>
              <div className="w-9 h-9 bg-brand-navy-mid hover:bg-brand-teal rounded-full flex items-center justify-center transition-colors">
                <span className="text-white font-bold text-xs">IG</span>
              </div>
              <div className="w-9 h-9 bg-brand-navy-mid hover:bg-brand-teal rounded-full flex items-center justify-center transition-colors">
                <span className="text-white font-bold text-xs">TW</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-brand-orange font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-white/65 hover:text-brand-teal text-sm transition-colors duration-200 leading-8"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-brand-orange font-semibold text-sm uppercase tracking-wider mb-4">
              Popular Destinations
            </h4>
            <ul className="space-y-2">
              {destinations.map((destination, index) => (
                <li key={index} className="text-white/65 text-sm">
                  {destination}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-brand-orange font-semibold text-sm uppercase tracking-wider mb-4">
              Contact Us
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-brand-teal" />
                <span className="text-white/70 text-sm">
                  Nairobi, Kenya
                  <br />
                  P.O. Box 12345
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-brand-teal" />
                <span className="text-white/70 text-sm">+254 xxx xxx xxx</span>
              </div>
              <div className="flex items-center space-x-3">
                <MessageCircle size={18} className="text-brand-teal" />
                <span className="text-white/70 text-sm">
                  info@kenyatrekadventures.com
                </span>
              </div>
            </div>

            <div className="mt-6 bg-brand-navy-mid border border-brand-teal/25 rounded-[--radius] p-4">
              <h5 className="text-brand-teal font-semibold text-sm mb-2">
                WhatsApp Booking
              </h5>
              <p className="text-white/60 text-xs mb-3">
                Quick inquiries and instant support
              </p>
                <Link href="https://wa.me/0721876253" target="_blank">


              <button className="bg-brand-orange hover:bg-brand-orange-dark text-white btn-orange-glow px-4 py-2 rounded-[--radius] text-sm font-semibold transition-colors duration-200">
                Chat on WhatsApp
              </button>
                </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/45 text-xs">
              © 2024 Kenya Trek Adventures. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a
                href="#"
                className="text-white/45 hover:text-brand-teal text-xs transition-colors duration-200"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-white/45 hover:text-brand-teal text-xs transition-colors duration-200"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-white/45 hover:text-brand-teal text-xs transition-colors duration-200"
              >
                Cancellation Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
