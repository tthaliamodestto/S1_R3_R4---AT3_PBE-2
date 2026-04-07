export class Produto {
    #id;
    #idCategoria;
    #nome;
    #valor;
    #caminhoImagem;
    #dataCad;

    constructor(pIdCategoria, pNome, pValor, pCaminhoImagem, pId) {
        this.idCategoria = pIdCategoria;
        this.nome = pNome;
        this.valor = pValor;
        this.caminhoImagem = pCaminhoImagem;
        this.id = pId;
       
    }

    get id() {
        return this.#id;
    }
    set id(value) {
        if (value) this.#validarId(value);
        this.#id = value;
    }

    get idCategoria() {
        return this.#idCategoria;
    }
    set idCategoria(value) {
        this.#validarIdCategoria(value);
        this.#idCategoria = value;
    }

    get nome() {
        return this.#nome;
    }
    set nome(value) {
        this.#validarNome(value);
        this.#nome = value;
    }

    get valor() {
        return this.#valor;
    }
    set valor(value) {
        this.#validarValor(value);
        this.#valor = value;
    }

    get caminhoImagem() {
        return this.#caminhoImagem;
    }
    set caminhoImagem(value) {
        this.#validarImagem(value);
        this.#caminhoImagem = value;
    }

    get dataCad() {
        return this.#dataCad;
    }

    #validarId(value) {
        if (value <= 0) {
            throw new Error('verifique o ID');
        }
    }

    #validarIdCategoria(value) {
        if (!value || value <= 0) {
            throw new Error('ID da categoria é obrigatório');
        }
    }

    #validarNome(value) {
        if (!value || value.trim().length < 3 || value.trim().length > 100) {
            throw new Error('O campo nome é obrigatório');
        }
    }

    #validarValor(value) {
        if (value === undefined || value === null || isNaN(value) || value < 0) {
            throw new Error('é obrigatório inserir o valor do produto');
        }
    }

    #validarImagem(value) {
        if (!value || value.trim().length < 5) {
            throw new Error(' é obrigatório inserir uma imagem');
        }
    }

    static criar(dados) {
        return new Produto(dados.idCategoria, dados.nome, dados.valor, dados.caminhoImagem, null);
    }
    
    static alterar(dados, id) {
        return new Produto(dados.idCategoria, dados.nome, dados.valor, dados.caminhoImagem, id);
    }
}