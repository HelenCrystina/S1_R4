import { log } from "node:console";
import { db } from "../database/connection.database";
import { IAluno } from "../models/alunoModel"; // Importa interface da categoria
import { ResultSetHeader } from "mysql2";

export class AlunoRepository {
    async findAll(): Promise<IAluno[]> { // Método assíncrono que retorna lista de categorias
        const [rows] = await db.execute<IAluno[]>(
            'SELECT * FROM alunos' // Busca todas as categorias
        );
        return rows; // Retorna as linhas encontradas
    }
    async selectById(idAluno: number): Promise<IAluno[]> {
        const sql = 'SELECT * FROM alunos WHERE idAluno=?;';
        const values = [idAluno];
        const [rows] = await db.execute<IAluno[]>(sql, values);
        return rows
    }
    async create(dados: Omit<IAluno, 'idAluno'>): Promise<ResultSetHeader> {
        const sql = 'INSERT INTO alunos (nome, email, matricula, curso, mediaFinal) VALUES(?, ?, ?, ?, ?);';
        const values = [dados.nome, dados.email, dados._matricula, dados._curso, dados._mediaFinal]; // Valores que serão inseridos
        const [rows] = await db.execute<ResultSetHeader>(sql, values); // Executa insert
        return rows; // Retorna resultado da operação
    }
    async update(idAluno: number, dados: Omit<IAluno, 'idAluno'>): Promise<ResultSetHeader> {
        const sql = 'UPDATE alunos SET nome=?, email=?, matricula=?, curso=?, mediaFinal=? WHERE idAluno=?;';
        const values = [dados.nome, dados.email, dados._matricula, dados._curso, dados._mediaFinal, idAluno];
        console.log(idAluno); 
        const [rows] = await db.execute<ResultSetHeader>(sql, values); // Executa update
        return rows;
    }

    async delete(idAluno: number): Promise<IAluno[]> {
        const sql = 'DELETE FROM alunos WHERE idAluno=?;';
        const values = [idAluno]
        const [rows] = await db.execute<IAluno[]>(sql, values)
        return rows;
    }
}