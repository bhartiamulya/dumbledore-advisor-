// LocalStorage service for saving reflections
const STORAGE_KEY = 'dumbledore_reflections';

export const saveReflection = (reflection) => {
  try {
    const reflections = getReflections();
    const newReflection = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      ...reflection
    };
    reflections.unshift(newReflection); 
    
    
    const limitedReflections = reflections.slice(0, 50);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(limitedReflections));
    return newReflection;
  } catch (error) {
    console.error('Error saving reflection:', error);
    return null;
  }
};

export const getReflections = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error getting reflections:', error);
    return [];
  }
};

export const deleteReflection = (id) => {
  try {
    const reflections = getReflections();
    const filtered = reflections.filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting reflection:', error);
    return false;
  }
};

export const clearAllReflections = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing reflections:', error);
    return false;
  }
};


export const getEmotionStats = () => {
  const reflections = getReflections();
  const stats = {};
  
  reflections.forEach(reflection => {
    const mood = reflection.mood || 'Unknown';
    stats[mood] = (stats[mood] || 0) + 1;
  });
  
  return Object.entries(stats).map(([name, value]) => ({
    name,
    value
  }));
};
