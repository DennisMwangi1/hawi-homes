import { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/254712345678?text=Hi%20Hawi%20Homes%2C%20I%27d%20like%20to%20enquire%20about%20a%20unit.';

export function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission (no backend)
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div style={{ background: '#FDFBF8', fontFamily: "'Inter', sans-serif" }}>
      {/* Page Header */}
      <div
        style={{ background: '#F5F1EB', paddingTop: '120px' }}
        className="pb-16 px-6"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-xs uppercase tracking-[0.18em] mb-3" style={{ color: '#A98467' }}>
              Reach Out
            </p>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2rem, 5vw, 3.25rem)',
                color: '#2B2B2B',
                fontWeight: 600,
              }}
            >
              Let's Find You a Home
            </h1>
            <p className="mt-3 text-sm max-w-md" style={{ color: '#6B7280' }}>
              Have a question or ready to book? We're just a message away. WhatsApp is
              the fastest way to reach us.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            className="lg:col-span-2 flex flex-col gap-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
          >
            {/* WhatsApp – primary CTA */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-lg"
              style={{ background: '#25D366', color: 'white', boxShadow: '0 4px 20px rgba(37,211,102,0.25)' }}
            >
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <MessageCircle size={22} />
              </div>
              <div>
                <p className="text-sm" style={{ fontWeight: 600 }}>
                  Chat on WhatsApp
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Fastest response — usually within minutes
                </p>
              </div>
            </a>

            {/* Phone */}
            <a
              href="tel:+254712345678"
              className="flex items-center gap-4 p-6 rounded-2xl transition-all hover:-translate-y-0.5"
              style={{ background: '#FFFFFF', boxShadow: '0 2px 18px rgba(0,0,0,0.06)' }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                style={{ background: '#F5F1EB', color: '#A98467' }}
              >
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm" style={{ color: '#2B2B2B', fontWeight: 500 }}>
                  +254 712 345 678
                </p>
                <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>
                  Call us anytime
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:hello@hawihomes.co.ke"
              className="flex items-center gap-4 p-6 rounded-2xl transition-all hover:-translate-y-0.5"
              style={{ background: '#FFFFFF', boxShadow: '0 2px 18px rgba(0,0,0,0.06)' }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                style={{ background: '#F5F1EB', color: '#A98467' }}
              >
                <Mail size={20} />
              </div>
              <div>
                <p className="text-sm" style={{ color: '#2B2B2B', fontWeight: 500 }}>
                  hello@hawihomes.co.ke
                </p>
                <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>
                  Email us
                </p>
              </div>
            </a>

            {/* Info cards */}
            <div
              className="p-6 rounded-2xl"
              style={{ background: '#F5F1EB' }}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: '#A98467' }} />
                  <div>
                    <p className="text-sm" style={{ color: '#2B2B2B', fontWeight: 500 }}>Location</p>
                    <p className="text-xs mt-0.5" style={{ color: '#6B7280' }}>
                      Nairobi, Kenya<br />
                      Kilimani · Westlands · Lavington · Kileleshwa · Karen · Parklands
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={16} className="mt-0.5 shrink-0" style={{ color: '#A98467' }} />
                  <div>
                    <p className="text-sm" style={{ color: '#2B2B2B', fontWeight: 500 }}>Response Time</p>
                    <p className="text-xs mt-0.5" style={{ color: '#6B7280' }}>
                      WhatsApp: within minutes<br />
                      Email: within a few hours
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div
              className="p-8 rounded-2xl"
              style={{ background: '#FFFFFF', boxShadow: '0 4px 30px rgba(0,0,0,0.07)' }}
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                    style={{ background: '#F5F1EB', color: '#6B705C' }}
                  >
                    <CheckCircle size={32} />
                  </div>
                  <h3
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: '#2B2B2B', fontWeight: 600 }}
                    className="mb-3"
                  >
                    Message Sent!
                  </h3>
                  <p className="text-sm max-w-xs" style={{ color: '#6B7280' }}>
                    Thank you for reaching out. We'll get back to you shortly — or feel free
                    to WhatsApp us for a faster response.
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 px-7 py-3 rounded-full text-white text-sm"
                    style={{ background: '#25D366', fontWeight: 500 }}
                  >
                    Continue on WhatsApp
                  </a>
                </motion.div>
              ) : (
                <>
                  <h2
                    style={{ fontFamily: "'Playfair Display', serif", color: '#2B2B2B', fontSize: '1.4rem', fontWeight: 600 }}
                    className="mb-2"
                  >
                    Send Us a Message
                  </h2>
                  <p className="text-sm mb-8" style={{ color: '#9CA3AF' }}>
                    Fill in your details and we'll be in touch.
                  </p>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-wider" style={{ color: '#6B7280', fontWeight: 500 }}>
                          Your Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formState.name}
                          onChange={handleChange}
                          placeholder="Jane Doe"
                          required
                          className="px-4 py-3 rounded-xl text-sm outline-none transition-all"
                          style={{
                            background: '#F5F1EB',
                            border: '1.5px solid transparent',
                            color: '#2B2B2B',
                            fontFamily: "'Inter', sans-serif",
                          }}
                          onFocus={e => (e.target.style.borderColor = '#A98467')}
                          onBlur={e => (e.target.style.borderColor = 'transparent')}
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-wider" style={{ color: '#6B7280', fontWeight: 500 }}>
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formState.email}
                          onChange={handleChange}
                          placeholder="jane@example.com"
                          required
                          className="px-4 py-3 rounded-xl text-sm outline-none transition-all"
                          style={{
                            background: '#F5F1EB',
                            border: '1.5px solid transparent',
                            color: '#2B2B2B',
                            fontFamily: "'Inter', sans-serif",
                          }}
                          onFocus={e => (e.target.style.borderColor = '#A98467')}
                          onBlur={e => (e.target.style.borderColor = 'transparent')}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-wider" style={{ color: '#6B7280', fontWeight: 500 }}>
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        placeholder="Tell us about your ideal stay — dates, location preference, number of guests..."
                        required
                        rows={5}
                        className="px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
                        style={{
                          background: '#F5F1EB',
                          border: '1.5px solid transparent',
                          color: '#2B2B2B',
                          fontFamily: "'Inter', sans-serif",
                        }}
                        onFocus={e => (e.target.style.borderColor = '#A98467')}
                        onBlur={e => (e.target.style.borderColor = 'transparent')}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-white text-sm transition-all hover:opacity-90 active:scale-95 disabled:opacity-60"
                      style={{ background: '#A98467', fontWeight: 500, alignSelf: 'flex-start', minWidth: '160px' }}
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
