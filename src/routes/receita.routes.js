import { Router } from 'express';
import * as receitaController from '../controller/receita.controller.js';

const router = Router();

router.get('/', receitaController.listar);
router.post('/', receitaController.criar);

export default router;
