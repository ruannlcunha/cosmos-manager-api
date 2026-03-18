import { Router } from 'express';
import * as personagemController from '../controller/personagem.controller.js';

const router = Router();

router.get('/', personagemController.listar);
router.get('/:personagemId', personagemController.visualizar);
router.post('/', personagemController.criarPersonagem);
router.patch('/:id', personagemController.alterarPersonagem);
router.delete('/:personagemId', personagemController.removerPersonagem);
router.patch('/:personagemId/pontos', personagemController.alterarPersonagemPontos);
router.patch('/:personagemId/atributos', personagemController.alterarPersonagemAtributos);
router.patch('/:personagemId/condicoes', personagemController.alterarPersonagemCondicoes);
router.post('/classes', personagemController.criarPersonagemClasse);
router.patch('/classes/:classeId', personagemController.alterarPersonagemClasse);
router.delete('/classes/:classeId', personagemController.removerPersonagemClasse);
router.post('/feiticos/', personagemController.criarPersonagemFeitico);
router.patch('/feiticos/:feiticoId', personagemController.alterarPersonagemFeitico);
router.delete('/feiticos/:feiticoId', personagemController.removerPersonagemFeitico);
router.patch('/equipamentos/:equipamentoId', personagemController.alterarPersonagemEquipamento);
router.post('/itens/', personagemController.criarPersonagemItem);
router.patch('/itens/:itemId', personagemController.alterarPersonagemItem);
router.delete('/itens/:itemId', personagemController.removerPersonagemItem);
router.post('/lacos/', personagemController.criarPersonagemLaco);
router.patch('/lacos/:lacoId', personagemController.alterarPersonagemLaco);
router.delete('/lacos/:lacoId', personagemController.removerPersonagemLaco);
router.post('/visuais/:personagemId', personagemController.criarVisual);
router.patch('/visuais/:visualId', personagemController.alterarVisualVisibilidade);
router.patch('/:personagemId/visuais/ativo', personagemController.alterarVisualAtivo);
router.post('/:personagemId/visuais/desbloquear', personagemController.desbloquearVisual);
router.post('/:personagemId/baralho', personagemController.montarBaralho);
router.put('/:personagemId/baralho', personagemController.embaralharCartas);
router.patch('/:personagemId/baralho/:cartaId', personagemController.alterarCarta);

export default router;
