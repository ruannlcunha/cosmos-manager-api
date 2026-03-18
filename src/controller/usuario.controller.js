import { created, ok } from '../config/http/response.js';
import { adicionarUsuarioPersonagemService } from '../service/usuario/adicionar-usuario-personagem.service.js';
import { listarUsuarioPersonagensService } from '../service/usuario/listar-usuario-personagens.service.js';
import { listarUsuariosService } from '../service/usuario/listar-usuarios.service.js';
import { realizarLoginService } from '../service/usuario/realizar-login.service.js';
import { getIO } from '../config/socket/socket.config.js';
import { adicionarUsuarioCampanhaService } from '../service/usuario/adicionar-usuario-campanha.service.js';
import { criarUsuarioService } from '../service/usuario/criar-usuario.service.js';
import { alterarUsuarioService } from '../service/usuario/alterar-usuario.service.js';

export async function criar(req, res) {
    const result = await criarUsuarioService(req.body);
    return created(res, result);
}

export async function alterar(req, res) {
    const { usuarioId } = req.params;
    const result = await alterarUsuarioService(usuarioId, req.body);
    return ok(res, result);
}

export async function login(req, res) {
    const result = await realizarLoginService(req.body);
    return ok(res, result);
}

export async function listarPersonagens(req, res) {
    const { usuarioId } = req.params;
    const result = await listarUsuarioPersonagensService(usuarioId);
    return ok(res, result);
}

export async function adicionarPersonagem(req, res) {
    const { usuarioId, personagemId } = req.params;
    const result = await adicionarUsuarioPersonagemService(usuarioId, personagemId);
    getIO().emit("personagens");
    return ok(res, result);
}

export async function adicionarCampanha(req, res) {
    const { usuarioId, campanhaId } = req.params;
    const result = await adicionarUsuarioCampanhaService(usuarioId, campanhaId);
    getIO().emit("personagens");
    return ok(res, result);
}

export async function listarUsuarios(req, res) {
    const result = await listarUsuariosService();
    return ok(res, result);
}