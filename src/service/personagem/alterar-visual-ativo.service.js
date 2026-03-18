import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function alterarVisualAtivoService(personagemId, data) {
    const visualAtivo = await personagemRepository.findVisualEmUsoByPersonagemId(personagemId);
    const novoVisualAtivo = await personagemRepository.findVisualById(data.visualId);
    if(!novoVisualAtivo) {
        throw new AppError('Visual não encontrado.', 404);
    }

    if(visualAtivo) {
        await personagemRepository.updateVisualEmUsoById(0, visualAtivo.id);
    }

    const result = await personagemRepository.updateVisualEmUsoById(1, novoVisualAtivo.id);
    
    return result;
}