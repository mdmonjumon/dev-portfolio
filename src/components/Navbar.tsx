'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Code, ShieldCheck, Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    // Read theme from html attribute or localStorage
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      setTheme('dark');
    }
  }, []);

  const handleThemeChange = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme === 'light' ? 'light' : 'night');
  };

  useEffect(() => {
    const handleScroll = () => {
      // 1. Scrolled backdrop state
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // 2. Scroll spy active section detection
      const sections = ['about', 'education', 'skills', 'projects', 'contact'];
      let currentSection = '';
      
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 250 && rect.bottom >= 250) {
            currentSection = sectionId;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    // Run once on load
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] sm:w-[85%] max-w-5xl transition-all duration-500 nav-capsule px-6 py-2.5 ${
        scrolled ? 'nav-capsule-scrolled' : ''
      }`}
    >
      <div className="flex items-center justify-between h-11">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="flex items-center gap-2 text-base font-black tracking-widest text-white font-display">
            <Code className="h-5 w-5 text-indigo-500 text-glow-indigo" />
            <span>MONJU MIA<span className="text-indigo-500">.dev</span></span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = link.href === `#${activeSection}`;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-xs font-bold tracking-wider uppercase transition-all duration-300 relative py-1 ${
                  isActive 
                    ? 'text-indigo-400 text-glow-indigo font-black' 
                    : 'text-zinc-400 hover:text-white hover:text-glow-white'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-fade-in" />
                )}
              </a>
            );
          })}
          {/* Modern Image-based Theme Switcher (Ultra-Compact) */}
          <button
            onClick={() => handleThemeChange(theme === 'light' ? 'dark' : 'light')}
            className={`relative flex items-center h-8 w-[90px] rounded-full cursor-pointer p-0.5 border select-none transition-all duration-500 outline-none shrink-0 overflow-hidden ${
              theme === 'light' 
                ? 'bg-gradient-to-r from-sky-400 to-indigo-500 border-sky-300 shadow-[inset_0_1px_3px_rgba(0,0,0,0.1)]' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-950 border-blue-500/30 shadow-[inset_0_1px_3px_rgba(0,0,0,0.25)]'
            }`}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            aria-label={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {/* Sliding Knob */}
            <div 
              className="absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-md transition-transform duration-300 ease-out z-20"
              style={{ transform: theme === 'light' ? 'translateX(62px)' : 'translateX(0)' }}
            >
              {theme === 'light' ? (
                <Sun className="h-3.5 w-3.5 text-amber-500 fill-amber-500/20 animate-spin-slow" />
              ) : (
                <div className="relative flex items-center justify-center">
                  <Moon className="h-3.5 w-3.5 text-cyan-500 fill-cyan-500/20" />
                  <span className="absolute -top-0.5 -right-0.5 text-[5px] text-cyan-400 font-bold select-none animate-pulse">✦</span>
                  <span className="absolute -bottom-0.5 -right-0.5 text-[4px] text-cyan-400 font-bold select-none animate-pulse" style={{ animationDelay: '150ms' }}>✦</span>
                </div>
              )}
            </div>
            
            {/* Sliding text layer */}
            <span 
              className={`absolute text-[8px] font-black uppercase tracking-widest text-white transition-all duration-305 select-none ${
                theme === 'light' ? 'left-2.5 opacity-100' : 'left-0 opacity-0 pointer-events-none'
              }`}
            >
              Light
            </span>
            <span 
              className={`absolute text-[8px] font-black uppercase tracking-widest text-zinc-100 transition-all duration-305 select-none ${
                theme === 'dark' ? 'right-2.5 opacity-100' : 'right-0 opacity-0 pointer-events-none'
              }`}
            >
              Night
            </span>
          </button>

          <Link 
            href="/admin" 
            className="btn btn-outline btn-xs gap-1.5 border-white/10 text-zinc-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 rounded-full px-3.5 py-1 font-bold transition-all duration-300"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center p-1.5 rounded-full text-zinc-300 hover:text-white hover:bg-white/5 focus:outline-none transition-all"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-16 left-0 right-0 bento-card border border-white/5 p-5 mt-1 animate-fade-in-down z-50 bg-[#07070d]/95">
          <div className="flex flex-col gap-4 text-center">
            {navLinks.map((link) => {
              const isActive = link.href === `#${activeSection}`;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block text-sm font-bold tracking-wider uppercase transition-colors py-1.5 ${
                    isActive ? 'text-indigo-400 text-glow-indigo font-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <div className="border-t border-white/5 pt-3 flex flex-col gap-3">
              {/* Theme Selector for Mobile */}
              <div className="flex items-center justify-between px-2">
                <span className="text-xs font-bold text-zinc-400">Theme</span>
                <button
                  onClick={() => handleThemeChange(theme === 'light' ? 'dark' : 'light')}
                  className={`relative flex items-center h-8 w-[90px] rounded-full cursor-pointer p-0.5 border select-none transition-all duration-500 outline-none shrink-0 overflow-hidden ${
                    theme === 'light' 
                      ? 'bg-gradient-to-r from-sky-400 to-indigo-500 border-sky-300 shadow-[inset_0_1px_3px_rgba(0,0,0,0.1)]' 
                      : 'bg-gradient-to-r from-blue-600 to-indigo-950 border-blue-500/30 shadow-[inset_0_1px_3px_rgba(0,0,0,0.25)]'
                  }`}
                  title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
                  aria-label={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
                >
                  {/* Sliding Knob */}
                  <div 
                    className="absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-md transition-transform duration-300 ease-out z-20"
                    style={{ transform: theme === 'light' ? 'translateX(62px)' : 'translateX(0)' }}
                  >
                    {theme === 'light' ? (
                      <Sun className="h-3.5 w-3.5 text-amber-500 fill-amber-500/20 animate-spin-slow" />
                    ) : (
                      <div className="relative flex items-center justify-center">
                        <Moon className="h-3.5 w-3.5 text-cyan-500 fill-cyan-500/20" />
                        <span className="absolute -top-0.5 -right-0.5 text-[5px] text-cyan-400 font-bold select-none animate-pulse">✦</span>
                        <span className="absolute -bottom-0.5 -right-0.5 text-[4px] text-cyan-400 font-bold select-none animate-pulse" style={{ animationDelay: '150ms' }}>✦</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Sliding text layer */}
                  <span 
                    className={`absolute text-[8px] font-black uppercase tracking-widest text-white transition-all duration-305 select-none ${
                      theme === 'light' ? 'left-2.5 opacity-100' : 'left-0 opacity-0 pointer-events-none'
                    }`}
                  >
                    Light
                  </span>
                  <span 
                    className={`absolute text-[8px] font-black uppercase tracking-widest text-zinc-100 transition-all duration-305 select-none ${
                      theme === 'dark' ? 'right-2.5 opacity-100' : 'right-0 opacity-0 pointer-events-none'
                    }`}
                  >
                    Night
                  </span>
                </button>
              </div>

              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="btn btn-outline btn-sm w-full gap-2 border-white/10 text-zinc-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 rounded-xl font-bold transition-all duration-300"
              >
                <ShieldCheck className="h-4 w-4" />
                Admin Panel
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
