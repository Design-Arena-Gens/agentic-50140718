'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { Send, Trash2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { generateResponse, initializeGemini } from '@/lib/gemini';

export default function ChatInterface() {
  const { messages, addMessage, clearMessages, currentMode, apiKey, isProcessing, setIsProcessing } = useAppStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: input,
      timestamp: Date.now()
    };

    addMessage(userMessage);
    setInput('');
    setIsProcessing(true);

    try {
      if (apiKey) {
        initializeGemini(apiKey);
        const response = await generateResponse(input, currentMode.systemPrompt);

        const assistantMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant' as const,
          content: response,
          timestamp: Date.now()
        };

        addMessage(assistantMessage);
      } else {
        const assistantMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant' as const,
          content: 'Please set your Gemini API key in the settings to use the assistant.',
          timestamp: Date.now()
        };
        addMessage(assistantMessage);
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
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`
                  max-w-[80%] p-3 rounded-2xl
                  ${message.role === 'user'
                    ? 'bg-primary-500 text-white'
                    : 'glass text-white'
                  }
                `}
              >
                <div className="text-sm">{message.content}</div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 glass">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 p-3 rounded-xl bg-white/10 text-white border border-white/20 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary-500"
            disabled={isProcessing}
          />
          <button
            onClick={handleSend}
            disabled={isProcessing}
            className="p-3 bg-primary-500 rounded-xl hover:bg-primary-600 transition-colors disabled:opacity-50"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={clearMessages}
            className="p-3 bg-red-500 rounded-xl hover:bg-red-600 transition-colors"
          >
            <Trash2 className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
