'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Settings, Eye, EyeOff, Save } from 'lucide-react';

export default function SettingsPanel() {
  const { apiKey, setApiKey } = useAppStore();
  const [showKey, setShowKey] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);

  const handleSave = () => {
    setApiKey(tempKey);
    if (typeof window !== 'undefined') {
      localStorage.setItem('gemini_api_key', tempKey);
    }
  };

  return (
    <div className="glass p-6 rounded-3xl">
      <div className="flex items-center space-x-3 mb-6">
        <Settings className="w-8 h-8 text-primary-400" />
        <h2 className="text-white text-2xl font-bold">Settings</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-white font-semibold mb-2 block">Gemini API Key</label>
          <div className="flex space-x-2">
            <div className="flex-1 relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
                placeholder="Enter your Gemini API key"
                className="w-full p-3 pr-12 rounded-xl bg-white/10 text-white border border-white/20 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2"
              >
                {showKey ? (
                  <EyeOff className="w-5 h-5 text-white/60" />
                ) : (
                  <Eye className="w-5 h-5 text-white/60" />
                )}
              </button>
            </div>
            <motion.button
              onClick={handleSave}
              className="p-3 bg-primary-500 rounded-xl hover:bg-primary-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Save className="w-5 h-5 text-white" />
            </motion.button>
          </div>
          <p className="text-white/60 text-xs mt-2">
            Get your API key from{' '}
            <a
              href="https://makersuite.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-400 underline"
            >
              Google AI Studio
            </a>
          </p>
        </div>

        <div className="glass p-4 rounded-xl">
          <h3 className="text-white font-semibold mb-2">About</h3>
          <p className="text-white/80 text-sm">
            Gemini Voice Assistant v1.0 - An agentic AI assistant with multiple modes and self-improvement capabilities.
          </p>
        </div>

        <div className="glass p-4 rounded-xl">
          <h3 className="text-white font-semibold mb-2">Features</h3>
          <ul className="text-white/80 text-sm space-y-1">
            <li>• Voice interaction with speech recognition</li>
            <li>• Multiple AI personality modes</li>
            <li>• Agentic self-design capabilities</li>
            <li>• Custom mode creation</li>
            <li>• Text and voice chat</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
