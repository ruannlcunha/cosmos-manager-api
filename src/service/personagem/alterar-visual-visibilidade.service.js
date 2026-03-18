import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function alterarVisualVisibilidadeService(visualId, data) {
    const visual = await personagemRepository.findVisualById(visualId);

    if(!visual) {
        throw new AppError('Visual não encontrado.', 404);
    }

    const result = await personagemRepository.updateVisualVisibilidadeById(data.visivel, visualId);
    
    return result;
}