import * as personagemRepository from '../../repository/personagem.repository.js';

export async function criarPersonagemLacoService(data) {
    const result = await personagemRepository.insertLaco(data)
    return result;
}