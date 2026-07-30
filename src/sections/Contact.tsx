'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Send, Calendar, Sparkles } from 'lucide-react';
import { Github, Linkedin, Instagram, Youtube } from '@/components/BrandIcons';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '@/constants/portfolioData';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill out all required fields.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#2563eb', '#0ea5e9', '#4f46e5'] // Blue, Sky, Indigo theme confetti
      });
    }, 1200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section 
      id="contact" 
      className="py-24 px-6 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-20px' }}
          variants={FADE_IN_VARIANTS}
          className="space-y-4 text-center"
        >
          <div className="inline-flex items-center space-x-2 text-blue-650 dark:text-cyan-400 font-mono text-sm uppercase tracking-wider">
            <MessageSquare size={16} />
            <span>Connection Portal</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Let's Build Something Together
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Contact panel layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Left panel: Info & direct buttons */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              className="p-6 rounded-3xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 space-y-6"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Direct Channels
              </h3>
              <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                Have a SaaS product request, contract query, or want to consult on generative AI agents? Write or call me directly.
              </p>

              <div className="space-y-4">
                {/* Email card */}
                <a 
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-white/70 dark:bg-zinc-950/60 border border-blue-100/50 dark:border-zinc-900 hover:border-blue-300 dark:hover:border-violet-500/30 transition-all cursor-none group"
                >
                  <div className="p-3 bg-blue-50 dark:bg-zinc-900 text-blue-600 dark:text-violet-400 rounded-xl">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-450 dark:text-zinc-500 uppercase tracking-widest font-mono block">Send Mail</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-zinc-200 group-hover:text-blue-600 dark:group-hover:text-violet-400 transition-colors">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </a>

                {/* WhatsApp card */}
                <a 
                  href={PERSONAL_INFO.whatsapp} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-white/70 dark:bg-zinc-950/60 border border-blue-100/50 dark:border-zinc-900 hover:border-blue-300 dark:hover:border-violet-500/30 transition-all cursor-none group"
                >
                  <div className="p-3 bg-blue-50 dark:bg-zinc-900 text-cyan-600 dark:text-cyan-400 rounded-xl">
                    <MessageSquare size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-450 dark:text-zinc-500 uppercase tracking-widest font-mono block">WhatsApp Chat</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-zinc-200 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                      Chat in real-time
                    </span>
                  </div>
                </a>

                {/* Schedule meeting calendar card */}
                <a 
                  href="https://calendly.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-white/70 dark:bg-zinc-950/60 border border-blue-100/50 dark:border-zinc-900 hover:border-blue-300 dark:hover:border-violet-500/30 transition-all cursor-none group"
                >
                  <div className="p-3 bg-blue-50 dark:bg-zinc-900 text-indigo-600 dark:text-fuchsia-400 rounded-xl">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-450 dark:text-zinc-500 uppercase tracking-widest font-mono block">Schedule Sync</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-zinc-200 group-hover:text-indigo-650 dark:group-hover:text-fuchsia-400 transition-colors">
                      Book a calendar slot
                    </span>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right panel: Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              className="p-8 rounded-3xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 space-y-6"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Inquire & Quote Proposal
              </h3>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100/50 dark:bg-violet-900/40 border border-blue-200/50 dark:border-violet-500/40 mx-auto flex items-center justify-center text-blue-600 dark:text-violet-400">
                    <Sparkles size={24} className="animate-pulse" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">Message Dispatched!</h4>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
                    Thank you for reaching out. Amos will align and reply to your query via email within 24 business hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-blue-600 dark:text-violet-400 font-semibold hover:underline cursor-none"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-500 block">Name *</label>
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Amos Anand"
                        className="w-full px-4 py-3 bg-white/60 dark:bg-zinc-950/60 border border-blue-100 dark:border-zinc-900 rounded-xl outline-none focus:border-blue-500/40 text-slate-800 dark:text-zinc-200 cursor-none transition-colors"
                      />
                    </div>
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-500 block">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="client@company.com"
                        className="w-full px-4 py-3 bg-white/60 dark:bg-zinc-950/60 border border-blue-100 dark:border-zinc-900 rounded-xl outline-none focus:border-blue-500/40 text-slate-800 dark:text-zinc-200 cursor-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-500 block">Subject</label>
                    <input
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="SaaS Product Scoping proposal"
                      className="w-full px-4 py-3 bg-white/60 dark:bg-zinc-950/60 border border-blue-100 dark:border-zinc-900 rounded-xl outline-none focus:border-blue-500/40 text-slate-800 dark:text-zinc-200 cursor-none transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-500 block">Message Details *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Detail your application project scope..."
                      className="w-full px-4 py-3 bg-white/60 dark:bg-zinc-950/60 border border-blue-100 dark:border-zinc-900 rounded-xl outline-none focus:border-blue-500/40 text-slate-800 dark:text-zinc-200 cursor-none transition-colors resize-none"
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 dark:from-violet-600 dark:to-cyan-500 dark:hover:from-violet-500 dark:hover:to-cyan-400 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-500/10 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center space-x-2 cursor-none"
                  >
                    <span>{isSubmitting ? 'Dispatching...' : 'Dispatch Message'}</span>
                    <Send size={12} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
