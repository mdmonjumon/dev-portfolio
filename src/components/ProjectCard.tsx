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
    category: string;
    gradient: string; // Gradient class for card header highlight
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="card bg-base-100/40 backdrop-blur-md border border-base-content/10 shadow-xl hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/30 hover:-translate-y-2 transition-all duration-500 ease-out group flex flex-col h-full overflow-hidden relative">
      {/* Glow highlight on card hover */}
      <div className="absolute inset-0 bg-radial from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      
      {/* Premium top gradient line */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${project.gradient}`} />
      
      <div className="card-body p-6 sm:p-8 flex flex-col justify-between flex-grow relative z-10">
        <div>
          {/* Header Row: Category & Icon Integrations */}
          <div className="flex justify-between items-center mb-4">
            <span className={`badge text-[10px] font-bold tracking-widest uppercase py-2.5 px-3 bg-gradient-to-r ${project.gradient} text-white border-none shadow-sm shadow-black/10`}>
              {project.category}
            </span>
            <div className="flex gap-1.5 text-base-content/40 bg-base-200/50 p-1.5 rounded-lg border border-base-content/5">
              {project.tech.includes('MongoDB') && <span title="MongoDB"><Database className="h-4 w-4 hover:text-primary transition-colors" /></span>}
              {project.tech.includes('PostgreSQL') && <span title="PostgreSQL"><Database className="h-4 w-4 text-info hover:text-info-hover transition-colors" /></span>}
              {project.tech.includes('Node.js') && <span title="Node.js"><Server className="h-4 w-4 text-success hover:text-success-hover transition-colors" /></span>}
              {project.tech.includes('Next.js') && <span title="Next.js"><Cpu className="h-4 w-4 text-warning hover:text-warning-hover transition-colors" /></span>}
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-base-content group-hover:text-primary transition-colors duration-300">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-base-content/70 text-sm mt-3 leading-relaxed font-medium">
            {project.description}
          </p>
        </div>

        {/* Badges & Actions Footer */}
        <div className="mt-8">
          {/* Technology badges */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tech.map((t) => (
              <span 
                key={t} 
                className="text-[11px] font-semibold tracking-wide py-1 px-2.5 bg-base-300/40 text-base-content/85 rounded-md border border-base-content/5 hover:border-primary/30 hover:text-primary transition-colors duration-300 cursor-default"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="flex items-center justify-between border-t border-base-content/10 pt-5">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm gap-2 text-base-content/75 hover:text-primary hover:bg-base-200 border border-base-content/10 hover:border-primary/30 transition-all duration-300 rounded-lg px-4"
              >
                <GithubIcon className="h-4 w-4 transition-transform group-hover:rotate-12" />
                Code
              </a>
            ) : (
              <span className="text-xs text-base-content/40 font-medium italic select-none">Private Repo</span>
            )}

            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-sm gap-2 bg-gradient-to-r ${project.gradient} hover:brightness-110 border-0 text-white font-bold transition-all duration-300 hover:scale-105 active:scale-95 shadow-md shadow-primary/10 rounded-lg px-4`}
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            ) : (
              <span className="text-xs text-base-content/40 font-medium italic select-none font-sans">Internal Project</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
