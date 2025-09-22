import type Skill from './modelSkill';

export default interface Candidate {
    id: string;
    name: string;
    email: string;
    description: string;
    skills: Skill[];
    education: string;
    experience: string;
    cep: string;
    age: number;
}
