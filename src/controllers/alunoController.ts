import { Request, Response } from 'express'
import { AlunoService } from "../services/alunoService";
import { Aluno } from '../models/alunoModel';

export class AlunoController {
    constructor(private _service = new AlunoService()) { }

    buscarAluno = async (req: Request, res: Response) => {
        try {

            const idAluno = Number(req.params.idAluno);
            if (idAluno) {
                const resultadoSelecionaId = await this._service.selecionaId(idAluno)
                if (resultadoSelecionaId.length === 0) {
                    return res.status(200).json({ message: 'Não há dados com o id pesquisado' })
                }
                return res.status(200).json({ resultadoSelecionaId })
            }
            const resultadoSelecionaTodos = await this._service.selecionaTodos();
            const dados = resultadoSelecionaTodos.map(aluno => {
                const alunoObj = new Aluno(
                    aluno.nome,
                    aluno.email,
                    aluno.matricula,
                    aluno.curso,
                    aluno.mediaFinal
                )                
                return { id: aluno.idAluno, dados: alunoObj.mostrarDados(), Esta_aprovado: alunoObj.estaAprovado() }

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
            const { nome, email, matricula, curso, mediaFinal } = req.body;
            const novoRegistro = await this._service.criar(nome, email, matricula, curso, mediaFinal);
            const aluno = new Aluno(nome, email, matricula, curso, mediaFinal)
            res.status(201).json({
                mostrarDados: aluno.mostrarDados(), Média: aluno.estaAprovado()
            })
        } catch (error: unknown) {
            console.error(error);
            if (error instanceof Error) {
                res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message })
            }
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido' })
        }
    }
    editar = async (req: Request, res: Response) => {
        try {
            const { nome, email, matricula, curso, mediaFinal } = req.body;
            const idAluno = Number(req.params.idAluno);
            const alterado = await this._service.editar(nome, email, matricula, curso, mediaFinal, idAluno);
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
            const idAluno = Number(req.params.idAluno);
            const excluir = await this._service.excluir(idAluno);
            if (isNaN(idAluno) || !idAluno || idAluno < 1) {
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

