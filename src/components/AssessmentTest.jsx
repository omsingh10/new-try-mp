import React, { useState, useMemo } from 'react';
import { icons } from '../utils/icons';

const AssessmentTest = ({ onBack }) => {
  const questions = useMemo(() => [
    {
      type: 'letter',
      question: "Which one is the letter 'b'?",
      options: ['d', 'p', 'b', 'q'],
      correctAnswer: 'b'
    },
    {
      type: 'rhyme',
      question: "Which word rhymes with 'cat'?",
      options: ['dog', 'hat', 'run', 'sit'],
      correctAnswer: 'hat'
    },
    {
      type: 'letter',
      question: "Which one is the letter 'p'?",
      options: ['g', 'p', 'q', 'j'],
      correctAnswer: 'p'
    },
    {
      type: 'rhyme',
      question: "Which word rhymes with 'tree'?",
      options: ['four', 'see', 'sky', 'leaf'],
      correctAnswer: 'see'
    },
    {
      type: 'spelling',
      question: "How do you spell the word for a furry pet that meows?",
      options: ['cta', 'tac', 'cat', 'atc'],
      correctAnswer: 'cat'
    },
  ], []);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleAnswerSelect = (option) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);
    if (option === questions[currentQuestionIndex].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="w-full max-w-2xl mx-auto text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold mb-4">Assessment Complete!</h2>
        <p className="text-5xl font-bold mb-4 text-blue-500">
          {score} <span className="text-3xl text-gray-600 dark:text-gray-400">/ {questions.length}</span>
        </p>
        <p className="mb-8">Great job! Every try is a step forward in learning.</p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={handleRestart}
            className="py-3 px-6 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition-colors"
          >
            Try Again
          </button>
          <button
            onClick={onBack}
            className="py-3 px-6 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-4 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
      >
        <icons.back className="w-5 h-5" />
        <span>Dashboard</span>
      </button>

      <div className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between mb-1">
            <span className="text-base font-medium text-blue-700 dark:text-white">Progress</span>
            <span className="text-sm font-medium text-blue-700 dark:text-white">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 h-20 flex items-center justify-center">
          {currentQuestion.question}
        </h2>

        <div className="grid grid-cols-2 gap-4">
          {currentQuestion.options.map(option => {
            const isCorrect = option === currentQuestion.correctAnswer;
            const isSelected = selectedAnswer === option;
            let buttonClass = 'bg-gray-100 dark:bg-gray-700 hover:bg-blue-100 dark:hover:bg-gray-600';

            if (isAnswered) {
              if (isCorrect) buttonClass = 'bg-green-500 text-white';
              else if (isSelected) buttonClass = 'bg-red-500 text-white';
              else buttonClass = 'bg-gray-100 dark:bg-gray-700 opacity-60';
            }

            return (
              <button
                key={option}
                onClick={() => handleAnswerSelect(option)}
                disabled={isAnswered}
                className={`flex items-center justify-between p-4 rounded-lg text-2xl font-bold transition-all duration-300 ${buttonClass}`}
              >
                <span>{option}</span>
                {isAnswered && isSelected && (isCorrect ? <icons.check className="w-6 h-6"/> : <icons.x className="w-6 h-6"/>)}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <button
            onClick={handleNextQuestion}
            className="w-full mt-8 py-4 bg-blue-500 text-white font-bold rounded-lg shadow-lg hover:bg-blue-600 transition-colors text-xl"
          >
            {currentQuestionIndex < questions.length - 1 ? "Next Question" : "See Results"}
          </button>
        )}
      </div>
    </div>
  );
};

export default AssessmentTest;
