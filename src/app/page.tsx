'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import ProjectCard from '@/components/ProjectCard';
import ContactForm from '@/components/ContactForm';
import ParticleBackground from '@/components/ParticleBackground';
import ThreeCanvas from '@/components/ThreeCanvas';
import AvatarCanvas from '@/components/AvatarCanvas';
import { 
  Code2, 
  Database, 
  LineChart, 
  Mail, 
  MapPin, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  Cpu,
  GraduationCap,
  Briefcase,
  Layers,
  Terminal
} from 'lucide-react';


const skillCategories = [
  {
    title: 'Frontend',
    bulletColor: 'bg-[#06b6d4]',
    accentClass: 'hover:border-[#06b6d4]/30 shadow-[0_0_30px_-5px_rgba(6,182,212,0.06)]',
    barColor: 'bg-[#06b6d4]',
    skills: [
      { name: 'React.js', percentage: 95 },
      { name: 'Next.js', percentage: 90 },
      { name: 'JavaScript (ES6+)', percentage: 92 },
      { name: 'Tailwind CSS', percentage: 95 },
      { name: 'HTML/CSS', percentage: 98 },
    ]
  },
  {
    title: 'Backend',
    bulletColor: 'bg-[#3b82f6]',
    accentClass: 'hover:border-[#3b82f6]/30 shadow-[0_0_30px_-5px_rgba(59,130,246,0.06)]',
    barColor: 'bg-[#3b82f6]',
    skills: [
      { name: 'Node.js', percentage: 88 },
      { name: 'Express.js', percentage: 90 },
      { name: 'MongoDB', percentage: 85 },
      { name: 'REST APIs', percentage: 92 },
      { name: 'Firebase', percentage: 80 },
    ]
  },
  {
    title: 'Tools & Others',
    bulletColor: 'bg-[#a855f7]',
    accentClass: 'hover:border-[#a855f7]/30 shadow-[0_0_30px_-5px_rgba(168,85,247,0.06)]',
    barColor: 'bg-[#a855f7]',
    skills: [
      { name: 'Git/GitHub', percentage: 90 },
      { name: 'Vercel/Netlify', percentage: 88 },
      { name: 'VS Code', percentage: 95 },
      { name: 'Figma', percentage: 70 },
      { name: 'Postman', percentage: 85 },
    ]
  }
];

const bottomTechs = ['React', 'Next.js', 'Node.js', 'MongoDB', 'Express', 'Tailwind', 'Git', 'Firebase', 'Vercel'];

interface SkillRowProps {
  name: string;
  percentage: number;
  barColor: string;
}

function SkillRow({ name, percentage, barColor }: SkillRowProps) {
  const [width, setWidth] = useState('0%');
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setWidth(`${percentage}%`);
            }, 150);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.05 }
    );

    if (rowRef.current) {
      observer.observe(rowRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [percentage]);

  return (
    <div ref={rowRef} className="space-y-2.5">
      <div className="flex justify-between items-center text-xs font-bold">
        <span className="text-zinc-100">{name}</span>
        <span className="text-zinc-650 text-zinc-500">{percentage}%</span>
      </div>
      <div className="h-2 w-full bg-slate-950/90 border border-white/5 rounded-full overflow-hidden">
        <div 
          className={`h-full ${barColor} rounded-full transition-all duration-1000 ease-out`} 
          style={{ width }} 
        />
      </div>
    </div>
  );
}

const defaultProjects = [
  {
    title: 'Chatly - Real-Time Chat Application',
    description: 'A feature-rich real-time messaging application supporting one-to-one and group chats, typing indicators, double read ticks, image attachments, secure profile updates via Firebase, and infinite scroll pagination.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.io', 'Firebase', 'React Query', 'Tailwind CSS'],
    github: 'https://github.com/mdmonjumon/CHAT-APP-FRONTEND',
    live: 'https://chatly-app.example.com',
    category: 'MERN & Socket.io',
    gradient: 'from-indigo-500 to-purple-600',
  },
  {
    title: 'TaskFlow - Project Manager',
    description: 'A full-stack collaborative project management application with real-time kanban boards, task assignments, and progress tracking dashboard.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.io', 'Tailwind CSS'],
    github: 'https://github.com/mdmonjumon/taskflow',
    live: 'https://taskflow.example.com',
    category: 'MERN Stack',
    gradient: 'from-violet-500 to-indigo-600',
  },
  {
    title: 'ShopSphere E-Commerce',
    description: 'A high-performance Next.js storefront featuring Stripe checkout, dynamic product catalog, nested filters, cart state persistence, and full admin dashboard.',
    tech: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'Stripe', 'Tailwind CSS'],
    github: 'https://github.com/mdmonjumon/shopsphere',
    live: 'https://shopsphere.example.com',
    category: 'Next.js & MongoDB',
    gradient: 'from-indigo-600 to-violet-700',
  },
  {
    title: 'QueryCraft DB Dashboard',
    description: 'An interactive database visualizer and query designer for SQL databases, showing real-time query optimization, table metrics, and schema generation.',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Express', 'Prisma', 'Tailwind CSS'],
    github: 'https://github.com/mdmonjumon/querycraft',
    live: 'https://querycraft.example.com',
    category: 'TypeScript & PostgreSQL',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    title: 'SEORanker Audit Suite',
    description: 'An automated SEO auditing tool that crawls webpages, checks core web vitals, lists schema markups, and exports actionable PDF recommendation reports.',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'Puppeteer', 'SEO API', 'MongoDB'],
    github: 'https://github.com/mdmonjumon/seoranker',
    live: 'https://seoranker.example.com',
    category: 'SEO & Tooling',
    gradient: 'from-purple-600 to-indigo-700',
  },
];

export default function Home() {
  const [time, setTime] = useState<string>('12:00 AM');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [projects, setProjects] = useState<any[]>(defaultProjects);
  
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Dhaka',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      };
      
      const timeStr = new Intl.DateTimeFormat('en-US', options).format(date);
      setTime(timeStr);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch((err) => console.error('Error loading database projects:', err));
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const filteredProjects = projects.filter(p => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'MERN Stack') return p.category.includes('MERN');
    if (activeCategory === 'Next.js') return p.category.includes('Next.js') || p.category.includes('JS/TS') || p.category.includes('Next');
    if (activeCategory === 'PostgreSQL') return p.category.includes('PostgreSQL');
    if (activeCategory === 'SEO & Tooling') return p.category.includes('SEO') || p.category.includes('Tooling');
    return true;
  });

  return (
    <div className="flex flex-col min-h-screen text-zinc-400 relative overflow-hidden bg-transparent">
      {/* Visual blueprint overlay */}
      <div className="tech-grid" />

      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-indigo-900/10 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full bg-purple-900/5 blur-[150px] pointer-events-none -z-10" />
      
      {/* Background stars particles */}
      <ParticleBackground />

      {/* Header / Navigation */}
      <Navbar />

      {/* Main Content Layout */}
      <main className="w-full flex-grow relative z-10">
        
        {/* HERO SECTION: Split layout */}
        <section id="hero" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[85vh] relative">
          
          {/* Subtle background Three.js Constellation network */}
          <ThreeCanvas />

          {/* Hero text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="animate-fade-in-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/10 bg-indigo-500/5 backdrop-blur-md text-xs font-bold tracking-wider text-indigo-400 uppercase" style={{ animationDelay: '100ms' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Opportunities</span>
            </div>

            <h1 className="animate-fade-in-up text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight font-display" style={{ animationDelay: '250ms' }}>
              Designing High-Performance <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-indigo-400 to-cyan-400 text-glow-indigo">Web Architecture</span> & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-purple-400 to-fuchsia-400 text-glow-purple">Technical SEO</span>.
            </h1>

            <p className="animate-fade-in-up text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium" style={{ animationDelay: '400ms' }}>
              I am MD. MONJU MIA. I specialize in designing and engineering high-performance JavaScript platforms using MongoDB, Node.js, and PostgreSQL, optimized to compile under milliseconds and index flawlessly on search engines.
            </p>

            <div className="animate-fade-in-up flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4" style={{ animationDelay: '550ms' }}>
              <a href="#projects" className="btn btn-outline border-white/10 hover:border-indigo-500 text-white hover:text-black hover:bg-indigo-500 rounded-xl px-6 py-2.5 font-bold transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-lg hover:shadow-indigo-500/5">
                Explore Work
                <ChevronRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="btn bg-gradient-to-r from-indigo-500 to-purple-600 border-none text-white hover:brightness-110 rounded-xl px-6 py-2.5 font-bold transition-all duration-300 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:scale-105 active:scale-95">
                Get in Touch
              </a>
            </div>
          </div>

          {/* Hero Right Column: Profile Photo */}
          <div className="lg:col-span-5 w-full">
            {/* Profile Photo Card */}
            <div 
              onMouseMove={handleMouseMove}
              className="animate-fade-in-scale bento-card relative h-[460px] w-full overflow-hidden flex flex-col items-center justify-center p-6 group animate-float"
              style={{ animationDelay: '350ms' }}
            >
              {/* Centered container for Avatar and canvas halo */}
              <div className="relative w-80 h-80 flex items-center justify-center z-10 shrink-0">
                {/* Interactive 3D Orbit Halo (Three.js) */}
                <AvatarCanvas />

                {/* Glowing behind the avatar */}
                <div className="absolute w-[240px] h-[240px] rounded-full bg-gradient-to-tr from-indigo-500/10 via-purple-500/5 to-cyan-500/10 blur-[60px] pointer-events-none -z-10 animate-pulse group-hover:scale-110 transition-transform duration-[1.5s]" />
                <div className="absolute w-[180px] h-[180px] rounded-full bg-indigo-500/10 blur-[40px] pointer-events-none -z-10 group-hover:bg-indigo-500/20 transition-all duration-700" />

                {/* Circular Avatar Container */}
                <div className="relative w-48 h-48 sm:w-52 sm:h-52 rounded-full border-2 border-indigo-500/20 overflow-hidden z-10 shadow-2xl shadow-indigo-550/15 group-hover:border-indigo-500/40 transition-colors duration-500">
                  <Image
                    src="/profile.jpg"
                    alt="MD. MONJU MIA"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 250px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Floating Badge on the Avatar */}
              <div className="absolute bottom-[135px] right-[75px] sm:bottom-[145px] sm:right-[100px] bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-1 px-3 rounded-full text-[9px] uppercase tracking-wider z-20 shadow-md shadow-indigo-500/25 select-none animate-pulse">
                Full-Stack
              </div>

              {/* Floating Top Name Card */}
              <div className="absolute top-3 left-3 bg-slate-950/75 backdrop-blur-md border border-white/5 px-3 py-1.5 rounded-lg z-20 pointer-events-none select-none">
                <span className="text-[9px] font-bold text-white uppercase tracking-wider">MD. MONJU MIA</span>
              </div>
              
              {/* Online Pulse Indicator */}
              <span className="absolute top-4 right-4 flex h-3 w-3 z-20" title="Available">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border border-slate-950"></span>
              </span>

              {/* Bottom Metadata Overlay */}
              <div className="absolute bottom-3 left-3 right-3 bg-slate-950/85 backdrop-blur-md border border-white/5 p-4 rounded-xl z-20 flex justify-between items-center select-none shadow-lg">
                <div className="space-y-0.5">
                  <p className="text-[10px] font-bold text-white uppercase tracking-widest">Full-Stack Architect</p>
                  <p className="text-[9px] font-semibold text-zinc-500">Dhaka, Bangladesh</p>
                </div>
                <div className="flex items-center gap-1 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 py-1 px-2.5 rounded-lg text-[9px] font-bold uppercase tracking-wider">
                  <span>GMT +6</span>
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* SECTION: NARRATIVE BACKSTORY & BENTO STATS */}
        <section id="about" className="py-24 border-t border-white/5 bg-slate-950/20 relative overflow-hidden">
          <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-purple-900/5 blur-[120px] pointer-events-none -z-10" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
            <div className="text-center space-y-4">
              <span className="text-xs font-bold text-indigo-400 tracking-widest uppercase block">My Story</span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display">
                Translating Logical Schemas into User Experiences
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-transparent via-indigo-500 to-transparent mx-auto rounded-full opacity-60" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Side: Biography text */}
              <div className="lg:col-span-7 text-zinc-400 text-base leading-relaxed space-y-6">
                <p>
                  My journey as a developer is driven by curiosity—understanding how request payloads route between database engines and client applications, and how sitemap indices trigger search crawl sweeps. That curiosity led me to pursue my B.Sc. in Computer Science & Engineering, giving me a rigorous foundation in database design, operating systems, and discrete mathematics.
                </p>
                <p>
                  Today, I design clean APIs, write security token audits, configure PostgreSQL indexes, and build Next.js interfaces. I approach search optimization as a software engineer: writing structured JSON-LD schemas, configuring header tags, and indexing pages with custom crawlers. For me, a website must be as visible to the web crawler as it is polished for the human eye.
                </p>
              </div>

              {/* Right Side: Bento Stats */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div 
                  onMouseMove={handleMouseMove}
                  className="bento-card p-6 flex flex-col justify-between h-[150px] shadow-[0_0_20px_rgba(99,102,241,0.03)]"
                >
                  <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 w-fit">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Qualification</h4>
                    <p className="text-sm font-black text-white mt-1">B.Sc. in CSE</p>
                  </div>
                </div>

                <div 
                  onMouseMove={handleMouseMove}
                  className="bento-card p-6 flex flex-col justify-between h-[150px] shadow-[0_0_20px_rgba(168,85,247,0.03)]"
                >
                  <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 w-fit">
                    <Terminal className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Experience</h4>
                    <p className="text-sm font-black text-white mt-1">4+ Years Coding</p>
                  </div>
                </div>

                <div 
                  onMouseMove={handleMouseMove}
                  className="bento-card p-6 flex flex-col justify-between h-[150px] shadow-[0_0_20px_rgba(6,182,212,0.03)]"
                >
                  <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 w-fit">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Expertise</h4>
                    <p className="text-sm font-black text-white mt-1">Full-Stack Dev</p>
                  </div>
                </div>

                <div 
                  onMouseMove={handleMouseMove}
                  className="bento-card p-6 flex flex-col justify-between h-[150px] shadow-[0_0_20px_rgba(236,72,153,0.03)]"
                >
                  <div className="p-2 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400 w-fit">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Performance</h4>
                    <p className="text-sm font-black text-white mt-1">99% SEO Audits</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: EDUCATION & EXPERIENCE TIMELINE */}
        <section id="education" className="py-24 border-t border-white/5 bg-slate-950/10 relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
            
            <div className="text-center space-y-4">
              <span className="text-xs font-bold text-indigo-400 tracking-widest uppercase block">Academic & Professional Journey</span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white font-display">
                Academic Foundation & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-indigo-400 to-cyan-400 text-glow-indigo">Achievements</span>
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-transparent via-indigo-500 to-transparent mx-auto rounded-full opacity-60" />
            </div>

            {/* Core Vertical Timeline */}
            <div className="relative max-w-2xl mx-auto pl-12 sm:pl-16 space-y-10">
              {/* Vertical line through timeline node centers */}
              <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-emerald-500 opacity-20" />

              {/* Timeline Item 1: B.Sc. CSE */}
              <div className="relative group">
                {/* Glowing Indicator Dot */}
                <div className="absolute left-4 sm:left-6 -translate-x-1/2 top-7 z-20 flex items-center justify-center w-8 h-8">
                  <div className="w-4 h-4 rounded-full bg-[#030307] border-2 border-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/50 group-hover:scale-125 transition-transform duration-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  </div>
                  <div className="absolute w-8 h-8 rounded-full border border-indigo-500/20 animate-ping opacity-25 pointer-events-none" />
                </div>
                
                <div 
                  onMouseMove={handleMouseMove}
                  className="bento-card p-6 space-y-4 hover:border-indigo-500/30 hover:shadow-[0_0_30px_rgba(99,102,241,0.05)] transition-all duration-300 relative group/card"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 group-hover/card:bg-indigo-500/20 transition-all duration-305">
                        <GraduationCap className="h-5 w-5 animate-pulse" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-base sm:text-lg">B.Sc. in Computer Science & Engineering</h3>
                        <p className="text-xs text-zinc-400 font-semibold">Leading University, Bangladesh</p>
                      </div>
                    </div>
                    <span className="self-start sm:self-center text-[10px] font-bold py-1 px-3 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 rounded-lg uppercase tracking-wider whitespace-nowrap">
                      2020 — 2024
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-medium">
                    Completed a rigorous syllabus covering Relational Database Architecture (DBMS), Algorithms design, Web Engineering pipelines, and Data Structures. Graduated with a strong foundation in architectural planning and software engineering patterns.
                  </p>
                </div>
              </div>

              {/* Timeline Item 2: HSC Science */}
              <div className="relative group">
                {/* Glowing Indicator Dot */}
                <div className="absolute left-4 sm:left-6 -translate-x-1/2 top-7 z-20 flex items-center justify-center w-8 h-8">
                  <div className="w-4 h-4 rounded-full bg-[#030307] border-2 border-purple-500 flex items-center justify-center shadow-lg shadow-purple-500/50 group-hover:scale-125 transition-transform duration-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                  </div>
                  <div className="absolute w-8 h-8 rounded-full border border-purple-500/20 animate-ping opacity-25 pointer-events-none" />
                </div>
                
                <div 
                  onMouseMove={handleMouseMove}
                  className="bento-card p-6 space-y-4 hover:border-purple-500/30 hover:shadow-[0_0_30px_rgba(168,85,247,0.05)] transition-all duration-300 relative group/card"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 group-hover/card:bg-purple-500/20 transition-all duration-305">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-base sm:text-lg">Higher Secondary Certificate (HSC)</h3>
                        <p className="text-xs text-zinc-400 font-semibold">Science Group</p>
                      </div>
                    </div>
                    <span className="self-start sm:self-center text-[10px] font-bold py-1 px-3 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-lg uppercase tracking-wider whitespace-nowrap">
                      2017 — 2019
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-medium">
                    Focused on physics, calculus, algebra, and basic computer science/ICT structures, laying the analytical foundation for academic engineering.
                  </p>
                </div>
              </div>

              {/* Timeline Item 3: Full Stack Dev Experience */}
              <div className="relative group">
                {/* Glowing Indicator Dot */}
                <div className="absolute left-4 sm:left-6 -translate-x-1/2 top-7 z-20 flex items-center justify-center w-8 h-8">
                  <div className="w-4 h-4 rounded-full bg-[#030307] border-2 border-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/50 group-hover:scale-125 transition-transform duration-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="absolute w-8 h-8 rounded-full border border-emerald-500/20 animate-ping opacity-25 pointer-events-none" />
                </div>
                
                <div 
                  onMouseMove={handleMouseMove}
                  className="bento-card p-6 space-y-4 hover:border-emerald-500/30 hover:shadow-[0_0_30px_rgba(16,185,129,0.05)] transition-all duration-300 relative group/card"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 group-hover/card:bg-emerald-500/20 transition-all duration-305">
                        <Briefcase className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-base sm:text-lg">Full-Stack Developer & SEO Specialist</h3>
                        <p className="text-xs text-zinc-400 font-semibold">Freelance & Open-Source Projects</p>
                      </div>
                    </div>
                    <span className="self-start sm:self-center text-[10px] font-bold py-1 px-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg uppercase tracking-wider whitespace-nowrap">
                      2023 — Present
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-medium">
                    Built high-end systems using Node.js, Next.js, and SQL/NoSQL databases. Integrated real-time Socket.io relays, handled OAuth configurations, automated SEO health audits, and structured rich snippet markup layouts.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION: SKILLS / EXPERTISE CLOUD */}
        <section id="skills" className="py-24 border-t border-white/5 bg-slate-950/20 relative overflow-hidden">
          {/* Subtle background glow orb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none -z-10" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
            
            <div className="text-center space-y-4">
              <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase block">My Skills</span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display">
                Technical Expertise
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-transparent via-[#06b6d4] to-transparent mx-auto rounded-full opacity-60" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {skillCategories.map((category) => {
                return (
                  <div 
                    key={category.title}
                    onMouseMove={handleMouseMove}
                    className={`bento-card p-8 space-y-6 transition-all duration-300 ${category.accentClass}`}
                  >
                    <div className="flex items-center gap-2.5 border-b border-white/5 pb-4">
                      <span className={`w-2.5 h-2.5 rounded-full ${category.bulletColor}`} />
                      <h3 className="font-bold text-lg text-white font-display">{category.title}</h3>
                    </div>
                    
                    <div className="space-y-5">
                      {category.skills.map((skill) => (
                        <SkillRow 
                          key={skill.name}
                          name={skill.name}
                          percentage={skill.percentage}
                          barColor={category.barColor}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Tech Section */}
            <div className="pt-12 text-center space-y-6">
              <p className="text-xs text-zinc-500 font-bold tracking-wider uppercase">Technologies I work with</p>
              <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
                {bottomTechs.map((tech) => (
                  <span 
                    key={tech} 
                    className="px-5 py-2.5 bg-slate-950/40 border border-white/5 text-zinc-400 rounded-xl text-xs font-bold hover:border-zinc-700 hover:text-white transition-all duration-300 hover:scale-105 cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* SECTION: FEATURED PROJECTS */}
        <section id="projects" className="py-24 border-t border-white/5 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-purple-900/5 blur-[120px] pointer-events-none -z-10" />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
            <div className="space-y-4">
              <span className="text-xs font-bold text-indigo-400 tracking-widest uppercase block">Project Showcase</span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display border-l-4 border-indigo-500 pl-3">
                Featured Work
              </h2>
            </div>
            
            {/* Category Filter Bar */}
            <div className="flex flex-wrap gap-2 bg-slate-950/60 p-1.5 rounded-2xl border border-white/5 w-fit backdrop-blur-md">
              {['All', 'MERN Stack', 'Next.js', 'PostgreSQL', 'SEO & Tooling'].map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                    activeCategory === category
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/10'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>

        {/* SECTION: CONTACT */}
        <section id="contact" className="py-20 border-t border-white/5 bg-slate-950/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            
            <div className="text-center space-y-3">
              <span className="text-xs font-bold text-indigo-400 tracking-widest uppercase">Get in Touch</span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white font-display">
                Start a Conversation
              </h2>
              <div className="h-1 w-16 bg-indigo-500 mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              {/* Info Column */}
              <div className="md:col-span-5 space-y-6">
                
                <div 
                  onMouseMove={handleMouseMove}
                  className="bento-card p-8 space-y-6"
                >
                  <h3 className="font-bold text-lg text-white border-b border-white/5 pb-2 text-glow-indigo">
                    Contact Details
                  </h3>
                  
                  <div className="space-y-5">
                    <div className="flex items-center gap-4 group/item">
                      <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 group-hover/item:scale-110 transition-transform duration-300">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Email Address</p>
                        <a href="mailto:mdmonjumon786@gmail.com" className="font-bold text-sm text-white hover:text-indigo-400 transition-colors">
                          mdmonjumon786@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 group/item">
                      <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 group-hover/item:scale-110 transition-transform duration-300">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Location</p>
                        <p className="font-bold text-sm text-white">Dhaka, Bangladesh</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div 
                  onMouseMove={handleMouseMove}
                  className="bento-card p-8 space-y-6"
                >
                  <h3 className="font-bold text-lg text-white border-b border-white/5 pb-2 text-glow-indigo">
                    Around the Web
                  </h3>
                  <div className="flex gap-4">
                    <a
                      href="https://github.com/mdmonjumon"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-circle border-white/10 hover:border-white hover:bg-white/10 text-white hover:scale-105 transition-transform"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
                    </a>
                    <a
                      href="#"
                      className="btn btn-outline btn-circle border-white/10 hover:border-white hover:bg-white/10 text-white hover:scale-105 transition-transform"
                    >
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  </div>
                </div>

              </div>

              {/* Form Column */}
              <div className="md:col-span-7">
                <ContactForm />
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full bg-slate-950/60 backdrop-blur-md border-t border-white/5 py-10 text-zinc-500 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="font-bold text-lg text-white font-display text-glow-white">MONJU MIA.dev</p>
            <p className="text-xs mt-1">Next-Gen Full Stack Developer & SEO Specialist</p>
          </div> 
          <p className="text-xs text-center md:text-right">
            Copyright © {new Date().getFullYear()} - All rights reserved by MD. MONJU MIA.
          </p>
        </div>
      </footer>
    </div>
  );
}
