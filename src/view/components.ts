
export function createButton(text: string, onClick: (() => void) | undefined, className: string = 'btn-primary'): HTMLButtonElement {
    const button = document.createElement('button');
    button.textContent = text;
    button.className = className;
    if (onClick) button.addEventListener('click', onClick);
    return button;
}

export function createInput(type: string, id: string, placeholder: string): HTMLInputElement {
    const input = document.createElement('input');
    input.type = type;
    input.id = id;
    input.placeholder = placeholder;
    input.required = true;
    return input;
}

export function createTitle(text: string): HTMLHeadingElement {
    const h2 = document.createElement('h2');
    h2.textContent = text;
    return h2;
}

export function showError(input: HTMLInputElement, message: string) {
    const error = document.createElement('div');
    error.className = 'error-message';
    error.textContent = message;
    input.parentNode?.insertBefore(error, input.nextSibling);
    input.classList.add('is-invalid');
}

export function clearErrors() {
    const errors = document.querySelectorAll('.error-message');
    errors.forEach(error => error.remove());
    const invalids = document.querySelectorAll('.is-invalid');
    invalids.forEach(invalid => invalid.classList.remove('is-invalid'));
}
