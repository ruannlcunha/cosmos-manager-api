import { AppError } from '../../config/errors/AppError.js';
import * as usuarioRepository from '../../repository/usuario.repository.js';
import * as personagemRepository from '../../repository/personagem.repository.js';

export async function adicionarUsuarioPersonagemService(usuarioId, personagemId) {
    const personagem = await personagemRepository.findPersonagemById(personagemId);
    if (!personagem) throw new AppError('Personagem não encontrado.', 404);

    const usuario = await usuarioRepository.findById(usuarioId);
    if (!usuario) throw new AppError('Usuário não encontrado.', 404);
    
    const result = await usuarioRepository.insertUsuarioPersonagem(usuarioId, personagemId)
    return result
};