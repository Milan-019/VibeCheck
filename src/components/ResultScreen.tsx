import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface ResultScreenProps {
  key?: string;
  person1Name: string;
  person2Name: string;
  answers1: string[];
  answers2: string[];
  relationshipType: string;
  questions: { question: string; answers: string[] }[];
  onRestart: () => void;
}

export default function ResultScreen({
  person1Name,
  person2Name,
  answers1,
  answers2,
  relationshipType,
  questions,
  onRestart,
}: ResultScreenProps) {
  const [score, setScore] = useState(0);
  const [copied, setCopied] = useState(false);
  const [song, setSong] = useState<string | null>(null);
  const audioRef = React.useRef<HTMLAudioElement>(null);

  useEffect(() => {
    let totalPoints = 0;
    const maxPoints = questions.length * 10;

    answers1.forEach((ans1, index) => {
      const ans2 = answers2[index];
      if (ans1 === ans2) {
        totalPoints += 10;
      } else if (
        ['Both', 'Depends'].includes(ans1) ||
        ['Both', 'Depends'].includes(ans2)
      ) {
        totalPoints += 5;
      }
    });

    const calculatedScore = Math.round((totalPoints / maxPoints) * 100);

    // Select song based on score
    let selectedSong = null;
    if (calculatedScore <= 40) {
      selectedSong = 'songs/song1.mp3'; // 0-40%
    } else if (calculatedScore <= 60) {
      selectedSong = 'songs/song2.mp3'; // 41-60%
    } else if (calculatedScore <= 89) {
      selectedSong = 'songs/song3.mp3'; // 61-89%
    } else {
      selectedSong = 'songs/song4.mp3'; // 90-100%
    }
    setSong(selectedSong);

    // Log the winner/result in the VS Code terminal via backend
    // const winnerDetails = getResultDetails(calculatedScore);
    // fetch('http://localhost:5000/log-winner', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     winner: winnerDetails.title,
    //     names: `${person1Name} & ${person2Name}`,
    //     score: calculatedScore
    //   })
    // }).catch(() => {});

    // Animate score counting up
    let currentScore = 0;
    const interval = setInterval(() => {
      currentScore += 2;
      if (currentScore >= calculatedScore) {
        setScore(calculatedScore);
        clearInterval(interval);
      } else {
        setScore(currentScore);
      }
    }, 10);

    return () => clearInterval(interval);
  }, [answers1, answers2, questions, person1Name, person2Name]);

  // Play the song when it changes
  useEffect(() => {
    if (song && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  }, [song]);

  const getResultDetails = (finalScore: number) => {
    if (finalScore >= 90) {
      return {
        title: "Strong Bond 🤝",
        message: "A solid match! You balance each other out perfectly.",
      };
    } else if (finalScore >= 50) {
      return {
        title: "Needs Improvement 😅",
        message: "You both somehow tolerate each other. Keep working on it!",
      };
    } else {
      return {
        title: "Chaotic Duo 🚩",
        message: "Opposites attract? Or maybe just a recipe for disaster. Good luck!",
      };
    }
  };

  const details = getResultDetails(score);

  const handleShare = async () => {
    const text = `${person1Name} & ${person2Name} scored ${score}% on the Compatibility Test! (${details.title})\n\nTake the test to see how well you know your friends!`;
    
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Compatibility Test Result',
          text: text,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      console.error('Failed to share', err);
    }
  };

  const radius = 45; // percentage
  const circumference = 2 * Math.PI * radius; // ~282.7
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-gradient-to-br from-[#f425af22] via-[#a855f722] to-[#fb923c22] font-display text-slate-900"
    >
      <header className="flex items-center justify-between px-4 md:px-20 py-4 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="text-primary size-8 flex items-center justify-center">
            <span className="material-symbols-outlined text-4xl">temp_preferences_custom</span>
          </div>
          <h2 className="text-slate-900 text-2xl font-bold tracking-tight">VibeCheck</h2>
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-6 md:py-8 relative z-10">
        <div className="w-full max-w-[600px] relative">
          <div className="absolute -top-6 -left-4 md:-top-10 md:-left-10 text-3xl md:text-4xl animate-bounce">✨</div>
          <div className="absolute top-16 -right-6 md:top-20 md:-right-12 text-3xl md:text-4xl transform rotate-12">🔥</div>
          <div className="absolute bottom-32 -left-6 md:bottom-40 md:-left-14 text-3xl md:text-4xl transform -rotate-12">💖</div>
          <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-8 text-3xl md:text-4xl">🚀</div>
          <div className="glass rounded-3xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] p-6 sm:p-8 md:p-12 flex flex-col items-center text-center relative z-10">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-slate-900 mb-6 md:mb-8 tracking-tight">
              {person1Name} <span className="text-primary mx-2 inline-block animate-pulse">❤️</span> {person2Name}
            </h1>
            <div className="relative size-48 sm:size-56 md:size-72 mb-6 md:mb-8 flex items-center justify-center">
              <svg className="absolute inset-0 size-full -rotate-90">
                <circle className="text-slate-100" cx="50%" cy="50%" fill="none" r="45%" stroke="currentColor" strokeWidth="12"></circle>
                <motion.circle 
                  className="neon-glow" 
                  cx="50%" 
                  cy="50%" 
                  fill="none" 
                  r="45%" 
                  stroke="url(#scoreGradient)" 
                  strokeDasharray={`${circumference}%`} 
                  strokeLinecap="round" 
                  strokeWidth="12"
                  initial={{ strokeDashoffset: `${circumference}%` }}
                  animate={{ strokeDashoffset: `${strokeDashoffset}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                ></motion.circle>
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" x2="100%" y1="0%" y2="0%">
                    <stop offset="0%" stopColor="#f425af"></stop>
                    <stop offset="100%" stopColor="#fb923c"></stop>
                  </linearGradient>
                </defs>
              </svg>
              <div className="flex flex-col items-center">
                <span className="text-4xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">{score}%</span>
                <span className="text-sm font-bold uppercase tracking-widest text-slate-500 mt-2">Compatible</span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 px-6 py-2 rounded-full border border-primary/20 mb-6">
              <span className="text-primary font-bold text-lg">{details.title}</span>
            </div>
            <p className="text-lg sm:text-xl md:text-2xl font-medium text-slate-700 mb-8 md:mb-10">
              "{details.message}"
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <button 
                onClick={onRestart}
                className="flex-1 h-14 rounded-2xl border-2 border-primary/20 hover:border-primary/50 text-primary font-bold text-lg transition-all hover:bg-primary/5"
              >
                Restart Test
              </button>
              <button 
                onClick={handleShare}
                className="flex-1 h-14 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                <span>{copied ? 'Copied!' : 'Share Result'}</span>
                <span className="material-symbols-outlined text-xl">share</span>
              </button>
            </div>
          </div>
        </div>
      </main>
      <div className="fixed top-1/4 -left-20 pointer-events-none opacity-30">
        <div className="size-64 rounded-full bg-primary blur-[100px]"></div>
      </div>
      <div className="fixed bottom-1/4 -right-20 pointer-events-none opacity-30">
        <div className="size-64 rounded-full bg-secondary blur-[100px]"></div>
      </div>
      {/* Audio player for result song */}
      {song && (
        <audio
          ref={audioRef}
          src={song}
          autoPlay
          controls
          style={{ display: 'block', margin: '2rem auto' }}
        />
      )}
    </motion.div>
  );
}
