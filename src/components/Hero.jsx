import React from 'react';

const Hero = () => {
  return (
    <section 
      className="relative w-full h-[550px] flex items-center justify-center text-white"
      style={{ 
        backgroundImage: 'url("https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80")', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center' 
      }}
    >
      {/* ছবির ওপর ডার্ক ওভারলে যাতে লেখা ফুটে ওঠে */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          Real Estate Agents and Brokers <br /> 
          <span className="text-blue-400">Yonkers, Westchester NY</span>
        </h1>

        <p className="text-lg md:text-xl mb-8 font-light">
          Providing expert real estate services for buyers and sellers in Westchester.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-3 rounded-lg font-bold transition duration-300">
            CALL NOW
          </button>
          <button className="bg-white hover:bg-slate-100 text-slate-900 px-10 py-3 rounded-lg font-bold transition duration-300">
            LEARN MORE
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
