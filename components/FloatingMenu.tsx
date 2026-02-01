import React from 'react';

const FloatingMenu: React.FC = () => {
  return (
    <button 
      className="fixed top-5 right-5 z-50 w-12 h-12 bg-[#0088cc] rounded-full flex flex-col items-center justify-center gap-[5px] shadow-lg active:scale-95 transition-transform"
      aria-label="Menu"
    >
      <div className="w-6 h-[3px] bg-white rounded-full"></div>
      <div className="w-6 h-[3px] bg-white rounded-full"></div>
      <div className="w-6 h-[3px] bg-white rounded-full"></div>
    </button>
  );
};

export default FloatingMenu;