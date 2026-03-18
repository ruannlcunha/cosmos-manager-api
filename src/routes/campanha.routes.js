import { Router } from 'express';
import * as campanhaController from '../controller/campanha.controller.js';

const router = Router();


router.post('/:campanhaId/cenas/:cenaId/objetos', campanhaController.criarCenaObjeto);
router.get('/:campanhaId/cenas/:cenaId/objetos', campanhaController.listarCenaObjetos);
router.patch('/:campanhaId/cenas/:cenaId/objetos/:objetoId', campanhaController.alterarCenaObjeto);
router.delete('/:campanhaId/cenas/:cenaId/objetos/:objetoId', campanhaController.removerCenaObjeto);
router.post('/:campanhaId/cenas', campanhaController.criarCena);
router.get('/:campanhaId/cenas', campanhaController.listarCenas);
router.get('/:campanhaId/cenas/:cenaId', campanhaController.visualizarCena);
router.patch('/:campanhaId/cenas/:cenaId', campanhaController.alterarCena);
router.delete('/:campanhaId/cenas/:cenaId', campanhaController.removerCena);
router.post('/:campanhaId/personagens/:personagemId', campanhaController.adicionarPersonagem);
router.post('/:campanhaId/receitas/:receitaId', campanhaController.adicionarReceita);
router.delete('/:campanhaId/receitas/:receitaId', campanhaController.removerReceita);
router.post('/:campanhaId/diario', campanhaController.criarRegistroDiario);
router.patch('/diario/:diarioId', campanhaController.alterarRegistroDiario);
router.delete('/diario/:diarioId', campanhaController.removerRegistroDiario);
router.get('/:usuarioId/:campanhaId', campanhaController.visualizar);
router.get('/:usuarioId', campanhaController.listar);
router.patch('/:campanhaId', campanhaController.alterar);
router.post('/', campanhaController.criar);

export default router;
