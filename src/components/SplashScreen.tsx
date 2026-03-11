import { motion } from 'motion/react';
import { Disc3 } from 'lucide-react';

export default function SplashScreen() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-violet-600/30 rounded-full blur-[80px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-pink-600/20 rounded-full blur-[60px]" />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="mb-6"
        >
          <Disc3 className="w-24 h-24 text-white" strokeWidth={1} />
        </motion.div>
        <h1 className="text-5xl font-display font-bold tracking-tighter text-white mb-2">
          Campus<span className="text-gradient">Match</span>
        </h1>
        <p className="text-zinc-400 font-medium tracking-widest uppercase text-xs">
          Find your vibe
        </p>
      </motion.div>
    </div>
  );
}
