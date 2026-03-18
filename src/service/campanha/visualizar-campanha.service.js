import * as usuarioRepository from '../../repository/usuario.repository.js';
import * as campanhaRepository from '../../repository/campanha.repository.js';
import { AppError } from "../../config/errors/AppError.js"
import { _buscarCampanhaDetalhes } from './_base/buscar-campanha-detalhes.service.js';
import { USUARIO_ROLE } from '../../constants/usuario-role.constant.js';

export async function visualizarCampanhaService(campanhaId, usuarioId) {
    const usuario = await usuarioRepository.findById(usuarioId);
    const campanha = await campanhaRepository.findCampanhaById(campanhaId);

    if (!usuario) throw new AppError('Usuário não encontrado.', 404);
    if (!campanha) throw new AppError('Campanha não encontrada.', 404);

    const permissao = await usuarioRepository.existsByCampanhaAndUsuario(campanha.id, usuario.id);
    if (!permissao && usuario.role !== USUARIO_ROLE.ADM) throw new AppError('Usuário não possui permissão para esta campanha.', 401);

    const campanhaDetalhes = await _buscarCampanhaDetalhes(campanha)
    const novoCampanha = { ...campanha, ...campanhaDetalhes }
    return novoCampanha;
}