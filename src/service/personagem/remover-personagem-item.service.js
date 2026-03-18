import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"
import { removerImagemService } from '../imagem/remover-imagem.service.js';

export async function removerPersonagemItemService(itemId) {
    const item = await personagemRepository.findItemById(itemId);

    if (!item) {
        throw new AppError('Item não encontrado.', 404);
    }

    if (item.imagem_id) {
        await removerImagemService(item.imagem_id)
    }

    const result = await personagemRepository.deleteItemById(itemId);

    return result;
}