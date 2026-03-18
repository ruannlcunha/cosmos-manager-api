import { AppError } from '../../config/errors/AppError.js';
import * as campanhaRepository from '../../repository/campanha.repository.js';
import * as personagemRepository from '../../repository/personagem.repository.js';

export async function adicionarCampanhaPersonagemService(campanhaId, personagemId) {
    const personagem = await personagemRepository.findPersonagemById(personagemId);
    if (!personagem) throw new AppError('Personagem não encontrado.', 404);

    const campanha = await campanhaRepository.findCampanhaById(campanhaId);
    if (!campanha) throw new AppError('Campanha não encontradA.', 404);

    const result = await campanhaRepository.insertCampanhaPersonagem(campanhaId, personagemId)
    return result
};