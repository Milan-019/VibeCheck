import React from 'react';
import { motion } from 'motion/react';

interface StartScreenProps {
  key?: string;
  person1Name: string;
  setPerson1Name: (name: string) => void;
  person2Name: string;
  setPerson2Name: (name: string) => void;
  relationshipType: string;
  setRelationshipType: (type: string) => void;
  onStart: () => void;
}

export default function StartScreen({
  person1Name,
  setPerson1Name,
  person2Name,
  setPerson2Name,
  relationshipType,
  setRelationshipType,
  onStart,
}: StartScreenProps) {
  const isFormValid = person1Name.trim() !== '' && person2Name.trim() !== '' && relationshipType !== '';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-screen w-full flex flex-col overflow-x-hidden bg-gradient-to-br from-purple-200 via-pink-100 to-orange-100 font-display text-slate-900"
    >
      <header className="flex items-center justify-between px-4 md:px-20 py-4 md:py-6 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-4xl">temp_preferences_custom</span>
          </div>
          <h2 className="text-slate-900 text-2xl font-bold leading-tight tracking-tight">VibeCheck</h2>
        </div>
        <button 
          onClick={onStart}
          disabled={!isFormValid}
          className={`flex items-center justify-center rounded-xl h-11 px-6 text-sm font-bold shadow-lg transition-transform ${isFormValid ? 'bg-primary text-white shadow-primary/20 hover:scale-105 active:scale-95' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
        >
          Start Quiz
        </button>
      </header>
      <main className="flex-1 flex items-center justify-center px-4 py-8 relative z-10">
        <div className="w-full max-w-[600px]">
          <div className="glass-card rounded-3xl p-6 sm:p-8 md:p-12 flex flex-col gap-6 md:gap-8">
            <div className="text-center space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
                VibeCheck 💫
              </h1>
              <p className="text-slate-600 text-base sm:text-lg md:text-xl font-medium">
                Test how well you know each other
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 ml-2 mb-2">Person 1</label>
                  <input 
                    className="input-field" 
                    placeholder="Enter name" 
                    type="text"
                    value={person1Name}
                    onChange={(e) => setPerson1Name(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 ml-2 mb-2">Person 2</label>
                  <input 
                    className="input-field" 
                    placeholder="Enter name" 
                    type="text"
                    value={person2Name}
                    onChange={(e) => setPerson2Name(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 ml-2 mb-2">Relationship</label>
                  <select 
                    className="input-field appearance-none cursor-pointer"
                    value={relationshipType}
                    onChange={(e) => setRelationshipType(e.target.value)}
                  >
                    <option disabled value="">Select relationship</option>
                    <option value="Best Friends">Best Friends</option>
                    <option value="Couples">Couples</option>
                    <option value="Siblings">Siblings</option>
                    <option value="Work Besties">Work Besties</option>
                    <option value="It's Complicated">It's Complicated</option>
                  </select>
                </div>
              </div>
              <button 
                onClick={onStart}
                disabled={!isFormValid}
                className={`w-full mt-4 flex items-center justify-center gap-2 rounded-2xl h-16 text-xl font-bold transition-all duration-300 ${isFormValid ? 'bg-gradient-to-r from-primary to-orange-500 text-white shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02]' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
              >
                <span>Start Test</span>
                <span className="material-symbols-outlined font-bold">bolt</span>
              </button>
            </div>
          </div>
        </div>
      </main>
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-400/20 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-400/20 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="fixed top-[20%] right-[10%] w-[20%] h-[20%] bg-pink-400/20 blur-[80px] rounded-full pointer-events-none"></div>
    </motion.div>
  );
}
