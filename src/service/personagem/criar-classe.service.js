import * as personagemRepository from '../../repository/personagem.repository.js';

export async function criarPersonagemClasseService(data) {
    const result = await personagemRepository.insertClasse(data)
    return result;
}