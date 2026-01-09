
import React from 'react';
import { ExternalLink, Github, Database, Building2, Church } from 'lucide-react';

const projects = [
  {
    title: "Sistema de Gestão de Igrejas (SaaS)",
    description: "Plataforma completa para gestão de células, membros, presença e finanças. Foco em controle descentralizado.",
    tech: ["Nextjs", "Supabase", "PostgreSQL", "SaaS"],
    icon: Church,
    image: "/images/tronus01.png",
    link: "https://tronus.life",
  },
  {
    title: "Gestão Empresarial Local",
    description: "Solução desktop/web para pequenas empresas. Controle de vendas, estoque e relatórios automatizados.",
    tech: ["Python", "Flet", "SQLite", "Dashboards"],
    icon: Building2,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Automação Administrativa",
    description: "Ecossistema de scripts para automatizar tarefas repetitivas integrando Python com Excel e APIs REST.",
    tech: ["Python", "Excel", "REST APIs", "Automation"],
    icon: Database,
    image: "https://images.unsplash.com/photo-1518186239767-28a1c9f5686d?auto=format&fit=crop&q=80&w=600",
  }
];

const Projects: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Projetos em <span className="text-purple-500">Destaque</span></h2>
          <p className="text-zinc-400 max-w-xl">
            Soluções reais que geram valor para instituições e empresas de diversos setores.
          </p>
        </div>
        <a href="https://github.com/PauloHelder" target="_blank" rel="noopener" className="text-purple-400 hover:text-purple-300 font-bold flex items-center gap-2 transition-colors">
          Ver GitHub <Github size={18} />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <div key={idx} className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all">
            <div className="relative aspect-video overflow-hidden bg-zinc-800">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center">
                <project.icon size={48} className="text-purple-500 group-hover:scale-125 transition-transform" />
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map(t => (
                  <span key={t} className="text-[10px] font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded">
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">{project.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 font-semibold text-sm transition-colors"
                >
                  Visitar Site <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
