import React from 'react';

/**
 * OwnerBookings - Reservations Management Tab for Owners.
 * Styled in the Sleek Dark Mode theme.
 * Displays a table on desktop and responsive vertical cards on mobile.
 *
 * @param {Object} props
 * @param {Array} props.bookings - List of booking objects
 * @param {function} props.onCancelBooking - Callback to cancel a booking
 */
export default function OwnerBookings({ bookings = [], onCancelBooking = () => {} }) {
  // Color style utilities for dynamic badges
  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-[#a7f3d0] border-2 border-black text-black';
      case 'cancelled':
        return 'bg-red-200 border-2 border-black text-black';
      default:
        return 'bg-gray-200 border-2 border-black text-black';
    }
  };

  const getPaymentBadge = (status) => {
    switch (status) {
      case 'paid':
        return 'bg-[#bae6fd] border-2 border-black text-black';
      case 'pending':
        return 'bg-[#fef08a] border-2 border-black text-black';
      case 'failed':
        return 'bg-red-200 border-2 border-black text-black';
      default:
        return 'bg-gray-200 border-2 border-black text-black';
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Tab Header */}
      <div className="border-b-4 border-black pb-4">
        <h4 className="text-2xl font-black text-black uppercase tracking-tight mb-1">Client Bookings</h4>
        <p className="text-sm font-bold text-gray-600">Monitor and manage schedules, payments, and cancellations</p>
      </div>

      {bookings.length === 0 ? (
        /* Empty reservation slate */
        <div className="flex flex-col items-center justify-center p-12 border-4 border-dashed border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-black mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 3V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <h5 className="text-lg font-black text-black uppercase">No Reservations Yet</h5>
          <p className="text-xs font-bold text-gray-600 max-w-sm text-center mt-1">
            Once players start reserving your turf time-slots, details will compile here.
          </p>
        </div>
      ) : (
        <>
          {/* A. TABLE LAYOUT (Hidden on mobile, block on md+) */}
          <div className="hidden md:block overflow-x-auto bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <table className="w-full text-left text-xs font-semibold">
              <thead className="bg-[#fef08a] border-b-4 border-black text-[11px] uppercase font-black text-black tracking-wider">
                <tr>
                  <th className="px-6 py-4 border-r-2 border-black">Player Details</th>
                  <th className="px-6 py-4 border-r-2 border-black">Turf Arena</th>
                  <th className="px-6 py-4 border-r-2 border-black">Date & Slot</th>
                  <th className="px-6 py-4 border-r-2 border-black">Amount</th>
                  <th className="px-6 py-4 border-r-2 border-black">Payment</th>
                  <th className="px-6 py-4 border-r-2 border-black">Booking Status</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-black text-black">
                {bookings.map((booking) => {
                  const formattedDate = new Date(booking.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  });

                  return (
                    <tr key={booking._id} className="hover:bg-gray-50 transition-colors">
                      {/* User details */}
                      <td className="px-6 py-4 border-r-2 border-black">
                        <div className="font-black text-black">{booking.user?.name || 'Unknown Player'}</div>
                        <div className="text-[10px] text-gray-600 font-bold font-mono mt-0.5">{booking.user?.email}</div>
                      </td>
                      {/* Turf details */}
                      <td className="px-6 py-4 font-black text-black border-r-2 border-black">
                        {booking.turf?.name || 'Unknown Turf'}
                      </td>
                      {/* Date & timeslot */}
                      <td className="px-6 py-4 border-r-2 border-black">
                        <div className="font-mono font-bold text-black">{formattedDate}</div>
                        <div className="text-[10px] text-[#7c3aed] font-black font-mono mt-0.5">
                          {booking.timeSlot?.startTime} - {booking.timeSlot?.endTime}
                        </div>
                      </td>
                      {/* Amount */}
                      <td className="px-6 py-4 font-mono font-black text-black border-r-2 border-black">
                        ₹{booking.pricePaid}
                      </td>
                      {/* Payment Status */}
                      <td className="px-6 py-4 border-r-2 border-black">
                        <span className={`text-[10px] uppercase font-black px-2.5 py-0.5 border-2 border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${getPaymentBadge(booking.paymentStatus)}`}>
                          {booking.paymentStatus}
                        </span>
                      </td>
                      {/* Booking Status */}
                      <td className="px-6 py-4 border-r-2 border-black">
                        <span className={`text-[10px] uppercase font-black px-2.5 py-0.5 border-2 border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${getStatusBadge(booking.bookingStatus)}`}>
                          {booking.bookingStatus}
                        </span>
                      </td>
                      {/* Actions */}
                      <td className="px-6 py-4 text-center">
                        {booking.bookingStatus === 'confirmed' ? (
                          <button
                            onClick={() => {
                              if (window.confirm('Are you sure you want to cancel this booking and free up the time slot?')) {
                                onCancelBooking(booking._id);
                              }
                            }}
                            className="bg-[#fca5a5] hover:bg-[#f87171] text-black text-[10px] font-black uppercase px-3 py-1.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[1px] active:translate-y-[1px] transition-all duration-100 cursor-pointer"
                          >
                            Cancel Slot
                          </button>
                        ) : (
                          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider italic">Released</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* B. LIST LAYOUT (Mobile only, block on screen widths < 768px) */}
          <div className="md:hidden space-y-4">
            {bookings.map((booking) => {
              const formattedDate = new Date(booking.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              });

              return (
                <div
                  key={booking._id}
                  className="bg-white border-4 border-black p-5 space-y-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-xs font-bold text-black"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h6 className="text-sm font-black text-black uppercase">
                        {booking.turf?.name || 'Unknown Turf'}
                      </h6>
                      <p className="text-[10px] text-gray-600 mt-0.5">
                        Player: <span className="font-black text-black">{booking.user?.name}</span>
                      </p>
                    </div>
                    <span className={`text-[9px] uppercase font-black px-2 py-0.5 border-2 border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${getStatusBadge(booking.bookingStatus)}`}>
                      {booking.bookingStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t-2 border-b-2 border-black py-3 font-mono">
                    <div>
                      <p className="text-[9px] text-gray-500 uppercase font-sans font-black">Date & Time</p>
                      <p className="text-black font-black mt-0.5">{formattedDate}</p>
                      <p className="text-[10px] text-[#7c3aed] mt-0.5 font-black">
                        {booking.timeSlot?.startTime} - {booking.timeSlot?.endTime}
                      </p>
                    </div>
                    <div>
                      <p className="text-[9px] text-gray-500 uppercase font-sans font-black">Billing</p>
                      <p className="text-black mt-0.5 font-black">₹{booking.pricePaid}</p>
                      <span className={`inline-block text-[9px] uppercase font-black px-2 py-0.5 border-2 border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] mt-1 ${getPaymentBadge(booking.paymentStatus)}`}>
                        {booking.paymentStatus}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    {booking.bookingStatus === 'confirmed' ? (
                      <button
                        onClick={() => {
                          if (window.confirm('Cancel this booking?')) {
                            onCancelBooking(booking._id);
                          }
                        }}
                        className="w-full bg-[#fca5a5] hover:bg-[#f87171] border-2 border-black text-black py-2.5 text-center text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 cursor-pointer"
                      >
                        Cancel Reservation
                      </button>
                    ) : (
                      <div className="w-full text-center text-[10px] text-gray-500 uppercase py-1.5 italic">
                        Slot Released
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
