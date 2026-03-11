import { motion } from 'motion/react';
import { Users, Headphones, MessageSquare, Plus, Flame, Heart } from 'lucide-react';

const ROOMS = [
  { id: 1, name: "Late Night Lo-Fi", listeners: 142, active: true, color: "from-blue-600/20 to-blue-900/20", icon: <Headphones className="w-6 h-6 text-blue-400" /> },
  { id: 2, name: "Pre-game Hype", listeners: 89, active: true, color: "from-pink-600/20 to-pink-900/20", icon: <Flame className="w-6 h-6 text-pink-400" /> },
  { id: 3, name: "Library Focus", listeners: 34, active: false, color: "from-emerald-600/20 to-emerald-900/20", icon: <MessageSquare className="w-6 h-6 text-emerald-400" /> },
  { id: 4, name: "Heartbreak Hotel", listeners: 210, active: true, color: "from-violet-600/20 to-violet-900/20", icon: <Heart className="w-6 h-6 text-violet-400" /> },
];

export default function VibeRoomsScreen() {
  return (
    <div className="w-full h-full flex flex-col bg-zinc-950 overflow-y-auto pb-24">
      <div className="px-6 pt-12 pb-6 sticky top-0 bg-zinc-950/90 backdrop-blur-md z-20 flex justify-between items-center">
        <h1 className="text-3xl font-display font-bold">Vibe Rooms</h1>
        <button className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-white hover:bg-zinc-800 transition-colors">
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div className="px-6 mb-6">
        <div className="bg-gradient-primary rounded-3xl p-6 relative overflow-hidden shadow-[0_0_40px_rgba(139,92,246,0.2)]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4" />
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="flex justify-between items-start mb-8">
              <span className="bg-black/20 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md border border-white/10 uppercase tracking-wider">Live Now</span>
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}&backgroundColor=b6e3f4`} alt="User" className="w-8 h-8 rounded-full border-2 border-violet-600 bg-zinc-800" />
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-1">Campus Radio</h2>
              <p className="text-white/80 text-sm flex items-center gap-2">
                <Users className="w-4 h-4" /> 450 listening
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6">
        <h2 className="text-sm font-bold tracking-widest uppercase text-zinc-500 mb-4">Trending Rooms</h2>
        <div className="grid grid-cols-2 gap-4">
          {ROOMS.map((room, i) => (
            <motion.div 
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`bg-gradient-to-br ${room.color} border border-zinc-800/50 rounded-3xl p-5 relative overflow-hidden group cursor-pointer hover:border-zinc-700 transition-colors`}
            >
              <div className="mb-4 w-12 h-12 rounded-2xl bg-black/20 backdrop-blur-md flex items-center justify-center border border-white/5">
                {room.icon}
              </div>
              <h3 className="font-bold text-white mb-1 leading-tight">{room.name}</h3>
              <p className="text-xs text-zinc-400 flex items-center gap-1.5">
                {room.active && <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
                {room.listeners} active
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
