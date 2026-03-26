import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Users,
  BedDouble,
  Bath,
  MessageCircle,
  Phone,
  Check,
  ArrowLeft,
} from 'lucide-react';
import { units } from '../data/units';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function UnitDetail() {
  const { id } = useParams<{ id: string }>();
  const unit = units.find((u) => u.id === id);
  const [currentImage, setCurrentImage] = useState(0);

  if (!unit) return <Navigate to="/units" replace />;

  const whatsappMsg = encodeURIComponent(
    `Hi Hawi Homes, I'd like to book the "${unit.title}" unit. Please share availability.`
  );
  const whatsappUrl = `https://wa.me/254712345678?text=${whatsappMsg}`;

  const prev = () =>
    setCurrentImage((c) => (c - 1 + unit.images.length) % unit.images.length);
  const next = () =>
    setCurrentImage((c) => (c + 1) % unit.images.length);

  return (
    <div style={{ background: '#FDFBF8', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
      {/* Back button + breadcrumb */}
      <div
        style={{ background: '#F5F1EB', paddingTop: '90px' }}
        className="pb-6 px-6"
      >
        <div className="max-w-5xl mx-auto">
          <Link
            to="/units"
            className="inline-flex items-center gap-2 text-sm transition-colors hover:opacity-75"
            style={{ color: '#6B705C' }}
          >
            <ArrowLeft size={15} />
            Back to all units
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-24">
        {/* ── Image Carousel ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative rounded-2xl overflow-hidden mb-10"
          style={{ height: 'clamp(260px, 50vw, 500px)' }}
        >
          {unit.images.map((src, i) => (
            <div
              key={src}
              className="absolute inset-0 transition-opacity duration-500"
              style={{ opacity: i === currentImage ? 1 : 0 }}
            >
              <ImageWithFallback
                src={src}
                alt={`${unit.title} – photo ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}

          {/* Prev / Next */}
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{ background: 'rgba(0,0,0,0.35)', color: 'white', backdropFilter: 'blur(4px)' }}
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{ background: 'rgba(0,0,0,0.35)', color: 'white', backdropFilter: 'blur(4px)' }}
            aria-label="Next image"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {unit.images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentImage(i)}
                className="rounded-full transition-all"
                style={{
                  width: i === currentImage ? '20px' : '8px',
                  height: '8px',
                  background: i === currentImage ? '#A98467' : 'rgba(255,255,255,0.65)',
                }}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>

          {/* Type badge */}
          <div
            className="absolute top-5 left-5 px-3 py-1 rounded-full text-xs text-white"
            style={{ background: '#A98467' }}
          >
            {unit.type}
          </div>
        </motion.div>

        {/* Thumbnail strip */}
        <div className="flex gap-3 mb-10 overflow-x-auto pb-1">
          {unit.images.map((src, i) => (
            <button
              key={i}
              onClick={() => setCurrentImage(i)}
              className="shrink-0 rounded-xl overflow-hidden transition-all"
              style={{
                width: '90px',
                height: '65px',
                outline: i === currentImage ? '2.5px solid #A98467' : '2.5px solid transparent',
                outlineOffset: '2px',
                opacity: i === currentImage ? 1 : 0.65,
              }}
            >
              <ImageWithFallback src={src} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* ── Details + Booking ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left – Details */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
                color: '#2B2B2B',
                fontWeight: 600,
              }}
              className="mb-3"
            >
              {unit.title}
            </h1>

            <div className="flex items-center gap-2 mb-6">
              <MapPin size={14} style={{ color: '#A98467' }} />
              <span className="text-sm" style={{ color: '#6B7280' }}>
                {unit.location}
              </span>
            </div>

            {/* Stats */}
            <div
              className="flex flex-wrap gap-6 py-5 px-6 rounded-2xl mb-8"
              style={{ background: '#F5F1EB' }}
            >
              {[
                { icon: <BedDouble size={17} />, label: `${unit.beds} Bed${unit.beds > 1 ? 's' : ''}` },
                { icon: <Bath size={17} />, label: `${unit.baths} Bath` },
                { icon: <Users size={17} />, label: `Up to ${unit.guests} Guests` },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-2" style={{ color: '#6B705C' }}>
                  {icon}
                  <span className="text-sm">{label}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <h2
              style={{ fontFamily: "'Playfair Display', serif", color: '#2B2B2B', fontSize: '1.15rem', fontWeight: 600 }}
              className="mb-4"
            >
              About this space
            </h2>
            <p className="text-sm leading-relaxed mb-10" style={{ color: '#4B5563' }}>
              {unit.description}
            </p>

            {/* Amenities */}
            <h2
              style={{ fontFamily: "'Playfair Display', serif", color: '#2B2B2B', fontSize: '1.15rem', fontWeight: 600 }}
              className="mb-5"
            >
              Amenities
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {unit.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm"
                  style={{ background: '#F5F1EB', color: '#2B2B2B' }}
                >
                  <Check size={14} style={{ color: '#6B705C' }} />
                  {amenity}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right – Booking Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div
              className="rounded-2xl p-7 sticky top-24"
              style={{ background: '#FFFFFF', boxShadow: '0 4px 30px rgba(0,0,0,0.09)' }}
            >
              <div className="mb-6 pb-5" style={{ borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
                <div className="flex items-baseline gap-1">
                  <span
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: '2rem',
                      color: '#A98467',
                      fontWeight: 600,
                    }}
                  >
                    ${unit.pricePerNight}
                  </span>
                  <span className="text-sm" style={{ color: '#9CA3AF' }}>
                    / night
                  </span>
                </div>
                <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>
                  Includes taxes &amp; all fees
                </p>
              </div>

              <p className="text-sm mb-6 leading-relaxed" style={{ color: '#6B7280' }}>
                Ready to book? Contact us directly via WhatsApp or phone for instant
                confirmation and flexible pricing.
              </p>

              <div className="flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-white text-sm transition-all hover:opacity-90 active:scale-95"
                  style={{ background: '#25D366', fontWeight: 500 }}
                >
                  <MessageCircle size={17} />
                  Book via WhatsApp
                </a>
                <a
                  href="tel:+254712345678"
                  className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-sm transition-all hover:opacity-90 active:scale-95"
                  style={{
                    border: '1.5px solid #A98467',
                    color: '#A98467',
                    fontWeight: 500,
                  }}
                >
                  <Phone size={17} />
                  Call Now
                </a>
              </div>

              <div
                className="mt-6 pt-5 text-xs text-center"
                style={{ borderTop: '1px solid rgba(0,0,0,0.06)', color: '#9CA3AF' }}
              >
                We typically respond within minutes
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
