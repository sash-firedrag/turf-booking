import React from 'react';

export default function OwnerOverview({ analyticsData }) {
  const {
    activeTurfsCount = 3,
    totalBookings = 142,
    totalRevenue = 5640,
    occupancyRate = 68,
  } = analyticsData || {};

  const weeklyData = [
    { day: 'Mon', revenue: 420 },
    { day: 'Tue', revenue: 680 },
    { day: 'Wed', revenue: 540 },
    { day: 'Thu', revenue: 980 },
    { day: 'Fri', revenue: 1250 },
    { day: 'Sat', revenue: 1800 },
    { day: 'Sun', revenue: 1450 },
  ];

  const maxRevenue = Math.max(...weeklyData.map((d) => d.revenue));
  const points = weeklyData
    .map((d, index) => {
      const x = 30 + index * 55;
      const y = 130 - (d.revenue / maxRevenue) * 100;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <p className="text-gray-600 text-xs font-bold uppercase tracking-wider mb-2">Total Revenue</p>
          <div className="flex items-center gap-1.5">
            <h3 className="text-3xl font-black text-black">
              ₹{totalRevenue.toLocaleString()}
            </h3>
            <span className="text-emerald-700 bg-emerald-100 border border-black text-[10px] font-black uppercase px-2 py-0.5 ml-2 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
              +12.4%
            </span>
          </div>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wide mt-4">Calculated from confirmed bookings</p>
        </div>

        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <p className="text-gray-600 text-xs font-bold uppercase tracking-wider mb-2">Total Bookings</p>
          <div className="flex items-center gap-1.5">
            <h3 className="text-3xl font-black text-black">
              {totalBookings}
            </h3>
            <span className="text-cyan-700 bg-cyan-100 border border-black text-[10px] font-black uppercase px-2 py-0.5 ml-2 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
              +8.7%
            </span>
          </div>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wide mt-4">Across all active arenas</p>
        </div>

        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <p className="text-gray-600 text-xs font-bold uppercase tracking-wider mb-2">Active Turfs</p>
          <div className="flex items-center gap-1.5">
            <h3 className="text-3xl font-black text-black">
              {activeTurfsCount}
            </h3>
            <span className="text-purple-700 bg-purple-100 border border-black text-[10px] font-black uppercase px-2 py-0.5 ml-2 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
              Listings
            </span>
          </div>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wide mt-4">Live and available for booking</p>
        </div>

        <div className="bg-white border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <p className="text-gray-600 text-xs font-bold uppercase tracking-wider mb-2">Average Occupancy</p>
          <div className="flex items-center gap-1.5">
            <h3 className="text-3xl font-black text-black">
              {occupancyRate}%
            </h3>
            <span className="text-amber-700 bg-amber-100 border border-black text-[10px] font-black uppercase px-2 py-0.5 ml-2 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
              Target: 75%
            </span>
          </div>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wide mt-4">Based on operating slot counts</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="text-lg font-black text-black uppercase">Weekly Revenue Trend</h4>
              <p className="text-xs font-bold text-gray-600">Gross billing performance over the last 7 days</p>
            </div>
            <select className="bg-white border-2 border-black text-xs text-black font-black uppercase px-3 py-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] focus:outline-none cursor-pointer">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>

          <div className="w-full h-48 sm:h-60 flex items-center justify-center">
            <svg
              className="w-full h-full text-black overflow-visible"
              viewBox="0 0 400 150"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              <line x1="30" y1="30" x2="380" y2="30" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="30" y1="80" x2="380" y2="80" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="30" y1="130" x2="380" y2="130" stroke="#000000" strokeWidth="2.5" />

              <path
                d={`M30,130 L${points} L360,130 Z`}
                fill="url(#chartGradient)"
              />

              <polyline
                fill="none"
                stroke="#7c3aed"
                strokeWidth="4"
                points={points}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {weeklyData.map((d, index) => {
                const x = 30 + index * 55;
                const y = 130 - (d.revenue / maxRevenue) * 100;
                return (
                  <g key={index} className="group/node cursor-pointer">
                    <circle
                      cx={x}
                      cy={y}
                      r="5"
                      fill="#a7f3d0"
                      stroke="#000000"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}

              {weeklyData.map((d, index) => {
                const x = 30 + index * 55;
                return (
                  <text
                    key={index}
                    x={x}
                    y="146"
                    className="fill-black font-mono text-[10px] font-black"
                    textAnchor="middle"
                  >
                    {d.day}
                  </text>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <div>
            <h4 className="text-lg font-black text-black uppercase">Popular Slots</h4>
            <p className="text-xs font-bold text-gray-600">Most booked operating hours</p>
          </div>

          <div className="space-y-3">
            {[
              { time: '18:00 - 19:00', pct: 94, color: 'bg-[#7c3aed]' },
              { time: '19:00 - 20:00', pct: 88, color: 'bg-[#a7f3d0]' },
              { time: '17:00 - 18:00', pct: 76, color: 'bg-[#f472b6]' },
              { time: '20:00 - 21:00', pct: 64, color: 'bg-[#fef08a]' },
            ].map((slot, index) => (
              <div key={index} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-black">
                  <span className="font-mono">{slot.time}</span>
                  <span className="font-black">{slot.pct}% booked</span>
                </div>
                <div className="h-4 bg-white border-2 border-black overflow-hidden shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                  <div
                    className={`h-full border-r-2 border-black ${slot.color}`}
                    style={{ width: `${slot.pct}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t-4 border-black">
            <h5 className="text-xs font-black uppercase tracking-wider text-black mb-2">Vendor Tips</h5>
            <p className="text-xs text-gray-700 font-medium leading-relaxed">
              Adding floodlights as an available amenity can increase bookings by up to 35% in evening slots. Consider running discount promotions for morning slots (08:00 - 11:00).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
