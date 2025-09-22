import type Candidate from '../model/modelCadidate';
import type Company from '../model/modelCompany';
import type Vacancy from '../model/modelVacancy';
import type Skill from '../model/modelSkill';

export const mockSkills: Skill[] = [
  { id: '1', name: 'JavaScript', level: 'Avançado' },
  { id: '2', name: 'Python', level: 'Intermediário' },
  { id: '3', name: 'Java', level: 'Avançado' },
  { id: '4', name: 'React', level: 'Avançado' },
  { id: '5', name: 'Node.js', level: 'Intermediário' },
  { id: '6', name: 'TypeScript', level: 'Intermediário' },
  { id: '7', name: 'Angular', level: 'Iniciante' },
  { id: '8', name: 'Vue.js', level: 'Intermediário' },
  { id: '9', name: 'C#', level: 'Avançado' },
  { id: '10', name: 'PHP', level: 'Intermediário' },
];

export const mockCandidates: Candidate[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao@email.com',
    description: 'Desenvolvedor Full Stack com 5 anos de experiência',
    skills: [
      { id: '1', name: 'JavaScript', level: 'Avançado' },
      { id: '4', name: 'React', level: 'Avançado' },
      { id: '5', name: 'Node.js', level: 'Intermediário' },
    ],
    education: 'Bacharel em Ciência da Computação - UFMG',
    experience: '5 anos como desenvolvedor full stack',
    cep: '30000-000',
    age: 28,
  },
  {
    id: '2',
    name: 'Maria Santos',
    email: 'maria@email.com',
    description: 'Especialista em Python e Machine Learning',
    skills: [
      { id: '2', name: 'Python', level: 'Especialista' },
      { id: '3', name: 'Java', level: 'Intermediário' },
    ],
    education: 'Mestrado em Inteligência Artificial - USP',
    experience: '7 anos em ciência de dados',
    cep: '01000-000',
    age: 32,
  },
  {
    id: '3',
    name: 'Pedro Oliveira',
    email: 'pedro@email.com',
    description: 'Desenvolvedor Frontend especializado em React',
    skills: [
      { id: '1', name: 'JavaScript', level: 'Avançado' },
      { id: '4', name: 'React', level: 'Especialista' },
      { id: '6', name: 'TypeScript', level: 'Avançado' },
    ],
    education: 'Tecnólogo em Sistemas para Internet - CEFET',
    experience: '4 anos em desenvolvimento frontend',
    cep: '80000-000',
    age: 26,
  },
  {
    id: '4',
    name: 'Ana Costa',
    email: 'ana@email.com',
    description: 'Desenvolvedora Backend com expertise em C#',
    skills: [
      { id: '9', name: 'C#', level: 'Especialista' },
      { id: '3', name: 'Java', level: 'Avançado' },
    ],
    education: 'Bacharel em Engenharia de Software - PUC',
    experience: '6 anos em desenvolvimento backend',
    cep: '70000-000',
    age: 29,
  },
  {
    id: '5',
    name: 'Carlos Lima',
    email: 'carlos@email.com',
    description: 'Desenvolvedor Full Stack com foco em Vue.js',
    skills: [
      { id: '1', name: 'JavaScript', level: 'Avançado' },
      { id: '8', name: 'Vue.js', level: 'Avançado' },
      { id: '10', name: 'PHP', level: 'Intermediário' },
    ],
    education: 'Bacharel em Sistemas de Informação - UNIFEI',
    experience: '3 anos como full stack',
    cep: '37000-000',
    age: 25,
  },
];

export const mockCompanies: Company[] = [
  {
    id: '1',
    name: 'TechCorp',
    email: 'contato@techcorp.com',
    description: 'Empresa de tecnologia focada em soluções inovadoras',
    cnpj: '12.345.678/0001-90',
    country: 'Brasil',
    cep: '30000-001',
  },
  {
    id: '2',
    name: 'DataSoft',
    email: 'rh@datasoft.com',
    description: 'Especializada em análise de dados e BI',
    cnpj: '98.765.432/0001-10',
    country: 'Brasil',
    cep: '01000-001',
  },
  {
    id: '3',
    name: 'WebSolutions',
    email: 'jobs@websolutions.com',
    description: 'Desenvolvimento de aplicações web e mobile',
    cnpj: '11.222.333/0001-44',
    country: 'Brasil',
    cep: '80000-001',
  },
];

export const mockVacancies: Vacancy[] = [
  {
    id: '1',
    title: 'Desenvolvedor React Senior',
    description: 'Buscamos desenvolvedor React com experiência em projetos complexos',
    company: 'TechCorp',
    companyId: '1',
    requiredSkills: ['React', 'JavaScript', 'TypeScript'],
    location: 'Belo Horizonte - MG',
  },
  {
    id: '2',
    title: 'Cientista de Dados',
    description: 'Vaga para cientista de dados com conhecimento em Python e ML',
    company: 'DataSoft',
    companyId: '2',
    requiredSkills: ['Python', 'Machine Learning', 'SQL'],
    location: 'São Paulo - SP',
  },
  {
    id: '3',
    title: 'Desenvolvedor Full Stack',
    description: 'Desenvolvedor full stack para projetos web',
    company: 'WebSolutions',
    companyId: '3',
    requiredSkills: ['JavaScript', 'Node.js', 'React'],
    location: 'Curitiba - PR',
  },
  {
    id: '4',
    title: 'Desenvolvedor Backend C#',
    description: 'Desenvolvedor backend com experiência em .NET',
    company: 'TechCorp',
    companyId: '1',
    requiredSkills: ['C#', '.NET', 'SQL Server'],
    location: 'Belo Horizonte - MG',
  },
];
