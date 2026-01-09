
import React from 'react';
import { Code, Server, LineChart, Globe } from 'lucide-react';

const SkillCard = ({ title, icon: Icon, skills }: { title: string, icon: any, skills: string[] }) => (
  <div className="bg-black border border-zinc-800 p-8 rounded-2xl hover:border-purple-500/50 transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.1)] group">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-zinc-900 group-hover:bg-purple-600 transition-colors`}>
      <Icon size={24} className="text-white" />
    </div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span key={skill} className="px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-medium rounded-full">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const Skills: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Competências <span className="text-purple-500">Principais</span></h2>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Uma combinação estratégica de programação robusta e inteligência de gestão para transformar negócios.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SkillCard 
          title="Programação Python" 
          icon={Code} 
          skills={["Python", "Django", "Flet UI", "REST API", "PHP", "Laravel"]} 
        />
        <SkillCard 
          title="Gestão & Processos" 
          icon={LineChart} 
          skills={["Planeamento", "Controle de Processos", "Digitalização", "Consultoria"]} 
        />
        <SkillCard 
          title="Banco de Dados" 
          icon={Server} 
          skills={["PostgreSQL", "SQLite", "MySQL"]} 
        />
        <SkillCard 
          title="Implantação & Cloud" 
          icon={Globe} 
          skills={["Render", "Railway", "GitHub Actions", "Docker"]} 
        />
      </div>
    </div>
  );
};

export default Skills;
