import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import videoPreview from '../components/assets/add2.png';
import add from '../components/assets/add.png';
import s from '../components/assets/s1.png';
import s2 from '../components/assets/s2.png';
import s3 from '../components/assets/s3.png';
import s33 from '../components/assets/s33.png';
import s4 from '../components/assets/s1.png';
import s1 from '../components/assets/s22.png';
import s11 from '../components/assets/s11.png';
import footerBg from '../components/assets/add.png';

export default function Blog() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-[#252525] text-white min-h-screen font-sans">
      
      <section 
        className="relative h-[80vh] bg-cover bg-center flex items-center px-10"
        style={{ backgroundImage: `url(${add})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-4xl">
          <div className="border-l-2 border-[#F2C94C] pl-10 py-2">
            <span className="text-xs uppercase tracking-[4px] text-gray-300">Lorem Ipsum</span>
            <h1 className="text-6xl font-bold mt-4 leading-tight uppercase tracking-tight">
              Welcome Home <br /> 
              <span className="text-[#F2C94C]">To</span> Luxury
            </h1>
            <button className="mt-8 flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-[#F2C94C] transition-colors">
              Book a consultation <span className="text-[#F2C94C]">→</span>
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#1e1e1e] px-10 py-16 grid grid-cols-3 gap-10 border-b border-gray-800">
        <div className="flex items-start gap-4">
          <span className="text-4xl font-bold text-[#F2C94C]">01</span>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-2">Lorem Ipsum</h4>
            <p className="text-xs text-gray-400">Dolorem upset</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <span className="text-4xl font-bold text-[#F2C94C]">02</span>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-2">Lorem Ipsum</h4>
            <p className="text-xs text-gray-400">Dolorem upset</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <span className="text-4xl font-bold text-[#F2C94C]">03</span>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-2">Lorem Ipsum</h4>
            <p className="text-xs text-gray-400">Dolorem upset</p>
          </div>
        </div>
      </section>

      <section className="px-10 py-20">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl font-bold tracking-tight">Latest projects</h2>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest">
            <span className="text-[#F2C94C] cursor-pointer">All</span>
            <span className="text-gray-400 hover:text-white cursor-pointer">Building</span>
            <span className="text-gray-400 hover:text-white cursor-pointer">Interior</span>
            <span className="text-gray-500 italic ml-4">View all projects</span>
          </div>
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={24}
          slidesPerView={4}
          loop={true}
        >
          <SwiperSlide>
            <div className="relative group overflow-hidden h-[500px]">
              <img src={s} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
              <h3 className="absolute bottom-10 left-8 text-2xl font-bold">Villas</h3>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-[#F2C94C] p-10 flex flex-col justify-between text-black h-[500px]">
              <div>
                <h3 className="text-2xl font-bold mb-8">Dubai</h3>
                <p className="text-sm leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat molestie integer aliquam consectetur.</p>
              </div>
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest border-b border-black pb-1 w-fit">
                See project <span>→</span>
              </button>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="relative group overflow-hidden h-[500px]">
              <img src={s2} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
              <h3 className="absolute bottom-10 left-8 text-2xl font-bold">Houses</h3>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="relative group overflow-hidden h-[500px]">
              <img src={s3} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
              <h3 className="absolute bottom-10 left-8 text-2xl font-bold">Villas</h3>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="relative group overflow-hidden h-[500px]">
              <img src={s4} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
              <h3 className="absolute bottom-10 left-8 text-2xl font-bold">Modern</h3>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      <section className="bg-[#252525] text-white px-10 py-24 flex flex-col items-center">
        <div className="max-w-2xl text-center mb-16">
          <span className="text-[#F2C94C] text-[10px] uppercase tracking-[4px] font-bold">Our expertise</span>
          <h2 className="text-5xl font-bold mt-6 mb-8 leading-tight">"The best apartment in Dubai" we will find your dream</h2>
          <p className="text-gray-400 text-sm leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
        </div>

        <div className="relative w-full max-w-6xl aspect-video overflow-hidden group cursor-pointer">
          <img src={videoPreview} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-[#F2C94C] rounded-full flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
            </div>
          </div>
        </div>
      </section>

      <section className="px-10 py-20 flex justify-center">
        <div className="max-w-4xl border border-[#F2C94C] p-16 text-center relative">
          <p className="text-2xl italic leading-relaxed">"Don't limit yourself. Many people limit themselves to what they think they can do..."</p>
          <span className="block mt-6 text-[#F2C94C] font-bold uppercase tracking-widest">— Mary Kay Ash</span>
        </div>
      </section>

      <section className="px-10 grid grid-cols-2 gap-8 mb-20">
        <img src={s1} alt="" className="w-full h-[400px] object-cover" />
        <img src={s11} alt="" className="w-full h-[400px] object-cover" />
      </section>

      <section className="px-10 grid grid-cols-2 gap-12 text-gray-400 text-sm leading-relaxed mb-24">
        <div><p>Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis. Pellentesque augue elit, rutrum sit amet commodo vel, porta quis purus. Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet purus.</p></div>
        <div><p>Vivamus non diam vel lorem efficitur mattis in gravida ante. Ut ullamcorper dapibus ante, eu tincidunt orci feugiat vel. Phasellus tempus fringilla neque, nec viverra orci tristique vel.</p></div>
      </section>

      <section 
        className="relative h-[500px] flex flex-col items-center justify-center text-black px-10 text-center bg-cover bg-center mb-32"
        style={{ backgroundImage: `linear-gradient(rgba(242, 201, 76, 0.9), rgba(242, 201, 76, 0.9)), url(${footerBg})` }}
      >
        <span className="text-xs font-bold uppercase tracking-[3px] mb-4">Do you have any questions?</span>
        <h2 className="text-7xl font-black uppercase mb-10 tracking-tighter">Contact us</h2>
        <div className="flex w-full max-w-xl shadow-2xl">
          <input type="email" placeholder="Enter your mail" className="flex-1 px-6 py-5 bg-white outline-none text-black placeholder:text-gray-400" />
          <button className="bg-[#252525] text-white px-10 py-5 font-bold uppercase tracking-widest hover:bg-black transition-colors">Send</button>
        </div>
      </section>

      <section className="mb-40 overflow-hidden px-10">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={40}
          slidesPerView={1}
          centeredSlides={true}
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true, dynamicBullets: true }}
          breakpoints={{ 1024: { slidesPerView: 2.5 } }}
          className="!pb-20"
        >
          <SwiperSlide>
            {({ isActive }) => (
              <div className={`relative pt-16 transition-all duration-500 ${isActive ? 'scale-105 opacity-100' : 'scale-95 opacity-40'}`}>
                <div className="border border-[#F2C94C] p-12 bg-transparent relative">
                  <img src={s33} className="w-24 h-24 rounded-full absolute -top-12 left-12 border-8 border-[#252525] object-cover" alt="" />
                  <div className="absolute top-8 right-8 text-[#F2C94C] text-5xl font-serif opacity-30 italic">””</div>
                  <h4 className="text-2xl font-bold mt-4">Paul</h4>
                  <p className="text-[#F2C94C] text-sm mb-6 font-medium">Owner in Paul.com</p>
                  <p className="text-gray-300 text-base leading-relaxed">Projects for many large domestic and foreign corporations...</p>
                </div>
              </div>
            )}
          </SwiperSlide>

          <SwiperSlide>
            {({ isActive }) => (
              <div className={`relative pt-16 transition-all duration-500 ${isActive ? 'scale-105 opacity-100' : 'scale-95 opacity-40'}`}>
                <div className="border border-[#F2C94C] p-12 bg-transparent relative">
                  <img src={s33} className="w-24 h-24 rounded-full absolute -top-12 left-12 border-8 border-[#252525] object-cover" alt="" />
                  <div className="absolute top-8 right-8 text-[#F2C94C] text-5xl font-serif opacity-30 italic">””</div>
                  <h4 className="text-2xl font-bold mt-4">Robert</h4>
                  <p className="text-[#F2C94C] text-sm mb-6 font-medium">Founder in Apple inc.</p>
                  <p className="text-gray-300 text-base leading-relaxed">Founded in 2007, Sparch is specializing in providing innovative services...</p>
                </div>
              </div>
            )}
          </SwiperSlide>

          <SwiperSlide>
            {({ isActive }) => (
              <div className={`relative pt-16 transition-all duration-500 ${isActive ? 'scale-105 opacity-100' : 'scale-95 opacity-40'}`}>
                <div className="border border-[#F2C94C] p-12 bg-transparent relative">
                  <img src={s33} className="w-24 h-24 rounded-full absolute -top-12 left-12 border-8 border-[#252525] object-cover" alt="" />
                  <div className="absolute top-8 right-8 text-[#F2C94C] text-5xl font-serif opacity-30 italic">””</div>
                  <h4 className="text-2xl font-bold mt-4">Michael</h4>
                  <p className="text-[#F2C94C] text-sm mb-6 font-medium">CEO in Global</p>
                  <p className="text-gray-300 text-base leading-relaxed">Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis...</p>
                </div>
              </div>
            )}
          </SwiperSlide>
        </Swiper>
      </section>

      <section className="max-w-6xl mx-auto px-10 pb-40">
        <h2 className="text-7xl font-bold mb-16 tracking-tighter uppercase">FAQ</h2>
        <div className="border-t border-gray-700">
          
          <div className="border-b border-gray-700 overflow-hidden">
            <button onClick={() => setOpenFaq(openFaq === 0 ? -1 : 0)} className="w-full py-10 flex justify-between items-center text-left hover:text-[#F2C94C] transition-colors group">
              <span className="text-xl font-medium pr-8">The largest and oldest Quotations Page on the Web with about 30 categories</span>
              <span className={`text-[#F2C94C] text-2xl transition-transform duration-300 ${openFaq === 0 ? 'rotate-180' : 'rotate-0'}`}>
                {openFaq === 0 ? '✕' : '→'}
              </span>
            </button>
            <div className={`transition-all duration-500 ease-in-out ${openFaq === 0 ? 'max-h-[500px] pb-10 opacity-100' : 'max-h-0 opacity-0'}`}>
              <p className="text-gray-400 text-lg leading-relaxed max-w-5xl">
                Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis. Pellentesque augue elit, rutrum sit amet commodo vel, porta quis purus. Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet purus, sit amet pellentesque neque est id tortor. In egestas, erat a dapibus dapibus, mi augue ornare lorem, nec pretium ligula purus nec tellus.
              </p>
            </div>
          </div>

          <div className="border-b border-gray-700 overflow-hidden">
            <button onClick={() => setOpenFaq(openFaq === 1 ? -1 : 1)} className="w-full py-10 flex justify-between items-center text-left hover:text-[#F2C94C] transition-colors group">
              <span className="text-xl font-medium pr-8">A huge collection of inspirational quotes, thoughts of greatest minds in history</span>
              <span className={`text-[#F2C94C] text-2xl transition-transform duration-300 ${openFaq === 1 ? 'rotate-180' : 'rotate-0'}`}>
                {openFaq === 1 ? '✕' : '→'}
              </span>
            </button>
            <div className={`transition-all duration-500 ease-in-out ${openFaq === 1 ? 'max-h-[500px] pb-10 opacity-100' : 'max-h-0 opacity-0'}`}>
              <p className="text-gray-400 text-lg leading-relaxed max-w-5xl">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut ullamcorper dapibus ante, eu tincidunt orci feugiat vel. Curabitur eget lectus lectus.
              </p>
            </div>
          </div>

          <div className="border-b border-gray-700 overflow-hidden">
            <button onClick={() => setOpenFaq(openFaq === 2 ? -1 : 2)} className="w-full py-10 flex justify-between items-center text-left hover:text-[#F2C94C] transition-colors group">
              <span className="text-xl font-medium pr-8">Quotations from the great works of literature</span>
              <span className={`text-[#F2C94C] text-2xl transition-transform duration-300 ${openFaq === 2 ? 'rotate-180' : 'rotate-0'}`}>
                {openFaq === 2 ? '✕' : '→'}
              </span>
            </button>
            <div className={`transition-all duration-500 ease-in-out ${openFaq === 2 ? 'max-h-[500px] pb-10 opacity-100' : 'max-h-0 opacity-0'}`}>
              <p className="text-gray-400 text-lg leading-relaxed max-w-5xl">
                Vivamus non diam vel lorem efficitur mattis in gravida ante. Ut ullamcorper dapibus ante, eu tincidunt orci feugiat vel.
              </p>
            </div>
          </div>

          <div className="border-b border-gray-700 overflow-hidden">
            <button onClick={() => setOpenFaq(openFaq === 3 ? -1 : 3)} className="w-full py-10 flex justify-between items-center text-left hover:text-[#F2C94C] transition-colors group">
              <span className="text-xl font-medium pr-8">Read quotes and sayings from famous people in history</span>
              <span className={`text-[#F2C94C] text-2xl transition-transform duration-300 ${openFaq === 3 ? 'rotate-180' : 'rotate-0'}`}>
                {openFaq === 3 ? '✕' : '→'}
              </span>
            </button>
            <div className={`transition-all duration-500 ease-in-out ${openFaq === 3 ? 'max-h-[500px] pb-10 opacity-100' : 'max-h-0 opacity-0'}`}>
              <p className="text-gray-400 text-lg leading-relaxed max-w-5xl">
                Phasellus tempus fringilla neque, nec viverra orci tristique vel. In efficitur vehicula magna, varius pellentesque nisl vehicula vel.
              </p>
            </div>
          </div>

        </div>
      </section>

      <style>{`
        .swiper-pagination-bullet { width: 12px; height: 12px; background: #555 !important; opacity: 1; margin: 0 8px !important; }
        .swiper-pagination-bullet-active { background: #F2C94C !important; width: 30px; border-radius: 6px; transition: all 0.3s; }
      `}</style>
    </div>
  );
}