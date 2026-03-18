import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"
import { removerImagemService } from '../imagem/remover-imagem.service.js';

export async function removerPersonagemFeiticoService(feiticoId) {
    const feitico = await personagemRepository.findFeiticoById(feiticoId);

    if (!feitico) {
        throw new AppError('Feitiço não encontrado.', 404);
    }

    if (feitico.imagem_id) {
        await removerImagemService(feitico.imagem_id)
    }

    const result = await personagemRepository.deleteFeiticoById(feiticoId);

    return result;
}