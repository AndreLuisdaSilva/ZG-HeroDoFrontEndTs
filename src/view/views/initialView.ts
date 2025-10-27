
import { UIHelper } from '../uiHelper';
import type { NavCallbacks } from '../types';

export function renderInitialView(appElement: HTMLElement, uiHelper: UIHelper, stats: { candidates: number; companies: number; vacancies: number }, callbacks: NavCallbacks): void {
    appElement.innerHTML = ''; // Clear view
    const mainContainer = document.createElement('div');
    const navbar = uiHelper.createNavbar(callbacks);
    const hero = uiHelper.createHeroSection();
    const statsContainer = uiHelper.createStatsContainer(stats);
    const ctaContainer = uiHelper.createCtaContainer(callbacks);
    const features = uiHelper.createFeaturesSection();

    mainContainer.className = 'container';
    mainContainer.append(hero, statsContainer, ctaContainer, features);
    appElement.append(navbar, mainContainer);
}
