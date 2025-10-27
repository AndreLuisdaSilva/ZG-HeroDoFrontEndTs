import  StateManager  from '../service/stateManager';
import  UIManager from '../view/uiManager';

export default class LinketinderApp {
    private state: StateManager;
    private ui!: UIManager;

    constructor() {
        this.state = new StateManager();
        const appElement = document.getElementById('app');//Ela cria uma instância de UIManager e passa o elemento HTML onde a aplicação será renderizada.
        if (!appElement) {
            console.error("Elemento 'app' não foi encontrado.");
            return;
        }
        this.ui = new UIManager(appElement);
        
        this.bindMethods();
        this.showInitialView();
    }

    private bindMethods(): void {
        this.showInitialView = this.showInitialView.bind(this);
        this.showCandidateProfile = this.showCandidateProfile.bind(this);
        this.showCompanyProfile = this.showCompanyProfile.bind(this);
        this.showCandidateRegistration = this.showCandidateRegistration.bind(this);
        this.showCompanyRegistration = this.showCompanyRegistration.bind(this);
        this.handleDeleteCandidate = this.handleDeleteCandidate.bind(this);
    }


    private getNavCallbacks() {
        return {
            onHome: this.showInitialView,
            onCandidateLogin: this.showCandidateProfile,
            onCompanyLogin: this.showCompanyProfile,
            onCandidateSignup: this.showCandidateRegistration,
            onCompanySignup: this.showCompanyRegistration,
        };
    }

    private showInitialView(): void {
        const stats = {
            candidates: this.state.getCandidates().length,
            companies: this.state.getCompanies().length,
            vacancies: this.state.getVacancies().length,
        };

        this.ui.renderInitialView(stats, this.getNavCallbacks());
    }

    private showCandidateRegistration(): void {
        this.ui.renderCandidateRegistration((data) => {
            this.state.createCandidate(data.name, data.email, data.skills, data.education);
            alert('Candidato cadastrado com sucesso!');
            this.showInitialView();
        }, this.getNavCallbacks());
    }

    private showCompanyRegistration(): void {
        this.ui.renderCompanyRegistration((data) => {
            this.state.createCompany(data.name, data.email, data.address);
            alert('Empresa cadastrada com sucesso!');
            this.showInitialView();
        }, this.getNavCallbacks());
    }

    private showCandidateProfile(): void {
        const vacancies = this.state.getVacancies();
        this.ui.renderCandidateProfile(vacancies, this.getNavCallbacks());
    }

    private showCompanyProfile(): void {
        const candidates = this.state.getCandidates();
        this.ui.renderCompanyProfile(candidates, this.getNavCallbacks(), this.handleDeleteCandidate);
    }

    private handleDeleteCandidate(candidateId: string): void {
        if (confirm(`Tem certeza que deseja excluir o candidato com ID ${candidateId}?`)) {
            this.state.deleteCandidate(candidateId);
            this.showCompanyProfile();
        }
    }
}