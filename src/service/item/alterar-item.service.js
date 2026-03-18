import * as itemRepository from '../../repository/item.repository.js';
import { AppError } from "../../config/errors/AppError.js"
import { removerImagemService } from '../imagem/remover-imagem.service.js';

export async function alterarItemPersonagemService(itemId, data) {
    const item = await itemRepository.findItemById(itemId);

    if(!item) {
        throw new AppError('Item não encontrado.', 404);
    }

    if(item.imagem_id && data.imagem_id) {
        await removerImagemService(item.imagem_id)
    }

    const keys = Object.keys(data);
    const values = Object.values(data);
    
    if(keys.length === 0) {
        throw new AppError('Nenhum parâmetro enviado para atualizar.', 400);
    }
    const result = await itemRepository.updateItemById(keys, values, itemId);
    
    return result;
}