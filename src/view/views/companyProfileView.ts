
import type Candidate from "../../model/modelCadidate";
import { Chart, BarController, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';
import type { NavCallbacks } from '../types';
import type { UIHelper } from "../uiHelper";

Chart.register(BarController, CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export function renderCompanyProfile(appElement: HTMLElement, uiHelper: UIHelper, candidates: Candidate[], callbacks: NavCallbacks, onDelete: (candidateId: string) => void): void {
    appElement.innerHTML = '';
    const nav = uiHelper.createNavbar(callbacks);
    const container = document.createElement('div');
    container.className = 'container';

    const candidatesTitle = uiHelper.createTitle('Candidatos Disponíveis');
    container.appendChild(candidatesTitle);

    if (candidates.length > 0) {
        const table = uiHelper.createCandidatesTable(candidates, onDelete);
        container.appendChild(table);
    } else {
        container.innerHTML += '<p>Nenhum candidato cadastrado no momento.</p>';
    }

    const chartTitle = uiHelper.createTitle('Candidatos por Competência');
    const canvas = document.createElement('canvas');
    canvas.id = 'skills-chart';
    container.append(chartTitle, canvas);
    renderSkillsChart(candidates, canvas);

    appElement.append(nav, container);
}

function renderSkillsChart(candidates: Candidate[], canvas: HTMLCanvasElement): void {
    const skillsCount: { [key: string]: number } = {};
    candidates.forEach(c => c.skills.forEach(s => { 
        skillsCount[s.name] = (skillsCount[s.name] || 0) + 1; 
    }));
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    new Chart(ctx, { type: 'bar', data: { labels: Object.keys(skillsCount), datasets: [{ label: '# de Candidatos por Skill', data: Object.values(skillsCount), backgroundColor: 'rgba(90, 103, 216, 0.6)', borderColor: 'rgba(90, 103, 216, 1)', borderWidth: 1 }] }, options: { scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } } });
}
