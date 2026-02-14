
import React from 'react';
import { motion } from 'framer-motion';
import { LoveStoryItem } from '../types';

interface LoveCardProps {
  item: LoveStoryItem;
}

const LoveCard: React.FC<LoveCardProps> = ({ item }) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-white/60 backdrop-blur-lg rounded-2xl overflow-hidden shadow-soft border border-white/40 group transition-all duration-300 hover:shadow-rose-200 hover:shadow-2xl"
    >
      {item.type === 'image' ? (
        <div className="relative aspect-square overflow-hidden">
          <img 
            src={item.content} 
            alt={item.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rose-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      ) : (
        <div className="p-8 aspect-square flex flex-col justify-center items-center text-center bg-rose-50/30">
          <span className="text-4xl mb-4">💌</span>
          <p className="italic text-rose-800 font-medium text-lg leading-relaxed">
            "{item.content}"
          </p>
        </div>
      )}
      <div className="p-5 text-center">
        <h3 className="font-romantic text-2xl text-rose-600 font-bold">{item.title}</h3>
        {item.date && (
          <p className="text-rose-400 text-xs mt-1 uppercase tracking-widest">{item.date}</p>
        )}
      </div>
    </motion.div>
  );
};

export default LoveCard;
