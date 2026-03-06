import { Router } from "express";
import { ProfessorController } from "../controllers/professorController";


const professorController = new ProfessorController();
const professorRoutes = Router();

professorRoutes.get('/professores', professorController.buscarProfessor)
professorRoutes.get('/professores/:idProf', professorController.buscarProfessor)
professorRoutes.post('/professores', professorController.criar)
professorRoutes.patch('/professores/:idProf', professorController.editar)
professorRoutes.delete('/aluprofessoresnos', professorController.excluir)


export default professorRoutes;