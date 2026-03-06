import { Request, Response } from 'express'
import { ProfessorService } from "../services/professorService";
import { Professor } from "../models/professorModel"

export class ProfessorController {
    constructor(private _service = new ProfessorService()) { }
    buscarProfessor = async (req: Request, res: Response) => {
        try {
            const idProf = Number(req.params.idProf);

            if (idProf) {
                const resultadoSelecionaId = await this._service.selecionaId(idProf)
                if (resultadoSelecionaId.length === 0) {
                    return res.status(200).json({ message: 'Não há dados com o id pesquisado' })
                }
                return res.status(200).json({ resultadoSelecionaId })
            }
            const resultadoSelecionaTodos = await this._service.selecionaTodos();
            const dados = resultadoSelecionaTodos.map(professor => {
                const professorObj = new Professor(
                    professor.nome,
                    professor.email,
                    professor.disciplina,
                    professor.cargaHoraria
                )

                return { id: professor.idProf, dados: professorObj.mostrarDados() }

            })
            res.status(200).json({ dados })
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message })
            }
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido' })
        }
    }
    criar = async (req: Request, res: Response) => {
        try {
            const { nome, email, disciplina, cargaHoraria } = req.body;
            const novoRegistro = await this._service.criar(nome, email, disciplina, cargaHoraria);
            const professor = new Professor(nome, email, disciplina, cargaHoraria)
            res.status(201).json({ mostrarDados: professor.mostrarDados(), resultadoBanco: novoRegistro })
        }
        catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message })
            }
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido' })
        }
    }
    editar = async (req: Request, res: Response) => {
        try {
            const idProf = Number(req.params.idProf);
            const { nome, email, disciplina, cargaHoraria } = req.body;
            const alterado = await this._service.editar(nome, email, disciplina, cargaHoraria, idProf);
            if (isNaN(idProf) || !idProf || idProf < 1) {
                return res.status(400).json({ message: 'O id digitado é inválido' })
            }

            res.status(200).json({ alterado });
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message })
            }
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido' })
        }
    }

    excluir = async (req: Request, res: Response) => {
        try {
            const idProf = Number(req.params.idProf);
            const excluir = await this._service.excluir(idProf);
            if (isNaN(idProf) || !idProf || idProf < 1) {
                return res.status(400).json({ message: 'O id digitado é inválido' })
            }
            res.status(200).json({ excluir });
        } catch (error) {
            console.error(error);
            if (error instanceof Error) {
                res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message })
            }
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido' })
        }
    }
} 
