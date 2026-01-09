
import React from 'react';
import { ArrowRight, Code2, Briefcase, MapPin, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-[150px] animate-pulse delay-700"></div>

      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-widest mb-6">
            <Zap size={14} /> Python Developer & Management Consultant
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6">
            Olá, eu sou <br /><span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-fuchsia-400 to-indigo-400">Paulo Fernandes</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
            Especialista em Python, Django e Flet. Ajudo empresas a digitalizarem processos e aumentarem a eficiência operacional através da tecnologia.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#projects" className="group flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-xl font-bold transition-all hover:translate-y-[-2px] shadow-lg shadow-purple-900/20">
              Ver Portfólio <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="flex items-center justify-center gap-2 border border-zinc-700 hover:border-purple-500/50 hover:bg-purple-500/5 px-8 py-4 rounded-xl font-bold transition-all">
              Solicitar Consultoria
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 text-zinc-500">
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-purple-500" />
              <span className="text-sm font-medium">Angola</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase size={18} className="text-purple-500" />
              <span className="text-sm font-medium">Consultoria em Gestão</span>
            </div>
            <div className="flex items-center gap-2">
              <Code2 size={18} className="text-purple-500" />
              <span className="text-sm font-medium">Python & SaaS</span>
            </div>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="relative w-full aspect-square max-w-[500px] ml-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 to-fuchsia-500 rounded-3xl rotate-6 blur-2xl opacity-20"></div>
            <div className="relative h-full w-full bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 backdrop-blur-sm overflow-hidden flex flex-col items-center justify-center">
              <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-purple-500/30 mb-8 bg-zinc-800">
                <img src="/images/37852449.png" alt="Paulo Fernandes" className="w-full h-full object-contain object-center scale-110" />
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white mb-2">Paulo Fernandes</p>
                <p className="text-purple-400 font-mono text-sm">while business.manual_work: <br /> &nbsp;&nbsp;automate(process)</p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 text-center">
                  <p className="text-xs text-zinc-500 uppercase font-bold">Processos</p>
                  <p className="text-lg font-bold">Digitalizados</p>
                </div>
                <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 text-center">
                  <p className="text-xs text-zinc-500 uppercase font-bold">Foco</p>
                  <p className="text-lg font-bold">Eficiência</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
