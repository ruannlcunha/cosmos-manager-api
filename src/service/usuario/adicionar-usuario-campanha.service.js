import { AppError } from '../../config/errors/AppError.js';
import * as usuarioRepository from '../../repository/usuario.repository.js';
import * as campanhaRepository from '../../repository/campanha.repository.js';

export async function adicionarUsuarioCampanhaService(usuarioId, campanhaId) {
    const campanha = await campanhaRepository.findCampanhaById(campanhaId);
    if (!campanha) throw new AppError('Campanha não encontrada.', 404);

    const usuario = await usuarioRepository.findById(usuarioId);
    if (!usuario) throw new AppError('Usuário não encontrado.', 404);
    
    const result = await usuarioRepository.insertUsuarioCampanha(usuarioId, campanhaId)
    return result
};