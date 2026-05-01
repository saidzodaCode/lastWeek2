import React from 'react';

import imga from '../components/assets/imga.png';


export default function Contact() {
  return (
    <div className="bg-[#272727] text-white font-sans">
      <div className="py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-widest">Contact</h1>
      </div>

      <div className="relative h-[500px] md:h-[600px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-gray-600">
          <img
            src={imga} 
            className="w-full h-full  contrast-125 opacity-70"
            style={{ border: 0 }} 
            
            loading="lazy" 
          ></img>
        </div>

        <div className="absolute inset-0 flex items-center justify-center md:justify-start md:pl-20 pointer-events-none">
          <div className="bg-[#1A1A1A]/95 p-8 md:p-12 w-[90%] md:w-[450px] pointer-events-auto border-l-4 border-[#F2C94C]">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Dubai, <span className="text-[#F2C94C]">UAE</span></h2>
            
            <div className="space-y-6 text-sm md:text-base text-gray-300">
              <p>269 King Str, 05th Floor, Ultral Hosue Building, Dubai, VIC 3000, UAE.</p>
              
              <p className="text-xl md:text-2xl font-bold text-white mt-4">
                +99 (0) 344 956 4050
              </p>

              <div className="space-y-2">
                <p><span className="text-white font-bold uppercase text-xs tracking-widest block">Email:</span> info@sparch.co</p>
                <p><span className="text-white font-bold uppercase text-xs tracking-widest block mt-4">Follow us:</span> Facebook, Instagram, LinkedIn</p>
                <p><span className="text-white font-bold uppercase text-xs tracking-widest block mt-4">Work Hours:</span> Monday - Friday : 08h00 - 17h30</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Секция формы обратной связи */}
      <div className="max-w-7xl mx-auto px-6 py-20 lg:flex gap-20">
        <div className="lg:w-1/3 mb-10 lg:mb-0">
          <h2 className="text-3xl font-bold leading-tight">
            Be in touch <br /> 
            <span className="text-[#F2C94C]">with us</span>
          </h2>
        </div>

        <div className="lg:w-2/3">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              type="text" 
              placeholder="Name" 
              className="bg-transparent border border-gray-600 p-4 focus:border-[#F2C94C] outline-none transition-colors"
            />
            <input 
              type="email" 
              placeholder="Email *" 
              required
              className="bg-transparent border border-gray-600 p-4 focus:border-[#F2C94C] outline-none transition-colors"
            />
            <input 
              type="text" 
              placeholder="Subject" 
              className="bg-transparent border border-gray-600 p-4 md:col-span-2 focus:border-[#F2C94C] outline-none transition-colors"
            />
            <textarea 
              placeholder="Message *" 
              rows="5"
              required
              className="bg-transparent border border-gray-600 p-4 md:col-span-2 focus:border-[#F2C94C] outline-none transition-colors"
            ></textarea>
            
            <div>
              <button 
                type="submit" 
                className="bg-[#F2C94C] text-black font-bold px-12 py-4 uppercase text-sm tracking-widest hover:bg-[#d4b042] transition-colors active:scale-95"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}