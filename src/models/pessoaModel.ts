
export interface IPessoa {
    mostrarDados(): string
}

export abstract class Pessoa implements IPessoa {
    protected nome: string;
    protected email: string
    constructor(nome: string, email: string) {
        this.nome = nome;
        this.email = email;
    }
    mostrarDados(): string {
        return `nome: ${this.nome}, email: ${this.email}`;
    }


    public get Nome(): string {
        return this.nome
    }

    public get Email(): string {
        return this.email
    }
};





