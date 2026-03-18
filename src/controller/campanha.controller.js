import { created, ok } from '../config/http/response.js';
import { getIO } from '../config/socket/socket.config.js';
import { listarCampanhasService } from '../service/campanha/listar-campanha.service.js';
import { visualizarCampanhaService } from '../service/campanha/visualizar-campanha.service.js';
import { adicionarReceitaService } from '../service/campanha/adicionar-receita.service.js';
import { removerReceitaService } from '../service/campanha/remover-receita.service.js';
import { criarRegistroDiarioService } from '../service/campanha/criar-registro-diario.service.js';
import { removerRegistroDiarioService } from '../service/campanha/remover-registro-diario.service.js';
import { alterarRegistroDiarioService } from '../service/campanha/alterar-registro-diario.service.js';
import { adicionarCampanhaPersonagemService } from '../service/campanha/adicionar-campanha-personagem.service.js';
import { listarCenasService } from '../service/campanha/listar-cenas.service.js';
import { criarCenaService } from '../service/campanha/criar-cena.service.js';
import { visualizarCenaService } from '../service/campanha/visualizar-cena.service.js';
import { alterarCenaService } from '../service/campanha/alterar-cena.service.js';
import { removerCenaService } from '../service/campanha/remover-cena.service.js';
import { criarCenaObjetoService } from '../service/campanha/criar-cena-objeto.service.js';
import { listarCenaObjetosService } from '../service/campanha/listar-cenas-objetos.service.js';
import { alterarCenaObjetoService } from '../service/campanha/alterar-cena-objeto.service.js';
import { removerCenaObjetoService } from '../service/campanha/remover-cena-objeto.service.js';
import { criarCampanhaService } from '../service/campanha/criar-campanha.service.js';
import { alterarCampanhaService } from '../service/campanha/alterar-campanha.service.js';


export async function criar(req, res) {
    const campanha = await criarCampanhaService(req.body);
    getIO().emit("campanhas");
    return created(res, campanha);
}

export async function alterar(req, res) {
    const { campanhaId } = req.params;
    const campanha = await alterarCampanhaService(campanhaId, req.body);
    getIO().emit("campanhas");
    return created(res, campanha);
}

export async function visualizar(req, res) {
    const { usuarioId, campanhaId } = req.params;
    const campanha = await visualizarCampanhaService(campanhaId, usuarioId);
    return ok(res, campanha);
}

export async function listar(req, res) {
    const { usuarioId } = req.params;
    const campanhas = await listarCampanhasService(usuarioId);
    return ok(res, campanhas);
}

export async function adicionarPersonagem(req, res) {
    const { campanhaId, personagemId } = req.params;
    const response = await adicionarCampanhaPersonagemService(campanhaId, personagemId);
    getIO().emit("personagens");
    getIO().emit("campanhas");
    return created(res, response);
}

export async function adicionarReceita(req, res) {
    const { campanhaId, receitaId } = req.params;
    const response = await adicionarReceitaService(campanhaId, receitaId);
    getIO().emit("campanhas");
    return ok(res, response);
}

export async function criarRegistroDiario(req, res) {
    const { campanhaId } = req.params;
    const response = await criarRegistroDiarioService(campanhaId, req.body);
    getIO().emit("campanhas");
    return ok(res, response);
}

export async function alterarRegistroDiario(req, res) {
    const { diarioId } = req.params;
    const response = await alterarRegistroDiarioService(diarioId, req.body);
    getIO().emit("campanhas");
    return ok(res, response);
}

export async function removerReceita(req, res) {
    const { campanhaId, receitaId } = req.params;
    const response = await removerReceitaService(campanhaId, receitaId);
    getIO().emit("campanhas");
    return ok(res, response);
}

export async function removerRegistroDiario(req, res) {
    const { diarioId } = req.params;
    const response = await removerRegistroDiarioService(diarioId);
    getIO().emit("campanhas");
    return ok(res, response);
}

export async function criarCena(req, res) {
    const { campanhaId } = req.params;
    const personagens = await criarCenaService(campanhaId, req.body);
    getIO().emit("campanhas");
    return ok(res, personagens);
}

export async function listarCenas(req, res) {
    const { campanhaId } = req.params;
    const personagens = await listarCenasService(campanhaId);
    return ok(res, personagens);
}

export async function visualizarCena(req, res) {
    const { campanhaId, cenaId } = req.params;
    const personagens = await visualizarCenaService(campanhaId, cenaId);
    return ok(res, personagens);
}

export async function alterarCena(req, res) {
    const { campanhaId, cenaId } = req.params;
    const personagens = await alterarCenaService(campanhaId, cenaId, req.body);
    getIO().emit("campanhas");
    return ok(res, personagens);
}

export async function removerCena(req, res) {
    const { campanhaId, cenaId } = req.params;
    const personagens = await removerCenaService(campanhaId, cenaId);
    getIO().emit("campanhas");
    return ok(res, personagens);
}

export async function criarCenaObjeto(req, res) {
    const { campanhaId, cenaId } = req.params;
    const personagens = await criarCenaObjetoService(campanhaId, cenaId, req.body);
    getIO().emit("campanhas");
    return ok(res, personagens);
}

export async function listarCenaObjetos(req, res) {
    const { campanhaId, cenaId } = req.params;
    const personagens = await listarCenaObjetosService(campanhaId, cenaId);
    return ok(res, personagens);
}

export async function alterarCenaObjeto(req, res) {
    const { campanhaId, cenaId, objetoId } = req.params;
    const personagens = await alterarCenaObjetoService(campanhaId, cenaId, objetoId, req.body);
    getIO().emit("campanhas");
    return ok(res, personagens);
}

export async function removerCenaObjeto(req, res) {
    const { campanhaId, cenaId, objetoId } = req.params;
    const personagens = await removerCenaObjetoService(campanhaId, cenaId, objetoId);
    getIO().emit("campanhas");
    return ok(res, personagens);
}