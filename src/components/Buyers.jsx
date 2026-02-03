import React from 'react';

const Buyers = () => {
  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row-reverse items-center gap-12">
        {/* ছবির অংশ - নতুন হাই-কোয়ালিটি লিংক */}
        <div className="md:w-1/2 w-full">
          <img 
            src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800" 
            alt="Beautiful Home Interior" 
            className="rounded-3xl shadow-2xl w-full h-[450px] object-cover border-8 border-white"
          />
        </div>

        {/* টেক্সট অংশ */}
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 leading-tight">
            Looking to Purchase in <br />
            <span className="text-blue-600">Westchester?</span>
          </h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            There are all types of homes to suit every type of living, with various price ranges to match. But it is not going to be easy finding the right place on your own.
          </p>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            When you choose our office, you can be assured of friendly professional guidance. Whether you are a first-time buyer or not, our expertise will prove invaluable.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-full font-bold transition-all shadow-lg uppercase tracking-wide">
            Find Your Home
          </button>
        </div>
      </div>
    </section>
  );
};

export default Buyers;
