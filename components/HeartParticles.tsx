
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Particle } from '../types';

const HeartParticles: React.FC = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * (30 - 10) + 10,
      duration: Math.random() * (15 - 10) + 10,
      delay: Math.random() * 5,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, y: "110vh" }}
          animate={{
            opacity: [0, 0.5, 0],
            y: "-10vh",
            x: [`${p.x}vw`, `${p.x + (Math.random() * 10 - 5)}vw`],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
          style={{
            position: 'absolute',
            left: 0,
            fontSize: `${p.size}px`,
            color: '#f43f5e', // text-rose-500
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
};

export default HeartParticles;
