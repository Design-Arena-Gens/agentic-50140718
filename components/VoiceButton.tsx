'use client';

import { motion } from 'framer-motion';
import { Mic, MicOff } from 'lucide-react';
import { useAppStore } from '@/lib/store';

export default function VoiceButton() {
  const { isRecording, isProcessing, setIsRecording } = useAppStore();

  const handleClick = () => {
    setIsRecording(!isRecording);
  };

  return (
    <motion.button
      onClick={handleClick}
      disabled={isProcessing}
      className={`
        relative w-24 h-24 rounded-full flex items-center justify-center
        transition-all duration-300
        ${isRecording ? 'bg-red-500 glow' : 'bg-primary-500'}
        ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'hover:scale-110 cursor-pointer'}
        glass shadow-2xl
      `}
      whileTap={{ scale: 0.9 }}
      animate={isRecording ? {
        boxShadow: [
          '0 0 0 0 rgba(239, 68, 68, 0.7)',
          '0 0 0 20px rgba(239, 68, 68, 0)',
        ]
      } : {}}
      transition={{
        duration: 1.5,
        repeat: isRecording ? Infinity : 0,
        repeatType: 'loop'
      }}
    >
      {isRecording ? (
        <MicOff className="w-10 h-10 text-white" />
      ) : (
        <Mic className="w-10 h-10 text-white" />
      )}
    </motion.button>
  );
}
