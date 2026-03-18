import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"
import { removerImagemService } from '../imagem/remover-imagem.service.js';

export async function removerPersonagemLacoService(lacoId) {
    const laco = await personagemRepository.findLacoById(lacoId);

    if (!laco) {
        throw new AppError('Laço não encontrado.', 404);
    }

    if (laco.imagem_id) {
        await removerImagemService(laco.imagem_id)
    }

    const result = await personagemRepository.deleteLacoById(lacoId);

    return result;
}