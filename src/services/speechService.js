let speechSynthesis = null;
let currentUtterance = null;

export const initializeSpeech = () => {
  if ('speechSynthesis' in window) {
    speechSynthesis = window.speechSynthesis;
    return true;
  }
  console.warn('Speech synthesis not supported in this browser');
  return false;
};


const findWizardVoice = (voices) => {
  
  const britishVoices = voices.filter(voice => 
    voice.lang === 'en-GB' || voice.lang.startsWith('en-GB')
  );
  
  
  const preferredNames = [
    'Daniel', 'George', 'Arthur', 'Oliver', 'Rishi',
    'Male', 'Man', 'Grandpa', 'Elder'
  ];
  
  for (const name of preferredNames) {
    const voice = britishVoices.find(v => 
      v.name.toLowerCase().includes(name.toLowerCase())
    );
    if (voice) return voice;
  }
  
  
  const britishMale = britishVoices.find(v => 
    v.name.toLowerCase().includes('male') || 
    !v.name.toLowerCase().includes('female')
  );
  if (britishMale) return britishMale;
  
  
  const englishMale = voices.find(voice => 
    voice.lang.startsWith('en') && 
    (voice.name.toLowerCase().includes('male') || 
     voice.name.toLowerCase().includes('david') ||
     voice.name.toLowerCase().includes('daniel'))
  );
  if (englishMale) return englishMale;
  
  
  return voices.find(voice => voice.lang.startsWith('en'));
};

export const speak = (text, onEnd = null, onStart = null) => {
  if (!speechSynthesis) {
    const initialized = initializeSpeech();
    if (!initialized) {
      console.error('Speech synthesis not available');
      return false;
    }
  }

  
  stopSpeaking();

  currentUtterance = new SpeechSynthesisUtterance(text);
  
  
  currentUtterance.rate = 0.75; 
  currentUtterance.pitch = 0.7; 
  currentUtterance.volume = 0.95; 
  
  
  const voices = speechSynthesis.getVoices();
  const wizardVoice = findWizardVoice(voices);
  
  if (wizardVoice) {
    currentUtterance.voice = wizardVoice;
    console.log('Using voice:', wizardVoice.name, wizardVoice.lang);
  }

 
  if (onStart) {
    currentUtterance.onstart = onStart;
  }
  
  if (onEnd) {
    currentUtterance.onend = onEnd;
  }

  currentUtterance.onerror = (event) => {
    console.error('Speech synthesis error:', event);
    if (onEnd) onEnd();
  };

  speechSynthesis.speak(currentUtterance);
  return true;
};

export const stopSpeaking = () => {
  if (speechSynthesis) {
    speechSynthesis.cancel();
  }
};

export const isSpeaking = () => {
  return speechSynthesis ? speechSynthesis.speaking : false;
};


if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}
