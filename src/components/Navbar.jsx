import React from 'react';

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
      {/* লোগো অংশ */}
      <div className="text-xl font-bold text-blue-900 flex items-center">
        REAL ESTATE <span className="text-blue-600 ml-1 italic">OFFICE</span>
      </div>

      {/* মেনু আইটেম (ইংরেজি কন্টেন্ট) */}
      <div className="hidden md:flex space-x-8 text-slate-700 font-medium">
        <a href="#" className="hover:text-blue-600">Home</a>
        <a href="#" className="hover:text-blue-600">About</a>
        <a href="#" className="hover:text-blue-600">Services</a>
        <a href="#" className="hover:text-blue-600">Contact</a>
      </div>

      {/* কল বাটন - সরাসরি ওই ওয়েবসাইটের মতো */}
      <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition">
        Call Now
      </button>
    </nav>
  );
};

export default Navbar;
