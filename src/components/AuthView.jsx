import React, { useState } from 'react';

/**
 * AuthView - Role-based Login and Signup forms.
 * Player view uses Neo-Brutalist Light styling.
 * Owner view uses Sleek Dark Mode styling.
 *
 * @param {Object} props
 * @param {function} props.onLogin - Callback returning authenticated user session
 */
export default function AuthView({ onLogin = () => {} }) {
  const [role, setRole] = useState('player'); // 'player' | 'owner'
  const [isRegistering, setIsRegistering] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const isOwner = role === 'owner';

  const handleRoleToggle = (selectedRole) => {
    setRole(selectedRole);
    setErrorMessage('');
    setIsRegistering(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password || (isRegistering && (!name || !phone))) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    // Pass the user details to simulated login handler
    onLogin({
      name: isRegistering ? name : (isOwner ? 'Default Owner Vendor' : 'John Player'),
      email,
      role,
      phone: isRegistering ? phone : (isOwner ? '1234567890' : '1122334455'),
    });
  };

  // Theme styling definitions
  const containerClass = 'min-h-screen bg-[#fafaf9] text-black flex items-center justify-center p-4 font-sans';

  const cardClass = 'bg-white border-4 border-black p-8 w-full max-w-md shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-6';

  const inputClass = 'w-full bg-white border-2 border-black text-black px-3.5 py-2.5 rounded-none focus:outline-none focus:bg-yellow-50 font-bold text-xs';

  const btnClass = isOwner
    ? 'w-full bg-[#86efac] hover:bg-[#4ade80] active:bg-[#22c55e] text-black font-black text-xs uppercase py-3 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 cursor-pointer'
    : 'w-full bg-[#c084fc] hover:bg-[#a855f7] active:bg-[#7e22ce] text-black font-black text-xs uppercase py-3 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 cursor-pointer';

  return (
    <div className={containerClass}>
      <div className={cardClass}>
        {/* Logo Section */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2m4.6-2.065a9 9 0 10-18.19 0" />
            </svg>
            <span className="text-2xl font-black tracking-tighter uppercase text-black">
              TurfSpace
            </span>
          </div>
          <p className="text-[10px] uppercase tracking-wider font-bold text-gray-600">
            Direct Multi-Vendor Arena Booking
          </p>
        </div>

        {/* Role Select Tabs */}
        <div className="grid grid-cols-2 p-1 gap-1 bg-gray-100 border-2 border-black">
          <button
            type="button"
            onClick={() => handleRoleToggle('player')}
            className={`py-2 text-[10px] font-black uppercase cursor-pointer transition-all ${
              !isOwner
                ? 'bg-black text-white'
                : 'text-gray-600 hover:text-black font-bold'
            }`}
          >
            Player
          </button>
          <button
            type="button"
            onClick={() => handleRoleToggle('owner')}
            className={`py-2 text-[10px] font-black uppercase cursor-pointer transition-all ${
              isOwner
                ? 'bg-black text-white'
                : 'text-gray-600 hover:text-black font-bold'
            }`}
          >
            Turf Owner
          </button>
        </div>

        {/* Header Text */}
        <div className="text-center">
          <h2 className="text-lg font-black uppercase">
            {isRegistering ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p className="text-[11px] font-bold text-gray-500">
            {isRegistering
              ? `Sign up to book or list turf courts`
              : `Sign in as ${role === 'player' ? 'Player' : 'Owner Admin'}`}
          </p>
        </div>

        {/* Error message */}
        {errorMessage && (
          <div className="p-3 text-xs font-bold border-2 border-black bg-[#fecaca] text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            {errorMessage}
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegistering && (
            <>
              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-700">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className={inputClass}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-700">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 98765-43210"
                  className={inputClass}
                  required
                />
              </div>
            </>
          )}

          <div className="space-y-1">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-700">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@domain.com"
              className={inputClass}
              required
            />
          </div>

          <div className="space-y-1">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={inputClass}
              required
            />
          </div>

          <button type="submit" className={btnClass}>
            {isRegistering ? 'Sign Up' : 'Sign In'}
          </button>
        </form>

        {/* Register switcher */}
        <div className="text-center text-[11px] font-bold pt-2 border-t-2 border-black">
          <span className="text-gray-500">
            {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
          </span>
          <button
            type="button"
            onClick={() => {
              setIsRegistering(!isRegistering);
              setErrorMessage('');
            }}
            className="hover:underline bg-transparent border-none p-0 cursor-pointer text-[#7c3aed] font-black"
          >
            {isRegistering ? 'Sign In' : 'Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
}
