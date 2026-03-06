import { Router } from "express";
import { AlunoController } from "../controllers/alunoController";


const alunoController = new AlunoController();
const alunoRoutes = Router();

alunoRoutes.get('/alunos', alunoController.buscarAluno)
alunoRoutes.get('/alunos/:idAluno', alunoController.buscarAluno)
alunoRoutes.post('/alunos', alunoController.criar)
alunoRoutes.patch('/alunos/:idAluno', alunoController.editar)
alunoRoutes.delete('/alunos/:idAluno', alunoController.excluir)


export default alunoRoutes;