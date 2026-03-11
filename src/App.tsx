/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import SplashScreen from './components/SplashScreen';
import CollegeVerifyScreen from './components/CollegeVerifyScreen';
import SpotifyConnectScreen from './components/SpotifyConnectScreen';
import SongSwipeScreen from './components/SongSwipeScreen';
import VibeQuestionsScreen from './components/VibeQuestionsScreen';
import IdentityRevealScreen from './components/IdentityRevealScreen';
import HomeFeedScreen from './components/HomeFeedScreen';
import MatchesScreen from './components/MatchesScreen';
import VibeRoomsScreen from './components/VibeRoomsScreen';
import LeaderboardScreen from './components/LeaderboardScreen';
import ProfileScreen from './components/ProfileScreen';
import BottomNav from './components/BottomNav';

export type Screen = 
  | 'splash' 
  | 'verify' 
  | 'spotify' 
  | 'swipe' 
  | 'questions' 
  | 'reveal' 
  | 'home' 
  | 'matches' 
  | 'rooms' 
  | 'leaderboard' 
  | 'profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');

  // Auto-transition from splash after 2.5s
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => setCurrentScreen('verify'), 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const navigate = (screen: Screen) => setCurrentScreen(screen);

  // Screens that show the bottom navigation
  const showNav = ['home', 'matches', 'rooms', 'leaderboard', 'profile'].includes(currentScreen);

  return (
    <div className="relative w-full h-screen bg-zinc-950 text-white overflow-hidden flex flex-col max-w-md mx-auto shadow-2xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="flex-1 w-full h-full relative"
        >
          {currentScreen === 'splash' && <SplashScreen />}
          {currentScreen === 'verify' && <CollegeVerifyScreen onNext={() => navigate('spotify')} />}
          {currentScreen === 'spotify' && <SpotifyConnectScreen onNext={() => navigate('swipe')} />}
          {currentScreen === 'swipe' && <SongSwipeScreen onNext={() => navigate('questions')} />}
          {currentScreen === 'questions' && <VibeQuestionsScreen onNext={() => navigate('reveal')} />}
          {currentScreen === 'reveal' && <IdentityRevealScreen onNext={() => navigate('home')} />}
          {currentScreen === 'home' && <HomeFeedScreen />}
          {currentScreen === 'matches' && <MatchesScreen />}
          {currentScreen === 'rooms' && <VibeRoomsScreen />}
          {currentScreen === 'leaderboard' && <LeaderboardScreen />}
          {currentScreen === 'profile' && <ProfileScreen />}
        </motion.div>
      </AnimatePresence>

      {showNav && <BottomNav currentScreen={currentScreen} navigate={navigate} />}
    </div>
  );
}
