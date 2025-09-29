
export const validateName = (name: string): boolean => {
    return /^[a-zA-Z\s]+$/.test(name);
}

export const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export const validateCpf = (cpf: string): boolean => {
    return /^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf);
}

export const validatePhone = (phone: string): boolean => {
    return /^\(\d{2}\)\s\d{4,5}-\d{4}$/.test(phone);
}

export const validateLinkedin = (linkedin: string): boolean => {
    return /^https:\/\/www\.linkedin\.com\/in\/[a-zA-Z0-9_-]+\/?$/.test(linkedin);
}

export const validateCnpj = (cnpj: string): boolean => {
    return /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/.test(cnpj);
}

export const validateCep = (cep: string): boolean => {
    return /^\d{5}-\d{3}$/.test(cep);
}
