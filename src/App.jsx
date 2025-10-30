import React, { useState, useEffect } from 'react';
import { BookOpen, BarChart3 } from 'lucide-react';
import EmotionInput from './components/EmotionInput';
import AIResponse from './components/AIResponse';
import ReflectionHistory from './components/ReflectionHistory';
import EmotionChart from './components/EmotionChart';
import { getWisdom } from './services/geminiService';
import { saveReflection, getReflections, getEmotionStats } from './services/storageService';
import { initializeSpeech } from './services/speechService';

function App() {
  const [currentResponse, setCurrentResponse] = useState('');
  const [currentUserText, setCurrentUserText] = useState('');
  const [currentMood, setCurrentMood] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [reflections, setReflections] = useState([]);
  const [emotionStats, setEmotionStats] = useState([]);
  const [activeTab, setActiveTab] = useState('input'); 
  const [error, setError] = useState('');

  useEffect(() => {
    
    initializeSpeech();
    loadReflections();
    
    
    const createSparkles = () => {
      const sparkleCount = 35;
      const container = document.body;
      
      for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        
        
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight;
        sparkle.style.left = `${startX}px`;
        sparkle.style.top = `${startY}px`;
        
        
        const tx = (Math.random() - 0.5) * 200;
        const ty = (Math.random() - 0.5) * 200;
        sparkle.style.setProperty('--tx', `${tx}px`);
        sparkle.style.setProperty('--ty', `${ty}px`);
        
        
        sparkle.style.animationDelay = `${Math.random() * 8}s`;
        
        container.appendChild(sparkle);
      }
    };
    
    createSparkles();
    
    return () => {
      document.querySelectorAll('.sparkle').forEach(el => el.remove());
    };
  }, []);

  const loadReflections = () => {
    const stored = getReflections();
    setReflections(stored);
    const stats = getEmotionStats();
    setEmotionStats(stats);
  };

  const handleSeekWisdom = async (text, mood) => {
    setIsLoading(true);
    setError('');
    setIsSaved(false);
    setCurrentUserText(text);
    setCurrentMood(mood);

    try {
      const wisdom = await getWisdom(text, mood);
      setCurrentResponse(wisdom);
      setActiveTab('input'); 
    } catch (err) {
      setError(err.message || 'Failed to connect with the advisor. Please check your API key and try again.');
      setCurrentResponse('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveReflection = () => {
    if (currentResponse && currentUserText && !isSaved) {
      saveReflection({
        userText: currentUserText,
        mood: currentMood,
        response: currentResponse,
      });
      setIsSaved(true);
      loadReflections();
    }
  };

  const handleDeleteReflection = () => {
    loadReflections();
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-3 drop-shadow-2xl" style={{
            color: '#f4e4c1',
            textShadow: '0 0 20px rgba(244, 228, 193, 0.5), 0 0 40px rgba(139, 115, 85, 0.3), 2px 2px 4px rgba(0, 0, 0, 0.8)'
          }}>
            Dumbledore Advisor
          </h1>
        </header>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 bg-white/20 backdrop-blur-sm rounded-lg p-2">
          <button
            onClick={() => setActiveTab('input')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'input'
                ? 'bg-white text-wisdom-800 shadow-lg'
                : 'text-white hover:bg-white/20'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            Seek Wisdom
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'history'
                ? 'bg-white text-wisdom-800 shadow-lg'
                : 'text-white hover:bg-white/20'
            }`}
          >
            History ({reflections.length})
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'stats'
                ? 'bg-white text-wisdom-800 shadow-lg'
                : 'text-white hover:bg-white/20'
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            Insights
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border-2 border-red-400 rounded-lg text-red-800">
            <p className="font-semibold">⚠️ {error}</p>
            <p className="text-sm mt-1">
              Make sure you've created a <code className="bg-red-200 px-1 rounded">.env</code> file 
              with your <code className="bg-red-200 px-1 rounded">REACT_APP_GEMINI_API_KEY</code>.
            </p>
          </div>
        )}

        {/* Content Area */}
        <div className="space-y-6">
          {activeTab === 'input' && (
            <div className={`flex gap-4 mx-auto items-start justify-center ${
              currentResponse ? 'max-w-[90%]' : 'max-w-2xl'
            }`}>
              <div className={`flex-shrink-0 ${
                currentResponse ? 'w-[480px]' : 'w-full'
              }`}>
                <EmotionInput onSeekWisdom={handleSeekWisdom} isLoading={isLoading} />
              </div>
              {currentResponse && (
                <>
                  <div className="flex-shrink-0 flex items-start pt-6">
                    <img 
                      src={require('./mentor.jpg')} 
                      alt="Wise Mentor" 
                      className="w-64 h-auto object-cover rounded-lg shadow-2xl"
                    />
                  </div>
                  <div className="w-[480px] flex-shrink-0">
                    <AIResponse
                      response={currentResponse}
                      onSave={handleSaveReflection}
                      isSaved={isSaved}
                    />
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <ReflectionHistory
              reflections={reflections}
              onDelete={handleDeleteReflection}
            />
          )}

          {activeTab === 'stats' && (
            <>
              <EmotionChart data={emotionStats} />
              {emotionStats.length === 0 && (
                <div className="wisdom-card text-center py-12">
                  <BarChart3 className="w-16 h-16 mx-auto text-wisdom-300 mb-4" />
                  <h3 className="text-xl font-semibold text-wisdom-700 mb-2">
                    No data yet
                  </h3>
                  <p className="text-wisdom-600">
                    Save some reflections to see your emotional patterns.
                  </p>
                </div>
              )}
            </>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;
