import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;

let genAI = null;
let model = null;


export const initializeGemini = () => {
  if (!API_KEY) {
    console.error('Gemini API key not found. Please add REACT_APP_GEMINI_API_KEY to your .env file');
    return false;
  }
  
  try {
    genAI = new GoogleGenerativeAI(API_KEY);
    model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
    return true;
  } catch (error) {
    console.error('Error initializing Gemini:', error);
    return false;
  }
};


export const getWisdom = async (userText, mood) => {
  if (!model) {
    const initialized = initializeGemini();
    if (!initialized) {
      throw new Error('Failed to initialize Gemini API. Please check your API key.');
    }
  }

  const prompt = `You are a calm, wise mentor who helps people reflect on their emotions - like a compassionate advisor.
The user will describe their situation or emotion. 
Analyze what they're feeling, offer gentle wisdom, and end with a short insight.

User's mood: ${mood}
User input: "${userText}"

Respond in this structure:
1. First, empathize and acknowledge their feelings (1-2 sentences)
2. Reflect insightfully on what might be happening beneath the surface (2-3 sentences)
3. Offer perspective or gentle guidance (2-3 sentences)
4. End with a short, memorable insight or quote-like wisdom (1 sentence)

Tone: wise, kind, poetic, reflective, never judgmental. Use "you" to address the user directly.
Keep the response between 150-200 words.`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    return text;
  } catch (error) {
    console.error('Error getting wisdom from Gemini:', error);
    throw new Error('Failed to connect with the advisor. Please try again.');
  }
};
