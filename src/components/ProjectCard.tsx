'use client';

import React from 'react';
import Image from 'next/image';
import { ExternalLink, Database, Server, Cpu } from 'lucide-react';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

interface ProjectCardProps {
  project: {
    title: string;
    description: string;
    tech: string[];
    github?: string;
    live?: string;
    image?: string;
    category: string;
    gradient: string;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      className="bento-card flex flex-col h-full overflow-hidden relative group/card hover:shadow-[0_15px_45px_-12px_rgba(0,0,0,0.8)] transition-all duration-500 hover:border-white/10"
    >
      {/* Dynamic top gradient line accent based on project gradient */}
      <div className={`h-[5px] w-full bg-gradient-to-r ${project.gradient}`} />

      {/* Project Mockup Screenshot */}
      {project.image && (
        <div className="relative w-full h-48 sm:h-52 overflow-hidden border-b border-white/5 bg-slate-950/40">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover/card:scale-105"
            sizes="(max-width: 768px) 100vw, 500px"
          />
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />
        </div>
      )}

      {/* Subtle dynamic radial background glow on card hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover/card:opacity-[0.03] transition-opacity duration-700 pointer-events-none -z-10`} />
      
      <div className="card-body p-6 sm:p-8 flex flex-col justify-between flex-grow relative z-10">
        <div>
          {/* Header Row: Category & Icon Integrations */}
          <div className="flex justify-between items-center mb-5">
            <span className="text-[10px] font-black tracking-widest uppercase py-1.5 px-3 bg-white/5 text-zinc-300 rounded-lg border border-white/5 group-hover/card:border-white/10 transition-all duration-300">
              {project.category}
            </span>
            <div className="flex gap-2 text-zinc-400 bg-white/5 p-2 rounded-xl border border-white/5 group-hover/card:border-white/10 transition-all duration-300">
              {project.tech.includes('MongoDB') && <Database className="h-4 w-4 hover:text-indigo-400 transition-colors cursor-help" title="MongoDB" />}
              {project.tech.includes('PostgreSQL') && <Database className="h-4 w-4 hover:text-cyan-400 transition-colors cursor-help" title="PostgreSQL" />}
              {project.tech.includes('Node.js') && <Server className="h-4 w-4 hover:text-purple-400 transition-colors cursor-help" title="Node.js" />}
              {project.tech.includes('Next.js') && <Cpu className="h-4 w-4 hover:text-emerald-400 transition-colors cursor-help" title="Next.js" />}
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white group-hover/card:text-indigo-300 transition-colors duration-300">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-zinc-400 text-sm mt-3.5 leading-relaxed font-medium">
            {project.description}
          </p>
        </div>

        {/* Badges & Actions Footer */}
        <div className="mt-8">
          {/* Technology badges: developer spec tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((t) => (
              <span 
                key={t} 
                className="text-[10px] font-bold tracking-wider py-1 px-2.5 bg-white/5 text-zinc-400 rounded-lg border border-white/5 hover:border-white/10 hover:text-white transition-all duration-300 cursor-default select-none uppercase"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="flex items-center justify-between border-t border-white/5 pt-5">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm gap-2 text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300 rounded-xl px-4 py-1.5 font-bold hover:scale-105 active:scale-95"
              >
                <GithubIcon className="h-4 w-4 transition-transform duration-305 group-hover/card:rotate-12" />
                Code
              </a>
            ) : (
              <span className="text-xs text-zinc-500 font-medium italic select-none">Private Repo</span>
            )}

            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-sm gap-2 bg-gradient-to-r ${project.gradient} hover:brightness-110 border-none text-white font-extrabold transition-all duration-305 hover:scale-105 active:scale-95 shadow-md shadow-indigo-500/10 rounded-xl px-4 py-1.5`}
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            ) : (
              <span className="text-xs text-zinc-500 font-medium italic select-none">Internal Project</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
