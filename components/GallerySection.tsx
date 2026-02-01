import React, { useState } from 'react';
import { GALLERY_IMAGES, ASSETS } from '../constants';

const GallerySection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section 
      className="relative py-16 px-0 overflow-hidden bg-[#fff9c4]"
      style={{
        backgroundImage: `url(${ASSETS.bgYellow})`,
        backgroundRepeat: 'repeat',
        backgroundSize: '350px auto'
      }}
    >
      <div className="relative w-full max-w-3xl mx-auto flex items-center justify-center">
        
        {/* Slider Container */}
        <div className="relative w-full h-[220px] flex items-center justify-center overflow-visible md:overflow-hidden">
             
             {/* Previous Image (Partial) */}
             <div 
               className="absolute left-[-40%] md:left-[-20%] w-[60%] h-[180px] rounded-xl overflow-hidden opacity-60 scale-90 blur-[1px] transition-all duration-500 ease-out cursor-pointer"
               onClick={handlePrev}
             >
                 <img 
                    src={GALLERY_IMAGES[(currentIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length].src} 
                    alt="prev" 
                    className="w-full h-full object-cover"
                 />
             </div>

             {/* Main Image */}
             <div className="z-10 w-[75%] md:w-[60%] h-full rounded-2xl overflow-hidden shadow-xl border-4 border-white/20 transition-all duration-500 ease-out transform scale-100">
                <img 
                  src={GALLERY_IMAGES[currentIndex].src} 
                  alt={GALLERY_IMAGES[currentIndex].alt} 
                  className="w-full h-full object-cover"
                />
             </div>

             {/* Next Image (Partial) */}
             <div 
               className="absolute right-[-40%] md:right-[-20%] w-[60%] h-[180px] rounded-xl overflow-hidden opacity-60 scale-90 blur-[1px] transition-all duration-500 ease-out cursor-pointer"
               onClick={handleNext}
             >
                 <img 
                    src={GALLERY_IMAGES[(currentIndex + 1) % GALLERY_IMAGES.length].src} 
                    alt="next" 
                    className="w-full h-full object-cover"
                 />
             </div>
        </div>

        {/* Navigation Buttons (Overlay) */}
        <button 
          onClick={handlePrev}
          className="absolute left-4 z-20 w-10 h-10 bg-[#0088cc] rounded-full flex items-center justify-center shadow-md active:scale-95 text-white transition-transform hover:bg-[#0077b3]"
          aria-label="Previous image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        <button 
          onClick={handleNext}
          className="absolute right-4 z-20 w-10 h-10 bg-[#0088cc] rounded-full flex items-center justify-center shadow-md active:scale-95 text-white transition-transform hover:bg-[#0077b3]"
          aria-label="Next image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

      </div>
    </section>
  );
};

export default GallerySection;