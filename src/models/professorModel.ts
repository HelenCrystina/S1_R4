import { Pessoa } from './pessoaModel'
import { RowDataPacket } from "mysql2"; // Importa o tipo base para tipagem de retorno do MySQL

// Usamos interface porque ela é mais leve e serve apenas para tipagem
export interface IProfessor extends RowDataPacket {
    idProf?: number;
    Disciplina?: string;
    CargaHoraria?: number;
}

export class Professor extends Pessoa {
    private _idProf?: number;
    private _disciplina: string = '';
    private _cargaHoraria: number = 0;

    constructor(nome: string, email: string, disciplina: string, cargaHoraria: number, idProf?: number) {
        super(nome, email)
        this._idProf = idProf;
        this._disciplina = disciplina;
        this._cargaHoraria = cargaHoraria;
    }
    public get IdProf(): number | undefined {
        return this._idProf
    }
    public get Disciplina(): string {
        return this._disciplina
    }
    public get CargaHoraria(): number {
        return this._cargaHoraria
    }

    // Contructor => O ID e o ativo pode ser considerado opcional
    mostrarDados(): string {
        return `Nome do professor: ${this.nome} | email professor: ${this.email} | disciplina: ${this._disciplina} |carga horária: ${this._cargaHoraria}`;
    }

    public static criar(nome: string, email: string, disciplina: string, cargaHoraria: number): Professor {
        return new Professor(nome, email, disciplina, cargaHoraria)
    }
    public static editar(nome: string, email: string, disciplina: string, cargaHoraria: number, idProf: number) {
        return new Professor(nome, email, disciplina, cargaHoraria, idProf)
    }
}