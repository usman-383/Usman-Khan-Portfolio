import { motion } from 'motion/react';
import { User, Code2, Rocket, Laptop } from 'lucide-react';

const stats = [
  { icon: Code2, label: 'Clean Code', value: '100%' },
  { icon: Rocket, label: 'Performance', value: 'Optimized' },
  { icon: Laptop, label: 'Adaptability', value: 'High' }
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bento-card">
          <h3 className="text-zinc-400 font-bold uppercase tracking-widest text-[10px] mb-6">About Me</h3>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight leading-tight">
                Crafting interfaces that <span className="text-primary italic">resonate</span> and perform.
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed">
                Passionate developer with strong problem-solving skills. Experience in building 
                cross-platform mobile and responsive web applications. I focus on writing 
                maintainable, high-performance code for modern tech stacks.
              </p>
            </div>
            
            <div className="space-y-6">
               <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                  <span className="text-sm font-medium">Available for new opportunities</span>
               </div>
               
               <div className="grid grid-cols-3 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center space-y-1">
                      <div className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest">{stat.label}</div>
                      <div className="text-xl font-bold text-white tracking-tighter">{stat.value === '100%' ? '100' : stat.value}</div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
