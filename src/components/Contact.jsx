import React from 'react';

const Contact = () => {
  return (
    <section className="py-16 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* ফর্ম অংশ */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
          <h2 className="text-3xl font-bold mb-6 text-slate-900">Contact Us Today</h2>
          <form className="space-y-4">
            <input type="text" placeholder="Full Name" className="w-full p-3 bg-slate-50 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400" />
            <input type="email" placeholder="Your Email" className="w-full p-3 bg-slate-50 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400" />
            <textarea placeholder="Tell Us More..." rows="4" className="w-full p-3 bg-slate-50 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"></textarea>
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition uppercase">Submit</button>
          </form>
        </div>

        {/* ছবি অংশ - এখানে নতুন হাই-কোয়ালিটি লিংক দেওয়া হলো */}
        <div className="relative h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800" 
            alt="Real Estate Meeting" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-900/60 flex flex-col justify-center items-center text-white p-6 text-center">
            <h3 className="text-2xl font-bold mb-4 uppercase tracking-wider">Talk To Our Experts</h3>
            <p className="text-lg mb-1 italic">Email: info@realestateyonkers.com</p>
            <p className="text-2xl font-black mb-4">Phone: (914) 555-1234</p>
            <p className="text-sm opacity-90">Serving all of Yonkers and Westchester County.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
