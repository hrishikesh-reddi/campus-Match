import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function IdentityRevealScreen({ onNext }: { onNext: () => void }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRevealed(true);
    }, 2000);

    const nextTimer = setTimeout(() => {
      onNext();
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearTimeout(nextTimer);
    };
  }, [onNext]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet-900/40 via-zinc-950 to-zinc-950" />
      
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8 relative"
        >
          <div className="w-32 h-32 rounded-full bg-zinc-900 border-2 border-zinc-800 flex items-center justify-center overflow-hidden relative shadow-2xl">
            {!revealed ? (
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="w-full h-full border-4 border-dashed border-zinc-700 rounded-full absolute"
              />
            ) : (
              <motion.img 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4" 
                alt="Avatar" 
                className="w-full h-full object-cover"
              />
            )}
            {!revealed && <span className="text-4xl">?</span>}
          </div>
          
          {revealed && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="absolute -bottom-2 -right-2 w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center border-4 border-zinc-950"
            >
              <Sparkles className="w-5 h-5 text-white" />
            </motion.div>
          )}
        </motion.div>

        <div className="h-24">
          {!revealed ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h2 className="text-2xl font-display font-bold mb-2 text-zinc-300">Generating your</h2>
              <h3 className="text-3xl font-display font-bold text-gradient">Anonymous Identity...</h3>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-xl font-medium text-zinc-400 mb-1">You are now</h2>
              <h3 className="text-4xl font-display font-bold text-white mb-2">Neon Tiger</h3>
              <p className="text-violet-400 font-mono text-sm">Vibe Match: 84% Campus Avg</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
