import React, { useState } from 'react';

/**
 * CheckoutForm - Direct checkout / payment confirmation dialog.
 * Styled in the public Neo-Brutalist Light theme.
 *
 * @param {Object} props
 * @param {Object} props.turf - Active turf details
 * @param {Object} props.bookingDetails - Object containing date and selected timeSlot
 * @param {function} props.onPaymentSuccess - Callback when transaction completes
 * @param {function} props.onBack - Callback to return to slot picker
 */
export default function CheckoutForm({
  turf,
  bookingDetails,
  onPaymentSuccess = () => {},
  onBack = () => {},
}) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form Fields
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [error, setError] = useState('');

  const { name = 'Arena Football', pricePerHour = 45 } = turf || {};
  const { date, timeSlot } = bookingDetails || {};

  const handlePaymentSubmit = (e) => {
    e.preventDefault();

    if (!cardName || !cardNumber || !expiry || !cvv) {
      setError('Please fill in all card details.');
      return;
    }

    setError('');
    setIsProcessing(true);

    // Simulate 2 seconds of payment processor checks
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  const handleFinish = () => {
    onPaymentSuccess({
      turf: { name },
      date,
      timeSlot,
      pricePaid: pricePerHour,
      paymentStatus: 'paid',
      bookingStatus: 'confirmed',
    });
  };

  const formattedDate = date ? date.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }) : '';

  return (
    <div className="max-w-md mx-auto animate-fadeIn space-y-6">
      {!isSuccess ? (
        <>
          {/* Back Button */}
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-black uppercase bg-white px-3 py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
            disabled={isProcessing}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to slots</span>
          </button>

          {/* Booking Summary ticket */}
          <div className="bg-white border-4 border-black p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-dashed">
            <span className="text-[9px] uppercase font-black text-gray-500">Ticket summary</span>
            <h3 className="text-base font-black uppercase pt-1">{name}</h3>
            <div className="mt-3 space-y-1 text-xs text-gray-700 font-bold font-mono">
              <p>DATE: {formattedDate}</p>
              <p>SLOT TIME: {timeSlot?.startTime} - {timeSlot?.endTime}</p>
              <p className="text-sm font-black text-[#047857] pt-2 border-t-2 border-black mt-2">
                TOTAL DUE: ₹{pricePerHour}
              </p>
            </div>
          </div>

          {/* Payment Card Form */}
          <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <h4 className="text-sm font-black uppercase mb-4 tracking-wide text-gray-800">Secure Direct Checkout</h4>

            {error && (
              <div className="bg-[#fee2e2] text-black border-2 border-black p-3 text-xs font-bold mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                {error}
              </div>
            )}

            {isProcessing ? (
              /* Processing Payment State Loader */
              <div className="flex flex-col items-center justify-center py-8 space-y-4">
                {/* SVG circular loading spinner */}
                <svg className="animate-spin h-10 w-10 text-purple-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="text-xs font-black uppercase text-purple-700 animate-pulse">
                  Verifying transaction details...
                </p>
              </div>
            ) : (
              <form onSubmit={handlePaymentSubmit} className="space-y-4 text-xs font-bold">
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-wider text-gray-700">Cardholder Name</label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full bg-white border-2 border-black text-black px-3.5 py-2.5 rounded-none focus:outline-none focus:bg-yellow-50 font-bold"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-wider text-gray-700">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4000 1234 5678 9010"
                    maxLength={19}
                    className="w-full bg-white border-2 border-black text-black px-3.5 py-2.5 rounded-none focus:outline-none focus:bg-yellow-50 font-bold font-mono"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-wider text-gray-700">Expiry (MM/YY)</label>
                    <input
                      type="text"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      placeholder="12/28"
                      maxLength={5}
                      className="w-full bg-white border-2 border-black text-black px-3.5 py-2.5 rounded-none focus:outline-none focus:bg-yellow-50 font-bold font-mono"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-wider text-gray-700">CVV</label>
                    <input
                      type="password"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      placeholder="•••"
                      maxLength={3}
                      className="w-full bg-white border-2 border-black text-black px-3.5 py-2.5 rounded-none focus:outline-none focus:bg-yellow-50 font-bold font-mono"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#86efac] hover:bg-[#4ade80] active:bg-[#22c55e] text-black font-black text-xs uppercase py-3 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px] transition-all cursor-pointer"
                >
                  Pay & Confirm Slot
                </button>
              </form>
            )}
          </div>
        </>
      ) : (
        /* Success Screen Ticket Stub */
        <div className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center space-y-6 animate-scaleUp relative overflow-hidden">
          {/* Confirmed Ticket Header stamp */}
          <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full border-4 border-[#22c55e] border-dashed rotate-12 flex items-center justify-center opacity-20 pointer-events-none select-none">
            <span className="text-xs font-black uppercase text-[#22c55e] tracking-widest">PAID</span>
          </div>

          <div className="w-16 h-16 rounded-full bg-[#86efac] border-4 border-black mx-auto flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xl font-black uppercase tracking-tight text-[#047857]">Slot Secured!</h3>
            <p className="text-xs font-bold text-gray-500 uppercase">Your booking has been successfully confirmed.</p>
          </div>

          {/* Simulated Ticket details */}
          <div className="border-t-4 border-b-4 border-black border-dashed py-4 text-xs font-bold font-mono text-left space-y-1.5 bg-gray-50 p-4">
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-sans mb-1.5">Booking Ticket</p>
            <p>ARENA: {name}</p>
            <p>DATE: {formattedDate}</p>
            <p>SESSION: {timeSlot?.startTime} - {timeSlot?.endTime}</p>
            <p>FEE: ₹{pricePerHour} (Paid)</p>
            <p className="text-[10px] text-gray-500 pt-2 border-t border-gray-200 mt-2">
              TRANS ID: TX_{Math.floor(100000 + Math.random() * 900000)}
            </p>
          </div>

          <button
            onClick={handleFinish}
            className="w-full bg-[#c084fc] hover:bg-[#a855f7] active:bg-[#7e22ce] text-black font-black text-xs uppercase py-3 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 cursor-pointer"
          >
            Go to My Bookings
          </button>
        </div>
      )}
    </div>
  );
}
