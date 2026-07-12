import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Layers, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Flutter App',
    description: 'An interactive mobile shopping experience designed with Flutter and Dart, demonstrating core programming concepts, modular UI layout, state-driven cart handling, and rich product catalogs.',
    tech: ['Flutter', 'Dart', 'State Management', 'OOP'],
    github: 'https://github.com/usman-383/Complete-Flutter-Developent-Course/tree/bb7c7cb9179bd933bc01a5aa4f5f66334463fe85/Section-4%20Flutter%20Programming%20Fundamentals/Projects/Ecommerce_App',
    demo: '',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1000'
  },
  {
    title: 'Flutter Todo App',
    description: 'A clean and intuitive task management application built using Dart and the Flutter framework, showcasing interactive lists, state-driven task tracking, and modern mobile user experience.',
    tech: ['Flutter', 'Dart', 'State Management', 'UI Design'],
    github: 'https://github.com/usman-383/Complete-Flutter-Developent-Course/tree/bb7c7cb9179bd933bc01a5aa4f5f66334463fe85/Section-4%20Flutter%20Programming%20Fundamentals/Projects/todo_app',
    demo: '',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=1000'
  },
  {
    title: 'JavaScript Dashboard',
    description: 'Interactive data visualization dashboard with real-time updates and responsive grid layouts.',
    tech: ['React', 'D3.js', 'Tailwind'],
    github: 'https://github.com/usman-383',
    demo: 'https://demo.com',
    image: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80&w=1000'
  },
  {
    title: 'Calculator App',
    description: 'A precision-focused calculation tool with a sleek Dark UI and advanced mathematical features.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/usman-383',
    demo: 'https://demo.com',
    image: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&q=80&w=1000'
  }
];

export default function Projects() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h3 className="text-zinc-400 font-bold uppercase tracking-widest text-[10px]">Featured Projects</h3>
          <a href="https://github.com/usman-383" target="_blank" rel="noopener noreferrer" className="text-[10px] uppercase font-bold text-primary hover:underline">View All Github</a>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bento-card flex flex-col md:flex-row gap-6 items-start"
              >
                {/* Image Skeleton */}
                <div className="w-full md:w-2/5 aspect-video md:aspect-square rounded-xl bg-zinc-950 border border-zinc-800 animate-pulse relative overflow-hidden shrink-0">
                  <div className="absolute inset-0 bg-zinc-900/80" />
                </div>

                {/* Content Skeleton */}
                <div className="w-full md:w-3/5 flex flex-col h-full justify-between gap-5 self-stretch">
                  <div className="space-y-3">
                    <div className="h-5 w-2/3 bg-zinc-800 animate-pulse rounded-md" />
                    <div className="space-y-2">
                      <div className="h-3.5 w-full bg-zinc-800/40 animate-pulse rounded" />
                      <div className="h-3.5 w-4/5 bg-zinc-800/40 animate-pulse rounded" />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[1, 2, 3].map((t) => (
                      <div key={t} className="h-4 w-12 bg-zinc-800/40 rounded-md animate-pulse border border-zinc-800/40" />
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-2 mt-auto">
                    <div className="h-3.5 w-10 bg-zinc-800/40 animate-pulse rounded" />
                    <div className="h-3.5 w-10 bg-zinc-800/40 animate-pulse rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bento-card group flex flex-col md:flex-row gap-6 items-start"
              >
                <div className="w-full md:w-2/5 aspect-video md:aspect-square rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800 shrink-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover brightness-90 group-hover:brightness-110 group-hover:scale-110 transition-all duration-700"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (!target.src.includes('picsum')) {
                        target.src = `https://picsum.photos/seed/${project.title.replace(/\s/g, '-')}/600/600`;
                      }
                    }}
                  />
                </div>

                <div className="w-full md:w-3/5 flex flex-col h-full justify-between gap-4">
                  <div className="space-y-2">
                    <h4 className="text-xl font-display font-bold text-white group-hover:text-primary transition-colors">{project.title}</h4>
                    <p className="text-muted line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="tag text-[9px]">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-2 mt-auto">
                     {project.github && (
                       <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500 hover:text-white transition-colors">
                          Repo
                       </a>
                     )}
                     {project.demo && (
                       <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500 hover:text-white transition-colors">
                          Demo
                       </a>
                     )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
