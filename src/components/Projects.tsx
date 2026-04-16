import { ExternalLink, Github, Folder } from 'lucide-react';
import { projects } from '../data/projects';

interface ProjectsProps {
  darkMode: boolean;
}

export default function Projects({ darkMode }: ProjectsProps) {
  return (
    <section id="projetos" className={`py-20 px-6 ${darkMode ? 'bg-gray-950' : 'bg-white'}`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-red-700 font-semibold text-sm uppercase tracking-widest mb-2">O que eu construí</p>
          <h2 className={`text-3xl md:text-4xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Meus Projetos
          </h2>
          <div className="mt-4 w-16 h-1 bg-red-700 mx-auto rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`group flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                darkMode
                  ? 'bg-gray-900 border-gray-800 hover:border-red-800'
                  : 'bg-gray-50 border-gray-200 hover:border-red-300'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <Folder size={28} className="text-red-700" />
                <div className="flex gap-3">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`transition-colors hover:text-red-700 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
                    aria-label="Ver no GitHub"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`transition-colors hover:text-red-700 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
                    aria-label="Abrir projeto"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>

              <h3 className={`text-lg font-bold mb-2 group-hover:text-red-700 transition-colors ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {project.title}
              </h3>

              <p className={`text-sm leading-relaxed flex-1 mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-xs font-mono px-2 py-1 rounded-md ${darkMode ? 'bg-gray-800 text-red-400' : 'bg-red-50 text-red-700'}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://github.com/evanildogsousa"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-red-700 text-red-700 font-semibold hover:bg-red-700 hover:text-white transition-all ${darkMode ? '' : ''}`}
          >
            <Github size={18} />
            Ver mais no GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
