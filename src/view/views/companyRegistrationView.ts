
import { UIHelper } from '../uiHelper';
import { validateName, validateEmail, validateCnpj, validateCep } from '../../utils/validators';
import type { NavCallbacks } from '../types';

export function renderCompanyRegistration(appElement: HTMLElement, uiHelper: UIHelper, onSubmit: (data: any) => void, callbacks: NavCallbacks): void {
    appElement.innerHTML = '';
    const nav = uiHelper.createNavbar(callbacks);
    const formContainer = document.createElement('div');
    formContainer.className = 'container';

    const form = document.createElement('form');
    const title = uiHelper.createTitle('Cadastro de Empresa');

    const nameInput = uiHelper.createInput('text', 'company-name', 'Nome da Empresa');
    const emailInput = uiHelper.createInput('email', 'company-email', 'Email de Contato');
    const cnpjInput = uiHelper.createInput('text', 'company-cnpj', 'CNPJ (xx.xxx.xxx/xxxx-xx)');
    const cepInput = uiHelper.createInput('text', 'company-cep', 'CEP (xxxxx-xxx)');
    const addressInput = uiHelper.createInput('text', 'company-address', 'Endereço');
    const submitButton = uiHelper.createButton('Cadastrar', () => {}, 'btn-primary');
    submitButton.type = 'submit';

    form.append(title, nameInput, emailInput, cnpjInput, cepInput, addressInput, submitButton);
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        uiHelper.clearErrors();

        const name = nameInput.value;
        const email = emailInput.value;
        const cnpj = cnpjInput.value;
        const cep = cepInput.value;

        let valid = true;

        if (!validateName(name)) {
            uiHelper.showError(nameInput, 'Nome inválido');
            valid = false;
        }

        if (!validateEmail(email)) {
            uiHelper.showError(emailInput, 'Email inválido');
            valid = false;
        }

        if (!validateCnpj(cnpj)) {
            uiHelper.showError(cnpjInput, 'CNPJ inválido');
            valid = false;
        }

        if (!validateCep(cep)) {
            uiHelper.showError(cepInput, 'CEP inválido');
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
    appElement.append(nav, formContainer);
}
