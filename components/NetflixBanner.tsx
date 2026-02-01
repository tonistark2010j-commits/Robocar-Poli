import React from 'react';

const NetflixBanner: React.FC = () => {
  return (
    <section className="bg-gradient-to-b from-[#6b2c55] to-[#a01824] py-12 px-6 text-center text-white">
      <p className="text-sm font-light mb-4 opacity-90 leading-relaxed">
        로보카 폴리의 모든 에피소드는 넷플릭스에서 시청하<br />
        실 수 있습니다.
      </p>
      <div className="text-4xl font-black tracking-widest text-[#e50914] uppercase drop-shadow-lg scale-y-90" style={{ fontFamily: 'sans-serif' }}>
        NETFLIX
      </div>
    </section>
  );
};

export default NetflixBanner;