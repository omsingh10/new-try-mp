import React, { useState, useEffect, useMemo } from 'react';
import { icons } from '../utils/icons';
import { callGeminiAPI } from '../utils/geminiAPI';

const SpellingWorld = ({ onBack }) => {
  const wordList = useMemo(() => [
    { word: 'cat', emoji: '🐱' },
    { word: 'sun', emoji: '☀️' },
    { word: 'ball', emoji: '⚽' },
    { word: 'star', emoji: '⭐' },
    { word: 'tree', emoji: '🌳' },
  ], []);

  const [wordIndex, setWordIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [shuffledLetters, setShuffledLetters] = useState([]);
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [hint, setHint] = useState('');
  const [isHintLoading, setIsHintLoading] = useState(false);

  useEffect(() => {
    const currentWord = wordList[wordIndex].word;
    const letters = currentWord.split('');
    const distractors = 'abcdefghijklmnopqrstuvwxyz'.split('').filter(l => !letters.includes(l));
    
    while (letters.length < 8) {
      letters.push(distractors.splice(Math.floor(Math.random() * distractors.length), 1)[0]);
    }
    
    setShuffledLetters(letters.sort(() => Math.random() - 0.5));
    setUserInput('');
    setIsCorrect(null);
    setHint('');
  }, [wordIndex, wordList]);

  const handleGetHint = async () => {
    setIsHintLoading(true);
    setHint('');
    const prompt = `Create a very simple, short sentence for a 6-year-old using the word "${wordList[wordIndex].word}".`;
    const generatedHint = await callGeminiAPI(prompt);
    setHint(generatedHint);
    setIsHintLoading(false);
  };

  const handleLetterClick = (letter) => {
    if (isCorrect !== null) return;
    setUserInput(prev => prev + letter);
  };

  const handleBackspace = () => {
    if (isCorrect !== null) return;
    setUserInput(prev => prev.slice(0, -1));
  };

  const handleCheckAnswer = () => {
    if (userInput === wordList[wordIndex].word) {
      setIsCorrect(true);
      setScore(prev => prev + 1);
    } else {
      setIsCorrect(false);
    }
  };

  const handleNextWord = () => {
    if (wordIndex < wordList.length - 1) {
      setWordIndex(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setWordIndex(0);
    setScore(0);
    setShowResults(false);
  };

  const speakWord = () => {
    const utterance = new SpeechSynthesisUtterance(wordList[wordIndex].word);
    speechSynthesis.speak(utterance);
  };

  if (showResults) {
    return (
      <div className="w-full max-w-2xl mx-auto text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold mb-4">Spelling World Complete!</h2>
        <p className="text-5xl font-bold mb-4 text-green-500">
          {score} <span className="text-3xl text-gray-600 dark:text-gray-400">/ {wordList.length}</span>
        </p>
        <p className="mb-8">Awesome spelling! You're a true Word Wizard.</p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={handleRestart}
            className="py-3 px-6 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 transition-colors"
          >
            Play Again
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

  const currentWord = wordList[wordIndex];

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
        <div className="text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">Word {wordIndex + 1} of {wordList.length}</p>
          
          <div className="my-6 text-8xl bg-gray-100 dark:bg-gray-700 rounded-xl p-6 w-48 h-48 mx-auto flex items-center justify-center">
            {currentWord.emoji}
          </div>

          <div className="flex justify-center gap-4 mb-4">
            <button
              onClick={speakWord}
              className="flex items-center gap-2 py-2 px-4 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800"
            >
              <icons.volume className="w-6 h-6"/>
              <span>Hear Word</span>
            </button>
            <button
              onClick={handleGetHint}
              disabled={isHintLoading}
              className="flex items-center gap-2 py-2 px-4 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 rounded-lg hover:bg-purple-200 dark:hover:bg-purple-800 disabled:opacity-50"
            >
              <icons.sparkles className="w-6 h-6"/>
              <span>{isHintLoading ? 'Thinking...' : '✨ Ask for a Hint'}</span>
            </button>
          </div>

          {(isHintLoading || hint) && (
            <div className="min-h-[4rem] p-3 mb-4 bg-gray-100 dark:bg-gray-700 rounded-lg text-center text-sm italic">
              {isHintLoading ? 'Getting a hint for you...' : hint}
            </div>
          )}
        </div>

        <div
          className={`flex items-center justify-center gap-2 h-20 text-4xl font-bold tracking-[.5em] mb-6 p-4 rounded-lg ${
            isCorrect === true ? 'bg-green-100 dark:bg-green-900' : 
            isCorrect === false ? 'bg-red-100 dark:bg-red-900' : 
            'bg-gray-100 dark:bg-gray-700'
          }`}
        >
          {userInput || <span className="text-gray-400 dark:text-gray-500 text-2xl">?</span>}
        </div>

        <div className="grid grid-cols-4 gap-3 mb-6">
          {shuffledLetters.map((letter, index) => (
            <button
              key={index}
              onClick={() => handleLetterClick(letter)}
              className="p-4 text-3xl font-bold bg-gray-200 dark:bg-gray-600 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transform hover:scale-110 transition-transform"
            >
              {letter}
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleBackspace}
            className="w-1/4 p-4 bg-gray-300 dark:bg-gray-500 rounded-lg flex justify-center items-center"
          >
            <icons.backspace className="w-8 h-8"/>
          </button>
          {isCorrect === null ? (
            <button
              onClick={handleCheckAnswer}
              className="w-3/4 p-4 text-xl font-bold text-white bg-blue-500 rounded-lg hover:bg-blue-600"
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={handleNextWord}
              className={`w-3/4 p-4 text-xl font-bold text-white rounded-lg ${
                isCorrect ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
              }`}
            >
              {wordIndex < wordList.length - 1 ? "Next Word" : "See Results"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpellingWorld;
