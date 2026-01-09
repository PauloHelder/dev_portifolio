
import React from 'react';
import { Mail, Github, Linkedin, Phone, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Vamos <span className="text-purple-500">Conversar?</span></h2>
          <p className="text-zinc-400 mb-8 leading-relaxed">
            Seja para digitalizar seu negócio ou automatizar tarefas, estou pronto para ajudar. Entre em contato por qualquer canal.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                <Mail size={20} className="text-zinc-400 group-hover:text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Email</p>
                <p className="text-lg font-medium">paulohelder@email.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                <Phone size={20} className="text-zinc-400 group-hover:text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Telefone / WhatsApp</p>
                <p className="text-lg font-medium">+244 938 381 478</p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-12 border-t border-zinc-800">
            <p className="text-sm text-zinc-500 mb-6">Conecte-se comigo</p>
            <div className="flex gap-4">
              <a href="https://github.com/PauloHelder" target="_blank" rel="noopener" className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:text-purple-400 hover:border-purple-500 transition-all">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/paulo-fernandes-b6866a73" target="_blank" rel="noopener" className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:text-purple-400 hover:border-purple-500 transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 p-8 rounded-3xl">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase">Seu Nome</label>
                <input type="text" placeholder="Nome Completo" className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-all text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase">Seu Email</label>
                <input type="email" placeholder="email@exemplo.com" className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-all text-sm" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase">Assunto</label>
              <input type="text" placeholder="Consultoria ou Projeto" className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-all text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase">Mensagem</label>
              <textarea rows={4} placeholder="Como posso ajudar seu negócio hoje?" className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-all text-sm resize-none"></textarea>
            </div>
            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-purple-900/20">
              Enviar Mensagem <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
