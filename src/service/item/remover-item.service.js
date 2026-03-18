import * as itemRepository from '../../repository/item.repository.js';
import { AppError } from "../../config/errors/AppError.js"
import { removerImagemService } from '../imagem/remover-imagem.service.js';

export async function removerItemPersonagemService(itemId) {
    const item = await itemRepository.findItemById(itemId);

    if (!item) {
        throw new AppError('Item não encontrado.', 404);
    }

    if (item.imagem_id) {
        await removerImagemService(item.imagem_id)
    }

    const result = await itemRepository.deleteItemById(itemId);

    return result;
}