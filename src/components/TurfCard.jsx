import React from 'react';

/**
 * TurfCard - Public facing card for displaying turf listings.
 * Styled in the high-contrast Neo-Brutalist Light theme.
 *
 * @param {Object} props
 * @param {Object} props.turf - Turf details
 * @param {string} props.turf.name - Name of the turf
 * @param {string} props.turf.description - Description
 * @param {Object} props.turf.location - Location object with address and city
 * @param {number} props.turf.pricePerHour - Hourly rate
 * @param {string[]} props.turf.facilities - Facilities list (e.g. Floodlights, Parking)
 * @param {string[]} props.turf.images - Array of image URLs
 * @param {number} props.turf.rating - Rating (0 to 5)
 * @param {function} props.onBookClick - Callback when the "Book Now" button is clicked
 */
export default function TurfCard({ turf, onBookClick = () => {} }) {
  const {
    name = 'Premium Arena Football',
    location = { address: '123 Stadium Road', city: 'Metroville' },
    pricePerHour = 45,
    facilities = ['Floodlights', 'Parking', 'Locker Room'],
    images = [],
    rating = 4.8,
  } = turf || {};

  // Facility badge custom color mappings for playful neo-brutalist aesthetic
  const getFacilityStyle = (facility) => {
    switch (facility) {
      case 'Floodlights':
        return 'bg-[#fef08a] text-black'; // Neon yellow
      case 'Parking':
        return 'bg-[#bae6fd] text-black'; // Light blue
      case 'Locker Room':
        return 'bg-[#fbcfe8] text-black'; // Pastel pink
      case 'Showers':
        return 'bg-[#c6f6d5] text-black'; // Mint
      case 'Drinking Water':
        return 'bg-[#fed7aa] text-black'; // Soft orange
      default:
        return 'bg-[#e9d5ff] text-black'; // Pastel purple
    }
  };

  return (
    <div className="w-full bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all duration-150 flex flex-col justify-between overflow-hidden">
      {/* 1. Header/Image Area */}
      <div className="relative border-b-4 border-black h-48 md:h-52 w-full overflow-hidden bg-[#86efac]">
        {images && images.length > 0 ? (
          <img
            src={images[0]}
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          /* High-quality custom SVG Turf field illustration as a premium fallback */
          <div className="w-full h-full relative flex items-center justify-center bg-gradient-to-br from-[#15803d] to-[#166534] select-none">
            {/* Turf grid lines */}
            <div className="absolute inset-0 opacity-15 pointer-events-none" style={{
              backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
              backgroundSize: '16px 16px'
            }}></div>
            {/* Center circle */}
            <div className="w-24 h-24 rounded-full border-2 border-white/30 absolute"></div>
            {/* Center line */}
            <div className="w-full h-0.5 bg-white/30 absolute"></div>
            {/* Football Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-emerald-200 z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2m4.6-2.065a9 9 0 10-18.19 0" />
            </svg>
          </div>
        )}

        {/* Rating Badge */}
        <div className="absolute top-3 right-3 bg-[#fef08a] text-black font-black text-sm px-2.5 py-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1">
          <span>{rating.toFixed(1)}</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-orange-500 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
      </div>

      {/* 2. Content Info Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Turf Title */}
          <h2 className="text-xl font-black tracking-tight leading-tight uppercase line-clamp-1 mb-1">
            {name}
          </h2>

          {/* Location details */}
          <div className="flex items-center gap-1 text-gray-700 text-xs font-bold mb-3 uppercase">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{location.address}, {location.city}</span>
          </div>

          {/* Facilities list badges */}
          <div className="flex flex-wrap gap-2">
            {facilities.map((fac, idx) => (
              <span
                key={idx}
                className={`text-[10px] uppercase font-black px-2 py-0.5 border border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${getFacilityStyle(
                  fac
                )}`}
              >
                {fac}
              </span>
            ))}
          </div>
        </div>

        {/* 3. Pricing and Call to Action */}
        <div className="flex items-center justify-between border-t-2 border-black pt-4 mt-2">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-wider">Price/Hour</span>
            <span className="text-xl font-black text-[#15803d]">
              ₹{pricePerHour}
            </span>
          </div>

          {/* Checkout direct slot-booking CTA */}
          <button
            onClick={() => onBookClick(turf)}
            className="bg-[#c084fc] hover:bg-[#a855f7] active:bg-[#7e22ce] text-black font-black text-xs uppercase px-4 py-2.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 flex items-center gap-1.5"
          >
            <span>Book Now</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
