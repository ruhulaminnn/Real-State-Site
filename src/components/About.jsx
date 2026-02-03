import React from 'react';

const About = () => {
  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* বাম পাশে ছবি */}
        <div className="md:w-1/2">
          <img 
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80" 
            alt="Professional Real Estate Team" 
            className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
          />
        </div>

        {/* ডান পাশে কন্টেন্ট */}
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">
            About Our Professional Team
          </h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            The Real Estate Office of Cesar Zuniga is a boutique real estate office of professional real estate agents, based in Westchester. 
            Having collected years of experience in the industry, we understand the ins and outs of the market in our area.
          </p>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Working with us, you can be confident that you will be supported and guided with all of the right knowledge and expertise to achieve your goals in real estate.
          </p>

          {/* একটি ছোট অ্যাকশন বাটন */}
          <button className="text-blue-600 font-bold flex items-center gap-2 hover:gap-4 transition-all">
            Read More About Us <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
