'use client';

import { motion } from 'framer-motion';
import { useAppStore, Mode } from '@/lib/store';
import { Plus, X } from 'lucide-react';
import { useState } from 'react';

export default function ModeSelector() {
  const { currentMode, modes, setCurrentMode, addMode, deleteMode } = useAppStore();
  const [showAddMode, setShowAddMode] = useState(false);
  const [newMode, setNewMode] = useState<Partial<Mode>>({
    name: '',
    icon: '🔷',
    description: '',
    systemPrompt: '',
    color: '#0ea5e9'
  });

  const handleAddMode = () => {
    if (newMode.name && newMode.description && newMode.systemPrompt) {
      addMode({
        id: Date.now().toString(),
        name: newMode.name,
        icon: newMode.icon || '🔷',
        description: newMode.description,
        systemPrompt: newMode.systemPrompt,
        color: newMode.color || '#0ea5e9'
      });
      setNewMode({
        name: '',
        icon: '🔷',
        description: '',
        systemPrompt: '',
        color: '#0ea5e9'
      });
      setShowAddMode(false);
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-white text-xl font-bold mb-4">Assistant Modes</h2>
      <div className="grid grid-cols-2 gap-3 mb-4">
        {modes.map((mode) => (
          <motion.div
            key={mode.id}
            onClick={() => setCurrentMode(mode)}
            className={`
              relative p-4 rounded-2xl cursor-pointer transition-all
              ${currentMode.id === mode.id ? 'glass glow scale-105' : 'glass opacity-70'}
            `}
            style={{
              borderColor: currentMode.id === mode.id ? mode.color : 'transparent',
              borderWidth: '2px'
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {mode.id !== 'general' && mode.id !== 'creative' && mode.id !== 'coder' && mode.id !== 'teacher' && mode.id !== 'agentic' && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteMode(mode.id);
                }}
                className="absolute top-1 right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            )}
            <div className="text-3xl mb-2">{mode.icon}</div>
            <div className="text-white font-semibold text-sm">{mode.name}</div>
            <div className="text-white/70 text-xs mt-1">{mode.description}</div>
          </motion.div>
        ))}

        <motion.div
          onClick={() => setShowAddMode(!showAddMode)}
          className="p-4 rounded-2xl cursor-pointer glass opacity-70 hover:opacity-100 transition-all flex items-center justify-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus className="w-8 h-8 text-white" />
        </motion.div>
      </div>

      {showAddMode && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-4 rounded-2xl mb-4"
        >
          <h3 className="text-white font-bold mb-3">Create New Mode</h3>
          <input
            type="text"
            placeholder="Mode Name"
            value={newMode.name}
            onChange={(e) => setNewMode({ ...newMode, name: e.target.value })}
            className="w-full p-2 mb-2 rounded-lg bg-white/10 text-white border border-white/20 placeholder-white/50"
          />
          <input
            type="text"
            placeholder="Icon (emoji)"
            value={newMode.icon}
            onChange={(e) => setNewMode({ ...newMode, icon: e.target.value })}
            className="w-full p-2 mb-2 rounded-lg bg-white/10 text-white border border-white/20 placeholder-white/50"
          />
          <input
            type="text"
            placeholder="Description"
            value={newMode.description}
            onChange={(e) => setNewMode({ ...newMode, description: e.target.value })}
            className="w-full p-2 mb-2 rounded-lg bg-white/10 text-white border border-white/20 placeholder-white/50"
          />
          <textarea
            placeholder="System Prompt"
            value={newMode.systemPrompt}
            onChange={(e) => setNewMode({ ...newMode, systemPrompt: e.target.value })}
            className="w-full p-2 mb-2 rounded-lg bg-white/10 text-white border border-white/20 placeholder-white/50 h-24"
          />
          <input
            type="color"
            value={newMode.color}
            onChange={(e) => setNewMode({ ...newMode, color: e.target.value })}
            className="w-full p-2 mb-2 rounded-lg bg-white/10 border border-white/20"
          />
          <button
            onClick={handleAddMode}
            className="w-full p-2 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors"
          >
            Add Mode
          </button>
        </motion.div>
      )}
    </div>
  );
}
