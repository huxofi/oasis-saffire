import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Off-Plan Projects', path: '/projects' },
    { name: 'Developers', path: '/developers' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHome = location.pathname === '/';
  const useDarkOnHero = isHome && !isScrolled;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-luxury ${
        useDarkOnHero ? 'bg-transparent' : 'bg-background shadow-sm'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            <span
              className={`text-2xl font-serif font-bold transition-luxury ${
                useDarkOnHero ? 'text-white' : 'text-luxury-charcoal'
              }`}
            >
              Oasis <span className="text-luxury-gold">Luxury</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-luxury hover:text-luxury-gold ${
                  location.pathname === link.path
                    ? 'text-luxury-gold'
                    : useDarkOnHero
                      ? 'text-white'
                      : 'text-luxury-charcoal'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="https://wa.me/447353771750"
              target="_blank"
              rel="noreferrer"
            >
              <Button
                variant="default"
                size="sm"
                className="bg-[#25D366] hover:bg-[#1EB25A] text-white flex items-center gap-2"
              >
                <MessageCircle size={16} />
                <span>WhatsApp Us</span>
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden transition-luxury ${
              useDarkOnHero ? 'text-white' : 'text-luxury-charcoal'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 bg-gradient-to-b from-black/80 via-black/80 to-black/60">
            <div className="mt-2 rounded-2xl bg-background/95 shadow-xl border border-border/70 px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center justify-between py-3 text-base font-medium transition-luxury border-b last:border-b-0 ${
                    location.pathname === link.path
                      ? 'text-luxury-gold'
                      : 'text-luxury-charcoal'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>{link.name}</span>
                </Link>
              ))}
              <a
                href="https://wa.me/447353771750"
                target="_blank"
                rel="noreferrer"
                className="block pt-3"
              >
                <Button
                  variant="default"
                  size="sm"
                  className="w-full bg-[#25D366] hover:bg-[#1EB25A] text-white flex items-center justify-center gap-2 rounded-full"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp Us</span>
                </Button>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
