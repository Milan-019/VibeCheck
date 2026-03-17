
import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import { couplesQuestions, generalQuestions } from './data/questions';

type Step = 'start' | 'quiz1' | 'quiz2' | 'result';

export default function App() {
  const [step, setStep] = useState<Step>('start');
  const [person1Name, setPerson1Name] = useState('');
  const [person2Name, setPerson2Name] = useState('');
  const [relationshipType, setRelationshipType] = useState('');
  
  const [answers1, setAnswers1] = useState<string[]>([]);
  const [answers2, setAnswers2] = useState<string[]>([]);

  const handleStart = () => {
    setStep('quiz1');
  };

  const handleQuiz1Complete = (answers: string[]) => {
    setAnswers1(answers);
    setStep('quiz2');
  };

  const handleQuiz2Complete = (answers: string[]) => {
    setAnswers2(answers);
    setStep('result');
  };
  
  // Select questions set based on relationshipType
  const selectedQuestions = relationshipType === 'Couples' ? couplesQuestions : generalQuestions;

  const handleRestart = () => {
    setStep('start');
    setAnswers1([]);
    setAnswers2([]);
    // Optionally reset names/types if you want
  };

  return (
    <AnimatePresence mode="wait">
      {step === 'start' && (
        <StartScreen
          key="start"
          person1Name={person1Name}
          setPerson1Name={setPerson1Name}
          person2Name={person2Name}
          setPerson2Name={setPerson2Name}
          relationshipType={relationshipType}
          setRelationshipType={setRelationshipType}
          onStart={handleStart}
        />
      )}

      {step === 'quiz1' && (
        <QuizScreen
          key="quiz1"
          currentPlayer={person1Name}
          person1Name={person1Name}
          person2Name={person2Name}
          onComplete={handleQuiz1Complete}
          questions={selectedQuestions}
        />
      )}

      {step === 'quiz2' && (
        <QuizScreen
          key="quiz2"
          currentPlayer={person2Name}
          person1Name={person1Name}
          person2Name={person2Name}
          onComplete={handleQuiz2Complete}
          questions={selectedQuestions}
        />
      )}

      {step === 'result' && (
        <ResultScreen
          key="result"
          person1Name={person1Name}
          person2Name={person2Name}
          answers1={answers1}
          answers2={answers2}
          relationshipType={relationshipType}
          questions={selectedQuestions}
          onRestart={handleRestart}
        />
      )}
    </AnimatePresence>
  );
}


