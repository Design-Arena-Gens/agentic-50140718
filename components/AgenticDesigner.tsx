'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Sparkles, Code, Zap } from 'lucide-react';
import { generateResponse, initializeGemini } from '@/lib/gemini';

export default function AgenticDesigner() {
  const { addMode, apiKey, modes } = useAppStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestion, setSuggestion] = useState('');

  const generateSuggestion = async () => {
    if (!apiKey) {
      setSuggestion('Please set your Gemini API key to use the agentic designer.');
      return;
    }

    setIsGenerating(true);
    try {
      initializeGemini(apiKey);

      const prompt = `Analyze the current assistant system with these modes: ${modes.map(m => m.name).join(', ')}.

Suggest ONE new innovative mode or feature that would enhance the system. Provide your response in this JSON format:
{
  "type": "mode",
  "name": "Mode Name",
  "icon": "emoji",
  "description": "Brief description",
  "systemPrompt": "Detailed system prompt for this mode",
  "color": "#hexcolor",
  "rationale": "Why this addition would be valuable"
}

Be creative and suggest something that fills a gap in the current capabilities.`;

      const response = await generateResponse(
        prompt,
        'You are an AI system designer. Analyze current capabilities and suggest innovative improvements. Always respond with valid JSON.'
      );

      setSuggestion(response);

      // Try to parse and auto-create the mode
      try {
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          if (parsed.type === 'mode') {
            addMode({
              id: Date.now().toString(),
              name: parsed.name,
              icon: parsed.icon,
              description: parsed.description,
              systemPrompt: parsed.systemPrompt,
              color: parsed.color
            });
            setSuggestion(`✅ Created new mode: ${parsed.name}\n\nRationale: ${parsed.rationale}`);
          }
        }
      } catch (e) {
        // If parsing fails, just show the suggestion
      }
    } catch (error: any) {
      setSuggestion(`Error: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateFeatureIdea = async () => {
    if (!apiKey) {
      setSuggestion('Please set your Gemini API key to use the agentic designer.');
      return;
    }

    setIsGenerating(true);
    try {
      initializeGemini(apiKey);

      const prompt = `As an agentic AI system designer, suggest a new feature or integration that could be added to this voice assistant app. Consider:
- MCP (Model Context Protocol) servers that could be integrated
- New APIs that could enhance functionality
- UI/UX improvements
- Advanced capabilities

Provide a detailed, actionable suggestion.`;

      const response = await generateResponse(
        prompt,
        'You are an AI system designer specializing in agentic systems and AI integrations.'
      );

      setSuggestion(response);
    } catch (error: any) {
      setSuggestion(`Error: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="glass p-6 rounded-3xl">
      <div className="flex items-center space-x-3 mb-6">
        <Sparkles className="w-8 h-8 text-primary-400" />
        <h2 className="text-white text-2xl font-bold">Agentic Designer</h2>
      </div>

      <p className="text-white/80 mb-6">
        Let AI analyze and improve itself by suggesting new modes, features, and integrations.
      </p>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <motion.button
          onClick={generateSuggestion}
          disabled={isGenerating}
          className="p-4 bg-primary-500 rounded-xl text-white font-semibold hover:bg-primary-600 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Zap className="w-5 h-5" />
          <span>Generate Mode</span>
        </motion.button>

        <motion.button
          onClick={generateFeatureIdea}
          disabled={isGenerating}
          className="p-4 bg-purple-500 rounded-xl text-white font-semibold hover:bg-purple-600 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Code className="w-5 h-5" />
          <span>Feature Ideas</span>
        </motion.button>
      </div>

      {isGenerating && (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        </div>
      )}

      {suggestion && !isGenerating && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-4 rounded-xl"
        >
          <h3 className="text-white font-semibold mb-2">AI Suggestion:</h3>
          <pre className="text-white/80 text-sm whitespace-pre-wrap font-sans">{suggestion}</pre>
        </motion.div>
      )}
    </div>
  );
}
