import React from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-forest text-cream px-6 md:px-12 pt-16 pb-8 mt-32">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="font-cormorant text-3xl mb-2 text-cream">Flower of the Forest</h3>
            <p className="font-cormorant text-lg mb-6 text-cream/70 italic">Fleur de la Forêt</p>
            <p className="text-cream/80 leading-relaxed mb-6">
              Creating beautiful moments with flowers since 2018. Each arrangement tells a unique
              story of love, celebration, and life's special moments.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full border border-cream/30 flex items-center justify-center cursor-pointer hover:bg-sage hover:border-sage transition-all duration-300 hover:-translate-y-1">
                <Instagram size={18} />
              </div>
              <div className="w-10 h-10 rounded-full border border-cream/30 flex items-center justify-center cursor-pointer hover:bg-sage hover:border-sage transition-all duration-300 hover:-translate-y-1">
                <Facebook size={18} />
              </div>
              <div className="w-10 h-10 rounded-full border border-cream/30 flex items-center justify-center cursor-pointer hover:bg-sage hover:border-sage transition-all duration-300 hover:-translate-y-1">
                <Twitter size={18} />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-cormorant text-2xl mb-6 text-cream">Quick Links</h3>
            <ul className="space-y-3">
              {['About Us', 'Services', 'Gallery', 'Blog', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-cream/80 hover:text-blush transition-colors duration-300 block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-cormorant text-2xl mb-6 text-cream">Services</h3>
            <ul className="space-y-3">
              {[
                'Wedding Flowers',
                'Event Decoration',
                'Custom Bouquets',
                'Garden Care',
                'Workshops',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#"
                    className="text-cream/80 hover:text-blush transition-colors duration-300 block"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-cormorant text-2xl mb-6 text-cream">Contact</h3>
            <div className="space-y-3 text-cream/80 leading-relaxed">
              <p>
                123 Blossom Street
                <br />
                Garden District, CA 90210
              </p>
              <p>Phone: +1 (555) 123-4567</p>
              <p>Email: hello@floweroftheforest.com</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-cream/20 text-center text-cream/60">
          <p>© 2026 Flower of the Forest / Fleur de la Forêt. All rights reserved. Crafted with love and flowers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;