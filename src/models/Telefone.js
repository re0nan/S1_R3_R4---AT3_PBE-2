export class Telefone {
    #id;
    #numero;
    #clienteId;
    #dataCad;

    constructor(id, numero, clienteId, dataCad) {
        this.id = id;
        this.numero = numero;
        this.clienteId = clienteId;
        this.dataCad = dataCad;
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
        this.#validarTelefone(value);
        this.#numero = value;
    }

    get clienteId() {
        return this.#clienteId;
    }

    set clienteId(value) {
        if (!value) {
            throw new Error('clienteId é obrigatório');
        }
        this.#clienteId = value;
    }

    get dataCad() {
        return this.#dataCad;
    }

    set dataCad(value) {
        this.#dataCad = value;
    }

    
    #validarTelefone(value) {
        if (!value) {
            throw new Error('telefone é obrigatório');
        }

        const tel = value.replace(/\D/g, '');

        if (tel.length < 10 || tel.length > 11) {
            throw new Error('Telefone deve ter 10 ou 11 dígitos');
        }
    }

    #validarId(value) {
        if (value !== undefined && value <= 0) {
            throw new Error('ID inválido');
        }
    }

    
    static criar({ numero, clienteId }) {
        return new Telefone(undefined, numero, clienteId, new Date());
    }

    static editar({ id, numero, clienteId, dataCad }) {
        return new Telefone(id, numero, clienteId, dataCad);
    }
}