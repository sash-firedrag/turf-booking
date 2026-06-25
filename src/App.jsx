import React, { useState } from 'react';
import AuthView from './components/AuthView';
import DashboardLayout from './components/DashboardLayout';
import TurfCard from './components/TurfCard';
import SlotPicker from './components/SlotPicker';
import CheckoutForm from './components/CheckoutForm';
import OwnerOverview from './components/OwnerOverview';
import OwnerTurfs from './components/OwnerTurfs';
import OwnerBookings from './components/OwnerBookings';
import OwnerSlots from './components/OwnerSlots';

// --- initial Mock Database ---
const INITIAL_TURFS = [
  {
    _id: 't1',
    name: 'Camp Nou Arena',
    description: 'A premium, professional 7v7 natural grass pitch with floodlights, locker rooms, and spectator seating.',
    location: { address: '45 Stadium Ave', city: 'Barcelona' },
    pricePerHour: 75,
    facilities: ['Floodlights', 'Locker Room', 'Showers', 'Parking'],
    rating: 4.9,
    operatingHours: { open: '08:00', close: '22:00' },
  },
  {
    _id: 't2',
    name: 'Wembley Futsal Club',
    description: 'Indoor FIFA certified turf field with high-performance shock absorption flooring. Ideal for fast paced 5v5 futsal.',
    location: { address: '12 Wembley Park', city: 'London' },
    pricePerHour: 50,
    facilities: ['Locker Room', 'Drinking Water', 'Restroom', 'First Aid'],
    rating: 4.7,
    operatingHours: { open: '09:00', close: '23:00' },
  },
  {
    _id: 't3',
    name: 'San Siro Turf Hub',
    description: 'Premium outdoor astroturf court surrounded by beautiful greenery. Offers night light booking and refreshment lounge.',
    location: { address: '9 Milan Bypass', city: 'Milan' },
    pricePerHour: 60,
    facilities: ['Floodlights', 'Parking', 'Cafeteria', 'Restroom'],
    rating: 4.8,
    operatingHours: { open: '06:00', close: '22:00' },
  },
];

const INITIAL_BOOKINGS = [
  {
    _id: 'b1',
    user: { name: 'Jane Player', email: 'jane@player.com', phone: '9876543210' },
    turf: { name: 'Camp Nou Arena' },
    date: new Date(),
    timeSlot: { startTime: '18:00', endTime: '19:00' },
    pricePaid: 75,
    paymentStatus: 'paid',
    bookingStatus: 'confirmed',
  },
  {
    _id: 'b2',
    user: { name: 'Michael Jordan', email: 'jordan@bulls.com', phone: '1234567890' },
    turf: { name: 'Wembley Futsal Club' },
    date: new Date(),
    timeSlot: { startTime: '19:00', endTime: '20:00' },
    pricePaid: 50,
    paymentStatus: 'pending',
    bookingStatus: 'confirmed',
  },
];

export default function App() {
  // Session States
  const [currentUser, setCurrentUser] = useState(null); // null means show AuthView
  const [activeTab, setActiveTab] = useState('explore'); // Tab within Dashboard

  // Booking Flow Steps (Player Only)
  // 'listings' | 'slot_picker' | 'checkout'
  const [bookingStep, setBookingStep] = useState('listings');
  const [selectedTurf, setSelectedTurf] = useState(null);
  const [selectedSlotDetails, setSelectedSlotDetails] = useState(null);

  // Core Mocks Database
  const [turfs, setTurfs] = useState(INITIAL_TURFS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [notification, setNotification] = useState('');

  // Notification Helper
  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  // --- Auth Handlers ---
  const handleLogin = (userSession) => {
    setCurrentUser(userSession);
    setActiveTab(userSession.role === 'player' ? 'explore' : 'overview');
    setBookingStep('listings');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('explore');
    setBookingStep('listings');
    setSelectedTurf(null);
    setSelectedSlotDetails(null);
    showNotification('Logged out successfully.');
  };

  // --- Player Booking Operations ---
  const handleStartBooking = (turf) => {
    setSelectedTurf(turf);
    setBookingStep('slot_picker');
  };

  const handleSelectSlot = (slotDetails) => {
    setSelectedSlotDetails(slotDetails);
    setBookingStep('checkout');
  };

  const handlePaymentSuccess = (newBookingPayload) => {
    // Generate new booking database entry
    const finalBooking = {
      _id: 'b' + (bookings.length + 1),
      user: {
        name: currentUser.name,
        email: currentUser.email,
        phone: currentUser.phone,
      },
      ...newBookingPayload,
    };

    // Seed into bookings array
    setBookings((prev) => [finalBooking, ...prev]);
    showNotification(`Booking secured for ${newBookingPayload.turf.name}!`);

    // Reset flow and open history tab
    setBookingStep('listings');
    setSelectedTurf(null);
    setSelectedSlotDetails(null);
    setActiveTab('bookings');
  };

  // --- Owner Listing Operations ---
  const handleAddTurf = (newTurf) => {
    const turfPayload = {
      _id: 't' + (turfs.length + 1),
      ...newTurf,
      rating: 5.0,
    };
    setTurfs((prev) => [...prev, turfPayload]);
    showNotification(`Published arena "${newTurf.name}" successfully.`);
  };

  const handleUpdateTurf = (turfId, updatedDetails) => {
    setTurfs((prev) =>
      prev.map((t) => (t._id === turfId ? { ...t, ...updatedDetails } : t))
    );
    showNotification('Arena listing updated successfully!');
  };

  const handleDeleteTurf = (turfId) => {
    const turf = turfs.find((t) => t._id === turfId);
    setTurfs((prev) => prev.filter((t) => t._id !== turfId));
    showNotification(`Archived and deleted "${turf?.name}" arena.`);
  };

  const handleCancelBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) =>
        b._id === bookingId ? { ...b, bookingStatus: 'cancelled' } : b
      )
    );
    showNotification('Booking slot released. Calendar is now updated.');
  };

  // Compute Owner Analytics
  const getAnalyticsData = () => {
    // Filter out only confirmed, active bookings for revenue computation
    const activeBookings = bookings.filter((b) => b.bookingStatus === 'confirmed');
    
    // Check bookings belonging to this owner
    // For mock setup, matches any booking against loaded turfs
    const totalRevenue = activeBookings
      .filter((b) => b.paymentStatus === 'paid')
      .reduce((sum, b) => sum + b.pricePaid, 0);

    return {
      activeTurfsCount: turfs.length,
      totalBookings: bookings.length,
      totalRevenue,
      occupancyRate: Math.round((activeBookings.length / (turfs.length * 15 * 30)) * 1000) || 52,
    };
  };

  // If no active session, render Auth page
  if (!currentUser) {
    return <AuthView onLogin={handleLogin} />;
  }

  const isOwner = currentUser.role === 'owner';

  return (
    <div className="relative min-h-screen">
      {/* Visual alerts toast */}
      {notification && (
        <div className="fixed top-22 right-6 z-50 bg-[#86efac] text-black font-black uppercase text-xs px-4 py-3 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-slideIn">
          {notification}
        </div>
      )}

      {/* Main Dashboard Panel Layout */}
      <DashboardLayout
        role={currentUser.role}
        activeTab={activeTab}
        user={currentUser}
        onLogout={handleLogout}
        onTabChange={(tab) => {
          setActiveTab(tab);
          // If player switches tab, reset the slot picker flow
          if (!isOwner) setBookingStep('listings');
        }}
      >

        {/* A. PLAYER VIEWS */}
        {!isOwner && (
          <div className="space-y-6">
            {activeTab === 'explore' && (
              <>
                {bookingStep === 'listings' && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-black uppercase tracking-tight mb-1">Available Soccer & Futsal Arenas</h2>
                      <p className="text-sm font-bold text-gray-600">Select an arena near you and secure an hourly play session.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {turfs.map((turf) => (
                        <TurfCard
                          key={turf._id}
                          turf={turf}
                          onBookClick={handleStartBooking}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {bookingStep === 'slot_picker' && (
                  <SlotPicker
                    turf={selectedTurf}
                    bookings={bookings}
                    onSelectSlot={handleSelectSlot}
                    onBack={() => setBookingStep('listings')}
                  />
                )}

                {bookingStep === 'checkout' && (
                  <CheckoutForm
                    turf={selectedTurf}
                    bookingDetails={selectedSlotDetails}
                    onPaymentSuccess={handlePaymentSuccess}
                    onBack={() => setBookingStep('slot_picker')}
                  />
                )}
              </>
            )}

            {activeTab === 'bookings' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-black uppercase tracking-tight mb-1">My Bookings History</h2>
                  <p className="text-sm font-bold text-gray-600">View active slot reservations and transaction stubs.</p>
                </div>

                <div className="space-y-4">
                  {bookings
                    .filter((b) => b.user.email === currentUser.email)
                    .map((booking) => {
                      const formattedDate = new Date(booking.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      });
                      const isCancelled = booking.bookingStatus === 'cancelled';

                      return (
                        <div
                          key={booking._id}
                          className={`bg-white border-4 border-black p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                            isCancelled ? 'opacity-65' : ''
                          }`}
                        >
                          <div className="space-y-1">
                            <span
                              className={`border border-black font-black text-[9px] uppercase px-2 py-0.5 ${
                                isCancelled ? 'bg-red-200' : 'bg-[#a7f3d0]'
                              }`}
                            >
                              {booking.bookingStatus}
                            </span>
                            <h4 className="text-lg font-black uppercase pt-1.5">{booking.turf.name}</h4>
                            <p className="text-xs font-bold text-gray-600 uppercase font-mono">
                              {formattedDate} | {booking.timeSlot?.startTime} - {booking.timeSlot?.endTime}
                            </p>
                          </div>
                          <div className="text-left sm:text-right flex flex-col gap-1 sm:items-end">
                            <span className={`text-lg font-black ${isCancelled ? 'text-gray-500 line-through' : 'text-emerald-700'}`}>
                              ₹{booking.pricePaid}
                            </span>
                            <span className="text-[10px] font-bold text-gray-500 uppercase font-mono">
                              Payment: {booking.paymentStatus}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="bg-white border-4 border-black p-8 max-w-lg shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-4">
                <h3 className="text-xl font-black uppercase">User Profile Portal</h3>
                <div className="space-y-2 font-bold text-sm">
                  <p>NAME: <span className="font-normal text-gray-700">{currentUser.name}</span></p>
                  <p>EMAIL: <span className="font-normal text-gray-700">{currentUser.email}</span></p>
                  <p>CONTACT: <span className="font-normal text-gray-700">{currentUser.phone}</span></p>
                  <p>PORTAL PROFILE: <span className="font-normal text-gray-700">PLAYER / TEAM CAPTAIN</span></p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* B. OWNER VIEWS */}
        {isOwner && (
          <div className="space-y-6">
            {activeTab === 'overview' && (
              <OwnerOverview analyticsData={getAnalyticsData()} />
            )}

            {activeTab === 'my-turfs' && (
              <OwnerTurfs
                turfs={turfs}
                onAddTurf={handleAddTurf}
                onUpdateTurf={handleUpdateTurf}
                onDeleteTurf={handleDeleteTurf}
              />
            )}

            {activeTab === 'owner-bookings' && (
              <OwnerBookings
                bookings={bookings}
                onCancelBooking={handleCancelBooking}
              />
            )}

            {activeTab === 'slot-availability' && (
              <OwnerSlots
                turfs={turfs}
                bookings={bookings}
                onCancelBooking={handleCancelBooking}
                onBlockSlot={(turfId, date, slot) => {
                  const turfName = turfs.find((t) => t._id === turfId)?.name || 'Unknown Turf';
                  const newBlockBooking = {
                    _id: 'b' + (bookings.length + 1),
                    user: {
                      name: 'Blocked (Owner)',
                      email: currentUser.email,
                      phone: currentUser.phone || 'N/A',
                    },
                    turf: { name: turfName },
                    date: date,
                    timeSlot: slot,
                    pricePaid: 0,
                    paymentStatus: 'paid',
                    bookingStatus: 'confirmed',
                  };
                  setBookings((prev) => [newBlockBooking, ...prev]);
                  showNotification(`Slot ${slot.startTime} has been manually blocked.`);
                }}
              />
            )}

            {activeTab === 'owner-settings' && (
              <div className="bg-white border-4 border-black p-8 max-w-lg shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-4">
                <h3 className="text-xl font-black uppercase text-black">Arena Settings</h3>
                <div className="space-y-2 font-bold text-sm">
                  <p>Vendor Admin Name: <span className="font-normal text-gray-700">{currentUser.name}</span></p>
                  <p>Registered Email: <span className="font-normal text-gray-700">{currentUser.email}</span></p>
                  <p>Verified Contacts: <span className="font-normal text-gray-700">{currentUser.phone}</span></p>
                  <p>Payout Mode: <span className="font-normal text-gray-700">Direct Bank Transfer (Instant settle)</span></p>
                </div>
              </div>
            )}
          </div>
        )}
      </DashboardLayout>
    </div>
  );
}
