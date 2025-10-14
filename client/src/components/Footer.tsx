import { Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#0a1628] to-[#050a14] text-white py-12 border-t border-primary/20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-3 bg-gradient-to-r from-white to-primary bg-clip-text text-transparent">
              Techethix
            </h3>
            <p className="text-white/70 text-sm">
              Technology with Ethics
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-primary transition-colors text-sm"
                    data-testid={`link-footer-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Slogan */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Our Mission</h4>
            <p className="text-white/70 text-sm leading-relaxed">
              Building smarter digital futures by combining cutting-edge technology with unwavering ethical principles.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © {currentYear} Techethix. All rights reserved.
            </p>
            <p className="text-white/60 text-sm flex items-center gap-2">
              Made with <Heart className="w-4 h-4 text-primary fill-primary" /> for small businesses
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
