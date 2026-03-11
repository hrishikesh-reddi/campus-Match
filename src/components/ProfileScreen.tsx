import { motion } from 'motion/react';
import { Settings, Edit3, Music, Share2, Plus } from 'lucide-react';

export default function ProfileScreen() {
  return (
    <div className="w-full h-full flex flex-col bg-zinc-950 overflow-y-auto pb-24 relative">
      {/* Cover Photo */}
      <div className="h-64 relative">
        <img src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=1000&auto=format&fit=crop" alt="Cover" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
        
        <div className="absolute top-12 right-6 flex gap-3">
          <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white border border-white/10 hover:bg-white/10 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white border border-white/10 hover:bg-white/10 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="px-6 -mt-20 relative z-10">
        <div className="flex justify-between items-end mb-6">
          <div className="relative">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4" alt="Profile" className="w-32 h-32 rounded-full border-4 border-zinc-950 bg-zinc-900" />
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center text-white border-2 border-zinc-950">
              <Edit3 className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-4 pb-2">
            <div className="text-center">
              <div className="text-xl font-display font-bold text-white">1.2k</div>
              <div className="text-xs text-zinc-500 uppercase tracking-wider font-medium">Vibes</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-display font-bold text-white">84</div>
              <div className="text-xs text-zinc-500 uppercase tracking-wider font-medium">Matches</div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-white mb-1">Neon Tiger</h1>
          <p className="text-zinc-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Active now
          </p>
        </div>

        <div className="space-y-6">
          {/* Spotify Integration */}
          <div className="bg-zinc-900/50 rounded-3xl p-5 border border-zinc-800/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#1DB954] flex items-center justify-center">
                <Music className="w-4 h-4 text-black" />
              </div>
              <h2 className="font-bold text-white">Top Artists This Month</h2>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-5 px-5 snap-x">
              {[
                { name: "Frank Ocean", img: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5294b?q=80&w=200&auto=format&fit=crop" },
                { name: "The Weeknd", img: "https://images.unsplash.com/photo-1619983081563-430f63602796?q=80&w=200&auto=format&fit=crop" },
                { name: "SZA", img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=200&auto=format&fit=crop" }
              ].map((artist, i) => (
                <div key={i} className="flex flex-col items-center gap-2 snap-start shrink-0">
                  <img src={artist.img} alt={artist.name} className="w-16 h-16 rounded-full object-cover bg-zinc-800" />
                  <span className="text-xs font-medium text-zinc-400">{artist.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Vibe Tags */}
          <div>
            <h2 className="text-sm font-bold tracking-widest uppercase text-zinc-500 mb-4">My Vibe</h2>
            <div className="flex flex-wrap gap-2">
              {["Late Night Drives", "Iced Coffee", "Thrifting", "Indie Pop", "Photography"].map((tag, i) => (
                <span key={i} className="px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-sm text-zinc-300">
                  {tag}
                </span>
              ))}
              <button className="px-4 py-2 rounded-full bg-zinc-900/50 border border-dashed border-zinc-700 text-sm text-zinc-500 flex items-center gap-1 hover:text-white hover:border-zinc-500 transition-colors">
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
