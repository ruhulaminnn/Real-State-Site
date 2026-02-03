import React from 'react';

const Areas = () => {
  const regions = [
    {
      name: "Yonkers",
      desc: "Diverse and well-connected to Manhattan.",
      img: "https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      name: "Bronxville",
      desc: "Affluent town with spectacular manicured lawns.",
      img: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      name: "White Plains",
      desc: "The perfect balance of urban and suburban living.",
      img: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Areas We Serve</h2>
          <p className="text-slate-600">Discover your perfect neighborhood in Westchester County.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {regions.map((area, index) => (
            <div key={index} className="group overflow-hidden rounded-2xl shadow-lg bg-slate-50 transition-transform hover:-translate-y-2">
              <div className="h-64 overflow-hidden">
                <img src={area.img} alt={area.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-blue-900 mb-2">{area.name}</h3>
                <p className="text-slate-600">{area.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Areas;
