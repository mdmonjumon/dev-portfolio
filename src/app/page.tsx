import React from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import ProjectCard from '@/components/ProjectCard';
import ContactForm from '@/components/ContactForm';
import ParticleBackground from '@/components/ParticleBackground';
import ThreeCanvas from '@/components/ThreeCanvas';
import { 
  Code2, 
  Database, 
  LineChart, 
  ArrowUpRight, 
  Mail, 
  MapPin, 
  ExternalLink,
  ChevronRight,
  Sparkles
} from 'lucide-react';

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

export default function Home() {
  const projects = [
    {
      title: 'Chatly - Real-Time Chat Application',
      description: 'A feature-rich real-time messaging application supporting one-to-one and group chats, typing indicators, double read ticks, image attachments, secure profile updates via Firebase, and infinite scroll pagination.',
      tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.io', 'Firebase', 'React Query', 'Tailwind CSS'],
      github: 'https://github.com/mdmonjumon/CHAT-APP-FRONTEND',
      live: 'https://chatly-app.example.com',
      category: 'MERN & Socket.io',
      gradient: 'from-violet-500 to-fuchsia-600',
    },
    {
      title: 'TaskFlow - Project Manager',
      description: 'A full-stack collaborative project management application with real-time kanban boards, task assignments, and progress tracking dashboard.',
      tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.io', 'Tailwind CSS'],
      github: 'https://github.com/mdmonjumon/taskflow',
      live: 'https://taskflow.example.com',
      category: 'MERN Stack',
      gradient: 'from-purple-500 to-indigo-600',
    },
    {
      title: 'ShopSphere E-Commerce',
      description: 'A high-performance Next.js storefront featuring Stripe checkout, dynamic product catalog, nested filters, cart state persistence, and full admin dashboard.',
      tech: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'Stripe', 'Tailwind CSS'],
      github: 'https://github.com/mdmonjumon/shopsphere',
      live: 'https://shopsphere.example.com',
      category: 'Next.js & MongoDB',
      gradient: 'from-emerald-400 to-teal-600',
    },
    {
      title: 'QueryCraft DB Dashboard',
      description: 'An interactive database visualizer and query designer for SQL databases, showing real-time query optimization, table metrics, and schema generation.',
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Express', 'Prisma', 'Tailwind CSS'],
      github: 'https://github.com/mdmonjumon/querycraft',
      live: 'https://querycraft.example.com',
      category: 'TypeScript & PostgreSQL',
      gradient: 'from-blue-500 to-cyan-600',
    },
    {
      title: 'SEORanker Audit Suite',
      description: 'An automated SEO auditing tool that crawls webpages, checks core web vitals, lists schema markups, and exports actionable PDF recommendation reports.',
      tech: ['Next.js', 'TypeScript', 'Node.js', 'Puppeteer', 'SEO API', 'MongoDB'],
      github: 'https://github.com/mdmonjumon/seoranker',
      live: 'https://seoranker.example.com',
      category: 'SEO & Tooling',
      gradient: 'from-amber-400 to-orange-600',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header / Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative flex-grow flex items-center py-20 md:py-32 overflow-hidden bg-radial from-base-200 via-base-300 to-base-300">
        {/* Animated Particles background */}
        <ParticleBackground />
        
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10 animate-pulse delay-700" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Hero Text */}
            <div className="md:col-span-7 text-center md:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-semibold animate-bounce">
                <Sparkles className="h-4 w-4" />
                <span>Open for Job Opportunities</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display text-base-content leading-tight">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">MD. MONJU MIA</span>
              </h1>
              
              <h2 className="text-2xl sm:text-3xl font-bold text-base-content/80">
                Full-Stack Web Developer & SEO Specialist
              </h2>
              
              <p className="text-base sm:text-lg text-base-content/70 leading-relaxed max-w-xl mx-auto md:mx-0">
                A fresher developer with expertise in the MERN stack, Next.js, PostgreSQL, and TypeScript. I design high-performance websites with clean layouts and optimize them for search engines to ensure maximum organic reach.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 pt-4">
                <a href="#projects" className="btn btn-primary btn-lg shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                  View Projects
                  <ChevronRight className="h-5 w-5" />
                </a>
                <a href="#contact" className="btn btn-outline btn-secondary btn-lg hover:scale-105 transition-transform">
                  Contact Me
                </a>
              </div>
            </div>

            {/* Visual Graphic */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center">
                {/* Three.js Interactive 3D Canvas */}
                <ThreeCanvas />

                {/* Outer spin rings */}
                <div className="absolute inset-0 rounded-full border border-dashed border-primary/25 animate-spin duration-30s" />
                <div className="absolute inset-4 rounded-full border border-dashed border-secondary/25 animate-spin duration-15s reverse" />
                
                {/* Glowing central block */}
                <div className="card w-64 h-64 sm:w-72 sm:h-72 bg-base-100 border border-base-content/10 shadow-2xl rounded-3xl flex items-center justify-center p-8 text-center group hover:border-primary/50 transition-all duration-500">
                  <div className="space-y-4">
                    <div className="avatar">
                      <div className="rounded-full w-20 h-20 ring-4 ring-primary ring-offset-base-100 ring-offset-2 overflow-hidden relative">
                        <Image
                          src="/profile.jpg"
                          alt="MD. MONJU MIA"
                          fill
                          sizes="80px"
                          priority
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">MD. MONJU MIA</h3>
                      <p className="text-xs text-base-content/60">Based in Bangladesh</p>
                    </div>
                    
                    <div className="flex justify-center gap-2">
                      <span className="badge badge-primary badge-sm">MERN</span>
                      <span className="badge badge-secondary badge-sm">Next.js</span>
                      <span className="badge badge-accent badge-sm">SEO</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 bg-base-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-base-content font-display">
              About Me
            </h2>
            <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
            <p className="text-base-content/70">
              My developer story, background, and dedication to building scalable web applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6 leading-relaxed text-base-content/85">
              <p>
                Hello! I am a passionate, self-driven fresher web developer. I recently completed comprehensive training in full-stack JavaScript development and have spent the last several months building real-world projects.
              </p>
              <p>
                I thrive in the intersection of elegant UI design and robust backend logic. Utilizing TypeScript, React, Next.js, Node.js, Express, MongoDB, and PostgreSQL, I engineer seamless user experiences.
              </p>
              <p>
                Beyond coding, I possess valuable knowledge in **SEO (Search Engine Optimization)**. I know how to optimize website structures, structure HTML schemas, analyze keywords, improve Core Web Vitals, and list sites on Search Console to boost search page rankings.
              </p>
              <div className="pt-4">
                <a href="#contact" className="btn btn-outline btn-primary">
                  Download Resume / CV
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Education Card */}
              <div className="card bg-base-100 border border-base-content/5 shadow-md p-6 space-y-3">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <Code2 className="h-5 w-5" />
                  <h4>My Philosophy</h4>
                </div>
                <p className="text-sm text-base-content/70">
                  Write clean code, document well, implement strong security checks, and prioritize performance and UX above all.
                </p>
              </div>

              {/* Focus Card */}
              <div className="card bg-base-100 border border-base-content/5 shadow-md p-6 space-y-3">
                <div className="flex items-center gap-2 text-secondary font-bold">
                  <Database className="h-5 w-5" />
                  <h4>Relational & NoSQL</h4>
                </div>
                <p className="text-sm text-base-content/70">
                  Whether using MongoDB for flexible document styling or PostgreSQL for robust structured relations, I design databases optimized for speed and scaling.
                </p>
              </div>

              {/* SEO Focus Card */}
              <div className="card bg-base-100 border border-base-content/5 shadow-md p-6 space-y-3 sm:col-span-2">
                <div className="flex items-center gap-2 text-accent font-bold">
                  <LineChart className="h-5 w-5" />
                  <h4>Built-in SEO Approach</h4>
                </div>
                <p className="text-sm text-base-content/70">
                  Web developers often ignore search presence. I make sure every website uses semantic tags, proper meta tags, JSON-LD schema markup, robots.txt, sitemaps, and loads instantly to achieve the highest SEO rank on Google.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-base-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-base-content font-display">
              Technical Expertise
            </h2>
            <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
            <p className="text-base-content/70">
              My toolkit spans across frontend, backend, databases, and SEO practices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Frontend Skills */}
            <div className="card bg-base-100 border border-base-content/10 shadow-lg p-6 space-y-4">
              <h3 className="font-bold text-lg text-primary border-b border-base-content/5 pb-2">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {['React', 'Next.js', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux Toolkit', 'CSS Modules'].map((s) => (
                  <span key={s} className="badge badge-lg badge-outline py-4 px-3 font-semibold">{s}</span>
                ))}
              </div>
            </div>

            {/* Backend & Databases */}
            <div className="card bg-base-100 border border-base-content/10 shadow-lg p-6 space-y-4">
              <h3 className="font-bold text-lg text-secondary border-b border-base-content/5 pb-2">Backend & Database</h3>
              <div className="flex flex-wrap gap-2">
                {['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Mongoose', 'Prisma', 'RESTful APIs', 'JWT Auth'].map((s) => (
                  <span key={s} className="badge badge-lg badge-outline py-4 px-3 font-semibold">{s}</span>
                ))}
              </div>
            </div>

            {/* SEO & Professional */}
            <div className="card bg-base-100 border border-base-content/10 shadow-lg p-6 space-y-4">
              <h3 className="font-bold text-lg text-accent border-b border-base-content/5 pb-2">SEO & Tools</h3>
              <div className="flex flex-wrap gap-2">
                {['On-Page SEO', 'Technical SEO', 'Schema Markup', 'Google Search Console', 'Google Analytics', 'Git & GitHub', 'Postman', 'Figma'].map((s) => (
                  <span key={s} className="badge badge-lg badge-outline py-4 px-3 font-semibold">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-base-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-base-content font-display">
              Featured Projects
            </h2>
            <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
            <p className="text-base-content/70">
              A collection of full-stack projects showcasing my development skills.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-base-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-base-content font-display">
              Get In Touch
            </h2>
            <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
            <p className="text-base-content/70">
              Have an idea, collaboration request, or a job posting? Send me a message!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Info Cards */}
            <div className="md:col-span-5 space-y-4">
              <div className="card bg-base-100 border border-base-content/10 shadow-lg p-6">
                <h3 className="font-bold text-lg mb-4 text-base-content">Contact Information</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-base-content/50">Email Address</p>
                      <a href="mailto:mdmonjumon786@gmail.com" className="font-semibold text-sm hover:text-primary transition-colors">
                        mdmonjumon786@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-secondary/10 text-secondary">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-base-content/50">Location</p>
                      <p className="font-semibold text-sm">Dhaka, Bangladesh</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 border border-base-content/10 shadow-lg p-6">
                <h3 className="font-bold text-lg mb-4 text-base-content">Around the Web</h3>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/mdmonjumon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-circle btn-primary hover:scale-105 transition-transform"
                  >
                    <GithubIcon className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="btn btn-outline btn-circle btn-secondary hover:scale-105 transition-transform"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer footer-center p-10 bg-base-200 text-base-content/60 border-t border-base-content/5">
        <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-6">
          <aside className="text-center md:text-left">
            <p className="font-bold text-lg text-primary font-display">MONJU MIA.dev</p>
            <p className="text-sm mt-1">Full Stack Web Developer & SEO Specialist</p>
          </aside> 
          <p className="text-sm text-center md:text-right">
            Copyright © {new Date().getFullYear()} - All rights reserved by MD. MONJU MIA.
          </p>
        </div>
      </footer>
    </div>
  );
}
