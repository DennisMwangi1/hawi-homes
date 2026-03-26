import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Wifi, MapPin, DollarSign, Calendar, Star, ArrowRight } from 'lucide-react';
import { units } from '../data/units';
import { UnitCard } from '../components/UnitCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1658893136904-63914a6b372c?auto=format&fit=crop&w=1920&q=80';

const WHATSAPP_URL =
  'https://wa.me/254712345678?text=Hi%20Hawi%20Homes%2C%20I%27d%20like%20to%20book%20a%20unit';

const features = [
  {
    icon: <Wifi size={26} />,
    title: 'Fully Furnished',
    description:
      'Every unit comes fully equipped with quality furniture, appliances, and all the essentials you need.',
  },
  {
    icon: <MapPin size={26} />,
    title: 'Prime Locations',
    description:
      "Strategically located in Eldoret's most convenient neighborhoods — close to everything you need.",
  },
  {
    icon: <DollarSign size={26} />,
    title: 'Affordable Pricing',
    description:
      'Premium comfort at prices that make sense. No hidden fees, no surprises.',
  },
  {
    icon: <Calendar size={26} />,
    title: 'Flexible Booking',
    description:
      'Daily, weekly, or monthly stays available. Book instantly via WhatsApp.',
  },
];

const testimonials = [
  {
    name: 'Sarah M.',
    location: 'Pioneer',
    rating: 5,
    text: 'Hawi Homes made my Eldoret stay absolutely memorable. The apartment was spotless, well-furnished, and felt like home from day one.',
    initials: 'SM',
  },
  {
    name: 'James K.',
    location: 'Elgon View',
    rating: 5,
    text: "The 1-bedroom was exactly as described — cozy, modern, and in a great location. I've stayed twice and will definitely be back!",
    initials: 'JK',
  },
  {
    name: 'Amina O.',
    location: 'Maili Nne',
    rating: 5,
    text: 'I love how responsive the Hawi Homes team is. Booking via WhatsApp was so easy and the unit exceeded my expectations.',
    initials: 'AO',
  },
];

const featuredUnits = units.filter((u) => u.featured);

export function Landing() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* ── Hero ── */}
      <section className="relative flex items-center justify-center" style={{ height: '100vh', minHeight: '620px' }}>
        <ImageWithFallback
          src={HERO_IMAGE}
          alt="Hawi Homes – cozy apartment interior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(160deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.6) 100%)' }}
        />

        {/* Hero content */}
        <div className="relative z-10 text-center text-white px-6 max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xs uppercase tracking-[0.22em] mb-5"
            style={{ color: '#D4B896' }}
          >
            Eldoret's Finest Short Stays
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2.6rem, 6vw, 4.5rem)',
              lineHeight: '1.12',
              fontWeight: 600,
              color: '#FFFFFF',
            }}
          >
            Feel at Home<br />with Hawi Homes
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-5 text-base md:text-lg"
            style={{ color: 'rgba(255,255,255,0.8)' }}
          >
            Comfortable, affordable stays designed for you
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
          >
            <Link
              to="/units"
              className="px-8 py-3.5 rounded-full text-white text-sm transition-all hover:opacity-90 active:scale-95"
              style={{ background: '#A98467', minWidth: '150px', textAlign: 'center', fontWeight: 500 }}
            >
              View Units
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full text-sm text-white transition-all active:scale-95"
              style={{
                border: '1.5px solid rgba(255,255,255,0.6)',
                minWidth: '150px',
                textAlign: 'center',
                fontWeight: 400,
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.12)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
              }}
            >
              Book Now
            </a>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        >
          <span className="text-xs tracking-[0.18em] uppercase" style={{ color: 'rgba(255,255,255,0.4)' }}>
            Scroll
          </span>
          <motion.div
            className="w-px h-10"
            style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.45), transparent)' }}
            animate={{ scaleY: [1, 0.6, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </motion.div>
      </section>

      {/* ── Features ── */}
      <section style={{ background: '#F5F1EB' }} className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-xs uppercase tracking-[0.18em] mb-3" style={{ color: '#A98467' }}>
              Why Choose Us
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.8rem, 4vw, 2.75rem)',
                color: '#2B2B2B',
                fontWeight: 600,
              }}
            >
              Everything You Need,<br />Nothing You Don't
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-2xl transition-shadow duration-300 hover:shadow-lg"
                style={{ background: '#FFFFFF', boxShadow: '0 2px 18px rgba(0,0,0,0.055)' }}
              >
                <div className="mb-5" style={{ color: '#A98467' }}>
                  {feature.icon}
                </div>
                <h3
                  style={{ fontFamily: "'Playfair Display', serif", color: '#2B2B2B', fontSize: '1.05rem', fontWeight: 600 }}
                  className="mb-3"
                >
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#6B7280' }}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Units ── */}
      <section style={{ background: '#FDFBF8' }} className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.18em] mb-3" style={{ color: '#A98467' }}>
                Our Spaces
              </p>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(1.8rem, 4vw, 2.75rem)',
                  color: '#2B2B2B',
                  fontWeight: 600,
                }}
              >
                Featured Units
              </h2>
            </div>
            <Link
              to="/units"
              className="flex items-center gap-2 text-sm transition-all hover:gap-3"
              style={{ color: '#A98467', fontWeight: 500 }}
            >
              View all units <ArrowRight size={15} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredUnits.map((unit, i) => (
              <motion.div
                key={unit.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <UnitCard unit={unit} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section style={{ background: '#F5F1EB' }} className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-xs uppercase tracking-[0.18em] mb-3" style={{ color: '#A98467' }}>
              Guest Stories
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.8rem, 4vw, 2.75rem)',
                color: '#2B2B2B',
                fontWeight: 600,
              }}
            >
              What Our Guests Say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-2xl"
                style={{ background: '#FFFFFF', boxShadow: '0 2px 18px rgba(0,0,0,0.055)' }}
              >
                <div className="flex items-center gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} fill="#A98467" color="#A98467" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-7" style={{ color: '#4B5563' }}>
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs shrink-0"
                    style={{ background: '#A98467', fontWeight: 600 }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm" style={{ color: '#2B2B2B', fontWeight: 500 }}>
                      {t.name}
                    </p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>
                      {t.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-24 px-6" style={{ background: '#6B705C' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
              color: '#F5F1EB',
              fontWeight: 600,
            }}
            className="mb-4"
          >
            Ready to Find Your Perfect Stay?
          </h2>
          <p className="text-sm mb-10" style={{ color: 'rgba(245,241,235,0.7)' }}>
            Browse our available units or reach out directly via WhatsApp for instant booking.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/units"
              className="px-8 py-3.5 rounded-full text-white text-sm transition-all hover:opacity-90 active:scale-95"
              style={{ background: '#A98467', minWidth: '150px', textAlign: 'center', fontWeight: 500 }}
            >
              View Units
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full text-sm transition-all active:scale-95"
              style={{
                border: '1.5px solid rgba(245,241,235,0.45)',
                color: '#F5F1EB',
                minWidth: '150px',
                textAlign: 'center',
                fontWeight: 400,
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'transparent')}
            >
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
