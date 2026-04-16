import { Github, Linkedin, Heart } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  return (
    <footer className={`py-10 px-6 border-t ${darkMode ? 'bg-gray-950 border-gray-800' : 'bg-gray-900 border-gray-800'}`}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-400 text-sm flex items-center gap-1.5">
          Feito por{' '}
          <span className="text-white font-semibold">Evanildo G Sousa</span>
        </p>

        <p className="text-gray-500 text-xs">
          &copy; {new Date().getFullYear()} — Todos os direitos reservados
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/evanildogsousa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
