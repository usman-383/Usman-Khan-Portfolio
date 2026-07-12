import { motion } from 'motion/react';
import { Calendar, Briefcase, GraduationCap } from 'lucide-react';

const timeline = [
  {
    title: 'Full Stack Development',
    institution: 'Exploring Web & Backend',
    period: '2023 - Present',
    description: 'Specializing in React, Node.js, and modern architectural patterns. Building real-world web applications.',
    icon: Briefcase,
    color: 'bg-primary'
  },
  {
    title: 'Mobile App Development',
    institution: 'Flutter Projects',
    period: '2024 - Present',
    description: 'Designing and developing high-performance cross-platform mobile applications with Dart and Flutter framework.',
    icon: Briefcase,
    color: 'bg-secondary'
  },
  {
    title: 'Programming Foundations',
    institution: 'Languages & Logic',
    period: '2024 - Present',
    description: 'Mastering C++, Data Structures, and Algorithms. Developing a strong interest in logical problem solving.',
    icon: GraduationCap,
    color: 'bg-accent'
  },
  {
    title: 'WordPress Design & Development',
    institution: 'CMS & Freelance Projects',
    period: '2025 - Present',
    description: 'Designing custom websites, customizing themes, developing landing pages, and optimizing page speed and SEO.',
    icon: Briefcase,
    color: 'bg-zinc-700'
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h3 className="text-zinc-400 font-bold uppercase tracking-widest text-[10px]">Learning Journey</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {timeline.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bento-card border-l-4 border-l-zinc-800 hover:border-l-primary transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-500 group-hover:text-primary transition-colors`}>
                  <item.icon size={18} />
                </div>
                <span className="text-[10px] font-mono font-bold text-zinc-600">{item.period}</span>
              </div>
              
              <h3 className="text-lg font-display font-bold text-white mb-1 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-primary/70 text-xs font-semibold mb-3">{item.institution}</p>
              <p className="text-muted leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
