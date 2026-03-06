import { Router } from "express";
import alunoRoutes from "./alunoRoutes";
import professorRoutes from "./professorRoutes";

const router = Router();

router.use('/', alunoRoutes);
router.use('/', professorRoutes);


export default router;