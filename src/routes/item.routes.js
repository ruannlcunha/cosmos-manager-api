import { Router } from 'express';
import * as itemController from '../controller/item.controller.js';

const router = Router();

router.get('/', itemController.listar);
router.post('/', itemController.criar);
router.patch('/:itemId', itemController.alterar);
router.delete('/:itemId', itemController.remover);

export default router;
""