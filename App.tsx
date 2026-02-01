import React from 'react';
import FloatingMenu from './components/FloatingMenu';
import IntroSection from './components/IntroSection';
import NetflixBanner from './components/NetflixBanner';
import CharacterSection from './components/CharacterSection';
import GallerySection from './components/GallerySection';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white relative">
      <FloatingMenu />
      
      <main className="w-full max-w-md mx-auto shadow-2xl overflow-hidden min-h-screen bg-white">
        {/* 
          Restricting max-width to 'md' (approx mobile size) to simulate the 
          mobile-view shown in screenshots even on desktop, or full width on mobile.
        */}
        <IntroSection />
        <NetflixBanner />
        <CharacterSection />
        <GallerySection />
      </main>
      
      {/* Background fill for desktop to make the mobile app centered */}
      <div className="fixed inset-0 -z-10 bg-gray-100 hidden md:block"></div>
    </div>
  );
};

export default App;