import React from 'react';
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Welcome from "./components/Welcome";
import About from "./components/About";
import Services from "./components/Services";
import Buyers from "./components/Buyers";
import Sellers from "./components/Sellers";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Areas from "./components/Areas";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="min-h-screen w-full flex flex-col overflow-x-hidden bg-white">
      <Navbar />
      <main className="flex-grow w-full">
        {/* নেভবারের নিচে এখন হিরো সেকশন দেখা যাবে */}
        <Hero />
        <Welcome />
        <About />
        <Services />
        <Buyers />
        <Sellers />
        <CTA />
        <Contact />
        <Areas />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
