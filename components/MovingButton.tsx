
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MovingButtonProps {
  onReachedLimit: () => void;
  isVisible: boolean;
}

const MovingButton: React.FC<MovingButtonProps> = ({ onReachedLimit, isVisible }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hoverCount, setHoverCount] = useState(0);

  const handleInteraction = () => {
    if (!isVisible) return;

    const nextCount = hoverCount + 1;
    setHoverCount(nextCount);

    if (nextCount >= 3) {
      onReachedLimit();
      return;
    }

    // Calcul de limites sécurisées pour ne pas sortir de l'écran
    // On limite le mouvement à un rayon raisonnable autour de la position initiale
    const safeZone = 180; // pixels maximum de déplacement
    
    // Génération d'une position qui reste dans le champ de vision
    // On évite les valeurs trop proches de 0 pour que le mouvement soit franc
    const generateOffset = () => {
      const offset = (Math.random() - 0.5) * safeZone * 2;
      return Math.abs(offset) < 50 ? (offset < 0 ? -100 : 100) : offset;
    };

    setPosition({
      x: generateOffset(),
      y: generateOffset()
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          key="no-btn-interactive"
          onMouseEnter={handleInteraction}
          onClick={handleInteraction}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            x: position.x, 
            y: position.y 
          }}
          exit={{ 
            opacity: 0, 
            scale: 0,
            filter: "blur(12px)",
            transition: { duration: 0.6, ease: "easeOut" }
          }}
          transition={{ 
            type: 'spring', 
            damping: 20, // Plus de damping pour éviter les rebonds excessifs
            stiffness: 100, // Moins de rigidité pour un mouvement plus fluide
            mass: 0.8
          }}
          className="px-10 py-4 bg-white/10 backdrop-blur-md text-white/90 font-medium rounded-full border border-white/20 shadow-xl hover:bg-white/20 transition-colors min-w-[140px] text-lg cursor-pointer"
        >
          Non 😅
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default MovingButton;
