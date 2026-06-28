import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Send, Bot, User, Loader2, MessageCircle, HelpCircle, Lock } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '@/src/context/AuthContext';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function Forum() {
  const { user, triggerAuthAction } = useAuth();
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const performDoubtSearch = async (questionText: string) => {
    setLoading(true);
    const userMessage: Message = { role: 'user', content: questionText };
    setMessages(prev => [...prev, userMessage]);

    try {
      const response = await fetch('/api/gemini/doubt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          question: questionText,
          context: "Student in Class 8-12, JEE Prep, NEET Prep. Focus on science & math."
        }),
      });

      const data = await response.json();
      if (data.answer) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.answer }]);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I couldn't process your request. Please try again." }]);
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "An error occurred while fetching the answer." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanQuery = query.trim();
    if (!cleanQuery || loading) return;

    triggerAuthAction(() => {
      setQuery('');
      performDoubtSearch(cleanQuery);
    }, "Sign up or log in to clear your doubts with the Elite AI Tutor.");
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-12rem)]">
      <div className="mb-8 flex justify-between items-start gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Doubt Clearing <span className="text-brand-accent">Forum Hub</span></h2>
          <p className="text-slate-400 text-sm">Ask and resolve complex educational equations with our instant AI-powered engine.</p>
        </div>
        {!user && (
          <div className="px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 text-brand-accent text-xs font-bold rounded-xl flex items-center gap-1.5 animate-pulse">
            <Lock className="w-3.5 h-3.5" /> Authentication Required
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 mb-6 pr-2 custom-scrollbar">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-45 py-20">
            <HelpCircle className="w-16 h-16 text-slate-600 animate-bounce" />
            <div className="max-w-md">
              <p className="text-lg font-bold text-slate-300">Your doubt-resolution chamber</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Enter your physics formulas, math equations, or chemistry reactions below. Logging in registers queries under your personal student report card.
              </p>
            </div>
          </div>
        )}
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex items-start gap-4",
                msg.role === 'assistant' ? "bg-slate-900/50 p-6 rounded-3xl border border-slate-850" : "px-4"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                msg.role === 'assistant' ? "bg-brand-accent/20 text-brand-accent shadow-[0_0_15px_rgba(6,182,212,0.1)]" : "bg-slate-800 text-slate-400"
              )}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className="flex-1 space-y-2">
                <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500">
                  {msg.role === 'user' ? (user?.displayName || "You") : "AI Tutor"}
                </p>
                <div className="text-slate-200 leading-relaxed text-sm whitespace-pre-wrap">
                  {msg.content}
                </div>
              </div>
            </motion.div>
          ))}
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3 px-6 text-brand-accent"
            >
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-xs font-bold uppercase tracking-widest font-mono">Formulating Solution...</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={user ? "What's bothering you? (e.g. Explain quantum numbers and shell capacities)" : "Please login to ask a doubt..."}
          className="w-full bg-slate-900 border border-slate-700 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-3xl py-5 px-8 pr-20 text-sm focus:outline-none transition-all shadow-2xl text-white placeholder:text-slate-600"
        />
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-brand-accent hover:bg-brand-accent-hover disabled:opacity-50 text-white p-3 rounded-2xl shadow-lg transition-all active:scale-95 cursor-pointer"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}
