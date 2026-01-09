
import React from 'react';
import { Terminal } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-zinc-800 py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-purple-600 rounded-lg">
            <Terminal size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tighter">DEV<span className="text-purple-500">PORTFOLIO</span></span>
        </div>

        <p className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} - Desenvolvido com Next.js, Tailwind e Paixão.
        </p>

        <div className="flex gap-8 text-xs font-bold text-zinc-500 uppercase tracking-widest">
          <a href="#home" className="hover:text-purple-500 transition-colors">Home</a>
          <a href="#projects" className="hover:text-purple-500 transition-colors">Projects</a>
          <a href="#skills" className="hover:text-purple-500 transition-colors">Stack</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
