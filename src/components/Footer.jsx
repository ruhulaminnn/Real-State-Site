import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">

        {/* কলাম ১: আমাদের সম্পর্কে */}
        <div>
          <h3 className="text-xl font-bold mb-4">REAL ESTATE OFFICE</h3>
          <p className="text-slate-400 text-sm">
            Expert real estate agents serving Yonkers and all of Westchester County. 
            We are dedicated to helping you achieve your real estate goals.
          </p>
        </div>

        {/* কলাম ২: সার্ভিস এরিয়া */}
        <div>
          <h3 className="text-xl font-bold mb-4">Service Areas</h3>
          <ul className="text-slate-400 text-sm space-y-2">
            <li>Yonkers, NY</li>
            <li>Bronxville & Scarsdale</li>
            <li>White Plains & Eastchester</li>
            <li>Hastings-on-Hudson</li>
          </ul>
        </div>

        {/* কলাম ৩: কন্টাক্ট */}
        <div>
          <h3 className="text-xl font-bold mb-4">Contact Us</h3>
          <p className="text-slate-400 text-sm">
            Address: Westchester, New York<br />
            Email: info@realestateyonkers.com<br />
            Phone: CALL NOW TODAY
          </p>
        </div>
      </div>

      <div className="border-t border-slate-800 mt-10 pt-6 text-center text-slate-500 text-xs">
        <p>© 2026 Real Estate Office of Cesar Zuniga. All Rights Reserved.</p>
        <p className="mt-2 italic text-slate-600">Built with love for Popy.</p>
      </div>
    </footer>
  );
};

export default Footer;
