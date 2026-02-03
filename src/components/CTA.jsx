import React from 'react';

const CTA = () => {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* ব্যাকগ্রাউন্ড ইমেজ ও ডার্ক ওভারলে */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/7031406/pexels-photo-7031406.jpeg?auto=compress&cs=tinysrgb&w=1200" 
          alt="Luxury Real Estate Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900/80"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
          Ready to Find Your <br />
          <span className="text-blue-400">Dream Home in Westchester?</span>
        </h2>

        <p className="text-xl mb-10 opacity-90">
          Whether you are buying or selling, our expert team is here to guide you every step of the way.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <button className="bg-white text-blue-900 hover:bg-slate-100 px-10 py-4 rounded-full font-bold text-lg transition shadow-xl">
            CONTACT US TODAY
          </button>
          <button className="bg-blue-600 text-white hover:bg-blue-700 px-10 py-4 rounded-full font-bold text-lg transition shadow-xl border border-blue-400">
            VIEW LISTINGS
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
