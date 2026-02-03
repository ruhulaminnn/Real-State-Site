import React from 'react';

const Testimonials = () => {
  const reviews = [
    {
      name: "Suresh N.",
      text: "They helped me find a comfortable home within my price range. Very grateful for their service!",
      img: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Michael C.",
      text: "I sold my home with confidence. They managed to maximize the success of my property sale.",
      img: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Candi N.",
      text: "Expert brokers who truly care. They found the perfect place for me after just one meeting!",
      img: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  ];

  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Client Success Stories</h2>
          <p className="text-slate-600 italic">"Working with us means working with confidence."</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 flex flex-col items-center text-center">
              <img src={rev.img} alt={rev.name} className="w-20 h-20 rounded-full object-cover mb-6 border-4 border-blue-100" />
              <p className="text-slate-600 mb-6 italic">"{rev.text}"</p>
              <h4 className="font-bold text-blue-900 text-lg">- {rev.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
