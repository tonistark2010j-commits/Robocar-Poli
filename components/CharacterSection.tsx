import React from 'react';
import { CHARACTERS, ASSETS } from '../constants';

const CharacterSection: React.FC = () => {
  return (
    <section 
      className="relative py-10 px-4 min-h-[600px] bg-[#e6f4fa]"
      style={{
        backgroundImage: `url(${ASSETS.bgBlue})`,
        backgroundRepeat: 'repeat',
        backgroundSize: '350px auto'
      }}
    >
      {/* Section Title */}
      <div className="text-center mb-8">
        <h2 className="text-[#0099e5] text-2xl font-extrabold tracking-tight inline-block relative">
          구조팀
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-y-10 gap-x-4 max-w-lg mx-auto">
        {CHARACTERS.map((char) => (
          <div key={char.id} className="flex flex-col items-center">
            {/* Circle Container */}
            <div className="w-[140px] h-[140px] bg-[#0088cc] rounded-full flex items-center justify-center mb-3 relative overflow-visible shadow-sm">
              <img 
                src={char.image} 
                alt={char.name} 
                className="w-[85%] h-auto object-contain drop-shadow-lg transform translate-y-2 scale-110 transition-transform duration-300 hover:scale-125" 
              />
            </div>
            {/* Name */}
            <span className="text-[#0099e5] font-bold text-lg tracking-tight">
              {char.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CharacterSection;