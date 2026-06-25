import React, { useState } from 'react';

/**
 * OwnerSlots - Dynamic slot availability manager for turf owners.
 * Supports:
 * - Dropdown selection of registered turf arenas.
 * - Carousel of the next 7 days + native date-picker input.
 * - Neo-Brutalist grid displaying each slot's status.
 * - Detailed client card overview for booked slots.
 * - Inline cancelation action to release booked slots.
 * - "Block Slot" action to manually close slots for maintenance/offline bookings.
 *
 * @param {Object} props
 * @param {Array} props.turfs - List of owner's turfs
 * @param {Array} props.bookings - List of bookings
 * @param {function} props.onCancelBooking - Booking cancellation callback
 * @param {function} props.onBlockSlot - Manual slot block callback
 */
export default function OwnerSlots({
  turfs = [],
  bookings = [],
  onCancelBooking = () => {},
  onBlockSlot = () => {},
}) {
  // 1. Turf Selection State
  const [selectedTurfId, setSelectedTurfId] = useState(turfs[0]?._id || '');

  // Retrieve selected turf details
  const selectedTurf = turfs.find((t) => t._id === selectedTurfId) || turfs[0];

  // 2. Date Selection States
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const nextDate = new Date();
      nextDate.setDate(today.getDate() + i);
      dates.push(nextDate);
    }
    return dates;
  };

  const dateList = generateDates();
  const [selectedDate, setSelectedDate] = useState(dateList[0]);

  // Handle manual date selection from input
  const handleCustomDateChange = (e) => {
    if (e.target.value) {
      setSelectedDate(new Date(e.target.value));
    }
  };

  if (!selectedTurf) {
    return (
      <div className="flex flex-col items-center justify-center p-12 border-4 border-dashed border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-fadeIn">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-black mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
        <h5 className="text-lg font-black text-black uppercase">No Active Turfs Found</h5>
        <p className="text-xs font-bold text-gray-600 max-w-sm text-center mt-1">
          Please add a turf arena under the "My Turfs" section to view slot availability.
        </p>
      </div>
    );
  }

  const {
    _id: turfId,
    name = 'Arena Pitch',
    operatingHours = { open: '08:00', close: '22:00' },
    location = { address: '', city: '' },
  } = selectedTurf;

  // Generate hours array from opening to closing time
  const generateSlots = () => {
    const slots = [];
    const [openHour] = operatingHours.open.split(':').map(Number);
    const [closeHour] = operatingHours.close.split(':').map(Number);

    for (let hour = openHour; hour < closeHour; hour++) {
      const startStr = `${hour.toString().padStart(2, '0')}:00`;
      const endStr = `${(hour + 1).toString().padStart(2, '0')}:00`;
      slots.push({ startTime: startStr, endTime: endStr });
    }
    return slots;
  };

  const slotList = generateSlots();

  // Inspect slot availability and bookings details
  const getSlotDetails = (slot) => {
    const dateStr = selectedDate.toDateString();
    const booking = bookings.find(
      (b) =>
        b.bookingStatus === 'confirmed' &&
        new Date(b.date).toDateString() === dateStr &&
        b.timeSlot?.startTime === slot.startTime &&
        b.turf?.name === name
    );

    if (!booking) {
      return { status: 'available' };
    }
    if (booking.user?.name === 'Blocked (Owner)') {
      return { status: 'blocked', booking };
    }
    return { status: 'booked', booking };
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. Header Tab Info */}
      <div className="border-b-4 border-black pb-4">
        <h4 className="text-2xl font-black text-black uppercase tracking-tight mb-1">Slot Availability Manager</h4>
        <p className="text-sm font-bold text-gray-600">Track real-time bookings, block slots for maintenance, or cancel reservations</p>
      </div>

      {/* 2. Controls Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#bae6fd] border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        {/* Arena Select */}
        <div className="space-y-2">
          <label htmlFor="turf-select" className="block text-xs font-black uppercase text-black tracking-wide">
            1. Select Turf Arena
          </label>
          <select
            id="turf-select"
            value={selectedTurfId}
            onChange={(e) => setSelectedTurfId(e.target.value)}
            className="w-full bg-white border-3 border-black p-2.5 font-bold text-sm text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] focus:outline-none cursor-pointer"
          >
            {turfs.map((t) => (
              <option key={t._id} value={t._id}>
                {t.name}
              </option>
            ))}
          </select>
        </div>

        {/* Date Selector input */}
        <div className="space-y-2 md:col-span-2">
          <label htmlFor="custom-date-picker" className="block text-xs font-black uppercase text-black tracking-wide">
            2. Choose Specific Date
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="custom-date-picker"
              type="date"
              value={selectedDate.toISOString().split('T')[0]}
              onChange={handleCustomDateChange}
              className="bg-white border-3 border-black p-2 font-bold text-sm text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] focus:outline-none"
            />
            <div className="flex-1 bg-white border-2 border-black p-2 flex items-center justify-between text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <span>Selected Date:</span>
              <span className="font-mono text-[#7c3aed]">
                {selectedDate.toLocaleDateString('en-US', {
                  weekday: 'short',
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Horizontal Date Carousel for Next 7 Days */}
      <div className="space-y-2">
        <label className="block text-xs font-black uppercase text-gray-800 tracking-wide">
          Quick Date Selector (Next 7 Days)
        </label>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
          {dateList.map((date) => {
            const isSelected = date.toDateString() === selectedDate.toDateString();
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            const dayNum = date.getDate();
            const monthName = date.toLocaleDateString('en-US', { month: 'short' });

            return (
              <button
                key={date.toDateString()}
                type="button"
                onClick={() => setSelectedDate(date)}
                className={`flex flex-col items-center justify-center min-w-[75px] h-[95px] border-3 border-black p-2 font-black transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#a7f3d0] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] translate-x-[-2px] translate-y-[-2px]'
                    : 'bg-white hover:bg-gray-150 shadow-none'
                }`}
              >
                <span className="text-[10px] uppercase text-gray-500">{dayName}</span>
                <span className="text-xl tracking-tighter">{dayNum}</span>
                <span className="text-[9px] uppercase">{monthName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Slot Availability Matrix */}
      <div className="space-y-4">
        <div className="flex justify-between items-center border-b-2 border-black pb-2">
          <h5 className="text-lg font-black uppercase text-black">
            Time Slots ({operatingHours.open} - {operatingHours.close})
          </h5>
          <div className="flex items-center gap-3 text-[10px] font-black uppercase">
            <span className="flex items-center gap-1">
              <span className="w-3.5 h-3.5 bg-[#a7f3d0] border border-black"></span> Available
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3.5 h-3.5 bg-[#fca5a5] border border-black"></span> Booked
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3.5 h-3.5 bg-gray-200 border border-black"></span> Blocked
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {slotList.map((slot) => {
            const { status, booking } = getSlotDetails(slot);

            let cardBg = '';
            let statusBadge = '';
            let detailsView = null;
            let actionButton = null;

            if (status === 'available') {
              cardBg = 'bg-white hover:bg-emerald-50/20';
              statusBadge = 'bg-[#a7f3d0] text-emerald-800 border-emerald-500';
              detailsView = (
                <div className="py-4">
                  <p className="text-xs text-gray-500 font-bold italic">Open for client bookings.</p>
                </div>
              );
              actionButton = (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Manually block the ${slot.startTime} slot for maintenance or private event?`)) {
                      onBlockSlot(turfId, selectedDate, slot);
                    }
                  }}
                  className="w-full bg-[#fef08a] hover:bg-[#fde047] text-black font-black uppercase text-xs py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
                >
                  Block Slot
                </button>
              );
            } else if (status === 'blocked') {
              cardBg = 'bg-gray-50 opacity-90 relative overflow-hidden';
              statusBadge = 'bg-gray-250 text-gray-800 border-gray-400';
              detailsView = (
                <div className="py-2.5 space-y-1">
                  <p className="text-[10px] font-black uppercase tracking-wider text-amber-800">Manual Owner Block</p>
                  <p className="text-xs text-gray-600 font-bold">Offline / Maintenance mode</p>
                </div>
              );
              actionButton = (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Unblock this slot and make it available again?`)) {
                      onCancelBooking(booking._id);
                    }
                  }}
                  className="w-full bg-[#86efac] hover:bg-[#4ade80] text-black font-black uppercase text-xs py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
                >
                  Release Block
                </button>
              );
            } else {
              // booked status
              cardBg = 'bg-white';
              statusBadge = 'bg-[#fca5a5] text-red-800 border-red-500';
              detailsView = (
                <div className="py-2 space-y-1.5 border-t border-b border-gray-100 my-2">
                  <div className="min-w-0">
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Reserved By</p>
                    <p className="text-xs font-black text-black truncate">{booking.user?.name}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-600 font-bold font-mono">
                    <div className="truncate">
                      <p className="font-sans font-black text-gray-400 text-[9px] uppercase">Email</p>
                      <span className="truncate">{booking.user?.email}</span>
                    </div>
                    <div className="truncate">
                      <p className="font-sans font-black text-gray-400 text-[9px] uppercase">Phone</p>
                      <span>{booking.user?.phone || 'No Contact'}</span>
                    </div>
                  </div>
                </div>
              );
              actionButton = (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Are you sure you want to cancel this booking and free up the slot?`)) {
                      onCancelBooking(booking._id);
                    }
                  }}
                  className="w-full bg-[#fca5a5] hover:bg-[#f87171] text-black font-black uppercase text-xs py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
                >
                  Cancel Booking
                </button>
              );
            }

            return (
              <div
                key={slot.startTime}
                className={`border-4 border-black p-5 flex flex-col justify-between shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all ${cardBg}`}
              >
                {/* Stripe effect for Blocked slots */}
                {status === 'blocked' && (
                  <div className="absolute inset-0 opacity-5 bg-[repeating-linear-gradient(45deg,_#000,_#000_8px,_transparent_8px,_transparent_16px)] pointer-events-none"></div>
                )}

                <div>
                  <div className="flex justify-between items-center">
                    <h6 className="text-sm font-black text-[#7c3aed] font-mono">
                      {slot.startTime} - {slot.endTime}
                    </h6>
                    <span className={`text-[9px] font-black uppercase px-2 py-0.5 border-2 border-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] ${statusBadge}`}>
                      {status}
                    </span>
                  </div>
                  {detailsView}
                </div>
                <div className="mt-4 pt-2 border-t-2 border-black border-dashed">
                  {actionButton}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
