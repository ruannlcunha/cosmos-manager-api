import { AppError } from '../../config/errors/AppError.js';
import * as personagemRepository from '../../repository/personagem.repository.js';

export async function removerPersonagemService(personagemId) {
    const personagem = await personagemRepository.findPersonagemById(personagemId);

    if(!personagem) {
        throw new AppError('Personagem não encontrado.', 404);
    }

    await personagemRepository.deletePersonagemById(personagemId)
    await personagemRepository.deletePersonagemPontosByPersonagemId(personagemId)
    await personagemRepository.deletePersonagemAtributosByPersonagemId(personagemId)
    await personagemRepository.deletePersonagemCondicoesByPersonagemId(personagemId)


    return true;
}