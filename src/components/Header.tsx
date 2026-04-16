import { Moon, Sun, Code2 } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  onToggleDark: () => void;
}

export default function Header({ darkMode, onToggleDark }: HeaderProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-b shadow-sm`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Code2 size={24} className="text-red-700" />
          <span className={`font-bold text-lg tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Evanildo Sousa<span className="text-red-700">.</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {['sobre', 'projetos', 'contato'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className={`capitalize font-medium text-sm transition-colors hover:text-red-700 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={onToggleDark}
            className={`p-2 rounded-full transition-colors ${darkMode ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            aria-label="Alternar tema"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <nav className="md:hidden flex items-center gap-5 text-sm">
          {['sobre', 'projetos', 'contato'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className={`capitalize font-medium transition-colors hover:text-red-700 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
            >
              {item}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
