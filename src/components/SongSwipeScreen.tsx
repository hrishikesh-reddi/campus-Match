import { useState } from 'react';
import { motion, useAnimation, PanInfo } from 'motion/react';
import { Heart, X, Play } from 'lucide-react';

const SONGS = [
  { id: 1, title: "FE!N", artist: "Travis Scott", cover: "https://images.unsplash.com/photo-1619983081563-430f63602796?q=80&w=800&auto=format&fit=crop", color: "from-red-900/40" },
  { id: 2, title: "Pink + White", artist: "Frank Ocean", cover: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5294b?q=80&w=800&auto=format&fit=crop", color: "from-pink-900/40" },
  { id: 3, title: "Cruel Summer", artist: "Taylor Swift", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop", color: "from-blue-900/40" },
];

export default function SongSwipeScreen({ onNext }: { onNext: () => void }) {
  const [cards, setCards] = useState(SONGS);
  const controls = useAnimation();

  const handleDragEnd = async (e: any, info: PanInfo) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      // Swipe right
      await controls.start({ x: 500, opacity: 0, transition: { duration: 0.3 } });
      nextCard();
    } else if (info.offset.x < -threshold) {
      // Swipe left
      await controls.start({ x: -500, opacity: 0, transition: { duration: 0.3 } });
      nextCard();
    } else {
      // Reset
      controls.start({ x: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 20 } });
    }
  };

  const nextCard = () => {
    setCards((prev) => {
      const newCards = [...prev];
      newCards.shift();
      if (newCards.length === 0) {
        setTimeout(onNext, 300);
      }
      return newCards;
    });
    controls.set({ x: 0, opacity: 1 });
  };

  const handleButtonSwipe = async (dir: 'left' | 'right') => {
    await controls.start({ x: dir === 'right' ? 500 : -500, opacity: 0, transition: { duration: 0.3 } });
    nextCard();
  };

  if (cards.length === 0) return null;

  const currentCard = cards[0];

  return (
    <div className="w-full h-full flex flex-col bg-zinc-950 relative overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-b ${currentCard.color} to-zinc-950 transition-colors duration-500`} />
      
      <div className="pt-16 pb-8 px-6 text-center relative z-10">
        <h2 className="text-sm font-bold tracking-widest uppercase text-zinc-400 mb-2">Vibe Check</h2>
        <div className="flex justify-center gap-1">
          {SONGS.map((s, i) => (
            <div key={s.id} className={`h-1 rounded-full transition-all duration-300 ${i < SONGS.length - cards.length ? 'w-8 bg-white' : i === SONGS.length - cards.length ? 'w-8 bg-violet-500' : 'w-4 bg-zinc-800'}`} />
          ))}
        </div>
      </div>

      <div className="flex-1 relative flex items-center justify-center px-6">
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={handleDragEnd}
          animate={controls}
          className="w-full aspect-[3/4] rounded-3xl overflow-hidden relative shadow-2xl touch-none cursor-grab active:cursor-grabbing"
          style={{ x: 0 }}
        >
          <img src={currentCard.cover} alt="Cover" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <div className="absolute bottom-0 left-0 w-full p-8">
            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-4">
              <Play className="w-5 h-5 text-white fill-white ml-1" />
            </div>
            <h3 className="text-3xl font-display font-bold text-white mb-1">{currentCard.title}</h3>
            <p className="text-zinc-300 text-lg">{currentCard.artist}</p>
          </div>
        </motion.div>
      </div>

      <div className="pb-16 pt-8 px-12 flex justify-between items-center relative z-10">
        <button 
          onClick={() => handleButtonSwipe('left')}
          className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-zinc-800 hover:text-white transition-all active:scale-95"
        >
          <X className="w-8 h-8" />
        </button>
        <button 
          onClick={() => handleButtonSwipe('right')}
          className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center text-white shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:scale-105 transition-all active:scale-95"
        >
          <Heart className="w-10 h-10 fill-white" />
        </button>
      </div>
    </div>
  );
}
