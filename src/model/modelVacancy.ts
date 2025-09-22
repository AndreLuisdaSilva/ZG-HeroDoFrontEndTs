export default interface Vacancy {
    id: string;
    title: string;
    description: string;
    company: string;
    companyId: string;
    requiredSkills: string[];
    location: string;
}
