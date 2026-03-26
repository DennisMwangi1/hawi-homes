import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal } from 'lucide-react';
import { units } from '../data/units';
import { UnitCard } from '../components/UnitCard';

type TypeFilter = 'All' | 'Bedsitter' | '1 Bedroom';

export function Units() {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('All');
  const [maxPrice, setMaxPrice] = useState(100);

  const filtered = units.filter((unit) => {
    const matchesType = typeFilter === 'All' || unit.type === typeFilter;
    const matchesPrice = unit.pricePerNight <= maxPrice;
    return matchesType && matchesPrice;
  });

  return (
    <div style={{ background: '#FDFBF8', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
      {/* Page Header */}
      <div
        style={{ background: '#F5F1EB', paddingTop: '110px' }}
        className="pb-16 px-6"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <p
              className="text-xs uppercase tracking-[0.18em] mb-3"
              style={{ color: '#A98467' }}
            >
              Browse &amp; Book
            </p>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2rem, 5vw, 3.25rem)',
                color: '#2B2B2B',
                fontWeight: 600,
              }}
            >
              All Available Units
            </h1>
            <p className="mt-3 text-sm max-w-lg" style={{ color: '#6B7280' }}>
              Browse our carefully curated selection of bedsitters and 1-bedroom apartments
              across Eldoret's most convenient neighborhoods.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters Bar */}
      <div
        className="sticky z-40 px-6 py-4"
        style={{
          top: '68px',
          background: 'rgba(253,251,248,0.96)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(169,132,103,0.12)',
          boxShadow: '0 1px 12px rgba(0,0,0,0.04)',
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex items-center gap-2" style={{ color: '#6B705C' }}>
            <SlidersHorizontal size={15} />
            <span className="text-sm">Filter</span>
          </div>

          {/* Type buttons */}
          <div className="flex items-center gap-2">
            {(['All', 'Bedsitter', '1 Bedroom'] as TypeFilter[]).map((type) => (
              <button
                key={type}
                onClick={() => setTypeFilter(type)}
                className="px-4 py-1.5 rounded-full text-sm transition-all duration-200"
                style={{
                  background: typeFilter === type ? '#A98467' : 'transparent',
                  color: typeFilter === type ? 'white' : '#2B2B2B',
                  border: `1px solid ${typeFilter === type ? '#A98467' : 'rgba(0,0,0,0.14)'}`,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Price slider */}
          <div className="flex items-center gap-3 ml-auto">
            <span className="text-sm whitespace-nowrap" style={{ color: '#6B7280' }}>
              Max: <span style={{ color: '#A98467', fontWeight: 500 }}>${maxPrice}</span>/night
            </span>
            <input
              type="range"
              min={30}
              max={100}
              step={5}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-28 cursor-pointer"
              style={{ accentColor: '#A98467' }}
            />
          </div>
        </div>
      </div>

      {/* Units Grid */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-24"
            >
              <p className="text-base" style={{ color: '#9CA3AF' }}>
                No units match your filters.
              </p>
              <button
                onClick={() => { setTypeFilter('All'); setMaxPrice(100); }}
                className="mt-4 text-sm underline"
                style={{ color: '#A98467' }}
              >
                Reset filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              {filtered.map((unit, i) => (
                <motion.div
                  key={unit.id}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                >
                  <UnitCard unit={unit} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {filtered.length > 0 && (
          <p className="text-center mt-10 text-xs" style={{ color: '#9CA3AF' }}>
            Showing {filtered.length} of {units.length} units
          </p>
        )}
      </div>
    </div>
  );
}
