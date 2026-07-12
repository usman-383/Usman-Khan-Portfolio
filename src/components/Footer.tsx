import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-6">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors">
            <Github size={18} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors">
            <Linkedin size={18} />
          </a>
          <a href="mailto:kha9.usman@gmail.com" className="text-zinc-500 hover:text-white transition-colors">
            <Mail size={18} />
          </a>
        </div>
        <p className="text-zinc-600 text-[10px] font-bold tracking-[0.2em] uppercase">
          © {currentYear} USMAN KHAN. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
