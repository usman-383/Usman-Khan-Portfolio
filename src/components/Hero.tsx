import { motion } from 'motion/react';
import { ArrowRight, Download, Eye, Layout } from 'lucide-react';
import { useState, useEffect } from 'react';

const taglines = [
  "Building scalable apps with Flutter",
  "Crafting clean JavaScript & Node.js",
  "Solving problems with efficient code"
];

export default function Hero() {
  const [text, setText] = useState('');
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const fullText = taglines[taglineIndex];
      
      if (isDeleting) {
        setText(fullText.substring(0, text.length - 1));
        setTypingSpeed(50);
      } else {
        setText(fullText.substring(0, text.length + 1));
        setTypingSpeed(100);
      }

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setTaglineIndex((prev) => (prev + 1) % taglines.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, taglineIndex, typingSpeed]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-[30%] -right-[10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] -z-10 animate-pulse" />
      <div className="absolute bottom-[20%] -left-[10%] w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[140px] -z-10" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-16 h-16 rounded-full border-2 border-primary p-1 overflow-hidden shrink-0">
                <img 
                  src="/profile.jpeg" 
                  alt="Usman Khan Profile" 
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (!target.src.includes('picsum')) {
                      target.src = "https://picsum.photos/seed/usman-khan/200/200";
                    }
                  }}
                />
              </div>
              <div>
                <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-tighter leading-none">
                  Usman Khan
                </h1>
                <p className="text-primary font-medium text-lg mt-1 tracking-tight">Software Developer</p>
              </div>
            </div>
            
            <div className="h-20 flex items-start">
               <p className="text-zinc-400 text-lg md:text-xl max-w-lg leading-relaxed font-medium">
                  Building scalable apps with <span className="text-secondary">Flutter</span>, <span className="text-accent">JavaScript</span>, and <span className="text-primary">Node.js</span>. {text}
                  <span className="inline-block w-0.5 h-5 bg-primary ml-1 animate-pulse" />
               </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="px-6 py-3 bg-white text-zinc-950 rounded-lg font-bold text-sm hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-zinc-800 text-white rounded-lg font-bold text-sm hover:bg-zinc-900 transition-all hover:scale-105 active:scale-95"
            >
              Contact Me
            </a>
            <a
               href="/resume.pdf"
               download
               className="px-6 py-3 bg-primary/10 text-primary hover:bg-primary hover:text-zinc-950 border border-primary/30 rounded-lg font-bold text-sm transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg shadow-primary/5 group"
            >
              <Download size={16} className="group-hover:translate-y-0.5 transition-transform" />
              <span>Download Resume</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5 hidden lg:block"
        >
          <div className="bento-card aspect-square flex flex-col justify-center relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Layout size={180} className="text-primary" />
             </div>
             
             <div className="space-y-6 relative z-10">
                <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-2">
                   <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/50" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                      <div className="w-3 h-3 rounded-full bg-green-500/50" />
                   </div>
                   <p className="font-mono text-xs text-primary">const dev = {"{"}</p>
                   <p className="font-mono text-xs text-zinc-400 ml-4">name: "Usman Khan",</p>
                   <p className="font-mono text-xs text-zinc-400 ml-4">focus: ["Performance", "Clean Code"],</p>
                   <p className="font-mono text-xs text-zinc-400 ml-4">availability: true</p>
                   <p className="font-mono text-xs text-primary">{"}"};</p>
                </div>
                
                <div className="flex items-center gap-2 text-zinc-500 text-xs font-mono">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Currently building high-performance UIs
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
