
import { UIHelper } from '../uiHelper';
import { validateName, validateEmail, validateCpf, validatePhone, validateLinkedin } from '../../utils/validators';
import type { NavCallbacks } from '../types';

export function renderCandidateRegistration(appElement: HTMLElement, uiHelper: UIHelper, onSubmit: (data: any) => void, callbacks: NavCallbacks): void {
    appElement.innerHTML = '';
    const nav = uiHelper.createNavbar(callbacks);
    const formContainer = document.createElement('div');
    formContainer.className = 'container';
    
    const form = document.createElement('form');
    const title = uiHelper.createTitle('Cadastro de Candidato');
    
    const nameInput = uiHelper.createInput('text', 'candidate-name', 'Nome Completo');
    const emailInput = uiHelper.createInput('email', 'candidate-email', 'Seu melhor Email');
    const cpfInput = uiHelper.createInput('text', 'candidate-cpf', 'CPF (xxx.xxx.xxx-xx)');
    const phoneInput = uiHelper.createInput('text', 'candidate-phone', 'Telefone ((xx) xxxxx-xxxx)');
    const linkedinInput = uiHelper.createInput('text', 'candidate-linkedin', 'Link do LinkedIn');
    const skillsInput = uiHelper.createInput('text', 'candidate-skills', 'Skills (separadas por vírgula)');
    const educationInput = uiHelper.createInput('text', 'candidate-education', 'Sua Formação');
    const submitButton = uiHelper.createButton('Cadastrar', () => {}, 'btn-primary');
    submitButton.type = 'submit';
    
    form.append(title, nameInput, emailInput, cpfInput, phoneInput, linkedinInput, skillsInput, educationInput, submitButton);
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        uiHelper.clearErrors();

        const name = nameInput.value;
        const email = emailInput.value;
        const cpf = cpfInput.value;
        const phone = phoneInput.value;
        const linkedin = linkedinInput.value;

        let valid = true;

        if (!validateName(name)) {
            uiHelper.showError(nameInput, 'Nome inválido');
            valid = false;
        }

        if (!validateEmail(email)) {
            uiHelper.showError(emailInput, 'Email inválido');
            valid = false;
        }

        if (!validateCpf(cpf)) {
            uiHelper.showError(cpfInput, 'CPF inválido');
            valid = false;
        }

        if (!validatePhone(phone)) {
            uiHelper.showError(phoneInput, 'Telefone inválido');
            valid = false;
        }

        if (!validateLinkedin(linkedin)) {
            uiHelper.showError(linkedinInput, 'Link do LinkedIn inválido');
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
    appElement.append(nav, formContainer);
}
