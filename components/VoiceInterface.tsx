'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import VoiceButton from './VoiceButton';
import { startVoiceSession, stopVoiceSession, generateResponse, initializeGemini, synthesizeSpeech } from '@/lib/gemini';

export default function VoiceInterface() {
  const { isRecording, setIsRecording, currentMode, apiKey, addMessage, setIsProcessing } = useAppStore();
  const [transcript, setTranscript] = useState('');
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize speech recognition
    if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' ';
          } else {
            interimTranscript += transcript;
          }
        }

        setTranscript(finalTranscript || interimTranscript);

        if (finalTranscript) {
          handleVoiceInput(finalTranscript.trim());
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  useEffect(() => {
    if (isRecording) {
      startRecording();
    } else {
      stopRecording();
    }
  }, [isRecording]);

  const startRecording = async () => {
    try {
      const stream = await startVoiceSession(apiKey);
      mediaStreamRef.current = stream;

      if (recognitionRef.current) {
        recognitionRef.current.start();
      }
    } catch (error) {
      console.error('Error starting recording:', error);
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    stopVoiceSession(mediaStreamRef.current);
    mediaStreamRef.current = null;
    setTranscript('');
  };

  const handleVoiceInput = async (text: string) => {
    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: text,
      timestamp: Date.now()
    };

    addMessage(userMessage);
    setIsProcessing(true);

    try {
      if (apiKey) {
        initializeGemini(apiKey);
        const response = await generateResponse(text, currentMode.systemPrompt);

        const assistantMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant' as const,
          content: response,
          timestamp: Date.now()
        };

        addMessage(assistantMessage);
        synthesizeSpeech(response);
      } else {
        const errorMsg = 'Please set your Gemini API key';
        const assistantMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant' as const,
          content: errorMsg,
          timestamp: Date.now()
        };
        addMessage(assistantMessage);
        synthesizeSpeech(errorMsg);
      }
    } catch (error: any) {
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: `Error: ${error.message}`,
        timestamp: Date.now()
      };
      addMessage(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <VoiceButton />

      {isRecording && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass p-4 rounded-2xl max-w-md w-full"
        >
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            <span className="text-white font-semibold">Listening...</span>
          </div>
          {transcript && (
            <p className="text-white/80 text-sm">{transcript}</p>
          )}
        </motion.div>
      )}

      <div className="text-center">
        <p className="text-white/90 font-semibold text-lg">{currentMode.name}</p>
        <p className="text-white/60 text-sm">{currentMode.description}</p>
      </div>
    </div>
  );
}
