
import type Vacancy from "../../model/modelVacancy";
import { UIHelper } from '../uiHelper';
import type { NavCallbacks } from '../types';

export function renderCandidateProfile(appElement: HTMLElement, uiHelper: UIHelper, vacancies: Vacancy[], callbacks: NavCallbacks): void {
    appElement.innerHTML = '';
    const nav = uiHelper.createNavbar(callbacks);
    const container = document.createElement('div');
    container.className = 'container';

    const title = uiHelper.createTitle('Vagas Disponíveis');
    container.appendChild(title);

    if (vacancies.length > 0) {
        const vacanciesList = document.createElement('div');
        vacanciesList.className = 'vacancies-list';
        vacancies.forEach(vacancy => {
            const vacancyCard = document.createElement('div');
            vacancyCard.className = 'cta-card';

            const vacancyTitle = document.createElement('h3');
            vacancyTitle.textContent = vacancy.title;

            const companyName = document.createElement('p');
            companyName.innerHTML = `<i class="fas fa-building"></i> <strong>Empresa anônima</strong>`;

            const location = document.createElement('p');
            location.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${vacancy.location}`;

            const description = document.createElement('p');
            description.textContent = vacancy.description;

            const skills = document.createElement('p');
            skills.innerHTML = `<i class="fas fa-cogs"></i> Requisitos: ${vacancy.requiredSkills.join(', ')}`;

            const applyButton = uiHelper.createButton('Candidatar-se', () => {
                alert(`Candidatura para "${vacancy.title}" realizada com sucesso! (Funcionalidade de back-end a ser implementada)`);
            }, 'btn-primary');
            applyButton.style.marginTop = '1rem';

            vacancyCard.append(vacancyTitle, companyName, location, description, skills, applyButton);
            vacanciesList.appendChild(vacancyCard);
        });
        container.appendChild(vacanciesList);
    } else {
        container.innerHTML += '<p>Nenhuma vaga disponível no momento.</p>';
    }

    appElement.append(nav, container);
}
