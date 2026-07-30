'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Activity, GitCommit, Eye, Clock, Award, CheckCircle2, Heart } from 'lucide-react';

const FADE_IN_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

interface CounterProps {
  value: number;
  suffix?: string;
}

function AnimatedCounter({ value, suffix = '' }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const end = value;
    const duration = 1500;
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(easeProgress * (end - start) + start);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-mono text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState({
    visitors: 3418,
    commits: 1482,
    codingHours: 3240,
    projects: 35,
    clients: 20,
    certificates: 5,
    blogs: 3,
    experience: 5
  });

  useEffect(() => {
    const fetchVisitors = async () => {
      try {
        const res = await fetch('/data/analytics.json');
        if (!res.ok) throw new Error('Analytics data unavailable');

        const data = await res.json();
        if (typeof data.visitors === 'number') {
          setStats(prev => ({ ...prev, visitors: data.visitors }));
        }
      } catch (e) {
        // use fallback
      }
    };

    const fetchGithub = async () => {
      try {
        const res = await fetch('/data/github.json');
        if (!res.ok) throw new Error('GitHub data unavailable');

        const data = await res.json();
        if (typeof data.totalCommitsLastYear === 'number') {
          setStats(prev => ({ ...prev, commits: data.totalCommitsLastYear }));
        }
      } catch (e) {
        // use fallback
      }
    };

    fetchVisitors();
    fetchGithub();
  }, []);

  const gridItems = [
    { label: 'Visitors Tracked', value: stats.visitors, suffix: '', icon: <Eye className="w-5 h-5 text-cyan-600 dark:text-cyan-400" /> },
    { label: 'GitHub Commits (Yr)', value: stats.commits, suffix: '', icon: <GitCommit className="w-5 h-5 text-blue-650 dark:text-violet-400" /> },
    { label: 'Coding Hours Logged', value: stats.codingHours, suffix: '+', icon: <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400" /> },
    { label: 'Projects Completed', value: stats.projects, suffix: '+', icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" /> },
    { label: 'Clients Served', value: stats.clients, suffix: '+', icon: <Heart className="w-5 h-5 text-red-650 dark:text-red-400" /> },
    { label: 'Certificates Held', value: stats.certificates, suffix: '', icon: <Award className="w-5 h-5 text-fuchsia-600 dark:text-fuchsia-400" /> },
    { label: 'Blogs Published', value: stats.blogs, suffix: '', icon: <Activity className="w-5 h-5 text-indigo-650 dark:text-violet-400" /> },
    { label: 'Years Experience', value: stats.experience, suffix: '+', icon: <Clock className="w-5 h-5 text-cyan-600 dark:text-cyan-455" /> }
  ];

  return (
    <section 
      id="dashboard" 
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
          <div className="inline-flex items-center space-x-2 text-blue-600 dark:text-cyan-400 font-mono text-sm uppercase tracking-wider">
            <Activity size={16} />
            <span>Telemetry Center</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight text-slate-900 dark:text-white">
            Live Dashboard
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Dashboard grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {gridItems.map((item, idx) => (
            <motion.div
              key={item.label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={FADE_IN_VARIANTS}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -3 }}
              className="p-5 rounded-2xl glass-card border border-white/60 dark:border-zinc-900 bg-white/40 dark:bg-zinc-900/10 hover:border-blue-200 dark:hover:border-zinc-800 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-slate-500 dark:text-zinc-500 font-mono uppercase tracking-wider block">
                  {item.label}
                </span>
                <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-zinc-950/60 border border-blue-100/50 dark:border-zinc-850">
                  {item.icon}
                </div>
              </div>
              <div className="flex items-baseline space-x-1">
                <AnimatedCounter value={item.value} suffix={item.suffix} />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
