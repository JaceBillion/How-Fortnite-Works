import React, { useState } from 'react';
import { getGeminiResponse } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const AICoach: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hey! I'm your Fortnite Coach. Ask me anything about building, loadouts, or rotation strategies!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const response = await getGeminiResponse(input);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  }

  return (
    <div className="py-20 px-4 max-w-4xl mx-auto">
      <div className="bg-slate-800 rounded-3xl overflow-hidden shadow-2xl border border-indigo-500/50">
        
        {/* Header */}
        <div className="bg-indigo-600 p-6 flex items-center gap-4">
          <div className="p-3 bg-white rounded-full text-indigo-600">
            <Bot size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-fortnite text-white">Coach Gemini</h2>
            <p className="text-indigo-200 text-sm">AI-Powered Strategy Guide</p>
          </div>
        </div>

        {/* Chat Area */}
        <div className="h-[400px] overflow-y-auto p-6 space-y-4 bg-slate-900/50">
          {messages.map((msg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`p-2 rounded-full h-fit ${msg.role === 'user' ? 'bg-purple-600' : 'bg-yellow-500 text-black'}`}>
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className={`p-4 rounded-2xl max-w-[80%] ${msg.role === 'user' ? 'bg-purple-600/20 border border-purple-500/30 text-white' : 'bg-slate-700 text-slate-200'}`}>
                <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              </div>
            </motion.div>
          ))}
          {loading && (
             <div className="flex gap-3">
                <div className="p-2 rounded-full bg-yellow-500 text-black h-fit">
                    <Bot size={20} />
                </div>
                <div className="p-4 rounded-2xl bg-slate-700 flex items-center">
                    <Loader2 className="animate-spin text-slate-400" size={20} />
                </div>
             </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-slate-800 border-t border-slate-700 flex gap-4">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about '90s', 'box fighting', or 'best loadout'..."
            className="flex-1 bg-slate-900 text-white px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 placeholder-slate-500"
          />
          <button 
            onClick={handleSend}
            disabled={loading}
            className="bg-yellow-400 hover:bg-yellow-300 text-black p-4 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AICoach;