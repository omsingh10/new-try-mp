import React, { useState, useRef } from 'react';
import { icons } from '../utils/icons';
import { callGeminiAPI, callGeminiTTS_API } from '../utils/geminiAPI';
import { base64ToArrayBuffer, pcmToWav } from '../utils/audioHelpers';

const StoryMode = ({ onBack }) => {
  const [prompt, setPrompt] = useState('');
  const [story, setStory] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const audioRef = useRef(null);

  const handleGenerateStory = async () => {
    if (!prompt) return;
    setIsLoading(true);
    setStory(null);
    
    const storyPrompt = `Write a very short, simple, and happy story for a 6-year-old with dyslexia. Use simple words and short sentences. The story should have a title. The story is about: "${prompt}"`;
    const generatedStory = await callGeminiAPI(storyPrompt);
    
    const [title, ...content] = generatedStory.replace("Title: ", "").split('\n\n');
    setStory({ title, content: content.join('\n\n') });
    setIsLoading(false);
  };

  const handleReadAloud = async () => {
    if (!story || isReading) return;
    setIsReading(true);
    
    const fullText = `${story.title}. ${story.content}`;
    const audioResponse = await callGeminiTTS_API(fullText);
    
    if (audioResponse) {
      const { audioData, mimeType } = audioResponse;
      const sampleRate = parseInt(mimeType.match(/rate=(\d+)/)[1], 10);
      const pcmData = base64ToArrayBuffer(audioData);
      const pcm16 = new Int16Array(pcmData);
      const wavBlob = pcmToWav(pcm16, sampleRate);
      const audioUrl = URL.createObjectURL(wavBlob);
      
      if (audioRef.current) {
        audioRef.current.src = audioUrl;
        audioRef.current.play();
        audioRef.current.onended = () => setIsReading(false);
      }
    } else {
      setIsReading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-4 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
      >
        <icons.back className="w-5 h-5" />
        <span>Dashboard</span>
      </button>

      <div className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
        <div className="text-center mb-6">
          <icons.story className="w-16 h-16 mx-auto text-indigo-500 mb-2"/>
          <h2 className="text-3xl font-bold">Story Creator</h2>
          <p className="text-gray-600 dark:text-gray-400">What should your story be about?</p>
        </div>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., a cat that can fly"
            className="flex-grow p-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
          <button
            onClick={handleGenerateStory}
            disabled={isLoading}
            className="flex items-center gap-2 py-3 px-6 bg-indigo-500 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <icons.sparkles className="w-5 h-5"/>
            <span>{isLoading ? 'Creating...' : '✨ Generate Story'}</span>
          </button>
        </div>

        {isLoading && (
          <div className="text-center p-8">
            <p>Our story robot is writing something amazing for you...</p>
          </div>
        )}

        {story && (
          <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <h3 className="text-2xl font-bold text-center mb-4">{story.title}</h3>
            <p className="whitespace-pre-wrap leading-relaxed text-lg">{story.content}</p>
            <button
              onClick={handleReadAloud}
              disabled={isReading}
              className="w-full flex items-center justify-center gap-3 mt-6 py-3 bg-green-500 text-white font-bold rounded-lg shadow-lg hover:bg-green-600 transition-colors text-xl disabled:opacity-60"
            >
              <icons.volume className="w-6 h-6"/>
              <span>{isReading ? 'Reading...' : 'Read Aloud'}</span>
            </button>
          </div>
        )}
      </div>

      <audio ref={audioRef} className="hidden" />
    </div>
  );
};

export default StoryMode;
