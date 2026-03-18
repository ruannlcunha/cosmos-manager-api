import { Router } from 'express';
import * as imagemController from '../controller/imagem.controller.js';

const router = Router();

router.post('/', imagemController.adicionar);
router.get('/:imagemId', imagemController.visualizar);
router.delete('/:imagemId', imagemController.remover);

export default router;
