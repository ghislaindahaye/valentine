
import { useEffect, useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import LoveCard from "../components/LoveCard";
import { LoveStoryItem } from "../types";

import photo1 from "../public/assets/photo1.jpg";
import photo2 from "../public/assets/photo2.jpg";
import photo3 from "../public/assets/photo3.jpg";
import photo4 from "../public/assets/photo4.jpg";
import photo5 from "../public/assets/photo5.jpg";

const MEMORIES: LoveStoryItem[] = [
  { id: 1, type: "image", content: photo1, title: "Notre premier moment", date: "Le début" },
  { id: 2, type: "image", content: photo2, title: "Un souvenir précieux", date: "Printemps 2024" },
  { id: 3, type: "image", content: photo3, title: "Toujours ensemble", date: "Été 2024" },
  { id: 4, type: "image", content: photo4, title: "Moment magique", date: "2024" },
  { id: 5, type: "image", content: photo5, title: "Inoubliable", date: "2024" },
];

interface LoveGalleryProps {
  onNavigate: () => void;
}

const LoveGallery = ({ onNavigate }: LoveGalleryProps) => {
  const [days, setDays] = useState(0);
  const [selectedImage, setSelectedImage] = useState<LoveStoryItem | null>(null);

  useEffect(() => {
    const startDate = new Date("2024-01-01");
    const today = new Date();
    const diffTime = today.getTime() - startDate.getTime();
    setDays(Math.floor(diffTime / (1000 * 60 * 60 * 24)));

    window.scrollTo(0, 0);

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", damping: 20, stiffness: 100 },
    },
  };

  return (
    <div className="relative min-h-screen z-10">
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-rose-50 via-pink-100 to-purple-100 opacity-60" />

      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">

        {/* HEADER */}
        <header className="text-center mb-16">
          <h1 className="font-romantic text-6xl md:text-8xl text-rose-600 mb-6">
            Pour ma chère Daisy 💖
          </h1>
        </header>

        {/* GALLERY */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {MEMORIES.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              onClick={() => setSelectedImage(item)}
              className="cursor-pointer"
            >
              <LoveCard item={item} />
            </motion.div>
          ))}
        </motion.div>

        {/* MODAL */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-6"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", damping: 20 }}
                className="relative max-w-4xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedImage.content}
                  alt={selectedImage.title}
                  className="w-full max-h-[80vh] object-contain rounded-3xl shadow-2xl"
                />

                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 bg-white text-black rounded-full w-10 h-10 flex items-center justify-center shadow-lg"
                >
                  ✕
                </button>

                <div className="mt-6 text-center text-white">
                  <h2 className="text-3xl font-bold">{selectedImage.title}</h2>
                  {selectedImage.date && (
                    <p className="opacity-80 mt-2">{selectedImage.date}</p>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FOOTER */}
        <div className="mt-32 text-center">
          <button
            onClick={onNavigate}
            className="px-8 py-3 rounded-full bg-rose-500 text-white font-bold shadow-lg hover:bg-rose-600 transition-all"
          >
            Revenir à l'accueil 🏠
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoveGallery;
