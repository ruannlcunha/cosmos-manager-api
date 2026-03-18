import * as usuarioRepository from '../../repository/usuario.repository.js';

export async function listarUsuarioPersonagensService(usuarioId) {
    const personagensIds = await usuarioRepository.findAllPersonagensIdsByUsuarioId(usuarioId);
    return personagensIds;
}