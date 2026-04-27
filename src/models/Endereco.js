export class Endereco {
    #id;
    #numero;
    #cpf;
    #endereco;
    #cep;
    #dataCad;

    constructor(numero, cpf, endereco, cep, dataCad, id) {
        this.numero = numero;
        this.cpf = cpf;
        this.endereco = endereco;
        this.cep = cep;
        this.dataCad = dataCad;
        this.id = id;
    }

    get id() {
        return this.#id;
    }

    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    get numero() {
        return this.#numero;
    }

    set numero(value) {
        this.#validarNumero(value);
        this.#numero = value;
    }

    get cpf() {
        return this.#cpf;
    }

    set cpf(value) {
        this.#validarCpf(value);
        this.#cpf = value;
    }

    get endereco() {
        return this.#endereco;
    }

    set endereco(value) {
        this.#validarEndereco(value);
        this.#endereco = value;
    }

    get cep() {
        return this.#cep;
    }

    set cep(value) {
        this.#cep = value;
    }

    get dataCad() {
        return this.#dataCad;
    }

    set dataCad(value) {
        this.#dataCad = value;
    }

  
    #validarNumero(value) {
        if (!value || value.toString().trim().length === 0) {
            throw new Error('Número é obrigatório');
        }
    }

    #validarCpf(value) {
        if (!value || value.trim().length < 11) {
            throw new Error('CPF inválido');
        }
    }

    #validarEndereco(value) {
        if (!value || value.trim().length < 5 || value.trim().length > 100) {
            throw new Error('Endereço deve ter entre 5 e 100 caracteres');
        }
    }

    #validarId(value) {
        if (value !== undefined && value <= 0) {
            throw new Error('ID inválido');
        }
    }
}