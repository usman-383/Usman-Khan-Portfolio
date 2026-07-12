import { motion } from 'motion/react';
import { 
  Code2, 
  Smartphone, 
  Server, 
  Settings, 
  Cpu, 
  Layout, 
  FileCode, 
  GitBranch, 
  Layers
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: Code2,
    color: 'text-blue-500',
    skills: ['C++', 'JavaScript', 'Python', 'Dart']
  },
  {
    title: 'Frontend',
    icon: Layout,
    color: 'text-cyan-500',
    skills: ['Flutter', 'React', 'HTML', 'CSS', 'Tailwind CSS']
  },
  {
    title: 'Backend',
    icon: Server,
    color: 'text-purple-500',
    skills: ['Node.js', 'Express', 'APIs']
  },
  {
    title: 'Tools & Technologies',
    icon: Settings,
    color: 'text-teal-500',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma']
  },
  {
    title: 'WordPress & CMS',
    icon: Layers,
    color: 'text-amber-500',
    skills: ['Theme Customization', 'Elementor / Divi', 'WooCommerce', 'SEO Optimization', 'Speed Optimization']
  },
  {
    title: 'Core Concepts',
    icon: Cpu,
    color: 'text-rose-500',
    skills: ['OOP', 'Data Structures', 'Algorithms', 'Problem Solving']
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-left mb-12">
          <h3 className="text-zinc-400 font-bold uppercase tracking-widest text-[10px] mb-2">Technical Arsenal</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bento-card relative overflow-hidden"
            >
              <div className="absolute -top-4 -right-4 p-6 opacity-5">
                <category.icon size={120} />
              </div>

              <h3 className="text-zinc-500 font-bold uppercase tracking-widest text-[10px] mb-6">{category.title}</h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="tag hover:border-primary/50 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LayeredIcon({ Icon }: { Icon: any }) {
  return (
    <div className="relative">
      <Icon size={14} className="relative z-10" />
      <div className="absolute inset-0 bg-primary/20 blur-[4px]" />
    </div>
  );
}
