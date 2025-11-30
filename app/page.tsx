'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Mic, Brain, Settings as SettingsIcon } from 'lucide-react';
import ModeSelector from '@/components/ModeSelector';
import VoiceInterface from '@/components/VoiceInterface';
import ChatInterface from '@/components/ChatInterface';
import AgenticDesigner from '@/components/AgenticDesigner';
import SettingsPanel from '@/components/SettingsPanel';
import { useAppStore } from '@/lib/store';

type Tab = 'voice' | 'chat' | 'agentic' | 'settings';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('voice');
  const { setApiKey } = useAppStore();

  useEffect(() => {
    // Load API key from localStorage
    if (typeof window !== 'undefined') {
      const savedKey = localStorage.getItem('gemini_api_key');
      if (savedKey) {
        setApiKey(savedKey);
      }
    }
  }, []);

  const tabs = [
    { id: 'voice' as Tab, icon: Mic, label: 'Voice' },
    { id: 'chat' as Tab, icon: MessageSquare, label: 'Chat' },
    { id: 'agentic' as Tab, icon: Brain, label: 'Agentic' },
    { id: 'settings' as Tab, icon: SettingsIcon, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen flex flex-col p-4 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8 mt-4"
      >
        <h1 className="text-4xl font-bold text-white mb-2">
          Gemini Voice Assistant
        </h1>
        <p className="text-white/70">AI-powered assistant with agentic design</p>
      </motion.div>

      {/* Mode Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <ModeSelector />
      </motion.div>

      {/* Main Content Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex-1 glass rounded-3xl p-6 mb-6 overflow-hidden flex flex-col"
      >
        <AnimatePresence mode="wait">
          {activeTab === 'voice' && (
            <motion.div
              key="voice"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex-1 flex items-center justify-center"
            >
              <VoiceInterface />
            </motion.div>
          )}

          {activeTab === 'chat' && (
            <motion.div
              key="chat"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex-1 flex flex-col"
            >
              <ChatInterface />
            </motion.div>
          )}

          {activeTab === 'agentic' && (
            <motion.div
              key="agentic"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex-1 overflow-y-auto"
            >
              <AgenticDesigner />
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex-1 overflow-y-auto"
            >
              <SettingsPanel />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Bottom Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-2xl p-2"
      >
        <div className="grid grid-cols-4 gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  p-4 rounded-xl transition-all
                  ${isActive ? 'bg-primary-500 text-white' : 'text-white/70 hover:bg-white/10'}
                `}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-6 h-6 mx-auto mb-1" />
                <div className="text-xs font-semibold">{tab.label}</div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
