import { motion } from 'motion/react';
import { Search, Sparkles } from 'lucide-react';

const MATCHES = [
  { id: 1, name: "Cosmic Panda", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Panda&backgroundColor=ffdfbf", lastMessage: "Wait, you like Frank Ocean too?", time: "2m", unread: true },
  { id: 2, name: "Neon Tiger", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4", lastMessage: "See you at the library 😭", time: "1h", unread: false },
  { id: 3, name: "Silent Wolf", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Wolf&backgroundColor=c0aede", lastMessage: "Sent a track", time: "5h", unread: false },
  { id: 4, name: "Digital Ghost", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ghost&backgroundColor=d1d4f9", lastMessage: "Haha yeah exactly", time: "1d", unread: false },
];

const NEW_MATCHES = [
  { id: 5, name: "Crimson Hawk", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hawk&backgroundColor=ffdfbf", match: "95%" },
  { id: 6, name: "Blue Bear", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bear&backgroundColor=b6e3f4", match: "89%" },
  { id: 7, name: "Silver Fox", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Silver&backgroundColor=c0aede", match: "82%" },
];

export default function MatchesScreen() {
  return (
    <div className="w-full h-full flex flex-col bg-zinc-950 overflow-y-auto pb-24">
      <div className="px-6 pt-12 pb-6 sticky top-0 bg-zinc-950/90 backdrop-blur-md z-20">
        <h1 className="text-3xl font-display font-bold mb-6">Matches</h1>
        
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search vibes..." 
            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-3 pl-12 pr-4 text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500 transition-colors"
          />
        </div>
      </div>

      <div className="px-6 mb-8">
        <h2 className="text-sm font-bold tracking-widest uppercase text-pink-500 mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> New Vibes
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 snap-x">
          {NEW_MATCHES.map((match, i) => (
            <motion.div 
              key={match.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-2 snap-start shrink-0"
            >
              <div className="w-20 h-20 rounded-full bg-zinc-900 border-2 border-pink-500 p-1 relative">
                <img src={match.avatar} alt={match.name} className="w-full h-full rounded-full bg-zinc-800" />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-pink-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-zinc-950">
                  {match.match}
                </div>
              </div>
              <span className="text-xs font-medium text-zinc-300 w-20 truncate text-center">{match.name}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="px-6">
        <h2 className="text-sm font-bold tracking-widest uppercase text-zinc-500 mb-4">Messages</h2>
        <div className="space-y-4">
          {MATCHES.map((chat, i) => (
            <motion.div 
              key={chat.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-4 p-3 -mx-3 rounded-2xl hover:bg-zinc-900/50 transition-colors cursor-pointer"
            >
              <div className="relative">
                <img src={chat.avatar} alt={chat.name} className="w-14 h-14 rounded-full bg-zinc-800" />
                {chat.unread && (
                  <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-violet-500 border-2 border-zinc-950 rounded-full" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className={`font-bold truncate ${chat.unread ? 'text-white' : 'text-zinc-300'}`}>{chat.name}</h3>
                  <span className={`text-xs ${chat.unread ? 'text-violet-400 font-medium' : 'text-zinc-600'}`}>{chat.time}</span>
                </div>
                <p className={`text-sm truncate ${chat.unread ? 'text-zinc-300 font-medium' : 'text-zinc-500'}`}>
                  {chat.lastMessage}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
