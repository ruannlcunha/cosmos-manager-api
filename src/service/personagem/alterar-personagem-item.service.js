import * as personagemRepository from '../../repository/personagem.repository.js';
import { AppError } from "../../config/errors/AppError.js"

export async function alterarPersonagemItemService(itemId, data) {
    const item = await personagemRepository.findItemById(itemId);

    if(!item) {
        throw new AppError('Item não encontrado.', 404);
    }
    const keys = Object.keys(data);
    const values = Object.values(data);
    
    if(keys.length === 0) {
        throw new AppError('Nenhum parâmetro enviado para atualizar.', 400);
    }
    const result = await personagemRepository.updateItemById(keys, values, itemId);
    
    return result;
}