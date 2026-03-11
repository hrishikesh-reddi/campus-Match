import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const QUESTIONS = [
  {
    id: 1,
    question: "Friday night vibe?",
    options: ["House party", "Dorm & chill", "Downtown club", "Library (sadly)"]
  },
  {
    id: 2,
    question: "Your red flag?",
    options: ["Replies in 3-5 business days", "Too much astrology", "Iced coffee in winter", "Finance bro"]
  },
  {
    id: 3,
    question: "Go-to late night food?",
    options: ["Taco Bell", "Pizza slice", "Diner food", "Instant ramen"]
  }
];

export default function VibeQuestionsScreen({ onNext }: { onNext: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (option: string) => {
    setSelected(option);
    setTimeout(() => {
      if (currentIndex < QUESTIONS.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSelected(null);
      } else {
        onNext();
      }
    }, 600);
  };

  const currentQ = QUESTIONS[currentIndex];

  return (
    <div className="w-full h-full flex flex-col bg-zinc-950 px-6 py-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[100px]" />
      
      <div className="flex justify-between items-center mb-12 relative z-10">
        <div className="flex gap-2">
          {QUESTIONS.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? 'w-8 bg-violet-500' : i < currentIndex ? 'w-4 bg-zinc-600' : 'w-4 bg-zinc-800'}`}
            />
          ))}
        </div>
        <span className="text-zinc-500 font-mono text-sm">{currentIndex + 1}/{QUESTIONS.length}</span>
      </div>

      <div className="flex-1 flex flex-col justify-center relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-4xl font-display font-bold mb-10 leading-tight">
              {currentQ.question}
            </h2>

            <div className="space-y-4">
              {currentQ.options.map((opt, i) => (
                <motion.button
                  key={opt}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => handleSelect(opt)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 flex justify-between items-center ${
                    selected === opt 
                      ? 'bg-violet-600/20 border-violet-500 text-white shadow-[0_0_20px_rgba(139,92,246,0.2)]' 
                      : 'bg-zinc-900/50 border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <span className="text-lg font-medium">{opt}</span>
                  {selected === opt && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                      <ArrowRight className="w-5 h-5 text-violet-400" />
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
