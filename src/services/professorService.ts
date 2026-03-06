import { ProfessorRepository } from "../repository/professorRepository";
import { Professor } from "../models/professorModel";

export class ProfessorService {
    constructor(private _repository = new ProfessorRepository()) { }

    async selecionaTodos() {
        return await this._repository.findAll();
    }

    async selecionaId(idProf: number) {
        return await this._repository.selectById(idProf);
    }
    async criar(nome: string, email: string, disciplina: string, cargaHoraria: number) {
        const professor = Professor.criar(nome, email, disciplina, cargaHoraria);
        return await this._repository.create(professor)
    }

    async editar(nome: string, email: string, disciplina: string, cargaHoraria: number, idProf: number) {
        const professor = Professor.editar(nome, email, disciplina, cargaHoraria, idProf);        
        return await this._repository.update(idProf, professor);
    }

    async excluir(idProf: number) {
        return await this._repository.delete(idProf);
    }
}