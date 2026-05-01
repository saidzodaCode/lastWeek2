import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import add from '../components/assets/add.png';

export default function BlogMobileOptimized() {
  const [cards, setCards] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentCard, setCurrentCard] = useState(null);
  const [viewMode, setViewMode] = useState('edit');

  useEffect(() => {
    const mockData = [
      { id: 1, title: "Commercial property", location: "Abu Dhabi", desc: "In Dubai, the final statistics of all transactions...", img: "https://via.placeholder.com/600x400" },
      { id: 2, title: "Modern Apartment", location: "Dubai Marina", desc: "Luxury living with sea view...", img: "https://via.placeholder.com/600x400" },
      { id: 3, title: "Office Space", location: "Downtown", desc: "Premium business location...", img: "https://via.placeholder.com/600x400" },
    ];
    setCards(mockData);
  }, []);

  const openDialog = (card, mode) => {
    setCurrentCard(card);
    setViewMode(mode);
    setIsDialogOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="bg-[#1a1a1a] text-white min-h-screen font-sans">
      
      <section 
        className="relative h-[50vh] md:h-[70vh] bg-cover bg-center flex items-end pb-12 px-6"
        style={{ backgroundImage: `url(${add})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-black/20 to-transparent"></div>
        <div className="relative z-10 w-full">
          <div className="border-l-4 border-[#F2C94C] pl-4">
            <span className="text-[10px] uppercase tracking-[3px] text-gray-400 block mb-2">Our Blog</span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight uppercase">
              Latest <span className="text-[#F2C94C]">Real Estate</span>
            </h1>
          </div>
        </div>
      </section>

      <main className="px-4 py-10 md:px-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <h2 className="text-2xl md:text-4xl font-bold border-b-2 border-[#F2C94C] pb-2">Properties</h2>
          <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 overflow-x-auto w-full md:w-auto pb-2">
            <span className="text-[#F2C94C] whitespace-nowrap">All Objects</span>
            <span className="whitespace-nowrap">Villas</span>
            <span className="whitespace-nowrap">Offices</span>
          </div>
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={16}
          slidesPerView={1.1} 
          breakpoints={{
            640: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3 }
          }}
          pagination={{ clickable: true }}
          className="!pb-14"
        >
          {cards.map((card) => (
            <SwiperSlide key={card.id}>
              <div className="bg-[#252525] rounded-sm overflow-hidden border border-gray-800 flex flex-col h-full">
                <div className="relative aspect-[4/3]">
                  <img src={card.img} alt="" className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-[#F2C94C] text-black text-[10px] font-bold px-3 py-1 uppercase">
                    New
                  </div>
                </div>
                
                <div className="p-5 flex-grow">
                  <h3 className="text-lg font-bold mb-1 leading-tight">{card.title}</h3>
                  <p className="text-[#F2C94C] text-[11px] font-semibold uppercase mb-3">{card.location}</p>
                  <p className="text-gray-400 text-xs line-clamp-2 mb-6">{card.desc}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    <button 
                      onClick={() => openDialog(card, 'info')}
                      className="flex-1 min-w-[80px] bg-white/5 hover:bg-[#F2C94C] hover:text-black border border-gray-700 py-3 text-[10px] font-black uppercase transition-all"
                    >
                      Info
                    </button>
                    <button 
                      onClick={() => openDialog(card, 'edit')}
                      className="flex-1 min-w-[80px] bg-white/5 hover:bg-blue-600 border border-gray-700 py-3 text-[10px] font-black uppercase transition-all"
                    >
                      Edit
                    </button>
                    <button 
                      className="w-full md:w-auto px-4 bg-red-900/20 hover:bg-red-600 border border-red-900/50 py-3 text-[10px] font-black uppercase transition-all"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </main>

      {isDialogOpen && (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center bg-black/90 backdrop-blur-md">
          <div className="bg-[#1e1e1e] w-full max-w-2xl h-[90vh] md:h-auto overflow-y-auto rounded-t-3xl md:rounded-none p-6 md:p-10 border-t md:border border-[#F2C94C] animate-in slide-in-from-bottom duration-300">
            
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl md:text-2xl font-bold uppercase tracking-tighter">
                {viewMode === 'edit' ? 'Edit details' : 'Information'}
              </h2>
              <button onClick={closeDialog} className="p-2 text-[#F2C94C] text-2xl">✕</button>
            </div>

            {viewMode === 'edit' ? (
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] uppercase text-gray-500 font-bold mb-2 block">Property Title</label>
                  <input type="text" defaultValue={currentCard?.title} className="w-full bg-[#252525] border-b border-gray-700 p-4 focus:border-[#F2C94C] outline-none transition-colors" />
                </div>
                <div>
                  <label className="text-[10px] uppercase text-gray-500 font-bold mb-2 block">Description</label>
                  <textarea defaultValue={currentCard?.desc} className="w-full bg-[#252525] border-b border-gray-700 p-4 h-32 focus:border-[#F2C94C] outline-none transition-colors" />
                </div>
                <button className="w-full bg-[#F2C94C] text-black font-black py-5 uppercase tracking-widest text-xs">
                  Update Property
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <img src={currentCard?.img} className="w-full aspect-video object-cover rounded-sm" alt="" />
                <div>
                  <p className="text-[#F2C94C] font-bold mb-2">{currentCard?.location}</p>
                  <p className="text-gray-300 text-sm leading-relaxed">{currentCard?.desc}</p>
                </div>
                <div className="pt-6 border-t border-gray-800">
                  <button onClick={closeDialog} className="w-full border border-gray-700 py-4 uppercase text-[10px] font-bold">Back to list</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        .swiper-pagination-bullet { background: #444 !important; opacity: 1; }
        .swiper-pagination-bullet-active { background: #F2C94C !important; width: 24px; border-radius: 4px; transition: 0.3s; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>
    </div>
  );
}