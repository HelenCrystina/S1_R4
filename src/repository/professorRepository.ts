import { log } from "node:console";
import { db } from "../database/connection.database";
import { IProfessor } from "../models/professorModel"; // Importa interface da categoria
import { ResultSetHeader } from "mysql2";

export class ProfessorRepository{
    async findAll(): Promise<IProfessor[]> { // Método assíncrono que retorna lista de categorias
        const [rows] = await db.execute<IProfessor[]>(
            'SELECT * FROM professores' // Busca todas as categorias
        );
        return rows; // Retorna as linhas encontradas
    }
    async selectById(idProf: number): Promise<IProfessor[]> {
        const sql = 'SELECT * FROM professores WHERE idProf=?;';
        const values = [idProf];
        const [rows] = await db.execute<IProfessor[]>(sql, values);
        return rows
    }
    async create(dados: Omit<IProfessor, 'idProf'>): Promise<ResultSetHeader> {
        const sql = 'INSERT INTO professores (nome, email, disciplina, cargaHoraria) VALUES(?, ?, ?, ?);';
        const values = [dados.nome, dados.email, dados._disciplina, dados._cargaHoraria]; // Valores que serão inseridos
        const [rows] = await db.execute<ResultSetHeader>(sql, values); // Executa insert
        return rows; // Retorna resultado da operação
    }
    async update(idProf: number, dados: Omit<IProfessor, 'idProf'>): Promise<ResultSetHeader> {
        const sql = 'UPDATE professores SET nome=?, email=?, disciplina=?, cargaHoraria=? WHERE idProf=?;';
        const values = [dados.nome, dados.email, dados._disciplina, dados._cargaHoraria, idProf];
        const [rows] = await db.execute<ResultSetHeader>(sql, values); // Executa update
        return rows;
    }

    async delete(idProf: number): Promise<IProfessor[]> {
        const sql = 'DELETE FROM professores WHERE idProf=?;';
        const values = [idProf]
        const [rows] = await db.execute<IProfessor[]>(sql, values)
        return rows;
    }
}