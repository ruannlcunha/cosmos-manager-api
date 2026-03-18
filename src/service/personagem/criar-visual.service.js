import { AppError } from '../../config/errors/AppError.js';
import * as personagemRepository from '../../repository/personagem.repository.js';

export async function criarVisualService(personagemId, data) {
    const personagem = await personagemRepository.findPersonagemById(personagemId);
    console.log(data)
    if(!personagem) {
        throw new AppError('Personagem não encontrado.', 404);
    }

    const visualId = await personagemRepository.insertVisual( personagemId, data.nome, data.descricao, data.codigo, data.sprite_id, data.perfil_id )

    return visualId;
}