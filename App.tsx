
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import AIChat from './components/AIChat';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Quote } from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'skills', 'projects', 'ai-agent', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white">
      <Navbar activeSection={activeSection} />
      
      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="skills" className="py-20 px-4 md:px-8 bg-zinc-950">
          <Skills />
        </section>

        <section id="projects" className="py-20 px-4 md:px-8">
          <Projects />
        </section>

        {/* Testimonial Section */}
        <section className="py-20 bg-zinc-900/30">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <Quote className="mx-auto mb-8 text-purple-500 opacity-50" size={48} />
            <p className="text-2xl md:text-3xl font-medium italic mb-8 text-zinc-300">
              “O Paulo criou um sistema que facilitou o controle da nossa igreja. Tudo ficou mais organizado e fácil de acompanhar.”
            </p>
            <div>
              <p className="text-xl font-bold">Pastora Ruth Vanda</p>
              <p className="text-purple-400">Luanda, Angola</p>
            </div>
          </div>
        </section>

        <section id="ai-agent" className="py-20 px-4 md:px-8 bg-zinc-950">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12 text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-fuchsia-300">
                Fale com meu Agente
              </h2>
              <p className="text-zinc-400 text-lg">
                Tire dúvidas sobre minha experiência em gestão, Python ou disponibilidade para projetos.
              </p>
            </div>
            <AIChat />
          </div>
        </section>

        <section id="contact" className="py-20 px-4 md:px-8">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
