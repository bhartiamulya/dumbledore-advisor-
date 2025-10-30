import React, { useState } from 'react';
import { Trash2, Calendar, Feather, X } from 'lucide-react';
import { deleteReflection, clearAllReflections } from '../services/storageService';

const ReflectionHistory = ({ reflections, onDelete }) => {
  const [expandedId, setExpandedId] = useState(null);

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined 
    });
  };

  const getMoodEmoji = (mood) => {
    const moodMap = {
      angry: '😤',
      sad: '😢',
      anxious: '😰',
      confused: '😕',
      guilty: '😔',
      happy: '😊',
      tired: '😴',
      frustrated: '😤',
      hopeful: '🌟',
    };
    return moodMap[mood] || '💭';
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this reflection?')) {
      deleteReflection(id);
      onDelete();
    }
  };

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (reflections.length === 0) {
    return (
      <div className="wisdom-card text-center py-12">
        <Feather className="w-16 h-16 mx-auto text-wisdom-300 mb-4" />
        <h3 className="text-xl font-semibold text-wisdom-700 mb-2">
          No reflections yet
        </h3>
        <p className="text-wisdom-600">
          Start your journey of self-awareness by seeking wisdom above.
        </p>
      </div>
    );
  }

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete ALL reflections? This cannot be undone.')) {
      clearAllReflections();
      onDelete();
    }
  };

  return (
    <div className="wisdom-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold mb-0" style={{ color: '#f5f1e8' }}>
          Your Reflection Journey
        </h3>
        <button
          onClick={handleClearAll}
          className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200"
          style={{ 
            background: 'rgba(139, 115, 85, 0.6)',
            color: '#f5f1e8',
            border: '2px solid rgba(139, 115, 85, 0.8)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(139, 115, 85, 0.8)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(139, 115, 85, 0.6)';
          }}
          title="Clear all history"
        >
          <X className="w-4 h-4" />
          <span className="text-sm font-medium">Clear All</span>
        </button>
      </div>

      <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
        {reflections.map((reflection) => (
          <div
            key={reflection.id}
            className="border-2 border-wisdom-200 rounded-lg p-4 hover:border-wisdom-400 transition-all duration-200 bg-white"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{getMoodEmoji(reflection.mood)}</span>
                <div>
                  <span className="font-semibold capitalize" style={{ color: '#0f172a' }}>
                    {reflection.mood}
                  </span>
                  <div className="flex items-center gap-2 text-sm" style={{ color: '#1e293b' }}>
                    <Calendar className="w-3 h-3" />
                    {formatDate(reflection.timestamp)}
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleDelete(reflection.id)}
                className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-all duration-200"
                title="Delete reflection"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3">
              <p className="italic text-sm line-clamp-2" style={{ color: '#0f172a' }}>
                "{reflection.userText}"
              </p>
            </div>

            {expandedId === reflection.id && (
              <div className="mt-4 pt-4 border-t border-wisdom-200 animate-fade-in">
                <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: '#020617' }}>
                  {reflection.response}
                </p>
              </div>
            )}

            <button
              onClick={() => toggleExpand(reflection.id)}
              className="mt-3 text-sm font-medium transition-colors"
              style={{ color: '#1e293b' }}
              onMouseEnter={(e) => e.target.style.color = '#0f172a'}
              onMouseLeave={(e) => e.target.style.color = '#1e293b'}
            >
              {expandedId === reflection.id ? '↑ Show less' : '↓ Read wisdom'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReflectionHistory;
