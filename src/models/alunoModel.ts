import { Pessoa } from './pessoaModel'
import { RowDataPacket } from "mysql2"; // Importa o tipo base para tipagem de retorno do MySQL

// Usamos interface porque ela é mais leve e serve apenas para tipagem
export interface IAluno extends RowDataPacket {
    idAluno?: number;
    Matricula?: string; 
    Curso?: string;
    MediaFinal?: number;
}

export class Aluno extends Pessoa {
    private _idAluno?: number;
    private _matricula: string = '';
    private _curso: string = '';
    private _mediaFinal: number = 0

    constructor(nome: string, email: string, matricula: string, curso: string, mediaFinal: number, _idAluno?: number) {
        super(nome, email)
        this._idAluno = _idAluno;
        this._matricula = matricula;
        this._curso = curso;
        this._mediaFinal = mediaFinal;
    }
    public get idAluno(): number | undefined {
        return this._idAluno
    }

    public get Matricula(): string {
        return this._matricula
    }
    public get Curso(): string {
        return this._curso
    }
    public get MediaFinal(): number {
        return this._mediaFinal
    }

    // Contructor => O ID e o ativo pode ser considerado opcional
    mostrarDados(): string {
        return `Nome: ${this.nome} | Email: ${this.email} | Matricula: ${this._matricula} | curso: ${this._curso} | Média: ${this._mediaFinal}`;
    }

    estaAprovado() {
        return this._mediaFinal >= 6
    }

    public static criar(nome: string, email: string, matricula: string, curso: string, mediaFinal: number): Aluno {
        return new Aluno(nome, email, matricula, curso, mediaFinal)
    }
    public static editar(nome: string, email: string, matricula: string, curso: string, mediaFinal: number, idAluno: number ) {
        return new Aluno(nome, email, matricula, curso, mediaFinal, idAluno)
    }
}


