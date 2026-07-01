import Link from 'next/link';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/skills', label: 'Skills' },
  { href: '/process', label: 'Process' },
  { href: '/industries', label: 'Industries' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-lavender-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-lavender-500 to-sky-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">RB</span>
              </div>
              <span className="font-semibold text-foreground text-lg">
                Rishab Bhardwaj
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Your Digital Growth Partner. Helping businesses build powerful
              websites, improve visibility, and grow digitally.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/rishab-bhardwaj-894141373/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-lavender-50 flex items-center justify-center text-lavender-600 hover:bg-lavender-100 transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="https://github.com/deeptechtitans-png"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-lavender-50 flex items-center justify-center text-lavender-600 hover:bg-lavender-100 transition-colors"
              >
                <Github size={16} />
              </a>
              <a
                href="mailto:deeptechtitans@gmail.com"
                className="w-9 h-9 rounded-lg bg-lavender-50 flex items-center justify-center text-lavender-600 hover:bg-lavender-100 transition-colors"
              >
                <Mail size={16} />
              </a>
              <a
                href="tel:+917986990573"
                className="w-9 h-9 rounded-lg bg-lavender-50 flex items-center justify-center text-lavender-600 hover:bg-lavender-100 transition-colors"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-lavender-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Get in Touch</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:deeptechtitans@gmail.com"
                  className="text-sm text-muted-foreground hover:text-lavender-600 transition-colors flex items-center gap-2"
                >
                  <Mail size={14} />
                  deeptechtitans@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+917986990573"
                  className="text-sm text-muted-foreground hover:text-lavender-600 transition-colors flex items-center gap-2"
                >
                  <Phone size={14} />
                  +91 7986990573
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919557213704"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-lavender-600 transition-colors"
                >
                  WhatsApp: +91 9557213704
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-lavender-100/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Rishab Bhardwaj. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Your Digital Growth Partner
          </p>
        </div>
      </div>
    </footer>
  );
}
