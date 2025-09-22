import type Candidate from "../model/modelCadidate";
import type Company from "../model/modelCompany";
import type Vacancy from "../model/modelVacancy";
import { mockCandidates, mockCompanies, mockVacancies } from "../data/mockData";

export default class StateManager {
    private candidates: Candidate[] = [];
    private companies: Company[] = [];
    private vacancies: Vacancy[] = [];

    constructor() {
        this.candidates = [...mockCandidates];
        this.companies = [...mockCompanies];
        this.vacancies = [...mockVacancies];
    }

    private _generateNextId(collection: Array<{id: string}>): string {
        const maxId = collection.reduce((max, item) => {
            const currentId = parseInt(item.id, 10);
            return currentId > max ? currentId : max;
        }, 0);
        return (maxId + 1).toString();
    }

    // Métodos para obter os dados (Getters)
    public getCandidates = (): Candidate[] => this.candidates;
    public getCompanies = (): Company[] => this.companies;
    public getVacancies = (): Vacancy[] => this.vacancies;
    public getCompanyById = (id: string): Company | undefined => this.companies.find(c => c.id === id);


    public createCandidate(name: string, email: string, skills: string[], education: string): void {
        const newCandidate: Candidate = {
            id: this._generateNextId(this.candidates),
            name,
            email,
            skills: skills.map((skillName, index) => ({ 
                id: `new-skill-${index}`,
                name: skillName,
                level: 'Não informado'
            })),
            education,
            description: 'Descrição não fornecida',
            experience: 'Experiência não fornecida',
            cep: '00000-000',
            age: 0,
        };
        this.candidates.push(newCandidate);
    }

    public createCompany(name: string, email: string, address: string): void {
        const newCompany: Company = {
            id: this._generateNextId(this.companies),
            name,
            email,
            cep: address,
            description: 'Descrição não fornecida',
            cnpj: '00.000.000/0000-00',
            country: 'Brasil',
        };
        this.companies.push(newCompany);
    }

    public deleteCandidate(candidateId: string): void {
        this.candidates = this.candidates.filter(c => c.id !== candidateId);
    }
}