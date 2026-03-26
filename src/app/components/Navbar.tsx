import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isLanding = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initialize state immediately
    setScrolled(window.scrollY > 60);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const solid = !isLanding || scrolled;
  const textColor = solid ? '#2B2B2B' : 'white';
  const activeColor = solid ? '#A98467' : '#F5C882';

  const links = [
    { label: 'Home', href: '/' },
    { label: 'Units', href: '/units' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) =>
    href === '/' ? location.pathname === '/' : location.pathname.startsWith(href);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
      style={{
        background: solid ? 'rgba(245,241,235,0.97)' : 'transparent',
        boxShadow: solid ? '0 1px 24px rgba(0,0,0,0.08)' : 'none',
        backdropFilter: solid ? 'blur(14px)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: textColor,
            fontSize: '1.5rem',
            fontWeight: 600,
            letterSpacing: '0.01em',
            transition: 'color 0.3s',
          }}
        >
          Hawi Homes
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              style={{
                color: isActive(link.href) ? activeColor : textColor,
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
                fontWeight: 400,
                transition: 'color 0.3s',
              }}
              className="hover:opacity-75 transition-opacity"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://wa.me/254712345678?text=Hi%20Hawi%20Homes%2C%20I%27d%20like%20to%20book%20a%20unit"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-full text-sm text-white transition-all hover:opacity-90 active:scale-95"
            style={{
              background: '#A98467',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
            }}
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden transition-colors p-1"
          style={{ color: textColor }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? '400px' : '0',
          background: 'rgba(245,241,235,0.98)',
          backdropFilter: 'blur(14px)',
          borderTop: menuOpen ? '1px solid rgba(169,132,103,0.15)' : 'none',
        }}
      >
        <div className="px-6 py-5 flex flex-col gap-5">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              style={{
                color: isActive(link.href) ? '#A98467' : '#2B2B2B',
                fontFamily: "'Inter', sans-serif",
                fontSize: '1rem',
              }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://wa.me/254712345678?text=Hi%20Hawi%20Homes%2C%20I%27d%20like%20to%20book%20a%20unit"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-full text-sm text-white text-center mt-1"
            style={{ background: '#A98467', fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            onClick={() => setMenuOpen(false)}
          >
            Book Now via WhatsApp
          </a>
        </div>
      </div>
    </nav>
  );
}
