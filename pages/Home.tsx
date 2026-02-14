
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MovingButton from '../components/MovingButton';

interface HomeProps {
  onNavigate: () => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [isNoButtonVisible, setIsNoButtonVisible] = useState(true);
  const [isExploding, setIsExploding] = useState(false);

  const handleYes = () => {
    setIsExploding(true);
    setTimeout(() => {
      onNavigate();
    }, 2800); 
  };

  const handleNoButtonLimit = () => {
    setIsNoButtonVisible(false);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Fond d'écran avec animation de zoom très lente pour le dynamisme */}
      <motion.div 
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 15, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=2000")',
        }}
      >
        <div className="absolute inset-0 bg-rose-950/40 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-rose-900/30" />
      </motion.div>

      {/* Célébration lors du clic sur OUI */}
      <AnimatePresence>
        {isExploding && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center bg-rose-600/30 backdrop-blur-xl"
          >
             {Array.from({ length: 45 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, x: 0, y: 0 }}
                  animate={{ 
                    scale: [0, 1.2, 0], 
                    x: (Math.random() - 0.5) * window.innerWidth * 1.2,
                    y: (Math.random() - 0.5) * window.innerHeight * 1.2,
                    opacity: [0, 1, 0],
                  }}
                  transition={{ duration: 2.2, ease: "easeOut", delay: Math.random() * 0.4 }}
                  className="text-4xl absolute"
                >
                  {['❤️', '✨', '💖', '🌸'][Math.floor(Math.random() * 4)]}
                </motion.div>
             ))}
             <motion.div
               initial={{ scale: 0.8, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               className="text-center z-50 px-6"
             >
               <h1 className="font-romantic text-7xl md:text-9xl text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.6)]">
                 "J'ai la chance d'être avec toi. Merci d'être ma Valentine !"
               </h1>
               <p className="text-rose-100 text-lg md:text-2xl mt-6 font-light tracking-[0.4em] uppercase opacity-80">
                 Un petit cadeau malgré la distance ...
               </p>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Carte d'invitation Glassmorphism */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 max-w-xl w-[90%] bg-white/5 backdrop-blur-3xl p-10 md:p-16 rounded-[4rem] border border-white/20 shadow-[0_40px_100px_rgba(0,0,0,0.5)] text-center overflow-visible"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="text-8xl mb-8"
        >
          🎁
        </motion.div>
        
        <h1 className="font-romantic text-5xl md:text-7xl text-white font-bold mb-8 leading-tight drop-shadow-lg">
          Veux-tu être ma <br/>
          <span className="text-rose-400">Valentine</span> ?
        </h1>

        <p className="text-rose-100/80 mb-12 text-lg font-light italic leading-relaxed">
          "Dans le jardin de mon cœur, tu es la plus belle des fleurs."
        </p>

        {/* Zone des boutons - On utilise une hauteur fixe pour éviter les sauts de layout */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 min-h-[120px] relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleYes}
            className="px-14 py-5 bg-gradient-to-br from-rose-500 to-pink-600 text-white font-bold rounded-full text-2xl shadow-[0_15px_40px_rgba(244,63,94,0.4)] transition-all hover:shadow-[0_20px_50px_rgba(244,63,94,0.6)] z-20"
          >
            OUI ! 💖
          </motion.button>
          
          <div className="relative">
            <MovingButton 
              isVisible={isNoButtonVisible} 
              onReachedLimit={handleNoButtonLimit} 
            />
          </div>
        </div>

        {/* Message de destin scellé */}
        <AnimatePresence>
          {!isNoButtonVisible && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 12 }}
              className="mt-14 p-8 bg-gradient-to-br from-rose-500/20 to-rose-900/20 rounded-[2.5rem] border border-rose-300/30 shadow-2xl relative overflow-hidden group"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-rose-50 font-romantic text-2xl md:text-3xl italic leading-relaxed"
              >
                "Parfait ! Ton destin est scellé ma valentine... et j'ai hâte d'écrire la suite avec toi !"
              </motion.div>
              
              <div className="absolute -top-1 -right-1 text-2xl opacity-40">✨</div>
              <div className="absolute -bottom-1 -left-1 text-2xl opacity-40">✨</div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Signature discrète */}
      <div className="absolute bottom-10 left-0 w-full text-center text-white/30 font-medium tracking-[0.4em] text-[9px] uppercase z-10 pointer-events-none italic">
        Fait avec tout mon amour pour Daisy
      </div>
    </div>
  );
};

export default Home;
