import React from 'react';
import { INTRO_TEXT } from '../constants';

const IntroSection: React.FC = () => {
  return (
    <section className="bg-white pt-20 pb-8 px-6 text-center">
      <h1 className="text-[#0088cc] text-[28px] font-bold mb-6 tracking-tight">
        로보카 폴리 시즌 6
      </h1>
      
      <div className="text-gray-600 text-[15px] leading-[1.6] text-left mx-auto max-w-md tracking-tighter">
        {/* 
          Using whitespace-pre-line to respect the manual line breaks in the data 
          for exact visual replication of the text block shape.
        */}
        <p className="whitespace-pre-line break-keep">
          {INTRO_TEXT.join('\n')}
        </p>
      </div>
    </section>
  );
};

export default IntroSection;