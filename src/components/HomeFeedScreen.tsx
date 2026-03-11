import { motion } from 'motion/react';
import { Music, Flame, MessageCircle, Heart, MoreHorizontal } from 'lucide-react';

const FEED = [
  {
    id: 1,
    name: "Midnight Owl",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Midnight&backgroundColor=c0aede",
    match: "92%",
    song: "Nights - Frank Ocean",
    vibe: "Downtown club",
    time: "2m ago",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Electric Fox",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fox&backgroundColor=ffdfbf",
    match: "88%",
    song: "Starboy - The Weeknd",
    vibe: "House party",
    time: "15m ago",
    image: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5294b?q=80&w=800&auto=format&fit=crop"
  }
];

export default function HomeFeedScreen() {
  return (
    <div className="w-full h-full flex flex-col bg-zinc-950 overflow-y-auto pb-24">
      {/* Header */}
      <div className="sticky top-0 z-20 glass-nav px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-display font-bold">
          Campus<span className="text-gradient">Match</span>
        </h1>
        <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center relative">
          <Flame className="w-5 h-5 text-pink-500" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-violet-500 rounded-full text-[10px] font-bold flex items-center justify-center">3</span>
        </div>
      </div>

      {/* Feed */}
      <div className="px-4 py-2 space-y-6">
        {FEED.map((item, i) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl overflow-hidden"
          >
            {/* User Info */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={item.avatar} alt={item.name} className="w-12 h-12 rounded-full bg-zinc-800" />
                <div>
                  <h3 className="font-bold text-white flex items-center gap-2">
                    {item.name}
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">{item.match} Match</span>
                  </h3>
                  <p className="text-xs text-zinc-500">{item.time}</p>
                </div>
              </div>
              <button className="text-zinc-500 hover:text-white">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="relative aspect-square w-full">
              <img src={item.image} alt="Vibe" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4">
                <div className="glass-panel rounded-2xl p-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1DB954] flex items-center justify-center shrink-0">
                    <Music className="w-5 h-5 text-black" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-zinc-300 mb-0.5">Currently listening to</p>
                    <p className="text-sm font-bold text-white truncate">{item.song}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="text-xs font-medium text-zinc-400 bg-zinc-800/50 px-3 py-1.5 rounded-full border border-zinc-700/50">
                  {item.vibe}
                </span>
              </div>
              <div className="flex gap-3">
                <button className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </button>
                <button className="w-10 h-10 rounded-full bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-500 hover:bg-pink-500 hover:text-white transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
