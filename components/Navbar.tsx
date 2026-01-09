
import React from 'react';
import { Terminal } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const navItems = [
    { name: 'Início', id: 'home' },
    { name: 'Habilidades', id: 'skills' },
    { name: 'Projetos', id: 'projects' },
    { name: 'IA Agent', id: 'ai-agent' },
    { name: 'Contato', id: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="p-2 bg-purple-600 rounded-lg group-hover:rotate-12 transition-transform">
            <Terminal size={24} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tighter">DEV<span className="text-purple-500">PORTFOLIO</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`text-sm font-medium transition-colors hover:text-purple-400 ${activeSection === item.id ? 'text-purple-500' : 'text-zinc-400'
                }`}
            >
              {item.name}
            </a>
          ))}
        </div>

        <a href="https://wa.me/244973967181" target="_blank" rel="noopener noreferrer" className="button  bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(168,85,247,0.4)]">
          Vamos Conversar
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
