import { GoogleGenerativeAI } from '@google/generative-ai';

let genAI: GoogleGenerativeAI | null = null;

export function initializeGemini(apiKey: string) {
  genAI = new GoogleGenerativeAI(apiKey);
}

export async function generateResponse(prompt: string, systemPrompt: string): Promise<string> {
  if (!genAI) {
    throw new Error('Gemini not initialized. Please provide API key.');
  }

  const model = genAI.getGenerativeModel({
    model: 'gemini-pro',
    systemInstruction: systemPrompt
  });

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}

export async function startVoiceSession(apiKey: string): Promise<MediaStream | null> {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true
      }
    });
    return stream;
  } catch (error) {
    console.error('Error accessing microphone:', error);
    return null;
  }
}

export function stopVoiceSession(stream: MediaStream | null) {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
  }
}

export async function transcribeAudio(audioBlob: Blob, apiKey: string): Promise<string> {
  // For a production app, you would use Google Speech-to-Text or similar
  // This is a placeholder that simulates transcription
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Transcribed audio content');
    }, 1000);
  });
}

export async function synthesizeSpeech(text: string): Promise<void> {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    window.speechSynthesis.speak(utterance);
  }
}

export function stopSpeech() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
