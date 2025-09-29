
import type Candidate from "../model/modelCadidate";
import type Vacancy from "../model/modelVacancy";
import { Chart, BarController, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';
import { validateName, validateEmail, validateCpf, validatePhone, validateLinkedin, validateCnpj, validateCep } from '../utils/validators';

interface NavCallbacks {
    onHome?: () => void;
    onCandidateLogin?: () => void;
    onCompanyLogin?: () => void;
    onCandidateSignup?: () => void;
    onCompanySignup?: () => void;
    onBack?: () => void;
}

Chart.register(BarController, CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default class UIManager {
    private appElement: HTMLElement;

    constructor(appElement: HTMLElement) {
        this.appElement = appElement;
    }

    private clearView(): void {
        this.appElement.innerHTML = '';
    }

    public renderInitialView(
        stats: { candidates: number; companies: number; vacancies: number },
        callbacks: NavCallbacks
    ): void {
        this.clearView();
        const mainContainer = document.createElement('div');
        const navbar = this.createNavbar(callbacks);
        const hero = this.createHeroSection();
        const statsContainer = this.createStatsContainer(stats);
        const ctaContainer = this.createCtaContainer(callbacks);
        const features = this.createFeaturesSection();

        mainContainer.className = 'container';
        mainContainer.append(hero, statsContainer, ctaContainer, features);
        this.appElement.append(navbar, mainContainer);
    }

    public renderCandidateRegistration(onSubmit: (data: any) => void, callbacks: NavCallbacks): void {
        this.clearView();
        const nav = this.createNavbar(callbacks);
        const formContainer = document.createElement('div');
        formContainer.className = 'container';
        
        const form = document.createElement('form');
        const title = this.createTitle('Cadastro de Candidato');
        
        const nameInput = this.createInput('text', 'candidate-name', 'Nome Completo');
        const emailInput = this.createInput('email', 'candidate-email', 'Seu melhor Email');
        const cpfInput = this.createInput('text', 'candidate-cpf', 'CPF (xxx.xxx.xxx-xx)');
        const phoneInput = this.createInput('text', 'candidate-phone', 'Telefone ((xx) xxxxx-xxxx)');
        const linkedinInput = this.createInput('text', 'candidate-linkedin', 'Link do LinkedIn');
        const skillsInput = this.createInput('text', 'candidate-skills', 'Skills (separadas por vírgula)');
        const educationInput = this.createInput('text', 'candidate-education', 'Sua Formação');
        const submitButton = this.createButton('Cadastrar', () => {}, 'btn-primary');
        submitButton.type = 'submit';
        
        form.append(title, nameInput, emailInput, cpfInput, phoneInput, linkedinInput, skillsInput, educationInput, submitButton);
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.clearErrors();

            const name = nameInput.value;
            const email = emailInput.value;
            const cpf = cpfInput.value;
            const phone = phoneInput.value;
            const linkedin = linkedinInput.value;

            let valid = true;

            if (!validateName(name)) {
                this.showError(nameInput, 'Nome inválido');
                valid = false;
            }

            if (!validateEmail(email)) {
                this.showError(emailInput, 'Email inválido');
                valid = false;
            }

            if (!validateCpf(cpf)) {
                this.showError(cpfInput, 'CPF inválido');
                valid = false;
            }

            if (!validatePhone(phone)) {
                this.showError(phoneInput, 'Telefone inválido');
                valid = false;
            }

            if (!validateLinkedin(linkedin)) {
                this.showError(linkedinInput, 'Link do LinkedIn inválido');
                valid = false;
            }

            if (valid) {
                onSubmit({
                    name: name,
                    email: email,
                    cpf: cpf,
                    phone: phone,
                    linkedin: linkedin,
                    skills: skillsInput.value.split(',').map(s => s.trim()),
                    education: educationInput.value
                });
            }
        });

        formContainer.appendChild(form);
        this.appElement.append(nav, formContainer);
    }

    public renderCompanyRegistration(onSubmit: (data: any) => void, callbacks: NavCallbacks): void {
        this.clearView();
        const nav = this.createNavbar(callbacks);
        const formContainer = document.createElement('div');
        formContainer.className = 'container';

        const form = document.createElement('form');
        const title = this.createTitle('Cadastro de Empresa');

        const nameInput = this.createInput('text', 'company-name', 'Nome da Empresa');
        const emailInput = this.createInput('email', 'company-email', 'Email de Contato');
        const cnpjInput = this.createInput('text', 'company-cnpj', 'CNPJ (xx.xxx.xxx/xxxx-xx)');
        const cepInput = this.createInput('text', 'company-cep', 'CEP (xxxxx-xxx)');
        const addressInput = this.createInput('text', 'company-address', 'Endereço');
        const submitButton = this.createButton('Cadastrar', () => {}, 'btn-primary');
        submitButton.type = 'submit';

        form.append(title, nameInput, emailInput, cnpjInput, cepInput, addressInput, submitButton);
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.clearErrors();

            const name = nameInput.value;
            const email = emailInput.value;
            const cnpj = cnpjInput.value;
            const cep = cepInput.value;

            let valid = true;

            if (!validateName(name)) {
                this.showError(nameInput, 'Nome inválido');
                valid = false;
            }

            if (!validateEmail(email)) {
                this.showError(emailInput, 'Email inválido');
                valid = false;
            }

            if (!validateCnpj(cnpj)) {
                this.showError(cnpjInput, 'CNPJ inválido');
                valid = false;
            }

            if (!validateCep(cep)) {
                this.showError(cepInput, 'CEP inválido');
                valid = false;
            }

            if (valid) {
                onSubmit({
                    name: name,
                    email: email,
                    cnpj: cnpj,
                    cep: cep,
                    address: addressInput.value
                });
            }
        });

        formContainer.appendChild(form);
        this.appElement.append(nav, formContainer);
    }

    public renderCompanyProfile(candidates: Candidate[], callbacks: NavCallbacks, onDelete: (candidateId: string) => void): void {
        this.clearView();
        const nav = this.createNavbar(callbacks);
        const container = document.createElement('div');
        container.className = 'container';

        const candidatesTitle = this.createTitle('Candidatos Disponíveis');
        container.appendChild(candidatesTitle);

        if (candidates.length > 0) {
            const table = this.createCandidatesTable(candidates, onDelete);
            container.appendChild(table);
        } else {
            container.innerHTML += '<p>Nenhum candidato cadastrado no momento.</p>';
        }

        const chartTitle = this.createTitle('Candidatos por Competência');
        const canvas = document.createElement('canvas');
        canvas.id = 'skills-chart';
        container.append(chartTitle, canvas);
        this.renderSkillsChart(candidates, canvas);

        this.appElement.append(nav, container);
    }

    public renderCandidateProfile(vacancies: Vacancy[], callbacks: NavCallbacks): void {
        this.clearView();
        const nav = this.createNavbar(callbacks);
        const container = document.createElement('div');
        container.className = 'container';
    
        const title = this.createTitle('Vagas Disponíveis');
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
                companyName.innerHTML = `<i class="fas fa-building"></i> <strong>${vacancy.company}</strong>`;
    
                const location = document.createElement('p');
                location.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${vacancy.location}`;
    
                const description = document.createElement('p');
                description.textContent = vacancy.description;
    
                const skills = document.createElement('p');
                skills.innerHTML = `<i class="fas fa-cogs"></i> Requisitos: ${vacancy.requiredSkills.join(', ')}`;
    
                const applyButton = this.createButton('Candidatar-se', () => {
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
    
        this.appElement.append(nav, container);
    }


    private createNavbar(callbacks: NavCallbacks): HTMLElement {
        const nav = document.createElement('nav');
        nav.className = 'navbar';
        nav.innerHTML = `
            <div class="navbar-logo" id="nav-logo">Linketinder</div>
            <div class="navbar-links">
                <a href="#" id="nav-home">Home</a>
                <a href="#" id="nav-candidate-signup">Cadastro Candidato</a>
                <a href="#" id="nav-company-signup">Cadastro Empresa</a>
                <a href="#" id="nav-candidate-profile">Ver Vagas</a>
                <a href="#" id="nav-company-profile">Ver Candidatos</a>
            </div>
        `;
        const addClickListener = (id: string, callback: (() => void) | undefined) => {
            const element = nav.querySelector(id);
            if (element && callback) {
                element.addEventListener('click', (e) => {
                    e.preventDefault();
                    callback();
                });
            }
        };
        
        addClickListener('#nav-logo', callbacks.onHome);
        addClickListener('#nav-home', callbacks.onHome);
        addClickListener('#nav-candidate-signup', callbacks.onCandidateSignup);
        addClickListener('#nav-company-signup', callbacks.onCompanySignup);
        addClickListener('#nav-candidate-profile', callbacks.onCandidateLogin);
        addClickListener('#nav-company-profile', callbacks.onCompanyLogin);
        return nav;
    }

    private createHeroSection(): HTMLElement {
        const hero = document.createElement('section');
        hero.className = 'hero';
        hero.innerHTML = `<h1>Bem-vindo ao Linketinder</h1><p>A plataforma que conecta candidatos e empresas de forma inteligente. Encontre a oportunidade perfeita ou o talento ideal para sua empresa.</p>`;
        return hero;
    }

    private createStatsContainer(stats: { candidates: number; companies: number; vacancies: number }): HTMLElement {
        const container = document.createElement('section');
        container.className = 'stats-container';
        container.innerHTML = `
            <div class="stat-card"><i class="fas fa-users"></i><h3>${stats.candidates}</h3><p>Candidatos Cadastrados</p></div>
            <div class="stat-card"><i class="fas fa-building"></i><h3>${stats.companies}</h3><p>Empresas Parceiras</p></div>
            <div class="stat-card"><i class="fas fa-briefcase"></i><h3>${stats.vacancies}</h3><p>Vagas Disponíveis</p></div>
        `;
        return container;
    }

    private createCtaContainer(callbacks: NavCallbacks): HTMLElement {
        const container = document.createElement('section');
        container.className = 'cta-container';
        
        const candidateCard = document.createElement('div');
        candidateCard.className = 'cta-card';
        candidateCard.innerHTML = `<h2><i class="fas fa-user-tie"></i> Para Candidatos</h2><p>Cadastre-se para encontrar as melhores oportunidades de trabalho e conecte-se com empresas que valorizam suas competências.</p><div class="buttons"></div>`;
        candidateCard.querySelector('.buttons')?.append(
            this.createButton('Cadastrar-se', callbacks.onCandidateSignup, 'btn-primary'),
            this.createButton('Ver Vagas', callbacks.onCandidateLogin, 'btn-secondary')
        );

        const companyCard = document.createElement('div');
        companyCard.className = 'cta-card';
        companyCard.innerHTML = `<h2><i class="fas fa-city"></i> Para Empresas</h2><p>Encontre os melhores talentos para sua empresa. Visualize competências, analise dados e faça contratações inteligentes.</p><div class="buttons"></div>`;
        companyCard.querySelector('.buttons')?.append(
            this.createButton('Cadastrar Empresa', callbacks.onCompanySignup, 'btn-primary'),
            this.createButton('Ver Candidatos', callbacks.onCompanyLogin, 'btn-secondary')
        );

        container.append(candidateCard, companyCard);
        return container;
    }

    private createFeaturesSection(): HTMLElement {
        const features = document.createElement('section');
        features.className = 'features';
        features.innerHTML = `
            <h2>Funcionalidades</h2>
            <div class="features-container">
                <div class="feature"><i class="fas fa-chart-line"></i><h3>Análise de Competências</h3><p>Visualize gráficos detalhados das competências disponíveis no mercado.</p></div>
                <div class="feature"><i class="fas fa-user-secret"></i><h3>Perfis Anônimos</h3><p>Privacidade garantida até o momento do match entre candidato e empresa.</p></div>
                <div class="feature"><i class="fas fa-tasks"></i><h3>Gestão Completa</h3><p>Sistema completo de cadastro, visualização e gerenciamento de dados.</p></div>
            </div>`;
        return features;
    }

    private createCandidatesTable(candidates: Candidate[], onDelete: (id: string) => void): HTMLTableElement {
        const table = document.createElement('table');
        table.innerHTML = `<thead><tr><th>ID</th><th>Nome</th><th>Email</th><th>Skills</th><th>Ações</th></tr></thead>`;
        const tbody = document.createElement('tbody');
        candidates.forEach(c => {
            const tr = document.createElement('tr');
            const skillsString = c.skills.map(s => s.name).join(', ');
            tr.innerHTML = `<td>${c.id}</td><td>${c.name}</td><td>${c.email}</td><td>${skillsString}</td>`;
            const actionTd = document.createElement('td');
            const deleteBtn = this.createButton('Excluir', () => onDelete(c.id), 'btn-secondary');
            actionTd.appendChild(deleteBtn);
            tr.appendChild(actionTd);
            tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        return table;
    }

    private renderSkillsChart(candidates: Candidate[], canvas: HTMLCanvasElement): void {
        const skillsCount: { [key: string]: number } = {};
        candidates.forEach(c => c.skills.forEach(s => { 
            skillsCount[s.name] = (skillsCount[s.name] || 0) + 1; 
        }));
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        new Chart(ctx, { type: 'bar', data: { labels: Object.keys(skillsCount), datasets: [{ label: '# de Candidatos por Skill', data: Object.values(skillsCount), backgroundColor: 'rgba(90, 103, 216, 0.6)', borderColor: 'rgba(90, 103, 216, 1)', borderWidth: 1 }] }, options: { scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } } });
    }

    private createButton(text: string, onClick: (() => void) | undefined, className: string = 'btn-primary'): HTMLButtonElement {
        const button = document.createElement('button');
        button.textContent = text;
        button.className = className;
        if (onClick) button.addEventListener('click', onClick);
        return button;
    }

    private createInput(type: string, id: string, placeholder: string): HTMLInputElement {
        const input = document.createElement('input');
        input.type = type;
        input.id = id;
        input.placeholder = placeholder;
        input.required = true;
        return input;
    }
    
    private createTitle(text: string): HTMLHeadingElement {
        const h2 = document.createElement('h2');
        h2.textContent = text;
        return h2;
    }

    private showError(input: HTMLInputElement, message: string) {
        const error = document.createElement('div');
        error.className = 'error-message';
        error.textContent = message;
        input.parentNode?.insertBefore(error, input.nextSibling);
        input.classList.add('is-invalid');
    }

    private clearErrors() {
        const errors = document.querySelectorAll('.error-message');
        errors.forEach(error => error.remove());
        const invalids = document.querySelectorAll('.is-invalid');
        invalids.forEach(invalid => invalid.classList.remove('is-invalid'));
    }
}
