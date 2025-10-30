import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

const MOODS = [
  { value: 'angry', label: 'Angry', color: 'text-red-600' },
  { value: 'sad', label: 'Sad', color: 'text-blue-600' },
  { value: 'anxious', label: 'Anxious', color: 'text-yellow-600' },
  { value: 'confused', label: 'Confused', color: 'text-purple-600' },
  { value: 'guilty', label: 'Guilty', color: 'text-orange-600' },
  { value: 'happy', label: 'Happy', color: 'text-green-600' },
  { value: 'tired', label: 'Tired', color: 'text-gray-600' },
  { value: 'frustrated', label: 'Frustrated', color: 'text-red-500' },
  { value: 'hopeful', label: 'Hopeful', color: 'text-teal-600' },
];

const EmotionInput = ({ onSeekWisdom, isLoading }) => {
  const [text, setText] = useState('');
  const [mood, setMood] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && mood) {
      onSeekWisdom(text, mood);
    }
  };

  const isValid = text.trim().length > 10 && mood;

  return (
    <div className="wisdom-card h-full flex flex-col">
      <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col">
        {/* Text Input */}
        <div>
          <label className="block text-wisdom-800 font-semibold mb-2 text-lg">
            Share what's on your mind...
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="I yelled at my teammate again today. I know I was wrong..."
            className="wisdom-input min-h-[150px] resize-none text-lg"
            disabled={isLoading}
            maxLength={1000}
          />
          <div className="text-right text-sm text-wisdom-500 mt-1">
            {text.length}/1000 characters
          </div>
        </div>

        {/* Mood Selection */}
        <div>
          <label className="block text-wisdom-800 font-semibold mb-3 text-lg">
            How do you feel right now?
          </label>
          <div className="grid grid-cols-3 gap-3">
            {MOODS.map((moodOption) => (
              <button
                key={moodOption.value}
                type="button"
                onClick={() => setMood(moodOption.value)}
                className={`p-3 rounded-lg border-2 transition-all duration-200 text-center font-medium ${
                  mood === moodOption.value
                    ? 'border-wisdom-600 bg-wisdom-50 shadow-md transform scale-105'
                    : 'border-wisdom-200 hover:border-wisdom-400 hover:bg-wisdom-50'
                }`}
                disabled={isLoading}
                style={{ 
                  color: mood === moodOption.value ? '#2d3748 !important' : '#ffffff !important'
                }}
                onMouseEnter={(e) => {
                  if (mood !== moodOption.value) {
                    e.currentTarget.style.color = '#2d3748';
                    e.currentTarget.style.setProperty('color', '#2d3748', 'important');
                  }
                }}
                onMouseLeave={(e) => {
                  if (mood !== moodOption.value) {
                    e.currentTarget.style.color = '#ffffff';
                    e.currentTarget.style.setProperty('color', '#ffffff', 'important');
                  }
                }}
              >
                {moodOption.label}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!isValid || isLoading}
          className={`w-full wisdom-button flex items-center justify-center gap-2 text-lg text-white ${
            (!isValid || isLoading) && 'opacity-50 cursor-not-allowed'
          }`}
          style={{ color: 'white !important' }}
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span style={{ color: 'white' }}>Seeking Wisdom...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span style={{ color: 'white' }}>Seek Wisdom</span>
            </>
          )}
        </button>

        {!isValid && text.length > 0 && (
          <p className="text-sm text-wisdom-600 text-center">
            {!mood && 'Please select how you feel'}
            {mood && text.length <= 10 && 'Please share a bit more (at least 10 characters)'}
          </p>
        )}
      </form>
    </div>
  );
};

export default EmotionInput;
