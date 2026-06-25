import React, { useState } from 'react';

/**
 * OwnerTurfs - Turf Listings Tab for Owners.
 * Supports Listing, Adding (Modal), Editing (Modal), and Deleting turfs.
 * Styled in the Sleek Dark Mode theme.
 *
 * @param {Object} props
 * @param {Array} props.turfs - List of turf items
 * @param {function} props.onAddTurf - Callback to trigger turf creation API
 * @param {function} props.onUpdateTurf - Callback to trigger turf edit API
 * @param {function} props.onDeleteTurf - Callback to trigger turf delete API
 */
export default function OwnerTurfs({
  turfs = [],
  onAddTurf = () => {},
  onUpdateTurf = () => {},
  onDeleteTurf = () => {},
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTurf, setEditingTurf] = useState(null);

  // Form State
  const initialFormState = {
    name: '',
    description: '',
    address: '',
    city: '',
    pricePerHour: '',
    openTime: '06:00',
    closeTime: '23:00',
    facilities: [],
  };
  const [formData, setFormData] = useState(initialFormState);

  const availableFacilities = [
    'Floodlights',
    'Locker Room',
    'Showers',
    'Drinking Water',
    'Parking',
    'Cafeteria',
    'Restroom',
    'First Aid',
  ];

  // Open modal for new turf
  const handleOpenAdd = () => {
    setEditingTurf(null);
    setFormData(initialFormState);
    setIsModalOpen(true);
  };

  // Open modal for editing turf
  const handleOpenEdit = (turf) => {
    setEditingTurf(turf);
    setFormData({
      name: turf.name,
      description: turf.description,
      address: turf.location?.address || '',
      city: turf.location?.city || '',
      pricePerHour: turf.pricePerHour,
      openTime: turf.operatingHours?.open || '06:00',
      closeTime: turf.operatingHours?.close || '23:00',
      facilities: turf.facilities || [],
    });
    setIsModalOpen(true);
  };

  // Handle text input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle facility checkbox changes
  const handleFacilityChange = (facility) => {
    setFormData((prev) => {
      const isSelected = prev.facilities.includes(facility);
      const updated = isSelected
        ? prev.facilities.filter((f) => f !== facility)
        : [...prev.facilities, facility];
      return { ...prev, facilities: updated };
    });
  };

  // Submit Form
  const handleSubmit = (e) => {
    e.preventDefault();

    // Map form state to the Turf schema format
    const turfPayload = {
      name: formData.name,
      description: formData.description,
      location: {
        address: formData.address,
        city: formData.city,
      },
      pricePerHour: parseFloat(formData.pricePerHour),
      operatingHours: {
        open: formData.openTime,
        close: formData.closeTime,
      },
      facilities: formData.facilities,
    };

    if (editingTurf) {
      onUpdateTurf(editingTurf._id, turfPayload);
    } else {
      onAddTurf(turfPayload);
    }

    setIsModalOpen(false);
  };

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
    <div className="space-y-6 animate-fadeIn">
      {/* Tab Header Action Bar */}
      <div className="flex items-center justify-between border-b-4 border-black pb-4">
        <div>
          <h4 className="text-2xl font-black text-black uppercase tracking-tight mb-1">My Arena Listings</h4>
          <p className="text-sm font-bold text-gray-600">Manage and catalog your turf properties</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="bg-[#c084fc] hover:bg-[#a855f7] active:bg-[#7e22ce] text-black font-black text-xs uppercase px-4 py-2.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 flex items-center gap-1.5 cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          <span>Add New Turf</span>
        </button>
      </div>

      {/* Grid of Turf Listings */}
      {turfs.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 border-4 border-dashed border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-black mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <h5 className="text-lg font-black text-black uppercase">No Turfs Listed Yet</h5>
          <p className="text-xs font-bold text-gray-600 max-w-sm text-center mt-1">
            Tap "Add New Turf" to list your first turf arena and start accepting reservations.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {turfs.map((turf) => (
            <div
              key={turf._id}
              className="w-full bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all duration-150 flex flex-col justify-between overflow-hidden"
            >
              {/* Fallback grass grid banner */}
              <div className="h-32 bg-gradient-to-br from-[#15803d] to-[#166534] relative flex items-center justify-center border-b-4 border-black select-none">
                <div className="absolute inset-0 opacity-15 pointer-events-none" style={{
                  backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
                  backgroundSize: '12px 12px'
                }}></div>
                {/* Center circle */}
                <div className="w-16 h-16 rounded-full border border-white/20 absolute"></div>
                {/* Center line */}
                <div className="w-full h-0.5 bg-white/20 absolute"></div>

                <div className="absolute top-3 right-3 bg-[#fef08a] text-black font-black text-[10px] px-2.5 py-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase">
                  {turf.operatingHours?.open} - {turf.operatingHours?.close}
                </div>
              </div>

              {/* Turf Content Info */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-start justify-between mb-1">
                    <h5 className="text-xl font-black tracking-tight leading-tight uppercase line-clamp-1">
                      {turf.name}
                    </h5>
                  </div>
                  
                  <div className="flex items-center gap-1 text-gray-700 text-xs font-bold mb-3 uppercase">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{turf.location?.address}, {turf.location?.city}</span>
                  </div>

                  <p className="text-xs font-semibold text-gray-600 leading-normal line-clamp-2">
                    {turf.description}
                  </p>

                  {/* Facilities list badges */}
                  <div className="flex flex-wrap gap-2 pt-3">
                    {turf.facilities?.map((fac, idx) => (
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

                {/* Listing Action Buttons */}
                <div className="flex items-center justify-between border-t-2 border-black pt-4 mt-2 gap-3">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-wider">Price/Hour</span>
                    <span className="text-xl font-black text-[#15803d]">
                      ₹{turf.pricePerHour}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleOpenEdit(turf)}
                      className="bg-[#bae6fd] hover:bg-[#7dd3fc] text-black font-black text-xs uppercase px-3.5 py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 flex items-center gap-1 cursor-pointer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Are you sure you want to delete ${turf.name}?`)) {
                          onDeleteTurf(turf._id);
                        }
                      }}
                      className="bg-[#fca5a5] hover:bg-[#f87171] text-black font-black p-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 cursor-pointer"
                      aria-label="Delete Turf"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. Add/Edit Overlay Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border-4 border-black w-full max-w-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden max-h-[90vh] flex flex-col animate-scaleUp">
            {/* Modal Header */}
            <div className="p-6 border-b-4 border-black flex items-center justify-between bg-[#c084fc] text-black">
              <h5 className="text-lg font-black uppercase tracking-wide">
                {editingTurf ? `Edit Turf: ${editingTurf.name}` : 'Create New Turf listing'}
              </h5>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-black hover:text-red-650 transition-colors font-black cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">
              <div className="space-y-1">
                <label className="block text-black font-black uppercase tracking-wider mb-1">Turf Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Arena Camp Nou"
                  className="w-full bg-white border-2 border-black text-black px-3.5 py-2.5 font-bold focus:outline-none focus:bg-[#fafaf9] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-black font-black uppercase tracking-wider mb-1">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe turf, size, layout details..."
                  className="w-full bg-white border-2 border-black text-black px-3.5 py-2.5 font-bold focus:outline-none focus:bg-[#fafaf9] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] h-20"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-black font-black uppercase tracking-wider mb-1">Street Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="45 Stadium Ave"
                    className="w-full bg-white border-2 border-black text-black px-3.5 py-2.5 font-bold focus:outline-none focus:bg-[#fafaf9] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-black font-black uppercase tracking-wider mb-1">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Barcelona"
                    className="w-full bg-white border-2 border-black text-black px-3.5 py-2.5 font-bold focus:outline-none focus:bg-[#fafaf9] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block text-black font-black uppercase tracking-wider mb-1">Price per Hour (₹)</label>
                  <input
                    type="number"
                    name="pricePerHour"
                    value={formData.pricePerHour}
                    onChange={handleInputChange}
                    placeholder="50"
                    className="w-full bg-white border-2 border-black text-black px-3.5 py-2.5 font-bold focus:outline-none focus:bg-[#fafaf9] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-black font-black uppercase tracking-wider mb-1">Opening Time</label>
                  <input
                    type="text"
                    name="openTime"
                    value={formData.openTime}
                    onChange={handleInputChange}
                    placeholder="06:00"
                    className="w-full bg-white border-2 border-black text-black px-3.5 py-2.5 font-bold focus:outline-none focus:bg-[#fafaf9] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-black font-black uppercase tracking-wider mb-1">Closing Time</label>
                  <input
                    type="text"
                    name="closeTime"
                    value={formData.closeTime}
                    onChange={handleInputChange}
                    placeholder="23:00"
                    className="w-full bg-white border-2 border-black text-black px-3.5 py-2.5 font-bold focus:outline-none focus:bg-[#fafaf9] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    required
                  />
                </div>
              </div>

              {/* Facilities Checkboxes */}
              <div className="space-y-2 pt-2">
                <label className="block text-black font-black uppercase tracking-wider">Select Amenities</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {availableFacilities.map((facility) => {
                    const isChecked = formData.facilities.includes(facility);
                    return (
                      <button
                        type="button"
                        key={facility}
                        onClick={() => handleFacilityChange(facility)}
                        className={`flex items-center justify-between px-3 py-2 border-2 text-left transition-all duration-105 cursor-pointer ${
                          isChecked
                            ? 'bg-[#a7f3d0] border-black text-black font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                            : 'bg-white border-black text-gray-750 shadow-none'
                        }`}
                      >
                        <span>{facility}</span>
                        {isChecked && (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Modal Footer Buttons */}
              <div className="flex items-center gap-3 pt-6 border-t-4 border-black mt-6 bg-white justify-end">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="bg-white border-2 border-black hover:bg-gray-100 text-black text-xs font-black uppercase px-4 py-2.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#a7f3d0] border-2 border-black hover:bg-[#86efac] text-black text-xs font-black uppercase px-6 py-2.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 cursor-pointer"
                >
                  {editingTurf ? 'Save Changes' : 'Publish Listing'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
