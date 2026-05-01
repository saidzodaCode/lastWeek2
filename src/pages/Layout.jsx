import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom'; 
import icon from '../components/assets/icon.png';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="bg-[#272727] text-white px-4 md:px-10 py-4 md:py-6 flex items-center justify-between font-sans sticky top-0 z-[100]">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="border-l-2 border-t-2 border-b-2 border-[#F2C94C] h-10 md:h-12 w-3 md:w-4"></div>
          <Link to="/">
            <h1 className="text-xl md:text-2xl font-bold tracking-wider leading-none">DubaiRealty</h1>
            <p className="text-[8px] md:text-[10px] text-gray-400 tracking-[2px] md:tracking-[3px] uppercase mt-1">Real Estate</p>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
          <div className="relative group cursor-pointer">
            <div className="flex items-center gap-1 text-[#F2C94C] border-b border-[#F2C94C] pb-1">
              <span>Buy</span>
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="#F2C94C" strokeWidth="1.5" /></svg>
            </div>
            <div className="absolute top-full left-0 w-64 bg-[#252525] border border-gray-700 mt-2 hidden group-hover:block z-50">
              <div className="p-4 hover:bg-gray-800 border-b border-gray-700 uppercase text-xs">Category number one</div>
              <div className="p-4 bg-[#F2C94C] text-black uppercase text-xs font-bold">Apartments in Dubai</div>
              <div className="p-4 hover:bg-gray-800 border-t border-gray-700 uppercase text-xs">Category number three</div>
            </div>
          </div>
          <Link to="/blog" className="text-[#F2C94C] cursor-pointer transition-colors">Blog</Link>
          <Link to="/about" className="cursor-pointer hover:text-[#F2C94C] transition-colors">About</Link>
          <Link to="/contact" className="cursor-pointer hover:text-[#F2C94C] transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-4 md:gap-10">
          <button className="hidden sm:block bg-[#F2C94C] text-black px-4 md:px-6 py-2 md:py-3 font-bold text-xs md:text-sm hover:bg-[#d4b042] transition-colors">
            Book a consultation
          </button>
          
          <div className="flex flex-col md:flex-row items-end md:items-center gap-1 md:gap-4 text-[10px] md:text-sm">
            <div className="flex gap-2">
              <span className="text-[#F2C94C] cursor-pointer font-bold">EN</span>
              <span className="text-gray-500 cursor-pointer hover:text-white">RU</span>
            </div>
            <div className="font-medium whitespace-nowrap text-xs md:text-lg">+7 (212) 674-25-10</div>
          </div>

          <div className="lg:hidden flex flex-col gap-1.5 cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <div className="w-6 h-0.5 bg-[#F2C94C]"></div>
            <div className="w-6 h-0.5 bg-[#F2C94C]"></div>
            <div className="w-6 h-0.5 bg-[#F2C94C]"></div>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="bg-[#272727] text-white pt-10">
        <div className="flex items-center justify-center lg:justify-start lg:ml-[10%] xl:ml-[560px] mb-10 gap-3">
          <div className="border-l-2 border-t-2 border-b-2 border-[#F2C94C] h-12 w-4"></div>
          <Link to="/">
            <h1 className="text-2xl font-bold tracking-wider leading-none">DubaiRealty</h1>
            <p className="text-[10px] text-gray-400 tracking-[3px] uppercase mt-1">Real Estate</p>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 px-6 md:px-10 max-w-7xl mx-auto">
            <div>
              <h1 className="font-bold border-b border-[#F2C94C] pb-2 mb-4 lg:border-none">Buy</h1>
              <div className="flex flex-col gap-3 text-gray-300 text-sm">
                <p>Apartment in Dubai</p>
                <p>House in Dubai</p>
                <p>Apartments in Dubai</p>
                <p>Loft in Dubai</p>
                <p>Penthouse in Dubai</p>
                <p>Villa in Dubai</p>
              </div>
            </div>
            <div>
              <h1 className="font-bold border-b border-[#F2C94C] pb-2 mb-4 lg:border-none">Services</h1>
              <div className="flex flex-col gap-3 text-gray-300 text-sm">
                <p>Property management</p>
                <p>Sell ​​property</p>
                <p>Rent property</p>
                <p>Investments</p>
                <p>Cryptocurrency</p>
                <p>Moving to Dubai</p>
              </div>
            </div>
            <div>
              <h1 className="font-bold border-b border-[#F2C94C] pb-2 mb-4 lg:border-none">Information</h1>
              <div className="flex flex-col gap-3 text-gray-300 text-sm">
                <p>Video</p>
                <p>Podcasts</p>
                <p>Laws</p>
                <p>Q&A</p>
                <p>Books</p>
                <p>Articles</p>
              </div>
            </div>
            <div>
              <h1 className="font-bold border-b border-[#F2C94C] pb-2 mb-4 lg:border-none">About company</h1>
              <div className="flex flex-col gap-3 text-gray-300 text-sm">
                <p>Job</p>
                <p>Story</p>
                <p>Licenses</p>
                <p>Why are we</p>
                <p>Agency</p>
              </div>
            </div>
            <div className="flex flex-col">
              <h1 className="font-bold border-b border-[#F2C94C] pb-2 mb-4 lg:border-none">Contact</h1>
              <p className="text-gray-300 text-sm leading-relaxed">964 Worthington Drive <br />Dubai, UAE</p>
              <p className="mt-3 text-[#F2C94C] font-medium">dubairealty@mail.com</p>
              <button className="mt-6 w-full lg:w-auto p-3 bg-[#F2C94C] px-5 text-black font-bold text-sm transition-transform active:scale-95">
                Book a consultation
              </button>
            </div>
        </div>

        <div className="flex flex-col md:flex-row mt-16 justify-between items-center px-6 md:px-10 py-6 border-t border-gray-800 gap-4">
          <h1 className="text-gray-500 text-sm order-2 md:order-1">Copyright © 2022 Dubai Realty</h1>
          <img src={icon} alt="icon" className="h-8 w-auto order-1 md:order-2" />
        </div>
      </footer>
    </>
  );
}