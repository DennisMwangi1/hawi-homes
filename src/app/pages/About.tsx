import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Heart, Shield, Star, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const ELDORET_IMG =
  'https://images.unsplash.com/photo-1741991109886-90e70988f27b?auto=format&fit=crop&w=1200&q=80';

const INTERIOR_IMG =
  'https://images.unsplash.com/photo-1647996091952-6f0937a07840?auto=format&fit=crop&w=900&q=80';

const values = [
  {
    icon: <Heart size={24} />,
    title: 'Comfort First',
    description:
      'We obsess over every detail — from the softness of the sheets to the speed of the WiFi — so you never have to.',
  },
  {
    icon: <Shield size={24} />,
    title: 'Reliability',
    description:
      'What you see is what you get. Every listing is honest, every photo is real, and every promise is kept.',
  },
  {
    icon: <Star size={24} />,
    title: 'Guest Experience',
    description:
      'From your first enquiry to check-out, we\'re here for you. Seamless communication, no drama.',
  },
];

export function About() {
  return (
    <div style={{ background: '#FDFBF8', fontFamily: "'Inter', sans-serif" }}>
      {/* Hero */}
      <div
        className="relative flex items-end px-6 pb-16"
        style={{ background: '#F5F1EB', paddingTop: '120px', minHeight: '380px' }}
      >
        <div className="max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs uppercase tracking-[0.18em] mb-3" style={{ color: '#A98467' }}>
              Our Story
            </p>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
                color: '#2B2B2B',
                fontWeight: 600,
                maxWidth: '600px',
                lineHeight: '1.15',
              }}
            >
              Born from a Simple Belief:<br />Everyone Deserves to Feel at Home
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Story section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-xs uppercase tracking-[0.18em] mb-5" style={{ color: '#A98467' }}>
              How We Started
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)',
                color: '#2B2B2B',
                fontWeight: 600,
                marginBottom: '1.5rem',
              }}
            >
              Hawi Homes was founded on the idea that great stays shouldn't cost a fortune.
            </h2>
            <div className="flex flex-col gap-5 text-sm leading-relaxed" style={{ color: '#4B5563' }}>
              <p>
                We noticed a gap in Eldoret's short-stay market: most options were either
                overpriced hotels with cold, impersonal service, or budget accommodations
                that fell short on quality. We believed there was a better way.
              </p>
              <p>
                Hawi Homes was created to bridge that gap — offering beautifully furnished
                bedsitters and one-bedroom apartments across Eldoret's most convenient neighborhoods,
                at prices that respect your wallet without compromising on the experience.
              </p>
              <p>
                The name <em>"Hawi"</em> is a Swahili word meaning comfort and calm. It's
                the feeling we want every guest to carry with them from the moment they walk
                through our doors.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="rounded-2xl overflow-hidden"
            style={{ height: 'clamp(300px, 40vw, 480px)' }}
          >
            <ImageWithFallback
              src={ELDORET_IMG}
              alt="Eldoret city view"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section style={{ background: '#F5F1EB' }} className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-14"
          >
            <p className="text-xs uppercase tracking-[0.18em] mb-3" style={{ color: '#A98467' }}>
              What We Stand For
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.7rem, 4vw, 2.5rem)',
                color: '#2B2B2B',
                fontWeight: 600,
              }}
            >
              Our Values
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-2xl"
                style={{ background: '#FFFFFF', boxShadow: '0 2px 18px rgba(0,0,0,0.055)' }}
              >
                <div className="mb-5 w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: '#F5F1EB', color: '#A98467' }}>
                  {v.icon}
                </div>
                <h3
                  style={{ fontFamily: "'Playfair Display', serif", color: '#2B2B2B', fontSize: '1.1rem', fontWeight: 600 }}
                  className="mb-3"
                >
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#6B7280' }}>
                  {v.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interior image + quote */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden"
            style={{ height: 'clamp(280px, 38vw, 420px)' }}
          >
            <ImageWithFallback
              src={INTERIOR_IMG}
              alt="Hawi Homes interior"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <blockquote
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.3rem, 3vw, 1.8rem)',
                color: '#2B2B2B',
                fontStyle: 'italic',
                lineHeight: '1.5',
                fontWeight: 400,
              }}
              className="mb-6"
            >
              "We don't just rent apartments. We create the conditions for rest, inspiration,
              and genuine connection with Eldoret."
            </blockquote>
            <p className="text-sm" style={{ color: '#A98467', fontWeight: 500 }}>
              — The Hawi Homes Team
            </p>

            <div className="mt-10">
              <Link
                to="/units"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white text-sm transition-all hover:opacity-90"
                style={{ background: '#A98467', fontWeight: 500 }}
              >
                Explore Our Units <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: '#6B705C' }} className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '6+', label: 'Units Available' },
              { number: '4', label: 'Neighborhoods' },
              { number: '500+', label: 'Happy Guests' },
              { number: '4.9★', label: 'Average Rating' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
              >
                <p
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 'clamp(2rem, 5vw, 2.8rem)',
                    color: '#F5F1EB',
                    fontWeight: 600,
                  }}
                >
                  {stat.number}
                </p>
                <p className="text-xs mt-1 uppercase tracking-widest" style={{ color: 'rgba(245,241,235,0.6)' }}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
