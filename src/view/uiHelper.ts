
import type Candidate from '../model/modelCadidate';

export class UIHelper {

    public createButton(text: string, onClick: (() => void) | undefined, className: string = 'btn-primary'): HTMLButtonElement {
        const button = document.createElement('button');
        button.textContent = text;
        button.className = className;
        if (onClick) button.addEventListener('click', onClick);
        return button;
    }

    public createInput(type: string, id: string, placeholder: string): HTMLInputElement {
        const input = document.createElement('input');
        input.type = type;
        input.id = id;
        input.placeholder = placeholder;
        input.required = true;
        return input;
    }
    
    public createTitle(text: string): HTMLHeadingElement {
        const h2 = document.createElement('h2');
        h2.textContent = text;
        return h2;
    }

    public showError(input: HTMLInputElement, message: string) {
        const error = document.createElement('div');
        error.className = 'error-message';
        error.textContent = message;
        input.parentNode?.insertBefore(error, input.nextSibling);
        input.classList.add('is-invalid');
    }

    public clearErrors() {
        const errors = document.querySelectorAll('.error-message');
        errors.forEach(error => error.remove());
        const invalids = document.querySelectorAll('.is-invalid');
        invalids.forEach(invalid => invalid.classList.remove('is-invalid'));
    }

    public createNavbar(callbacks: any): HTMLElement {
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

    public createHeroSection(): HTMLElement {
        const hero = document.createElement('section');
        hero.className = 'hero';
        hero.innerHTML = `<h1>Bem-vindo ao Linketinder</h1><p>A plataforma que conecta candidatos e empresas de forma inteligente. Encontre a oportunidade perfeita ou o talento ideal para sua empresa.</p>`;
        return hero;
    }

    public createStatsContainer(stats: { candidates: number; companies: number; vacancies: number }): HTMLElement {
        const container = document.createElement('section');
        container.className = 'stats-container';
        container.innerHTML = `
            <div class="stat-card"><i class="fas fa-users"></i><h3>${stats.candidates}</h3><p>Candidatos Cadastrados</p></div>
            <div class="stat-card"><i class="fas fa-building"></i><h3>${stats.companies}</h3><p>Empresas Parceiras</p></div>
            <div class="stat-card"><i class="fas fa-briefcase"></i><h3>${stats.vacancies}</h3><p>Vagas Disponíveis</p></div>
        `;
        return container;
    }

    public createCtaContainer(callbacks: any): HTMLElement {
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

    public createFeaturesSection(): HTMLElement {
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

    public createCandidatesTable(candidates: Candidate[], onDelete: (id: string) => void): HTMLTableElement {
        const table = document.createElement('table');
        table.innerHTML = `<thead><tr><th>ID</th><th>Nome</th><th>Email</th><th>Skills</th><th>Ações</th></tr></thead>`;
        const tbody = document.createElement('tbody');
        candidates.forEach(c => {
            const tr = document.createElement('tr');
            const skillsString = c.skills.map(s => s.name).join(', ');
            tr.innerHTML = `<td>${c.id}</td><td>Candidato anônimo</td><td>${c.email}</td><td>${skillsString}</td>`;
            const actionTd = document.createElement('td');
            const deleteBtn = this.createButton('Excluir', () => onDelete(c.id), 'btn-secondary');
            actionTd.appendChild(deleteBtn);
            tr.appendChild(actionTd);
            tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        return table;
    }
}
