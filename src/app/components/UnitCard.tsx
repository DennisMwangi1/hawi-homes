import { Link } from 'react-router';
import { MapPin, ChevronRight } from 'lucide-react';
import { type Unit } from '../data/units';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface UnitCardProps {
  unit: Unit;
}

export function UnitCard({ unit }: UnitCardProps) {
  return (
    <Link
      to={`/units/${unit.id}`}
      className="block rounded-2xl overflow-hidden group transition-all duration-300 hover:-translate-y-1"
      style={{
        background: '#FFFFFF',
        boxShadow: '0 2px 20px rgba(0,0,0,0.07)',
      }}
    >
      <div className="relative overflow-hidden" style={{ height: '230px' }}>
        <ImageWithFallback
          src={unit.images[0]}
          alt={unit.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs"
          style={{ background: '#A98467', color: 'white', fontFamily: "'Inter', sans-serif" }}
        >
          {unit.type}
        </div>
      </div>
      <div className="p-6">
        <h3
          style={{ fontFamily: "'Playfair Display', serif", color: '#2B2B2B', fontSize: '1.05rem', fontWeight: 600 }}
          className="mb-2 leading-snug"
        >
          {unit.title}
        </h3>
        <div className="flex items-center gap-1.5 mb-3">
          <MapPin size={12} style={{ color: '#A98467' }} />
          <span className="text-xs" style={{ color: '#9CA3AF' }}>{unit.location}</span>
        </div>
        <p className="text-sm leading-relaxed mb-5" style={{ color: '#6B7280' }}>
          {unit.shortDescription}
        </p>
        <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}>
          <div>
            <span style={{ color: '#A98467', fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', fontWeight: 600 }}>
              ${unit.pricePerNight}
            </span>
            <span className="text-xs ml-1" style={{ color: '#9CA3AF' }}>/night</span>
          </div>
          <span
            className="flex items-center gap-1 text-xs transition-all group-hover:gap-2"
            style={{ color: '#6B705C' }}
          >
            View details <ChevronRight size={13} />
          </span>
        </div>
      </div>
    </Link>
  );
}
