import { useState } from 'react';
import { Send, Mail, CheckCircle } from 'lucide-react';

interface ContactProps {
  darkMode: boolean;
}

export default function Contact({ darkMode }: ContactProps) {
  const [form, setForm] = useState({ nome: '', email: '', mensagem: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nome || !form.email || !form.mensagem) {
      setError('Por favor, preencha todos os campos antes de enviar.');
      return;
    }
    setSubmitted(true);
    setForm({ nome: '', email: '', mensagem: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const inputClass = `w-full px-4 py-3 rounded-lg border text-sm outline-none transition-all focus:ring-2 focus:ring-red-700 focus:border-red-700 ${
    darkMode
      ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500'
      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'
  }`;

  return (
    <section id="contato" className={`py-20 px-6 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-red-700 font-semibold text-sm uppercase tracking-widest mb-2">Vamos conversar</p>
          <h2 className={`text-3xl md:text-4xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Contato
          </h2>
          <div className="mt-4 w-16 h-1 bg-red-700 mx-auto rounded-full" />
          <p className={`mt-4 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Tem um projeto em mente ou quer trocar uma ideia? Me mande uma mensagem!
          </p>
        </div>

        <div className={`rounded-2xl p-8 shadow-xl border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-700 rounded-lg">
              <Mail size={20} className="text-white" />
            </div>
            <span className={`font-medium text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Envie uma mensagem diretamente
            </span>
          </div>

          {submitted && (
            <div className="mb-5 flex items-center gap-2 px-4 py-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-medium">
              <CheckCircle size={16} />
              Mensagem enviada com sucesso! Obrigado, {form.nome || 'visitante'}.
            </div>
          )}

          {error && (
            <div className="mb-5 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Nome
              </label>
              <input
                type="text"
                name="nome"
                value={form.nome}
                onChange={handleChange}
                placeholder="Seu nome completo"
                className={inputClass}
              />
            </div>

            <div>
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                E-mail
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="seu@email.com"
                className={inputClass}
              />
            </div>

            <div>
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Mensagem
              </label>
              <textarea
                name="mensagem"
                value={form.mensagem}
                onChange={handleChange}
                placeholder="Escreva sua mensagem aqui..."
                rows={5}
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-red-700 hover:bg-red-800 text-white font-semibold rounded-lg transition-all hover:shadow-lg active:scale-95"
            >
              <Send size={16} />
              Enviar Mensagem
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
