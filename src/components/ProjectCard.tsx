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
    <div className="card bg-base-100 border border-base-content/10 shadow-xl hover:shadow-2xl hover:border-primary/30 transition-all duration-300 group flex flex-col h-full overflow-hidden">
      {/* Decorative gradient header */}
      <div className={`h-2 w-full bg-gradient-to-r ${project.gradient}`} />
      
      <div className="card-body p-6 flex flex-col justify-between flex-grow">
        <div>
          {/* Category Tag */}
          <div className="flex justify-between items-center mb-3">
            <span className="badge badge-sm badge-secondary font-medium tracking-wide uppercase">
              {project.category}
            </span>
            <div className="flex gap-1 text-base-content/40">
              {project.tech.includes('MongoDB') && <span title="MongoDB"><Database className="h-4 w-4" /></span>}
              {project.tech.includes('PostgreSQL') && <span title="PostgreSQL"><Database className="h-4 w-4 text-info" /></span>}
              {project.tech.includes('Node.js') && <span title="Node.js"><Server className="h-4 w-4 text-success" /></span>}
              {project.tech.includes('Next.js') && <span title="Next.js"><Cpu className="h-4 w-4 text-warning" /></span>}
            </div>
          </div>

          {/* Project Title */}
          <h3 className="card-title text-xl font-bold tracking-tight text-base-content group-hover:text-primary transition-colors duration-200">
            {project.title}
          </h3>

          {/* Project Description */}
          <p className="text-base-content/70 text-sm mt-3 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tech Badges & Action Links */}
        <div className="mt-6">
          {/* Tech List */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tech.map((t) => (
              <span key={t} className="badge badge-ghost badge-sm text-xs py-2">
                {t}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center justify-between border-t border-base-content/5 pt-4">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm gap-2 text-base-content/70 hover:text-primary hover:bg-base-200"
              >
                <GithubIcon className="h-4 w-4" />
                Code
              </a>
            ) : (
              <span className="text-xs text-base-content/30 italic">Private Repo</span>
            )}

            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm gap-2 hover:scale-105 transition-transform"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            ) : (
              <span className="text-xs text-base-content/30 italic">Internal Project</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
