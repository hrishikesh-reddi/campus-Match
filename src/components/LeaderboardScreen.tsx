import { motion } from 'motion/react';
import { Trophy, Flame, ChevronUp, ChevronDown, Minus } from 'lucide-react';

const LEADERBOARD = [
  { rank: 1, name: "Cosmic Panda", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Panda&backgroundColor=ffdfbf", score: 12450, trend: "up", streak: 14 },
  { rank: 2, name: "Neon Tiger", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4", score: 11200, trend: "up", streak: 8 },
  { rank: 3, name: "Silent Wolf", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Wolf&backgroundColor=c0aede", score: 10850, trend: "down", streak: 5 },
  { rank: 4, name: "Digital Ghost", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ghost&backgroundColor=d1d4f9", score: 9400, trend: "same", streak: 2 },
  { rank: 5, name: "Crimson Hawk", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hawk&backgroundColor=ffdfbf", score: 8900, trend: "up", streak: 1 },
  { rank: 6, name: "Blue Bear", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bear&backgroundColor=b6e3f4", score: 8200, trend: "down", streak: 0 },
];

export default function LeaderboardScreen() {
  return (
    <div className="w-full h-full flex flex-col bg-zinc-950 overflow-y-auto pb-24">
      <div className="px-6 pt-12 pb-6 sticky top-0 bg-zinc-950/90 backdrop-blur-md z-20">
        <h1 className="text-3xl font-display font-bold mb-2">Top Vibes</h1>
        <p className="text-zinc-400 text-sm">Campus ranking resets in 4 days</p>
      </div>

      {/* Top 3 Podium */}
      <div className="px-6 py-8 flex items-end justify-center gap-4 mb-8">
        {/* Rank 2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-full border-4 border-zinc-800 relative mb-2">
            <img src={LEADERBOARD[1].avatar} alt="Rank 2" className="w-full h-full rounded-full bg-zinc-900" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-zinc-800 rounded-full flex items-center justify-center text-xs font-bold text-zinc-300 border-2 border-zinc-950">2</div>
          </div>
          <div className="w-20 h-24 bg-zinc-900/50 rounded-t-2xl border-t border-x border-zinc-800/50 flex flex-col items-center justify-end pb-4">
            <span className="text-xs font-mono text-zinc-400">{LEADERBOARD[1].score}</span>
          </div>
        </motion.div>

        {/* Rank 1 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center"
        >
          <div className="w-20 h-20 rounded-full border-4 border-yellow-500 relative mb-2 shadow-[0_0_30px_rgba(234,179,8,0.3)]">
            <img src={LEADERBOARD[0].avatar} alt="Rank 1" className="w-full h-full rounded-full bg-zinc-900" />
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <Trophy className="w-8 h-8 text-yellow-500 fill-yellow-500" />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-xs font-bold text-black border-2 border-zinc-950">1</div>
          </div>
          <div className="w-24 h-32 bg-gradient-to-t from-yellow-500/20 to-zinc-900/50 rounded-t-2xl border-t border-x border-yellow-500/30 flex flex-col items-center justify-end pb-4">
            <span className="text-sm font-mono font-bold text-yellow-500">{LEADERBOARD[0].score}</span>
          </div>
        </motion.div>

        {/* Rank 3 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-full border-4 border-orange-700 relative mb-2">
            <img src={LEADERBOARD[2].avatar} alt="Rank 3" className="w-full h-full rounded-full bg-zinc-900" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-orange-700 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-zinc-950">3</div>
          </div>
          <div className="w-20 h-20 bg-zinc-900/50 rounded-t-2xl border-t border-x border-zinc-800/50 flex flex-col items-center justify-end pb-4">
            <span className="text-xs font-mono text-zinc-400">{LEADERBOARD[2].score}</span>
          </div>
        </motion.div>
      </div>

      {/* List */}
      <div className="px-4 space-y-2">
        {LEADERBOARD.slice(3).map((user, i) => (
          <motion.div 
            key={user.rank}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 + 0.4 }}
            className="flex items-center gap-4 p-4 bg-zinc-900/30 rounded-2xl border border-zinc-800/30"
          >
            <div className="w-6 text-center font-mono font-bold text-zinc-500">{user.rank}</div>
            <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full bg-zinc-800" />
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-zinc-200 truncate">{user.name}</h3>
              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono text-zinc-400">{user.score} pts</span>
                {user.streak > 0 && (
                  <span className="flex items-center gap-1 text-pink-500 font-medium">
                    <Flame className="w-3 h-3" /> {user.streak}
                  </span>
                )}
              </div>
            </div>
            <div className="w-8 flex justify-center">
              {user.trend === 'up' && <ChevronUp className="w-5 h-5 text-emerald-500" />}
              {user.trend === 'down' && <ChevronDown className="w-5 h-5 text-red-500" />}
              {user.trend === 'same' && <Minus className="w-5 h-5 text-zinc-600" />}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
