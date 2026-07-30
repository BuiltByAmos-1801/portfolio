'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Mic, MicOff, Sparkles, Terminal } from 'lucide-react';
import { usePortfolio } from '@/providers/PortfolioProvider';
import { PERSONAL_INFO } from '@/constants/portfolioData';

interface Message {
  sender: 'ai' | 'user';
  text: string;
  timestamp: Date;
}

export default function AIChatbot() {
  const { chatbotOpen, setChatbotOpen } = usePortfolio();
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: `Hi there! I'm Amos AI, the digital assistant for Amos Anand. You can ask me anything about his skills, experience, portfolio projects (like the Garage ERP), rates, or how to hire him. How can I help you today?`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.lang = 'en-US';
        recognition.interimResults = false;

        recognition.onstart = () => {
          setIsListening(true);
        };

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInput(transcript);
          setIsListening(false);
        };

        recognition.onerror = () => {
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in this browser. Try Chrome/Safari.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setInput('');
      recognitionRef.current.start();
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    const newMsg: Message = { sender: 'user', text: userText, timestamp: new Date() };
    setMessages((prev) => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userText })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.reply) {
          const aiMsg: Message = { sender: 'ai', text: data.reply, timestamp: new Date() };
          setMessages((prev) => [...prev, aiMsg]);
          setIsTyping(false);
          return;
        }
      }
      throw new Error("API Fallback");
    } catch (err) {
      // Local NLP facts matching router if network is slow or API key is absent
      setTimeout(() => {
        let localReply = "I'm not sure about that. You can write to Amos directly at amosanand12@gmail.com or call his agency Built By Amos at https://builtbyamos.in!";
        const query = userText.toLowerCase();

        if (query.includes('hire') || query.includes('contact') || query.includes('email') || query.includes('number')) {
          localReply = `You can hire Amos Anand by sending an inquiry on the Contact Form below, emailing him at ${PERSONAL_INFO.email}, or checking his agency website ${PERSONAL_INFO.agencyUrl}.`;
        } else if (query.includes('skill') || query.includes('tech') || query.includes('stack') || query.includes('language')) {
          localReply = "Amos Anand specializes in Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Node.js, MongoDB, PostgreSQL, and automated AI agent workflows.";
        } else if (query.includes('project') || query.includes('portfolio') || query.includes('garage') || query.includes('erp')) {
          localReply = "Amos Anand has built several systems, notably the Garage Management ERP (Shivam Automobiles), a Coaching Center ERP portal, and custom payment web apps. View the 'Featured Projects' panel for details.";
        } else if (query.includes('experience') || query.includes('job') || query.includes('work')) {
          localReply = "Amos is the Founder of Built By Amos software agency, and has worked as a Freelance Full Stack Engineer building high-end custom SaaS projects since 2024.";
        } else if (query.includes('education') || query.includes('college') || query.includes('diploma')) {
          localReply = "Amos completed his Diploma in Computer Science & Engineering from Jharkhand University of Technology (JUT) in Ranchi, Jharkhand, India.";
        } else if (query.includes('price') || query.includes('rate') || query.includes('cost')) {
          localReply = "Amos Anand's freelance rates vary depending on project scale, typically ranging from custom landing pages to enterprise SaaS ERP modules. Contact him directly for a tailored proposal quote.";
        } else if (query.includes('hello') || query.includes('hi') || query.includes('hey')) {
          localReply = "Hello! I am Amos AI. You can ask me about Amos's skills, experience, key projects like Garage ERP, or contact channels.";
        }

        const aiMsg: Message = { sender: 'ai', text: localReply, timestamp: new Date() };
        setMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
      }, 1000);
    }
  };

  return (
    <>
      {/* Floating Chat Bubble trigger */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setChatbotOpen(!chatbotOpen)}
          className="w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-500 dark:bg-violet-650 dark:hover:bg-violet-550 text-white flex items-center justify-center shadow-lg shadow-blue-550/15 cursor-none relative"
          title="Chat with Amos AI"
        >
          <AnimatePresence mode="wait">
            {chatbotOpen ? (
              <motion.div
                key="close"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <X size={24} />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="relative"
              >
                <MessageSquare size={24} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white dark:border-zinc-950 animate-pulse" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Floating Chat Panel Drawer */}
      <AnimatePresence>
        {chatbotOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 260 }}
            className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-2rem)] h-[500px] bg-white/95 dark:bg-zinc-950/95 border border-blue-100 dark:border-zinc-800 rounded-2xl shadow-2xl z-40 overflow-hidden flex flex-col"
          >
            {/* Chat Header */}
            <div className="p-4 bg-blue-50/70 dark:bg-zinc-900/60 border-b border-blue-100 dark:border-zinc-850 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-zinc-800 border border-blue-200 dark:border-zinc-800 flex items-center justify-center relative overflow-hidden">
                  <img 
                    src="/assets/AmosBBA.png" 
                    alt="Amos AI Avatar" 
                    className="w-full h-full object-cover object-top scale-110"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center">
                    Amos AI Assistant
                    <Sparkles size={12} className="ml-1 text-blue-500 dark:text-cyan-400 animate-pulse" />
                  </h4>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center">
                    <span className="w-1.5 h-1.5 bg-emerald-500 dark:bg-emerald-400 rounded-full mr-1 animate-pulse" />
                    Online • Smart Agent
                  </span>
                </div>
              </div>
              <button
                onClick={() => setChatbotOpen(false)}
                className="p-1 text-slate-450 hover:text-slate-800 dark:text-zinc-500 dark:hover:text-white rounded-lg hover:bg-blue-50 dark:hover:bg-zinc-850 cursor-none"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[85%]`}>
                    {msg.sender === 'ai' && (
                      <div className="w-6 h-6 rounded-full bg-blue-50 dark:bg-violet-900/65 flex items-center justify-center text-[10px] text-blue-600 dark:text-violet-300 shrink-0 font-mono mt-0.5 border border-blue-100/50 dark:border-violet-900/50">
                        AI
                      </div>
                    )}
                    <div
                      className={`rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-blue-600 dark:bg-violet-650 text-white rounded-tr-none shadow shadow-blue-500/10'
                          : 'bg-blue-50/40 dark:bg-zinc-900 text-slate-800 dark:text-zinc-200 rounded-tl-none border border-blue-100/50 dark:border-zinc-850'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2">
                    <div className="w-6 h-6 rounded-full bg-blue-50 dark:bg-violet-900/65 flex items-center justify-center text-[10px] text-blue-600 dark:text-violet-300 shrink-0 font-mono mt-0.5 border border-blue-100/50 dark:border-violet-900/50">
                      AI
                    </div>
                    <div className="bg-blue-50/40 dark:bg-zinc-900 text-slate-400 dark:text-zinc-500 rounded-2xl rounded-tl-none px-4 py-2 border border-blue-100/50 dark:border-zinc-850 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-blue-500 dark:bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 bg-blue-500 dark:bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 bg-blue-500 dark:bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSend}
              className="p-3 border-t border-blue-100 dark:border-zinc-850 flex items-center space-x-2 bg-blue-50/30 dark:bg-zinc-950/60"
            >
              {/* Mic voice simulation */}
              <button
                type="button"
                onClick={toggleListening}
                className={`p-2 rounded-xl border transition-colors cursor-none ${
                  isListening
                    ? 'bg-red-500/20 border-red-500 text-red-400 animate-pulse'
                    : 'border-blue-100/60 dark:border-zinc-800 hover:bg-blue-50 dark:hover:bg-zinc-900 text-blue-550 dark:text-zinc-400 dark:hover:text-white'
                }`}
                title="Voice Dictation"
              >
                {isListening ? <MicOff size={16} /> : <Mic size={16} />}
              </button>

              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isListening ? 'Listening...' : 'Ask something...'}
                disabled={isListening}
                className="flex-1 py-2 bg-transparent outline-none border-none text-slate-800 dark:text-zinc-200 placeholder-slate-450 dark:placeholder-zinc-500 text-sm cursor-none"
              />

              <button
                type="submit"
                className="p-2 rounded-xl bg-blue-600 hover:bg-blue-500 dark:bg-violet-650 dark:hover:bg-violet-550 text-white shadow shadow-blue-500/10 dark:shadow-violet-600/30 transition-all cursor-none"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
