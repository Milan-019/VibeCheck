import React, { useState } from 'react';

import { motion } from 'motion/react';

interface QuizScreenProps {
  key?: string;
  currentPlayer: string;
  person1Name: string;
  person2Name: string;
  onComplete: (answers: string[]) => void;
  questions: { question: string; answers: string[] }[];
}

export default function QuizScreen({
  currentPlayer,
  person1Name,
  person2Name,
  onComplete,
  questions,
}: QuizScreenProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleNext = () => {
    if (!selectedOption) return;
    const newAnswers = [...answers, selectedOption];
    setAnswers(newAnswers);
    setSelectedOption(null);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  const handleShowResult = () => {
    if (!selectedOption) return;
    const newAnswers = [...answers, selectedOption];
    onComplete(newAnswers);
  };

  const progress = ((currentQuestionIndex) / questions.length) * 100;
  const currentQ = questions[currentQuestionIndex];
  const options = currentQ.answers;

  return (
    <motion.div
      key={currentPlayer}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-gradient-to-br from-primary/10 via-purple-100 to-orange-50 font-display text-slate-900"
    >
      <div className="flex h-full grow flex-col">
        <header className="flex items-center justify-between border-b border-primary/10 px-4 md:px-20 py-4 backdrop-blur-md sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <div className="text-primary size-8 flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl">temp_preferences_custom</span>
            </div>
            <h2 className="text-slate-900 text-2xl font-bold leading-tight tracking-tight">VibeCheck</h2>
          </div>
        </header>
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-6 md:py-12 relative z-10">
          <div className="w-full max-w-[800px] flex flex-col gap-6 md:gap-8">
            <div className="flex flex-col gap-4 w-full">
              <div className="flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-primary font-bold text-sm tracking-widest uppercase">Question {currentQuestionIndex + 1} of {questions.length}</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="material-symbols-outlined text-sm text-primary animate-pulse">edit_note</span>
                    <p className="text-slate-600 text-sm font-medium italic">{currentPlayer} is answering...</p>
                  </div>
                </div>
                <p className="text-slate-900 text-xl font-bold">{Math.round(progress)}%</p>
              </div>
              <div className="h-4 w-full bg-primary/10 rounded-full overflow-hidden p-1 border border-primary/5">
                <motion.div 
                  className="h-full rounded-full bg-gradient-to-r from-primary to-orange-400" 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                ></motion.div>
              </div>
            </div>
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-orange-400 rounded-3xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
              <div className="relative bg-white/80 backdrop-blur-xl border border-white/40 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 md:p-12 flex flex-col items-center text-center gap-6 md:gap-10">
                <div className="flex flex-col gap-4">
                  <div className="mx-auto size-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-2">
                    <span className="material-symbols-outlined text-4xl">question_mark</span>
                  </div>
                  <motion.h1 
                    key={currentQuestionIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-2xl sm:text-3xl md:text-5xl font-bold text-slate-900 leading-tight"
                  >
                    {currentQ.question}
                  </motion.h1>
                  <p className="text-slate-500 text-base sm:text-lg">Pick the vibe that fits best between you two</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
                  {options.map((option, index) => (
                    <label key={option} className="relative group/option cursor-pointer">
                      <input 
                        className="peer hidden" 
                        name="vibe-choice" 
                        type="radio"
                        checked={selectedOption === option}
                        onChange={() => setSelectedOption(option)}
                      />
                      <div className="flex items-center justify-between p-4 sm:p-6 rounded-2xl border-2 border-primary/5 bg-white/50 hover:border-primary/40 peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:shadow-[0_0_20px_rgba(244,37,175,0.2)] transition-all duration-300">
                        <span className="text-base sm:text-lg font-bold text-slate-700 peer-checked:text-primary">{option}</span>
                        <span className="material-symbols-outlined text-primary opacity-0 peer-checked:opacity-100 transition-opacity">check_circle</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-end w-full mt-2 md:mt-0">
              {currentQuestionIndex < questions.length - 1 ? (
                <button 
                  onClick={handleNext}
                  disabled={!selectedOption}
                  className={`flex w-full md:w-auto min-w-[180px] group items-center justify-center gap-2 overflow-hidden rounded-2xl h-14 px-8 text-lg font-bold shadow-xl transition-all duration-300 ${selectedOption ? 'bg-gradient-to-r from-primary to-orange-500 text-white shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] cursor-pointer' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                >
                  <span>Next Question</span>
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              ) : (
                <button
                  onClick={handleShowResult}
                  disabled={!selectedOption}
                  className={`flex w-full md:w-auto min-w-[180px] group items-center justify-center gap-2 overflow-hidden rounded-2xl h-14 px-8 text-lg font-bold shadow-xl transition-all duration-300 ${selectedOption ? 'bg-gradient-to-r from-primary to-orange-500 text-white shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] cursor-pointer' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                >
                  <span>Show Result</span>
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">check_circle</span>
                </button>
              )}
            </div>
          </div>
        </main>
        <div className="fixed bottom-10 left-10 pointer-events-none opacity-20 hidden lg:block">
          <div className="size-32 rounded-full bg-primary/40 blur-3xl"></div>
        </div>
        <div className="fixed top-40 right-10 pointer-events-none opacity-20 hidden lg:block">
          <div className="size-48 rounded-full bg-orange-400/40 blur-3xl"></div>
        </div>
      </div>
    </motion.div>
  );
}
