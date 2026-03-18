import * as personagemRepository from '../../repository/personagem.repository.js';

export async function criarPersonagemItemService(data) {
    const result = await personagemRepository.insertItem(data)
    return result;
}