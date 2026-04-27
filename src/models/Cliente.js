export class Cliente {
    #id;
    #nome;
    #cpf;
    #endereco;
    #cep;
    dataCad;

    constructor(nome, cpf, endereco, cep, dataCad, id) {
        this.nome = nome;
        this.cpf = cpf;
        this.endereco = endereco;
        this.cep = cep;
        this.dataCad = dataCad;
        this.id = id;
    }

    
    get nome() {
        return this.#nome;
    }

    set nome(value) {
        this.#validarNome(value);
        this.#nome = value;
    }

    get id() {
        return this.#id;
    }

    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    get cpf() {
        return this.#cpf;
    }

    set cpf(value) {
        this.#validarCpf(value);
        this.#cpf = value;
    }

    get cep() {
        return this.#cep;
    }

    set cep(value) {
        this.#cep = value;
    }

    // Validações
    
    #validarNome(value) {
        if (!value || value.trim().length < 5 || value.trim().length > 100) {
            throw new Error('Nome deve ter entre 5 e 100 caracteres');
        }
    }

    #validarId(value) {
        if (value !== undefined && value <= 0) {
            throw new Error('ID inválido');
        }
    }

    #validarCpf(value) {
        if (!value || value.trim().length < 11) {
            throw new Error('CPF inválido');
        }
    }

    
    static criar({ nome, cpf, endereco, cep}) {
        return new Cliente(nome, cpf, null, null, new Date(), id);
    }

     static editar({ id, nome, cpf, endereco, cep, dataCad }) {
        return new Cliente(nome, cpf, endereco, cep, dataCad, id);
    }
}
