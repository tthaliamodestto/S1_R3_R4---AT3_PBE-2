export class Cliente {
    #id;
    #nome;
    #cpf;
    #endereco;
    #telefones;
    #dataCad;

    constructor(pNome, pCpf, pEndereco, pTelefones, pId) {
        this.nome = pNome;
        this.cpf = pCpf;
        this.endereco = pEndereco;
        this.telefones = pTelefones;
        this.id = pId;
    }

    get id() { return this.#id; }
    set id(value) {
        if (value) {
            if (value <= 0) throw new Error('ID inválido');
        }
        this.#id = value;
    }

    get nome() { return this.#nome; }
    set nome(value) {
        this.#validarNome(value);
        this.#nome = value;
    }

    get cpf() { return this.#cpf; }
    set cpf(value) {
        this.#validarCpf(value);
        this.#cpf = value;
    }

    get endereco() { return this.#endereco; }
    set endereco(value) {
        if (!value) throw new Error('O endereço é obrigatório');
        this.#validarCep(value.cep);
        this.#endereco = value;
    }

    get telefones() { return this.#telefones; }
    set telefones(value) {
        if (!Array.isArray(value) || value.length === 0) {
            throw new Error('O telefone é obrigatório');
        }
        value.forEach(tel => this.#validarTelefone(tel));
        this.#telefones = value;
    }

  



    #validarNome(value) {
        if (!value || value.trim().length < 3) {
            throw new Error('O nome deve conter pelo menos 3 caracteres');
        }
    }

    #validarCpf(value) {
        const cpfValido = value.replace(/\D/g, '');
        if (cpfValido.length !== 11) {
            throw new Error('CPF inválido');
        }
    }

    #validarCep(value) {
        const cepValido = value.replace(/\D/g, '');
        if (cepValido.length !== 8) {
            throw new Error('CEP inválido. Deve conter 8 dígitos.');
        }
    }

    #validarTelefone(value) {
        const telefoneValido = value.replace(/\D/g, '');
        if (telefoneValido.length < 10 || telefoneValido.length > 11) {
            throw new Error(`Telefone inválido: ${value}. Insira o DDD e o número.`);
        }
    }

    static criar(dados) {
        return new Cliente(dados.nome, dados.cpf, dados.endereco, dados.telefones, null);
    }

    static alterar(dados, id) {
        return new Cliente(dados.nome, dados.cpf, dados.endereco, dados.telefones, id);
    }
}