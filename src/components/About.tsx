import { GraduationCap, MapPin, Github, Linkedin } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

const skills = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Git'];

export default function About({ darkMode }: AboutProps) {
  return (
    <section id="sobre" className={`min-h-screen flex items-center pt-20 pb-16 px-6 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-center md:items-start gap-6">
            <div className="relative">
              <div className="w-48 h-48 rounded-full overflow-hidden ring-4 ring-red-700 ring-offset-4 ring-offset-transparent shadow-2xl">
                <img
                  src="/perfil.jpg"
                  alt="Foto de Evanildo G Sousa"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span className="absolute -bottom-2 -right-2 bg-red-700 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                Dev
              </span>
            </div>

            <div className="flex gap-3">
              <a
                href="https://github.com/evanildogsousa"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2.5 rounded-full border transition-all hover:bg-red-700 hover:text-white hover:border-red-700 ${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-600'}`}
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className={`p-2.5 rounded-full border transition-all hover:bg-red-700 hover:text-white hover:border-red-700 ${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-600'}`}
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div className="text-center md:text-left">
            <p className="text-red-700 font-semibold text-sm uppercase tracking-widest mb-2">Olá, me chamo</p>
            <h1 className={`text-4xl md:text-5xl font-extrabold mb-4 leading-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Evanildo G Sousa
            </h1>

            <div className={`flex flex-wrap justify-center md:justify-start gap-4 mb-6 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              <span className="flex items-center gap-1.5">
                <GraduationCap size={16} className="text-red-700" />
                Sistemas para Internet
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={16} className="text-red-700" />
               Piauí - Brasil
              </span>
            </div>

            <p className={`text-base leading-relaxed mb-8 max-w-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Sou aluno do curso de <strong className="text-red-700">Sistemas para Internet</strong>, fascinado por desenvolvimento web. Esperançoso em aprender e crescer na área, estou sempre buscando novos desafios e oportunidades para aprimorar minhas habilidades e criar soluções tecnológicas.
            </p>

            <div>
              <p className={`text-sm font-semibold uppercase tracking-wider mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Tecnologias</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium border ${darkMode ? 'bg-gray-800 border-gray-700 text-gray-200' : 'bg-white border-gray-200 text-gray-700'} hover:border-red-700 hover:text-red-700 transition-colors`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-8 px-6 py-3 bg-red-700 text-white font-semibold rounded-lg hover:bg-red-800 transition-colors shadow-md hover:shadow-lg"
            >
              Ver Projetos
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
