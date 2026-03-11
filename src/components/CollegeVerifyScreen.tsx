import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, ArrowRight, ShieldCheck, Lock, Sparkles } from 'lucide-react';

export default function CollegeVerifyScreen({ onNext }: { onNext: () => void }) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const isValid = email.endsWith('.edu');

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onNext();
    }, 1500);
  };

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden bg-zinc-950">
      {/* Atmospheric Background */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-zinc-950/40 backdrop-blur-sm" />
      
      {/* Decorative glowing orbs */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-[100px]" />

      <div className="flex-1 flex flex-col justify-center px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="glass-panel rounded-[2rem] p-8 shadow-2xl border border-white/10 relative overflow-hidden"
        >
          {/* Subtle inner glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div className="flex justify-between items-start mb-8">
            <div className="w-14 h-14 rounded-2xl bg-zinc-900/80 border border-zinc-700/50 flex items-center justify-center shadow-inner">
              <Lock className="w-6 h-6 text-violet-400" />
            </div>
            <div className="flex items-center gap-1.5 bg-zinc-900/80 border border-zinc-800 px-3 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-pink-400" />
              <span className="text-xs font-medium text-zinc-300 uppercase tracking-wider">VIP Access</span>
            </div>
          </div>

          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-display font-bold mb-3 leading-tight text-white"
          >
            The exclusive list <br />
            for your <span className="text-gradient">campus.</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-zinc-400 mb-8 text-sm leading-relaxed"
          >
            To keep the community safe and authentic, we require a valid university email address.
          </motion.p>

          <motion.form 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            onSubmit={handleVerify} 
            className="space-y-5"
          >
            <div className="relative group">
              <div className={`absolute -inset-0.5 bg-gradient-to-r from-violet-500 to-pink-500 rounded-2xl blur opacity-0 transition duration-500 ${isValid ? 'opacity-30' : 'group-focus-within:opacity-20'}`}></div>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                  className="w-full bg-zinc-900/90 border border-zinc-700/50 rounded-2xl px-5 py-4 text-base text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/50 transition-all"
                  required
                />
                <AnimatePresence>
                  {isValid && (
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-emerald-500/10 p-1.5 rounded-full"
                    >
                      <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <button
              type="submit"
              disabled={!isValid || isLoading}
              className={`w-full font-semibold rounded-2xl py-4 text-base flex items-center justify-center gap-2 transition-all duration-300 ${
                isValid 
                  ? 'bg-white text-black hover:bg-zinc-200 shadow-[0_0_20px_rgba(255,255,255,0.3)]' 
                  : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className={`w-5 h-5 border-2 border-t-transparent rounded-full ${isValid ? 'border-black' : 'border-zinc-500'}`}
                />
              ) : (
                <>
                  Verify Student Status
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.form>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center"
        >
          <p className="text-xs text-zinc-500 flex items-center justify-center gap-1.5">
            <Lock className="w-3 h-3" /> Your email is never shared or displayed.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
