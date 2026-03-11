import { Home, Heart, MessageSquare, Trophy, User } from 'lucide-react';
import { Screen } from '../App';

interface BottomNavProps {
  currentScreen: Screen;
  navigate: (screen: Screen) => void;
}

export default function BottomNav({ currentScreen, navigate }: BottomNavProps) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'matches', icon: Heart, label: 'Matches' },
    { id: 'rooms', icon: MessageSquare, label: 'Rooms' },
    { id: 'leaderboard', icon: Trophy, label: 'Rank' },
    { id: 'profile', icon: User, label: 'Profile' },
  ] as const;

  return (
    <div className="absolute bottom-0 left-0 w-full px-6 pb-8 pt-4 glass-nav z-50">
      <div className="flex justify-between items-center max-w-sm mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className="relative flex flex-col items-center justify-center w-12 h-12"
            >
              <Icon 
                className={`w-6 h-6 transition-all duration-300 ${
                  isActive 
                    ? 'text-white scale-110' 
                    : 'text-zinc-500 hover:text-zinc-300'
                }`} 
                strokeWidth={isActive ? 2.5 : 2}
              />
              {isActive && (
                <div className="absolute -bottom-2 w-1 h-1 bg-violet-500 rounded-full shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
