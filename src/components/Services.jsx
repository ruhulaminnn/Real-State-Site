import React from 'react';

const Services = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Our Services</h2>
          <p className="text-slate-600">Specializing in Yonkers and Westchester real estate services.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Service 1: Buyers */}
          <div className="p-8 border border-slate-100 rounded-2xl hover:shadow-xl transition shadow-sm bg-slate-50">
            <h3 className="text-xl font-bold mb-4 text-blue-600">For Buyers</h3>
            <p className="text-slate-600 mb-4">We help you find the right home at the right price, offering friendly professional guidance.</p>
          </div>

          {/* Service 2: Sellers */}
          <div className="p-8 border border-slate-100 rounded-2xl hover:shadow-xl transition shadow-sm bg-slate-50">
            <h3 className="text-xl font-bold mb-4 text-blue-600">For Sellers</h3>
            <p className="text-slate-600 mb-4">Selling a home is an art. We use the proper expertise and advice to achieve success with your sale.</p>
          </div>

          {/* Service 3: Locations */}
          <div className="p-8 border border-slate-100 rounded-2xl hover:shadow-xl transition shadow-sm bg-slate-50">
            <h3 className="text-xl font-bold mb-4 text-blue-600">Local Experts</h3>
            <p className="text-slate-600 mb-4">Deep understanding of local markets including Yonkers, Bronxville, and White Plains.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
