# Dumbledore Advisor

An AI-powered emotional reflection web application that provides wise, empathetic guidance for self-awareness and emotional growth.

## Overview

Dumbledore Advisor helps users process their emotions through AI-powered conversations. Share your thoughts and feelings, and receive thoughtful, mentor-like guidance powered by Google's Gemini AI.

## Features

- **Emotion Input**: Text input with mood selection (9 mood options)
- **AI Guidance**: Responses generated using Google Gemini 1.5 Flash API
- **Text-to-Speech**: Voice playback using ElevenLabs API
- **Reflection History**: Browse and manage saved reflections with timestamps
- **Emotion Analytics**: Bar chart visualization of mood patterns
- **Local Storage**: Client-side data persistence

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm
- Google Gemini API Key ([Get one here](https://makersuite.google.com/app/apikey))
- ElevenLabs API Key ([Get one here](https://elevenlabs.io/))

## Usage

1. Enter your thoughts in the text area
2. Select your current mood from the available options
3. Click "Seek Wisdom" to receive AI-generated guidance
4. Use the speaker icon to hear the response via text-to-speech
5. Save reflections to your history for future reference
6. View emotion patterns in the Insights tab

## Tech Stack

- **Frontend**: React 18.2.0
- **Styling**: Tailwind CSS 3.4.0, PostCSS
- **AI**: Google Gemini 1.5 Flash API
- **Text-to-Speech**: ElevenLabs API
- **Charts**: Recharts
- **Icons**: Lucide React
- **Storage**: Browser LocalStorage

## Project Structure

```
dumbledore-advisor/
├── public/
│   ├── index.html
│   └── backgroung.jpg
├── src/
│   ├── components/
│   │   ├── EmotionInput.jsx
│   │   ├── AIResponse.jsx
│   │   ├── ReflectionHistory.jsx
│   │   └── EmotionChart.jsx
│   ├── services/
│   │   ├── geminiService.js
│   │   ├── elevenLabsService.js
│   │   └── storageService.js
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── .env
├── .gitignore
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

