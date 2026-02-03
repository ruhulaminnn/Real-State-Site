import React from 'react';

const Sellers = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* বাম পাশে ছবি - একটি আধুনিক লাক্সারি ড্রয়িং রুম */}
        <div className="md:w-1/2">
          <img 
            src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800" 
            alt="Luxury Interior" 
            className="rounded-3xl shadow-2xl w-full h-[450px] object-cover border-8 border-slate-50"
          />
        </div>

        {/* ডান পাশে কন্টেন্ট */}
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">
            Selling Your Home?
          </h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            Selling a home in the Westchester market is an art. If you are led with the proper expertise and advice, you can end up achieving huge success with your sale.
          </p>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Choose us when you want to work with a dedicated group of listing agents. We ensure your home is displayed as the very best that it can be.
          </p>
          <button className="bg-slate-900 text-white px-10 py-4 rounded-full font-bold hover:bg-blue-600 transition-all shadow-lg">
            List Your Property
          </button>
        </div>
      </div>
    </section>
  );
};

export default Sellers;
