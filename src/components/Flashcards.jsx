import React, { useState, useMemo } from 'react';
import { icons } from '../utils/icons';

const Flashcards = ({ onBack }) => {
  const alphabetData = useMemo(() => [
    { letter: 'A', word: 'Apple', emoji: '🍎' },
    { letter: 'B', word: 'Ball', emoji: '⚽' },
    { letter: 'C', word: 'Cat', emoji: '🐱' },
    { letter: 'D', word: 'Dog', emoji: '🐶' },
    { letter: 'E', word: 'Elephant', emoji: '🐘' },
    { letter: 'F', word: 'Fish', emoji: '🐠' },
    { letter: 'G', word: 'Goat', emoji: '🐐' },
    { letter: 'H', word: 'Hat', emoji: '👒' },
    { letter: 'I', word: 'Ice Cream', emoji: '🍦' },
    { letter: 'J', word: 'Juice', emoji: '🧃' },
    { letter: 'K', word: 'Kite', emoji: '🪁' },
    { letter: 'L', word: 'Lion', emoji: '🦁' },
    { letter: 'M', word: 'Monkey', emoji: '🐵' },
    { letter: 'N', word: 'Nest', emoji: '🪺' },
    { letter: 'O', word: 'Octopus', emoji: '🐙' },
    { letter: 'P', word: 'Pig', emoji: '🐷' },
    { letter: 'Q', word: 'Queen', emoji: '👑' },
    { letter: 'R', word: 'Rocket', emoji: '🚀' },
    { letter: 'S', word: 'Sun', emoji: '☀️' },
    { letter: 'T', word: 'Tree', emoji: '🌳' },
    { letter: 'U', word: 'Umbrella', emoji: '☂️' },
    { letter: 'V', word: 'Violin', emoji: '🎻' },
    { letter: 'W', word: 'Whale', emoji: '🐳' },
    { letter: 'X', word: 'Xylophone', emoji: '🎼' },
    { letter: 'Y', word: 'Yoyo', emoji: '🪀' },
    { letter: 'Z', word: 'Zebra', emoji: '🦓' },
  ], []);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex(prev => (prev + 1) % alphabetData.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex(prev => (prev - 1 + alphabetData.length) % alphabetData.length);
  };

  const speak = () => {
    const { letter, word } = alphabetData[currentIndex];
    const text = `${letter} is for ${word}`;
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
  };

  const currentCard = alphabetData[currentIndex];

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
      <button
        onClick={onBack}
        className="self-start flex items-center gap-2 mb-4 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
      >
        <icons.back className="w-5 h-5" />
        <span>Dashboard</span>
      </button>

      <div className="w-full h-96 [perspective:1000px] mb-4">
        <div
          className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${
            isFlipped ? '[transform:rotateY(180deg)]' : ''
          }`}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* Front of card */}
          <div className="absolute w-full h-full bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-xl flex items-center justify-center [backface-visibility:hidden] cursor-pointer">
            <p className="text-9xl font-bold text-white">
              {currentCard.letter}
              <span className="text-7xl opacity-80">{currentCard.letter.toLowerCase()}</span>
            </p>
          </div>

          {/* Back of card */}
          <div className="absolute w-full h-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl flex flex-col items-center justify-center [backface-visibility:hidden] [transform:rotateY(180deg)] cursor-pointer">
            <p className="text-8xl mb-4">{currentCard.emoji}</p>
            <p className="text-4xl font-bold">{currentCard.word}</p>
          </div>
        </div>
      </div>

      <div className="flex w-full justify-between items-center mb-4">
        <button
          onClick={() => setIsFlipped(!isFlipped)}
          className="flex items-center gap-2 py-2 px-4 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
        >
          <icons.flip className="w-5 h-5"/>
          Flip
        </button>
        <p className="font-semibold text-lg">
          {currentIndex + 1} / {alphabetData.length}
        </p>
        <button
          onClick={speak}
          className="flex items-center gap-2 py-2 px-4 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
        >
          <icons.volume className="w-5 h-5"/>
          Sound
        </button>
      </div>

      <div className="flex w-full gap-4">
        <button
          onClick={handlePrev}
          className="w-1/2 py-4 text-xl font-bold bg-gray-300 dark:bg-gray-600 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500"
        >
          Previous
        </button>
        <button
          onClick={handleNext}
          className="w-1/2 py-4 text-xl font-bold text-white bg-purple-500 rounded-lg hover:bg-purple-600"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Flashcards;
