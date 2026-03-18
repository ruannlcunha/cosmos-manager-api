
import * as usuarioRepository from '../../repository/usuario.repository.js';
import * as campanhaRepository from '../../repository/campanha.repository.js';
import { AppError } from "../../config/errors/AppError.js"
import { _buscarCampanhaDetalhes } from './_base/buscar-campanha-detalhes.service.js';
import { USUARIO_ROLE } from '../../constants/usuario-role.constant.js';

export async function listarCampanhasService(usuarioId) {
    const usuario = await usuarioRepository.findById(usuarioId);
    let campanhas = []

    if (!usuario) throw new AppError('Usuário não encontrado.', 404);

    if(usuario.role === USUARIO_ROLE.ADM) {
        campanhas = await campanhaRepository.findAllCampanhas();
    }
    else {
        campanhas = await campanhaRepository.findAllCampanhasByUsuarioId(usuarioId);
    }
    
    let novasCampanhas = []
    for (const campanha of campanhas) {
        const campanhaDetalhes = await _buscarCampanhaDetalhes(campanha)
        const novaCampanha = { ...campanha, ...campanhaDetalhes }
        novasCampanhas = [...novasCampanhas, novaCampanha]
    }
    return novasCampanhas;
}