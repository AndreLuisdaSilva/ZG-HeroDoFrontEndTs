
import { UIHelper } from './uiHelper';
import type { NavCallbacks } from './types';
import { renderInitialView } from './views/initialView';
import { renderCandidateRegistration } from './views/candidateRegistrationView';
import { renderCompanyRegistration } from './views/companyRegistrationView';
import { renderCompanyProfile } from './views/companyProfileView';
import { renderCandidateProfile } from './views/candidateProfileView';

export default class UIManager {
    private appElement: HTMLElement;
    private uiHelper: UIHelper;

    constructor(appElement: HTMLElement) {
        this.appElement = appElement;
        this.uiHelper = new UIHelper();
    }

    public renderInitialView(
        stats: { candidates: number; companies: number; vacancies: number },
        callbacks: NavCallbacks
    ): void {
        renderInitialView(this.appElement, this.uiHelper, stats, callbacks);
    }

    public renderCandidateRegistration(onSubmit: (data: any) => void, callbacks: NavCallbacks): void {
        renderCandidateRegistration(this.appElement, this.uiHelper, onSubmit, callbacks);
    }

    public renderCompanyRegistration(onSubmit: (data: any) => void, callbacks: NavCallbacks): void {
        renderCompanyRegistration(this.appElement, this.uiHelper, onSubmit, callbacks);
    }

    public renderCompanyProfile(candidates: any[], callbacks: NavCallbacks, onDelete: (candidateId: string) => void): void {
        renderCompanyProfile(this.appElement, this.uiHelper, candidates, callbacks, onDelete);
    }

    public renderCandidateProfile(vacancies: any[], callbacks: NavCallbacks): void {
        renderCandidateProfile(this.appElement, this.uiHelper, vacancies, callbacks);
    }
}
