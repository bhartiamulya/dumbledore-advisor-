import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Save, Check, Sparkles } from 'lucide-react';
import { speakWithElevenLabs } from '../services/elevenLabsService';

const AIResponse = ({ response, onSave, isSaved }) => {
  const [speaking, setSpeaking] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      setSpeaking(false);
    };
  }, [response]);

  const handleSpeak = async () => {
    
    if (speaking && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
      setSpeaking(false);
      return;
    }

    // If not speaking, start new speech
    try {
      setSpeaking(true);
      const audio = await speakWithElevenLabs(response);
      audioRef.current = audio;
      
      audio.onended = () => {
        setSpeaking(false);
        audioRef.current = null;
      };
      
      audio.onerror = (error) => {
        setSpeaking(false);
        audioRef.current = null;
        console.error('Error playing audio:', error);
      };
      
      await audio.play();
    } catch (error) {
      console.error('Error with ElevenLabs TTS:', error);
      setSpeaking(false);
      audioRef.current = null;
      alert('Failed to generate speech. Please check your API key and try again.');
    }
  };

  if (!response) return null;

  return (
    <div className="wisdom-card h-full flex flex-col animate-fade-in speech-bubble-card">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-bold text-wisdom-800 flex items-center gap-2">
          Words of Wisdom
          {speaking && <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={handleSpeak}
            className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-all duration-200"
            title={speaking ? 'Stop speaking' : 'Listen to wisdom'}
          >
            {speaking ? <VolumeX className="w-4 h-4 text-white" /> : <Volume2 className="w-4 h-4 text-white" />}
          </button>
          <button
            onClick={onSave}
            disabled={isSaved}
            className={`p-2 rounded-lg transition-all duration-200 ${
              isSaved
                ? 'bg-green-700 cursor-not-allowed'
                : 'bg-gray-700 hover:bg-gray-600'
            }`}
            title={isSaved ? 'Reflection saved' : 'Save reflection'}
          >
            {isSaved ? <Check className="w-4 h-4 text-white" /> : <Save className="w-4 h-4 text-white" />}
          </button>
        </div>
      </div>

      <div className="prose prose-lg max-w-none flex-1">
        <p className="leading-relaxed whitespace-pre-wrap text-base" style={{ color: '#ffffff' }}>
          {response}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-wisdom-200">
        <p className="text-xs text-wisdom-600 italic">
          "Reflection is the lamp of the heart."
        </p>
      </div>
    </div>
  );
};

export default AIResponse;
