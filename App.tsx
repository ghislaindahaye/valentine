
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Home from './pages/Home';
import LoveGallery from './pages/LoveGallery';
import MusicPlayer from './components/MusicPlayer';
import HeartParticles from './components/HeartParticles';

const App: React.FC = () => {
  // Navigation interne via state pour éviter les erreurs de manipulation d'URL (blob access denied)
  const [currentPage, setCurrentPage] = useState<'home' | 'gallery'>('home');

  const navigateTo = (page: 'home' | 'gallery') => {
    setCurrentPage(page);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-rose-50 via-rose-100 to-purple-100">
      {/* Background Particles - Toujours présents */}
      <HeartParticles />
      
      {/* Contrôle de la musique global */}
      <MusicPlayer />
      
      <AnimatePresence mode="wait">
        {currentPage === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Home onNavigate={() => navigateTo('gallery')} />
          </motion.div>
        ) : (
          <motion.div
            key="gallery"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.6 }}
          >
            <LoveGallery onNavigate={() => navigateTo('home')} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
