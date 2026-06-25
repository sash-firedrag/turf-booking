import React, { useState } from 'react';

/**
 * SlotPicker - Interactive date and time slot selector for players.
 * Styled in the public Neo-Brutalist Light theme.
 *
 * @param {Object} props
 * @param {Object} props.turf - Active turf object to select slots on
 * @param {Array} props.bookings - Database bookings to filter conflicts
 * @param {function} props.onSelectSlot - Callback returning ({ date, timeSlot })
 * @param {function} props.onBack - Callback to return to listings explore view
 */
export default function SlotPicker({
  turf,
  bookings = [],
  onSelectSlot = () => {},
  onBack = () => {},
}) {
  const {
    name = 'Arena Football Pitch',
    operatingHours = { open: '08:00', close: '22:00' },
    pricePerHour = 45,
    location = { address: '123 Stadium Road', city: 'Metroville' },
  } = turf || {};

  // Generate 7 upcoming dates (starting today)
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
  const [selectedSlot, setSelectedSlot] = useState(null);

  // Generate hourly slots based on open/close operating hours (HH:MM)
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

  // Check if a time slot is already confirmed as booked for the selected date
  const isSlotBooked = (slot) => {
    const selectedDateStr = selectedDate.toDateString();
    return bookings.some(
      (b) =>
        b.bookingStatus === 'confirmed' &&
        new Date(b.date).toDateString() === selectedDateStr &&
        b.timeSlot?.startTime === slot.startTime &&
        b.turf?.name === name // checks bookings against this turf name
    );
  };

  const handleProceed = () => {
    if (!selectedSlot) return;
    onSelectSlot({
      date: selectedDate,
      timeSlot: selectedSlot,
    });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fadeIn">
      {/* Back CTA Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs font-black uppercase bg-white px-3 py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span>Back to listings</span>
      </button>

      {/* Turf Card Info Panel */}
      <div className="bg-white border-4 border-black p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="bg-[#fde047] text-black border border-black text-[9px] uppercase font-black px-2 py-0.5">
            Booking court
          </span>
          <h3 className="text-xl font-black uppercase tracking-tight pt-1.5">{name}</h3>
          <p className="text-xs font-bold text-gray-650 flex items-center gap-1 mt-1 uppercase">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            <span>{location.address}, {location.city}</span>
          </p>
        </div>
        <div className="text-left md:text-right">
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Rate</p>
          <p className="text-xl font-black text-[#047857]">₹{pricePerHour} / hour</p>
        </div>
      </div>

      {/* 1. Date Selector Cards Carousel */}
      <div className="space-y-2">
        <label className="block text-xs font-black uppercase tracking-wider text-gray-800">1. Select Booking Date</label>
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
                onClick={() => {
                  setSelectedDate(date);
                  setSelectedSlot(null); // Reset selected slot on date change
                }}
                className={`flex flex-col items-center justify-center min-w-[70px] h-[90px] border-3 border-black p-2 font-black transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#86efac] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] translate-x-[-2px] translate-y-[-2px]'
                    : 'bg-white hover:bg-gray-50 shadow-none'
                }`}
              >
                <span className="text-[10px] uppercase text-gray-500">{dayName}</span>
                <span className="text-lg tracking-tighter">{dayNum}</span>
                <span className="text-[9px] uppercase">{monthName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Hourly Grid Selection */}
      <div className="space-y-3">
        <label className="block text-xs font-black uppercase tracking-wider text-gray-800">
          2. Choose Time Slot ({operatingHours.open} - {operatingHours.close})
        </label>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {slotList.map((slot) => {
            const booked = isSlotBooked(slot);
            const isSelected = selectedSlot?.startTime === slot.startTime;

            let btnClass = 'flex flex-col items-center justify-center p-3.5 border-2 border-black font-black uppercase text-xs transition-all ';

            if (booked) {
              btnClass += 'bg-gray-150 border-gray-300 text-gray-400 cursor-not-allowed line-through relative overflow-hidden';
            } else if (isSelected) {
              btnClass += 'bg-[#93c5fd] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] translate-x-[-1.5px] translate-y-[-1.5px] cursor-pointer';
            } else {
              btnClass += 'bg-white hover:bg-gray-50 active:bg-gray-100 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]';
            }

            return (
              <button
                key={slot.startTime}
                type="button"
                disabled={booked}
                onClick={() => setSelectedSlot(slot)}
                className={btnClass}
              >
                {booked && (
                  <div className="absolute inset-0 opacity-10 bg-[repeating-linear-gradient(45deg,_#ef4444,_#ef4444_4px,_transparent_4px,_transparent_8px)]"></div>
                )}
                <span>{slot.startTime}</span>
                <span className="text-[9px] text-gray-500 font-normal normal-case">to {slot.endTime}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Summary & Payment Progression */}
      {selectedSlot && (
        <div className="bg-white border-4 border-black p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col sm:flex-row items-center justify-between gap-4 animate-scaleUp">
          <div className="space-y-1 text-center sm:text-left">
            <p className="text-[10px] text-gray-500 font-black uppercase tracking-wider">Reservation Summary</p>
            <h4 className="text-base font-black uppercase">
              {selectedDate.toLocaleDateString('en-US', { dateStyle: 'medium' })}
            </h4>
            <p className="text-xs font-bold font-mono text-cyan-700 uppercase">
              Slot Time: {selectedSlot.startTime} to {selectedSlot.endTime}
            </p>
          </div>
          <button
            onClick={handleProceed}
            className="w-full sm:w-auto bg-[#f472b6] hover:bg-[#ec4899] active:bg-[#db2777] text-black font-black text-xs uppercase px-8 py-3 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-x-[-3px] hover:translate-y-[-3px] active:translate-x-[3px] active:translate-y-[3px] transition-all duration-100 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Proceed to Payment</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
