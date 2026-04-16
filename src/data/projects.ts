export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "OdontoClin",
    description: "Sistema de agendamento de consultas odontológicas online. Permite que usuários marquem horários de forma prática e rápida, com interface intuitiva e responsiva.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/evanildogsousa",
  },
  {
    id: 2,
    title: "Portfólio Pessoal",
    description: "Portfólio profissional desenvolvido com React e TypeScript, apresentando projetos, habilidades e informações de contato de forma elegante e moderna.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    link: "https://github.com/evanildogsousa",
  },
  {
    id: 3,
    title: "Calculadora",
    description: "Calculadora interativa com operações básicas e avançadas constrida com interface limpa e intuitiva.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/evanildogsousa",
  },
];
