import { AlunoRepository } from "../repository/alunoRepository";
import { Aluno } from "../models/alunoModel";

export class AlunoService {
    constructor(private _repository = new AlunoRepository()) { }

    async selecionaTodos() {
        return await this._repository.findAll();
    }

    async selecionaId(idAluno: number) {
        return await this._repository.selectById(idAluno);
    }
    async criar(nome: string, email: string, matricula: string, curso: string, mediaFinal: number) {
        const aluno = Aluno.criar(nome, email, matricula, curso, mediaFinal);
        return await this._repository.create(aluno)
    }

    async editar( nome: string, email: string, matricula: string, curso: string, mediaFinal: number, idAluno: number) {
        const aluno = Aluno.editar(nome, email, matricula, curso, mediaFinal, idAluno);
        return await this._repository.update(idAluno, aluno);
    }

    async excluir(idAluno: number) {
        return await this._repository.delete(idAluno);
    }
}