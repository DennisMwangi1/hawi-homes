import { Link } from 'react-router';
import { Phone, MessageCircle, Instagram, Facebook, Mail, MapPin } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/254712345678?text=Hi%20Hawi%20Homes%2C%20I%27d%20like%20to%20book%20a%20unit';

export function Footer() {
  return (
    <footer style={{ background: '#2B2B2B', color: '#F5F1EB', fontFamily: "'Inter', sans-serif" }}>
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3
              style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.75rem', color: '#F5F1EB', fontWeight: 600 }}
              className="mb-3"
            >
              Hawi Homes
            </h3>
            <p
              className="text-sm mb-6 max-w-xs"
              style={{ color: 'rgba(245,241,235,0.65)', lineHeight: '1.75' }}
            >
              Comfortable, affordable short-stay apartments in Eldoret's most convenient neighborhoods.
              Your home away from home.
            </p>
            <div className="flex items-center gap-3">
              {[
                { href: 'https://instagram.com', icon: <Instagram size={17} />, label: 'Instagram' },
                { href: 'https://facebook.com', icon: <Facebook size={17} />, label: 'Facebook' },
                { href: WHATSAPP_URL, icon: <MessageCircle size={17} />, label: 'WhatsApp' },
              ].map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-full transition-colors"
                  style={{
                    border: '1px solid rgba(169,132,103,0.35)',
                    color: '#A98467',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(169,132,103,0.15)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{ fontFamily: "'Playfair Display', serif", color: '#A98467', fontSize: '1rem' }}
              className="mb-5"
            >
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'Our Units', href: '/units' },
                { label: 'About Us', href: '/about' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm transition-colors"
                    style={{ color: 'rgba(245,241,235,0.6)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#A98467')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,241,235,0.6)')}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              style={{ fontFamily: "'Playfair Display', serif", color: '#A98467', fontSize: '1rem' }}
              className="mb-5"
            >
              Get In Touch
            </h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="tel:+254712345678"
                  className="flex items-center gap-3 text-sm transition-colors"
                  style={{ color: 'rgba(245,241,235,0.6)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#A98467')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,241,235,0.6)')}
                >
                  <Phone size={14} />
                  +254 712 345 678
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm transition-colors"
                  style={{ color: 'rgba(245,241,235,0.6)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#A98467')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,241,235,0.6)')}
                >
                  <MessageCircle size={14} />
                  WhatsApp Us
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@hawihomes.co.ke"
                  className="flex items-center gap-3 text-sm transition-colors"
                  style={{ color: 'rgba(245,241,235,0.6)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#A98467')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,241,235,0.6)')}
                >
                  <Mail size={14} />
                  hello@hawihomes.co.ke
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm" style={{ color: 'rgba(245,241,235,0.6)' }}>
                <MapPin size={14} />
                Eldoret, Kenya
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ borderTop: '1px solid rgba(245,241,235,0.08)', color: 'rgba(245,241,235,0.35)' }}
        >
          <span>© {new Date().getFullYear()} Hawi Homes. All rights reserved.</span>
          <span>Eldoret, Kenya</span>
        </div>
      </div>
    </footer>
  );
}
