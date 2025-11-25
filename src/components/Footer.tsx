import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-luxury-charcoal text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">
              Oasis <span className="text-luxury-gold">Luxury</span>
            </h3>
            <p className="text-white/70 mb-6">
              Your gateway to exclusive off-plan properties in Dubai.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white/70 hover:text-luxury-gold transition-luxury">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-white/70 hover:text-luxury-gold transition-luxury">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-white/70 hover:text-luxury-gold transition-luxury">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-white/70 hover:text-luxury-gold transition-luxury">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-white/70 hover:text-luxury-gold transition-luxury">
                  Off-Plan Projects
                </Link>
              </li>
              <li>
                <Link to="/developers" className="text-white/70 hover:text-luxury-gold transition-luxury">
                  Developers
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/70 hover:text-luxury-gold transition-luxury">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 text-white/70">
                <Phone size={16} />
                <span>+971 XX XXX XXXX</span>
              </li>
              <li className="flex items-center space-x-3 text-white/70">
                <Mail size={16} />
                <span>info@oasisluxury.ae</span>
              </li>
              <li className="flex items-center space-x-3 text-white/70">
                <MapPin size={16} />
                <span>Dubai, UAE</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Stay Updated</h4>
            <p className="text-white/70 mb-4">
              Subscribe to receive exclusive property updates
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-l focus:outline-none focus:border-luxury-gold"
              />
              <button className="px-4 py-2 bg-luxury-gold hover:bg-luxury-gold/90 transition-luxury rounded-r">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/50 text-sm">
          <p>&copy; {new Date().getFullYear()} Oasis Luxury. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
