import React from 'react';

/**
 * DashboardLayout - Core layout shell for TurfSpace.
 * Supports:
 * - Desktop sidebar (hidden on mobile).
 * - Sticky bottom navigation bar for mobile (hidden on desktop).
 * - Main content container.
 * - Dynamic theme states: Neo-Brutalist Light (Player) vs Sleek Dark Mode (Owner).
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Main content to render.
 * @param {string} props.role - User role ('player' | 'owner'). Defaults to 'player'.
 * @param {string} props.activeTab - Active tab identifier for highlighting navigation items.
 * @param {function} props.onTabChange - Callback function when user clicks on a navigation item.
 */
export default function DashboardLayout({
  children,
  role = 'player',
  activeTab = 'explore',
  onTabChange = () => {},
  user,
  onLogout,
}) {
  const isOwner = role === 'owner';

  // Navigation Configs based on Role
  const playerNavigation = [
    {
      id: 'explore',
      label: 'Explore Turfs',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
    },
    {
      id: 'bookings',
      label: 'My Bookings',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 3V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    },
  ];

  const ownerNavigation = [
    {
      id: 'overview',
      label: 'Overview',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
        </svg>
      ),
    },
    {
      id: 'my-turfs',
      label: 'My Turfs',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      id: 'owner-bookings',
      label: 'Manage Bookings',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
    },
    {
      id: 'slot-availability',
      label: 'Slot Availability',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 3V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      id: 'owner-settings',
      label: 'Settings',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  const navigation = isOwner ? ownerNavigation : playerNavigation;

  // --- Theme Classes ---
  const containerClass = 'min-h-screen bg-[#fafaf9] text-black flex flex-col md:flex-row font-sans';

  const sidebarClass = 'hidden md:flex md:w-68 md:flex-col bg-white border-r-4 border-black';

  const bottomNavClass = 'md:hidden fixed bottom-0 left-0 right-0 h-18 bg-white border-t-4 border-black flex items-center justify-around px-2 z-50 shadow-[0_-4px_0_0_rgba(0,0,0,1)]';

  const mainAreaClass = 'flex-1 flex flex-col overflow-y-auto pb-20 md:pb-6';

  const headerClass = 'h-20 border-b-4 border-black flex items-center justify-between px-6 bg-white sticky top-0 z-40';

  const logoTextClass = 'text-2xl font-black uppercase tracking-tightest';

  return (
    <div className={containerClass}>
      {/* 1. Desktop Sidebar */}
      <aside className={sidebarClass}>
        {/* Brand Logo Header */}
        <div className="flex items-center justify-center p-6 border-b-4 border-black bg-[#7c3aed] text-white">
          <div className="flex items-center gap-2">
            {/* Direct SVG Ball Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2m4.6-2.065a9 9 0 10-18.19 0" />
            </svg>
            <span className="text-2xl font-black tracking-tighter uppercase">
              TurfSpace
            </span>
          </div>
        </div>

        {/* Navigation Items (Desktop) */}
        <nav className="flex-1 px-4 py-6 space-y-3">
          {navigation.map((item) => {
            const isActive = activeTab === item.id;
            const itemClass = `flex items-center gap-4 px-4 py-3 rounded-none font-black transition-all duration-150 border-2 ${
              isActive
                ? 'bg-[#a7f3d0] text-black border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] translate-x-[-2px] translate-y-[-2px]'
                : 'bg-white text-black border-transparent hover:bg-gray-100 hover:border-black'
            }`;

            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`${itemClass} w-full text-left`}
              >
                <span className={isActive ? 'text-[#047857]' : ''}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Account / Footer */}
        <div 
          onClick={() => onTabChange(isOwner ? 'owner-settings' : 'profile')}
          className="p-4 border-t-4 border-black bg-gray-50 hover:bg-gray-200 cursor-pointer active:bg-gray-300 transition-colors duration-150 group"
        >
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black ${
              isOwner ? 'bg-[#bae6fd]' : 'bg-[#f472b6]'
            }`}>
              {user?.name ? user.name.charAt(0).toUpperCase() : (isOwner ? 'O' : 'P')}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-black truncate group-hover:underline">
                {user?.name || (isOwner ? 'Vendor Admin' : 'John Player')}
              </p>
              <p className="text-xs text-gray-650 truncate">
                {user?.email || (isOwner ? 'owner@turfspace.com' : 'player@turfspace.com')}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. Main Content Area */}
      <main className={mainAreaClass}>
        {/* Header (Desktop + Mobile) */}
        <header className={headerClass}>
          {/* Logo on mobile / Title on desktop */}
          <div className="flex items-center gap-2 md:gap-0">
            <div className="md:hidden flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2m4.6-2.065a9 9 0 10-18.19 0" />
              </svg>
              <span className={logoTextClass}>TurfSpace</span>
            </div>
            <h1 className="hidden md:block text-2xl font-black text-black">
              {isOwner ? 'Owner Console' : 'Find Your Turf'}
            </h1>
          </div>

          {/* Quick Header actions */}
          <div className="flex items-center gap-3">
            <span className="text-xs px-3 py-1.5 rounded-full font-bold uppercase bg-[#fef08a] text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              {role} portal
            </span>
            {onLogout && (
              <button
                onClick={onLogout}
                className="text-xs uppercase font-black px-3 py-1.5 border-2 border-black bg-white text-black hover:bg-gray-100 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
              >
                Logout
              </button>
            )}
          </div>
        </header>

        {/* Dynamic Inner Content */}
        <div className="p-4 md:p-8 flex-1">
          {children}
        </div>
      </main>

      {/* 3. Sticky Bottom Navigation Bar (Mobile only) */}
      <nav className={bottomNavClass}>
        {navigation.map((item) => {
          const isActive = activeTab === item.id;
          const btnClass = `flex flex-col items-center justify-center w-14 h-14 border-2 transition-all duration-150 ${
            isActive 
              ? 'bg-[#a7f3d0] border-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] translate-x-[-1px] translate-y-[-1px]' 
              : 'bg-white border-transparent text-gray-700'
          }`;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={btnClass}
              aria-label={item.label}
            >
              {item.icon}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
