import * as personagemRepository from '../../repository/personagem.repository.js';

export async function criarPersonagemFeiticoService(data) {
    const result = await personagemRepository.insertFeitico(data)
    return result;
}