import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp } from 'lucide-react';

const MOOD_COLORS = {
  angry: '#dc2626',
  sad: '#2563eb',
  anxious: '#eab308',
  confused: '#9333ea',
  guilty: '#ea580c',
  happy: '#16a34a',
  tired: '#6b7280',
  frustrated: '#ef4444',
  hopeful: '#14b8a6',
};

const EmotionChart = ({ data }) => {
  if (!data || data.length === 0) {
    return null;
  }

  const sortedData = [...data].sort((a, b) => b.value - a.value);

  return (
    <div className="wisdom-card">
      <h3 className="text-2xl font-bold text-wisdom-800 mb-6 flex items-center gap-2">
        <TrendingUp className="w-6 h-6" />
        Emotion Patterns
      </h3>

      <div className="mb-4">
        <p className="text-sm" style={{ color: '#ffffff' }}>
          Understanding your emotional patterns is the first step toward mastery.
        </p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={sortedData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="name" 
            tick={{ fill: '#ffffff', fontSize: 12 }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis tick={{ fill: '#ffffff', fontSize: 12 }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff', 
              border: '2px solid #486581',
              borderRadius: '8px',
              fontSize: '14px'
            }}
            labelStyle={{ color: '#334e68', fontWeight: 'bold' }}
          />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {sortedData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={MOOD_COLORS[entry.name] || '#627d98'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-6 grid grid-cols-3 gap-3">
        {sortedData.slice(0, 3).map((mood, index) => (
          <div key={mood.name} className="text-center p-3 bg-wisdom-50 rounded-lg">
            <div className="text-2xl font-bold" style={{ color: MOOD_COLORS[mood.name] }}>
              {mood.value}
            </div>
            <div className="text-sm text-wisdom-700 capitalize mt-1">{mood.name}</div>
            {index === 0 && (
              <div className="text-xs text-wisdom-500 mt-1">Most frequent</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmotionChart;
