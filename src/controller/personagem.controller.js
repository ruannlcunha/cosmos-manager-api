import { ok } from '../config/http/response.js';
import { visualizarPersonagemService } from '../service/personagem/visualizar-personagem.service.js';
import { listarPersonagensService } from '../service/personagem/listar-personagens.service.js';
import { alterarPersonagemService } from '../service/personagem/alterar-personagem.service.js';
import { alterarPersonagemPontosService } from '../service/personagem/alterar-personagem-pontos.service.js';
import { alterarPersonagemAtributosService } from '../service/personagem/alterar-personagem-atributos.service.js';
import { alterarPersonagemCondicoesService } from '../service/personagem/alterar-personagem-condicoes.service.js';
import { alterarPersonagemClasseService } from '../service/personagem/alterar-personagem-classe.service.js';
import { alterarPersonagemEquipamentoService } from '../service/personagem/alterar-personagem-equipamento.service.js';
import { alterarPersonagemItemService } from '../service/personagem/alterar-personagem-item.service.js';
import { alterarPersonagemLacoService } from '../service/personagem/alterar-personagem-laco.service.js';
import { criarPersonagemClasseService } from '../service/personagem/criar-classe.service.js';
import { criarPersonagemItemService } from '../service/personagem/criar-item.service.js';
import { criarPersonagemLacoService } from '../service/personagem/criar-laco.service.js';
import { alterarVisualVisibilidadeService } from '../service/personagem/alterar-visual-visibilidade.service.js';
import { alterarVisualAtivoService } from '../service/personagem/alterar-visual-ativo.service.js';
import { alterarPersonagemFeiticoService } from '../service/personagem/alterar-personagem-feitico.service.js';
import { criarPersonagemFeiticoService } from '../service/personagem/criar-feitico.service.js';
import { removerPersonagemItemService } from '../service/personagem/remover-personagem-item.service.js';
import { removerPersonagemLacoService } from '../service/personagem/remover-personagem-laco.service.js';
import { removerPersonagemFeiticoService } from '../service/personagem/remover-personagem-feitico.service.js';
import { removerPersonagemClasseService } from '../service/personagem/remover-personagem-classe.service.js';
import { getIO } from '../config/socket/socket.config.js';
import { desbloquearVisualService } from '../service/personagem/desbloquear-visual.service.js';
import { alterarPersonagemCartaService } from '../service/personagem/alterar-personagem-carta.service.js';
import { embaralharCartasService } from '../service/personagem/embaralhar-cartas.service.js';
import { montarBaralhoService } from '../service/personagem/montar-baralho.service.js';
import { criarPersonagemService } from '../service/personagem/criar-personagem.service.js';
import { removerPersonagemService } from '../service/personagem/remover-personagem.service.js';
import { criarVisualService } from '../service/personagem/criar-visual.service.js';

export async function visualizar(req, res) {
    const { personagemId } = req.params;
    const { usuarioId } = req.query;
    const personagem = await visualizarPersonagemService(personagemId, usuarioId);
    return ok(res, personagem);
}

export async function listar(req, res) {
    const { usuarioId } = req.query;
    const personagens = await listarPersonagensService(usuarioId);
    return ok(res, personagens);
}

export async function criarPersonagem(req, res) {
    const response = await criarPersonagemService(req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function alterarPersonagem(req, res) {
    const { id } = req.params;
    const response = await alterarPersonagemService(id, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function removerPersonagem(req, res) {
    const { personagemId } = req.params;
    const response = await removerPersonagemService(personagemId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function alterarPersonagemPontos(req, res) {
    const { personagemId } = req.params;
    const response = await alterarPersonagemPontosService(personagemId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function alterarPersonagemAtributos(req, res) {
    const { personagemId } = req.params;
    const response = await alterarPersonagemAtributosService(personagemId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function alterarPersonagemCondicoes(req, res) {
    const { personagemId } = req.params;
    const response = await alterarPersonagemCondicoesService(personagemId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function criarPersonagemClasse(req, res) {
    const response = await criarPersonagemClasseService(req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function alterarPersonagemClasse(req, res) {
    const { classeId } = req.params;
    const response = await alterarPersonagemClasseService(classeId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function removerPersonagemClasse(req, res) {
    const { classeId } = req.params;
    const response = await removerPersonagemClasseService(classeId);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function criarPersonagemFeitico(req, res) {
    const response = await criarPersonagemFeiticoService(req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function alterarPersonagemFeitico(req, res) {
    const { feiticoId } = req.params;
    const response = await alterarPersonagemFeiticoService(feiticoId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function removerPersonagemFeitico(req, res) {
    const { feiticoId } = req.params;
    const response = await removerPersonagemFeiticoService(feiticoId);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function alterarPersonagemEquipamento(req, res) {
    const { equipamentoId } = req.params;
    const response = await alterarPersonagemEquipamentoService(equipamentoId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function criarPersonagemItem(req, res) {
    const response = await criarPersonagemItemService(req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function alterarPersonagemItem(req, res) {
    const { itemId } = req.params;
    const response = await alterarPersonagemItemService(itemId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function removerPersonagemItem(req, res) {
    const { itemId } = req.params;
    const response = await removerPersonagemItemService(itemId);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function criarPersonagemLaco(req, res) {
    const response = await criarPersonagemLacoService(req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function alterarPersonagemLaco(req, res) {
    const { lacoId } = req.params;
    const response = await alterarPersonagemLacoService(lacoId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function removerPersonagemLaco(req, res) {
    const { lacoId } = req.params;
    const response = await removerPersonagemLacoService(lacoId);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function criarVisual(req, res) {
    const { personagemId } = req.params;
    const response = await criarVisualService(personagemId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function alterarVisualVisibilidade(req, res) {
    const { visualId } = req.params;
    const response = await alterarVisualVisibilidadeService(visualId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function alterarVisualAtivo(req, res) {
    const { personagemId } = req.params;
    const response = await alterarVisualAtivoService(personagemId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function desbloquearVisual(req, res) {
    const { personagemId } = req.params;
    const response = await desbloquearVisualService(personagemId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function montarBaralho(req, res) {
    const { personagemId } = req.params;
    const response = await montarBaralhoService(personagemId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function embaralharCartas(req, res) {
    const { personagemId } = req.params;
    const response = await embaralharCartasService(req.body);
    getIO().emit("personagens");
    return ok(res, response);
}

export async function alterarCarta(req, res) {
    const { personagemId, cartaId } = req.params;
    const response = await alterarPersonagemCartaService(cartaId, req.body);
    getIO().emit("personagens");
    return ok(res, response);
}