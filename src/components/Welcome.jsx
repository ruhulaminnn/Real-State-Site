import React from 'react';

const Welcome = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">

        {/* বাম পাশে টেক্সট কন্টেন্ট */}
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 leading-tight">
            Welcome to <br />
            <span className="text-blue-600">Westchester Living</span>
          </h2>

          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            Who doesn't want to live in Westchester? Quality of life, excellent schools, shopping, and easy transportation. So many people dream about setting up life here and the first steps towards that, need to be finding the right home for you.
          </p>

          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            The housing market in the area is highly lucrative and very fast paced, which can make it a bit more difficult to navigate. Our team is here to ease your stress and guide you during the process.
          </p>

          <div className="flex items-center gap-4 text-blue-900 font-bold">
            <span className="h-1 w-12 bg-blue-600"></span>
            EXPERIENCE THE DIFFERENCE
          </div>
        </div>

        {/* ডান পাশে ছবি - একটি আধুনিক আবাসিক এলাকার ছবি */}
        <div className="md:w-1/2 w-full">
          <img 
            src="https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800" 
            alt="Beautiful Westchester Neighborhood" 
            className="rounded-3xl shadow-2xl w-full h-[450px] object-cover border-b-8 border-blue-600"
          />
        </div>
      </div>
    </section>
  );
};

export default Welcome;
