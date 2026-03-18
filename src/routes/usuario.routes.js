import { Router } from 'express';
import * as usuarioController from '../controller/usuario.controller.js';

const router = Router();

router.post('/login', usuarioController.login);
router.get('/:usuarioId/personagens', usuarioController.listarPersonagens);
router.post('/:usuarioId/personagens/:personagemId', usuarioController.adicionarPersonagem);
router.post('/:usuarioId/campanhas/:campanhaId', usuarioController.adicionarCampanha);
router.patch('/:usuarioId', usuarioController.alterar);
router.get('/', usuarioController.listarUsuarios);
router.post('/', usuarioController.criar);

export default router;
