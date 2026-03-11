import { motion } from 'motion/react';
import { Music, ArrowRight } from 'lucide-react';

export default function SpotifyConnectScreen({ onNext }: { onNext: () => void }) {
  return (
    <div className="w-full h-full flex flex-col bg-zinc-950 relative overflow-hidden">
      {/* Dynamic background */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
      
      <div className="flex-1 flex flex-col justify-end px-6 pb-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="w-20 h-20 rounded-full bg-[#1DB954] flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(29,185,84,0.4)]"
        >
          <Music className="w-10 h-10 text-white" />
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-5xl font-display font-bold mb-4 leading-tight"
        >
          Your vibe <br />
          attracts your <br />
          <span className="text-[#1DB954]">tribe.</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-zinc-400 mb-10 text-lg max-w-[280px]"
        >
          Connect Spotify to find matches based on your actual music taste, not just looks.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <button
            onClick={onNext}
            className="w-full bg-[#1DB954] text-black font-bold rounded-full py-5 text-lg flex items-center justify-center gap-2 hover:bg-[#1ed760] transition-colors shadow-lg"
          >
            Connect Spotify
          </button>
          
          <button
            onClick={onNext}
            className="w-full bg-transparent text-zinc-500 font-medium rounded-full py-4 text-sm flex items-center justify-center hover:text-zinc-300 transition-colors"
          >
            Skip for now
          </button>
        </motion.div>
      </div>
    </div>
  );
}
